// SPDX-License-Identifier: Apache-2.0
// SPDX-FileCopyrightText: 2026 Nguyen Duc Canh
// SPDX-FileCopyrightText: 2026 Distributed Offensive Technology Solutions

#include <compiler/validator/final.hpp>

#include <cstdio>
#include <string>
#include <utility>
#include <vector>

namespace {

    using smo::ExecutionGraph;
    using smo::FinalValidator;
    using smo::TaskNode;

#define REQUIRE(expression)                                                                                            \
    do                                                                                                                 \
    {                                                                                                                  \
        if (!(expression))                                                                                             \
        {                                                                                                              \
            std::printf("  line %d: %s\n", __LINE__, #expression);                                                     \
            return false;                                                                                              \
        }                                                                                                              \
    } while (false)

    TaskNode task(std::string id, std::vector<std::string> dependencies = {})
    {
        return {std::move(id), smo::Opcode::CUSTOM, std::move(dependencies), "{}"};
    }

    bool same_graph(const ExecutionGraph& actual, const ExecutionGraph& expected)
    {
        if (actual.graph_id != expected.graph_id || actual.intent_id != expected.intent_id ||
            actual.compiled_at != expected.compiled_at || actual.nodes.size() != expected.nodes.size())
            return false;
        for (size_t index = 0; index < actual.nodes.size(); ++index)
        {
            const auto& a = actual.nodes[index];
            const auto& b = expected.nodes[index];
            if (a.task_id != b.task_id || a.opcode != b.opcode || a.depends_on != b.depends_on ||
                a.parameters_json != b.parameters_json)
                return false;
        }
        return true;
    }

    bool rejected_with(const ExecutionGraph& graph, const FinalValidator::Config& config, uint16_t code)
    {
        auto result = FinalValidator{}.validate(graph, config);
        REQUIRE(!result);
        REQUIRE(result.error().code.category == smo::ErrorCategory::Compiler);
        REQUIRE(result.error().code.code == code);
        return true;
    }

    bool unique_graph_preserves_content()
    {
        ExecutionGraph graph;
        graph.graph_id = "graph-id";
        graph.intent_id = "intent-id";
        graph.compiled_at = 123;
        graph.nodes = {task("only")};
        graph.nodes.front().parameters_json = R"({"message":"unchanged"})";
        auto result = FinalValidator{}.validate(graph, {});
        REQUIRE(result);
        REQUIRE(same_graph(result.value(), graph));
        return true;
    }

    bool out_of_order_diamond_is_valid()
    {
        ExecutionGraph graph;
        graph.nodes = {task("finish", {"left", "right"}), task("right", {"start"}), task("start"),
                       task("left", {"start"})};
        FinalValidator::Config config;
        config.max_depth = 2;
        auto result = FinalValidator{}.validate(graph, config);
        REQUIRE(result);
        REQUIRE(same_graph(result.value(), graph));
        return true;
    }

    bool empty_graph_is_rejected()
    {
        return rejected_with({}, {}, 10);
    }

    bool node_limit_is_preserved()
    {
        ExecutionGraph graph;
        graph.nodes = {task("first"), task("second")};
        FinalValidator::Config config;
        config.max_nodes = 1;
        return rejected_with(graph, config, 11);
    }

    bool cycle_is_rejected()
    {
        ExecutionGraph graph;
        graph.nodes = {task("first", {"second"}), task("second", {"first"})};
        return rejected_with(graph, {}, 12);
    }

    bool depth_limit_is_preserved()
    {
        ExecutionGraph graph;
        graph.nodes = {task("first"), task("second", {"first"}), task("third", {"second"})};
        FinalValidator::Config config;
        config.max_depth = 1;
        return rejected_with(graph, config, 13);
    }

    bool duplicate_ids_are_rejected()
    {
        ExecutionGraph graph;
        graph.nodes = {task("duplicate"), task("other"), task("duplicate")};
        auto result = FinalValidator{}.validate(graph, {});
        REQUIRE(!result);
        REQUIRE(result.error().code.category == smo::ErrorCategory::Compiler);
        REQUIRE(result.error().code.code == 14);
        REQUIRE(result.error().message.find("duplicate") != std::string::npos);
        return true;
    }

    bool duplicate_dependency_vertices_are_rejected()
    {
        ExecutionGraph graph;
        graph.nodes = {task("source"), task("sink", {"source"}), task("source")};
        return rejected_with(graph, {}, 14);
    }

    bool duplicate_ids_are_rejected_without_cycle_check()
    {
        ExecutionGraph graph;
        graph.nodes = {task("duplicate"), task("duplicate")};
        FinalValidator::Config config;
        config.reject_cycles = false;
        return rejected_with(graph, config, 14);
    }

} // namespace

int main()
{
    struct Test
    {
        const char* name;
        bool (*run)();
    };
    const Test tests[] = {
        {"unique graph preserves content", unique_graph_preserves_content},
        {"out-of-order diamond is valid", out_of_order_diamond_is_valid},
        {"empty graph is rejected", empty_graph_is_rejected},
        {"node limit is preserved", node_limit_is_preserved},
        {"cycle is rejected", cycle_is_rejected},
        {"depth limit is preserved", depth_limit_is_preserved},
        {"duplicate IDs are rejected", duplicate_ids_are_rejected},
        {"duplicate dependency vertices are rejected", duplicate_dependency_vertices_are_rejected},
        {"duplicate IDs rejected without cycle check", duplicate_ids_are_rejected_without_cycle_check},
    };
    int failed = 0;
    for (const auto& test : tests)
    {
        std::printf("TEST %s\n", test.name);
        if (test.run())
            std::printf("PASS\n");
        else
        {
            ++failed;
            std::printf("FAIL\n");
        }
    }
    std::printf("FinalValidator: %zu cases, %d failed\n", sizeof(tests) / sizeof(tests[0]), failed);
    return failed == 0 ? 0 : 1;
}
