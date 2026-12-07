Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

function Outline([string]$Value, [float]$Size, [string]$FamilyName = 'Segoe UI Semibold', [float]$Tracking = 0, [bool]$Bold = $false) {
    $family = [System.Drawing.FontFamily]::new($FamilyName)
    $style = if ($Bold) { [int][System.Drawing.FontStyle]::Bold } else { [int][System.Drawing.FontStyle]::Regular }
    $font = [System.Drawing.Font]::new($family, $Size, [System.Drawing.FontStyle]$style, [System.Drawing.GraphicsUnit]::Pixel)
    $bitmap = [System.Drawing.Bitmap]::new(1,1)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $format = [System.Drawing.StringFormat]::GenericTypographic.Clone()
    $format.FormatFlags = $format.FormatFlags -bor [System.Drawing.StringFormatFlags]::MeasureTrailingSpaces
    $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
    if ($Tracking -gt 0) {
        [float]$cursor = 0
        foreach ($character in $Value.ToCharArray()) {
            $path.AddString([string]$character, $family, $style, $Size, [System.Drawing.PointF]::new($cursor,0), $format)
            $cursor += $graphics.MeasureString([string]$character, $font, [System.Drawing.PointF]::new(0,0), $format).Width + $Tracking
        }
    } else { $path.AddString($Value, $family, $style, $Size, [System.Drawing.PointF]::new(0,0), $format) }
    $bounds = $path.GetBounds()
    $matrix = [System.Drawing.Drawing2D.Matrix]::new()
    $matrix.Translate(-$bounds.X, -$bounds.Y)
    $path.Transform($matrix)
    $points = $path.PathPoints; $types = $path.PathTypes
    $builder = [System.Text.StringBuilder]::new()
    $invariant = [System.Globalization.CultureInfo]::InvariantCulture
    function P($point) { return $point.X.ToString('0.###',$invariant) + ' ' + $point.Y.ToString('0.###',$invariant) }
    for ($i=0; $i -lt $points.Length; $i++) {
        $kind=$types[$i] -band 7
        if ($kind -eq 0) { [void]$builder.Append('M'+(P $points[$i])) }
        elseif ($kind -eq 1) { [void]$builder.Append('L'+(P $points[$i])) }
        elseif ($kind -eq 3) { [void]$builder.Append('C'+(P $points[$i])+' '+(P $points[$i+1])+' '+(P $points[$i+2])); $i+=2 }
        if (($types[$i] -band 128) -ne 0) { [void]$builder.Append('Z') }
    }
    $result=@{d=$builder.ToString();width=$bounds.Width;height=$bounds.Height}
    $path.Dispose();$matrix.Dispose();$graphics.Dispose();$bitmap.Dispose();$font.Dispose();$family.Dispose();$format.Dispose()
    return $result
}
@{
    label=Outline 'PROTECTED BY' 8.3 'Segoe UI Semibold' 1.05
    brand=Outline 'DiOfTeSo' 28 'Segoe UI' 0 $true
    heading=Outline '04 / CHROME' 13 'Segoe UI Semibold' .8
    subheading=Outline 'Một hướng khác: trắng, chrome, ánh màu ở cạnh.' 14 'Segoe UI'
} | ConvertTo-Json -Depth 4 -Compress | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'chrome-outlines.json') -Encoding utf8
Write-Output 'Chrome lettering outlined.'
