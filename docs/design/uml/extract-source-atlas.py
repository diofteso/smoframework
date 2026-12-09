#!/usr/bin/env python3
"""Documentation-only inventory/UML extraction from a pinned public Git tree.

Requires tree-sitter==0.27.0 and tree-sitter-cpp==0.23.4. No configure/build,
preprocessor evaluation, semantic C++ binding, runtime probing or network I/O.
"""
import argparse
import collections
import hashlib
import json
import posixpath
import re
import subprocess
import sys
from pathlib import Path


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--repo', default='.')
    ap.add_argument('--revision', default='667c5c0d98ad5788d226b951abf61a0b30102562')
    ap.add_argument('--python-modules', help='Existing isolated Python module directory')
    args = ap.parse_args()
    if args.python_modules:
        sys.path.insert(0, str(Path(args.python_modules).resolve()))
    import tree_sitter
    import tree_sitter_cpp
    root = Path(args.repo).resolve()
    revision = subprocess.check_output(['git', 'rev-parse', args.revision], cwd=root, text=True).strip()
    tree_bytes = subprocess.check_output(['git', 'ls-tree', '-r', '-z', revision], cwd=root)
    entries = []
    for record in tree_bytes.split(b'\0'):
        if not record:
            continue
        metadata, name = record.split(b'\t', 1)
        mode, kind, blob = metadata.decode('ascii').split()
        entries.append({'path': name.decode('utf-8'), 'mode': mode, 'gitKind': kind, 'blob': blob})
    by_path = {item['path']: item for item in entries}
    assert len(by_path) == len(entries)
    out = root / 'docs/design/uml'
    out.mkdir(parents=True, exist_ok=True)
    reader = subprocess.Popen(['git', 'cat-file', '--batch'], cwd=root,
                              stdin=subprocess.PIPE, stdout=subprocess.PIPE)

    def read_blob(blob):
        reader.stdin.write((blob+'\n').encode('ascii'))
        reader.stdin.flush()
        header = reader.stdout.readline().decode('ascii').split()
        assert header[0] == blob and header[1] == 'blob', header
        data = reader.stdout.read(int(header[2]))
        assert reader.stdout.read(1) == b'\n'
        return data

    def boundary(p):
        if p.startswith('docs/archive/reference/'):
            return 'historical-reference'
        if p.startswith('docs/archive/'):
            return 'archive'
        if p.startswith('third_party/'):
            return 'third-party-boundary'
        if p.startswith('tests/'):
            return 'tests'
        if p.startswith('bench/'):
            return 'benchmarks'
        if p.startswith('docs/'):
            return 'documentation'
        return 'project'

    code_ext = {'.c', '.cc', '.cpp', '.cxx', '.h', '.hpp', '.hh', '.hxx', '.ipp', '.inl', '.tpp'}
    cmake_dirs = {posixpath.dirname(p) or '.' for p in by_path if p.endswith('CMakeLists.txt')
                  and boundary(p) not in ('archive', 'historical-reference')}

    def group_for(p):
        d = posixpath.dirname(p) or '.'
        while True:
            if d in cmake_dirs:
                return d
            if d == '.':
                return '.'
            d = posixpath.dirname(d) or '.'

    parser = tree_sitter.Parser(tree_sitter.Language(tree_sitter_cpp.language()))
    includes, types, functions = [], [], []
    code_files = []
    for number, entry in enumerate(entries):
        p = entry['path']
        entry['boundary'] = boundary(p)
        entry['cppInput'] = Path(p).suffix.lower() in code_ext and entry['gitKind'] == 'blob' and entry['mode'] != '120000'
        entry['group'] = group_for(p)
        entry['sourceUrl'] = f'https://github.com/diofteso/smoframework/blob/{revision}/{p}'
        if not entry['cppInput'] or entry['boundary'] in ('archive', 'historical-reference'):
            entry['analysis'] = 'path inventory only; no current C++ syntax extraction'
            continue
        data = read_blob(entry['blob'])
        content = data.decode('utf-8', errors='replace')
        code_files.append(p)
        entry['includeDirectiveCount'] = 0
        # Literal includes only. Macro expressions remain unresolved, never guessed.
        for line_number, line in enumerate(content.splitlines(), 1):
            m = re.match(r'^\s*#\s*include\s+(.+?)\s*(?://.*)?$', line)
            if not m:
                continue
            raw = m.group(1).strip()
            literal = re.match(r'^[<"]([^>"]+)[>"]', raw)
            name = literal.group(1) if literal else None
            candidates = []
            if name:
                if raw.startswith('"'):
                    candidate = posixpath.normpath(posixpath.join(posixpath.dirname(p), name))
                    if candidate in by_path:
                        candidates.append(candidate)
                if name in by_path and name not in candidates:
                    candidates.append(name)
            resolved = candidates[0] if len(candidates) == 1 else None
            includes.append({'source': p, 'line': line_number, 'spelling': raw,
                             'literalPath': name, 'target': resolved, 'candidates': candidates,
                             'resolution': 'unique-source-relative-or-root-candidate' if resolved else
                                           ('ambiguous-candidates' if candidates else 'unresolved-or-external'),
                             'limit': 'No target include-directory, conditional/preprocessor or generated-header evaluation'})
            entry['includeDirectiveCount'] += 1
        if entry['boundary'] == 'third-party-boundary':
            entry['analysis'] = 'literal include extraction; vendor C/C++ type bodies not in project class atlas'
            continue
        tree = parser.parse(data)
        errors = []
        entry['analysis'] = 'C++ concrete syntax tree; no preprocessor/semantic/type resolution'

        def txt(n):
            return data[n.start_byte:n.end_byte].decode('utf-8', errors='replace') if n else ''

        def compact(s):
            return re.sub(r'\s+', ' ', s).strip()

        def source_conditions(n):
            result = []
            ancestor = n.parent
            while ancestor:
                if ancestor.type.startswith('preproc_') and ancestor.type not in ('preproc_include', 'preproc_def', 'preproc_function_def'):
                    first = txt(ancestor).splitlines()[0] if txt(ancestor) else ancestor.type
                    result.append({'kind': ancestor.type, 'line': ancestor.start_point.row+1, 'syntax': first[:240]})
                ancestor = ancestor.parent
            return list(reversed(result))

        def declarations(body, default_access):
            members = []
            access = default_access
            for ch in body.named_children:
                if ch.type.startswith('preproc_') and ch.type not in ('preproc_include', 'preproc_def', 'preproc_function_def'):
                    members.extend(declarations(ch, access))
                    continue
                if ch.type == 'access_specifier':
                    access = txt(ch)
                    continue
                if ch.type in ('comment', 'class_specifier', 'struct_specifier', 'enum_specifier'):
                    continue
                if ch.type in ('field_declaration', 'declaration', 'function_definition',
                               'alias_declaration', 'type_definition', 'template_declaration',
                               'friend_declaration', 'enumerator'):
                    candidate = txt(ch)
                    if ch.type == 'function_definition':
                        b = ch.child_by_field_name('body')
                        if b:
                            candidate = data[ch.start_byte:b.start_byte].decode('utf-8', errors='replace')
                    # Keep exact source reference; hide bodies/initializer values from cards.
                    candidate = candidate.split('{', 1)[0].strip()
                    members.append({'access': access, 'kind': ch.type,
                                    'declaration': compact(candidate), 'line': ch.start_point.row+1,
                                    'sourceConditions': source_conditions(ch)})
            return members

        def visit(node, scope=(), owner_type=None, owner_function=None):
            if node.type == 'ERROR' or node.is_missing:
                errors.append({'line': node.start_point.row+1, 'kind': node.type, 'missing': node.is_missing})
            if node.type == 'namespace_definition':
                name = txt(node.child_by_field_name('name')) or f'(anonymous@{node.start_point.row+1})'
                b = node.child_by_field_name('body')
                if b:
                    for ch in b.named_children:
                        visit(ch, scope+tuple(name.split('::')), owner_type, owner_function)
                return
            if node.type in ('class_specifier', 'struct_specifier', 'union_specifier', 'enum_specifier'):
                name_node = node.child_by_field_name('name')
                body = node.child_by_field_name('body')
                if name_node and body:
                    name = txt(name_node)
                    qname = '::'.join(scope+(name,))
                    type_id = hashlib.sha256(f'{p}:{node.start_byte}'.encode()).hexdigest()[:16]
                    bases = [compact(txt(ch)) for ch in node.named_children if ch.type == 'base_class_clause']
                    base_expressions = []
                    for clause in node.named_children:
                        if clause.type != 'base_class_clause':
                            continue
                        base_access = 'private' if node.type == 'class_specifier' else 'public'
                        virtual = False
                        for part in clause.children:
                            if part.type == 'access_specifier':
                                base_access = txt(part)
                            elif part.type == 'virtual':
                                virtual = True
                            elif part.is_named:
                                base_expressions.append({'expression': compact(txt(part)), 'access': base_access,
                                                         'virtual': virtual, 'line': part.start_point.row+1})
                                base_access = 'private' if node.type == 'class_specifier' else 'public'
                                virtual = False
                    types.append({'id': type_id, 'path': p, 'line': node.start_point.row+1,
                                  'endLine': node.end_point.row+1, 'kind': node.type, 'name': name,
                                  'qualifiedName': qname, 'scope': list(scope), 'baseClauses': bases,
                                  'baseExpressions': base_expressions, 'sourceConditions': source_conditions(node),
                                  'parentType': owner_type, 'localToFunction': owner_function,
                                  'members': declarations(body, 'private' if node.type == 'class_specifier' else 'public'),
                                  'group': entry['group'], 'boundary': entry['boundary']})
                    for ch in body.named_children:
                        visit(ch, scope+(name,), type_id, owner_function)
                    return
            if node.type == 'function_definition':
                decl = node.child_by_field_name('declarator')
                body = node.child_by_field_name('body')
                signature = data[node.start_byte:(body.start_byte if body else node.end_byte)].decode('utf-8', errors='replace')
                fid = f'{p}:{node.start_point.row+1}'
                functions.append({'id': fid, 'path': p, 'line': node.start_point.row+1,
                                  'scope': list(scope), 'ownerType': owner_type,
                                  'declarator': compact(txt(decl)), 'signature': compact(signature),
                                  'sourceConditions': source_conditions(node), 'calls': []})
                if body:
                    stack = [body]
                    while stack:
                        n = stack.pop()
                        if n.type == 'call_expression':
                            functions[-1]['calls'].append({'line': n.start_point.row+1,
                                                         'calleeExpression': compact(txt(n.child_by_field_name('function')))})
                        stack.extend(reversed(n.named_children))
                owner_function = fid
            for ch in node.named_children:
                visit(ch, scope, owner_type, owner_function)

        visit(tree.root_node)
        entry['parseHasError'] = tree.root_node.has_error
        entry['parseErrors'] = errors
        if len(code_files) % 40 == 0:
            print(f'Parsed {len(code_files)} source/header inputs', flush=True)
    reader.stdin.close()
    reader.wait()
    names = collections.defaultdict(list)
    for typ in types:
        names[typ['qualifiedName']].append({'path': typ['path'], 'line': typ['line'], 'id': typ['id']})
    source_set = '\n'.join(f"{e['path']}\0{e['blob']}" for e in entries if e['cppInput'])
    atlas = {'schemaVersion': 1, 'revision': revision,
             'sourceSetSha256': hashlib.sha256(source_set.encode()).hexdigest(),
             'tools': {'tree-sitter': '0.27.0', 'tree-sitter-cpp': '0.23.4'},
             'limits': ['Pinned Git tree, not uncommitted WIP', 'Every tracked path inventoried; archive is not current-code analysis',
                        'Includes are textual candidates, not evaluated target/preprocessor resolution',
                        'C++ syntax is not compiler semantic analysis; errors and duplicate qualified names are reported',
                        'Call expressions are source syntax, not resolved dynamic dispatch or a verified end-to-end call graph',
                        'Vendor bodies: include extraction only; no class-body diagrams'],
             'summary': {'trackedPaths': len(entries), 'currentCppInputs': len(code_files), 'includeDirectives': len(includes),
                         'includeCandidates': sum(bool(e['target']) for e in includes), 'namedTypeDefinitions': len(types),
                         'functionDefinitions': len(functions), 'filesWithParseErrors': sum(bool(e.get('parseHasError')) for e in entries)},
             'paths': entries, 'includes': includes, 'types': types, 'functions': functions,
             'repeatedQualifiedNames': {k: v for k, v in names.items() if len(v)>1}}
    (out/'source-atlas.json').write_text(json.dumps(atlas, ensure_ascii=False, indent=2)+'\n', encoding='utf-8', newline='\n')

    style = ['skinparam backgroundColor white', 'skinparam shadowing false',
             'skinparam defaultFontName SansSerif', 'skinparam defaultFontSize 13',
             'skinparam classAttributeIconSize 0', 'skinparam packageStyle rectangle',
             'skinparam ArrowColor #76839A', 'skinparam ClassBorderColor #8272D3',
             'skinparam ClassBackgroundColor #F4F1FF', 'skinparam ComponentBackgroundColor #F0F5FF',
             'skinparam ComponentBorderColor #99B8DE']

    def quote(s):
        return str(s).replace('"', "'").replace('\r', '').replace('\n', '\\n')

    def ident(s):
        return 'n'+hashlib.sha1(s.encode()).hexdigest()[:13]

    def write_puml(name, title, lines):
        content = ['@startuml', *style, f'title {title}',
                   f'caption Source {revision[:7]} | static syntax/path map, not runtime correctness', *lines, '@enduml']
        (out/(name+'.puml')).write_text('\n'.join(content)+'\n', encoding='utf-8', newline='\n')

    # Directory-level textual include dependencies. CMake targets are a separate atlas.
    groups = sorted({by_path[p]['group'] for p in code_files})
    package_edges = collections.Counter()
    for inc in includes:
        if inc['target']:
            a, b = by_path[inc['source']]['group'], by_path[inc['target']]['group']
            if a != b:
                package_edges[(a,b)] += 1
    lines = [f'package "{quote(g)}" as {ident(g)}' for g in groups]
    lines += [f'{ident(a)} ..> {ident(b)} : includes ({n})' for (a,b),n in sorted(package_edges.items())]
    write_puml('source-packages', 'All current source directories / literal include candidates', lines)

    includes_by_source = collections.defaultdict(list)
    for inc in includes:
        includes_by_source[inc['source']].append(inc)
    page_rows, diagram_records = [], []
    for group in groups:
        slug = 'root' if group == '.' else re.sub(r'[^a-zA-Z0-9]+', '-', group).strip('-')
        files = sorted(p for p in code_files if by_path[p]['group'] == group)
        for start in range(0,len(files),18):
            chunk = files[start:start+18]
            name = f'source-files-{slug}-{start//18+1:02d}'
            lines = []
            foreign = {}
            for p in chunk:
                e=by_path[p]
                label=p+'\\n'+e['boundary']
                lines.append(f'component "{quote(label)}" as {ident(p)} [[{e["sourceUrl"]}]]')
            edges=set()
            for p in chunk:
                for inc in includes_by_source[p]:
                    target=inc['target']
                    if not target:
                        continue
                    if target not in chunk:
                        key=by_path[target]['group']
                        if key not in foreign:
                            foreign[key]=True
                            lines.append(f'package "{quote(key)} / other files" as {ident("ext:"+key)} #F1F3F7')
                        dst=ident('ext:'+key)
                    else:
                        dst=ident(target)
                    edges.add((ident(p),dst))
            lines += [f'{a} ..> {b} : include' for a,b in sorted(edges)]
            write_puml(name, f'{group} / source paths {start+1}-{start+len(chunk)}', lines)
            diagram_records.append({'name': name, 'kind': 'file/include', 'group': group, 'sourcePaths': chunk})
        group_types=[t for t in types if t['group']==group]
        for start in range(0,len(group_types),6):
            chunk=group_types[start:start+6]
            name=f'source-types-{slug}-{start//6+1:02d}'
            lines=[]
            for typ in chunk:
                alias='c'+typ['id']
                label=quote(typ['qualifiedName'])+'\\n'+quote(typ['path'])+':'+str(typ['line'])
                source_url=by_path[typ['path']]['sourceUrl']+'#L'+str(typ['line'])
                stereo=typ['kind'].replace('_specifier','')+' / '+typ['boundary']
                lines.append(f'class "{label}" as {alias} <<{stereo}>> [[{source_url}]] {{')
                for member in typ['members']:
                    decl=member['declaration'].replace('{','(').replace('}',')')
                    if not decl:
                        continue
                    symbol={'public':'+','private':'-','protected':'#'}.get(member['access'],'~')
                    lines.append('  '+symbol+' '+decl)
                lines.append('}')
                for bi,base in enumerate(typ['baseExpressions']):
                    bid=alias+'b'+str(bi)
                    lines.append(f'class "base: {quote(base["expression"])}" as {bid} <<unresolved expression>> #F1F3F7')
                    lines.append(f'{alias} --|> {bid}')
            write_puml(name, f'{group} / C++ type declarations {start+1}-{start+len(chunk)}', lines)
            diagram_records.append({'name': name, 'kind': 'class syntax', 'group': group, 'typeIds': [t['id'] for t in chunk]})
        page_rows.append({'group': group, 'files': len(files), 'types': len(group_types)})
    (out/'source-diagrams.json').write_text(json.dumps({'revision':revision,'diagrams':diagram_records},ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
    md=['# Source atlas — toàn bộ đường dẫn và C++ syntax', '',
        f'Baseline `{revision}`. Tự động trích từ Git tree, không dùng WIP. Xem [UML atlas](../codebase-uml-atlas.md).', '',
        '**Đây là cấu trúc source, không phải C++ semantic binding, build reachability hoặc runtime call graph đã kiểm chứng.**', '',
        '| Phạm vi | Số lượng |','| --- | ---: |']
    md += [f'| {key} | {value} |' for key,value in atlas['summary'].items()]
    md += ['', 'Mọi tracked path có đúng một record trong `source-atlas.json`, gồm archive/vendor/test/docs.',
           'Archive chỉ inventory; vendor có literal includes, không dựng class-body UML. Class/function AST của project/test có parse errors riêng; không đánh đồng parse với compile.',
           'Include chỉ resolve candidate ở source-relative hoặc repo-root; include-dir/genexpr/macro/conditional chưa resolve được nằm trong JSON, không đoán bằng basename.', '',
           '[Package include diagram](/diagrams/uml/source-packages.svg) · [PlantUML source](./source-packages.puml)', '',
           '## Mục lục module', '', '| Thư mục source | File C/C++ | Named types |','| --- | ---: | ---: |']
    md += [f'| `{r["group"]}` | {r["files"]} | {r["types"]} |' for r in page_rows]
    md += ['', '## Toàn bộ sơ đồ source/file và class syntax', '', '| Module | Loại | SVG | PlantUML |','| --- | --- | --- | --- |']
    for d in diagram_records:
        md.append(f'| `{d["group"]}` | {d["kind"]} | [{d["name"]}](/diagrams/uml/{d["name"]}.svg) | [source](./{d["name"]}.puml) |')
    md += ['', '## Các class/type cùng qualified name', '',
           'Không tự kết luận conflict: có thể thuộc template/configuration khác nhau. JSON giữ path/line cho từng definition.', '',
           '| Qualified name | Nguồn |','| --- | --- |']
    for name,defs in sorted(atlas['repeatedQualifiedNames'].items()):
        md.append('| `'+name.replace('|','\\|')+'` | '+'; '.join(f'`{d["path"]}:{d["line"]}`' for d in defs)+' |')
    md += ['', '## File có parse errors / missing syntax', '',
           'Có thể do macro/preprocessor/grammar hoặc code thực; không suy lỗi compile từ số này.', '',
           '| Source | Số vị trí |','| --- | ---: |']
    md += [f'| `{e["path"]}` | {len(e.get("parseErrors",[]))} |' for e in entries if e.get('parseHasError')]
    md += ['', '## Toàn bộ tracked paths', '', '| Path | Phạm vi | Phân tích |','| --- | --- | --- |']
    for e in entries:
        md.append(f'| [{e["path"]}]({e["sourceUrl"]}) | {e["boundary"]} | {e["analysis"]} |')
    (out/'source-atlas.md').write_text('\n'.join(md)+'\n',encoding='utf-8',newline='\n')
    print(json.dumps(atlas['summary'],ensure_ascii=False),flush=True)
    print(f'Generated {len(diagram_records)+1} source UML diagrams; every indexed file/type accounted for.',flush=True)


if __name__ == '__main__':
    main()
