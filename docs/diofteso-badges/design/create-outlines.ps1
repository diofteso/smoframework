Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$outputDirectory = $PSScriptRoot

function Get-Outline([string]$Value, [float]$Size, [bool]$Bold = $false) {
    $family = [System.Drawing.FontFamily]::new('Segoe UI')
    $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $style = if ($Bold) { [int][System.Drawing.FontStyle]::Bold } else { [int][System.Drawing.FontStyle]::Regular }
    $path.AddString($Value, $family, $style, $Size, [System.Drawing.PointF]::new(0,0), [System.Drawing.StringFormat]::GenericTypographic)
    $bounds = $path.GetBounds()
    $capPath = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $capPath.AddString('H', $family, $style, $Size, [System.Drawing.PointF]::new(0,0), [System.Drawing.StringFormat]::GenericTypographic)
    $capBounds = $capPath.GetBounds()
    $matrix = [System.Drawing.Drawing2D.Matrix]::new()
    $matrix.Translate(-$bounds.X, -$bounds.Y)
    $path.Transform($matrix)
    $points = $path.PathPoints
    $types = $path.PathTypes
    $builder = [System.Text.StringBuilder]::new()
    $invariant = [System.Globalization.CultureInfo]::InvariantCulture
    function Position($point) { return $point.X.ToString('0.###', $invariant) + ' ' + $point.Y.ToString('0.###', $invariant) }
    for ($index = 0; $index -lt $points.Length; $index++) {
        $kind = $types[$index] -band 7
        if ($kind -eq 0) { [void]$builder.Append('M' + (Position $points[$index])) }
        elseif ($kind -eq 1) { [void]$builder.Append('L' + (Position $points[$index])) }
        elseif ($kind -eq 3) {
            [void]$builder.Append('C' + (Position $points[$index]) + ' ' + (Position $points[$index+1]) + ' ' + (Position $points[$index+2]))
            $index += 2
        }
        if (($types[$index] -band 128) -ne 0) { [void]$builder.Append('Z') }
    }
    $result = @{ d = $builder.ToString(); width = $bounds.Width; height = $bounds.Height; capCenter = ($capBounds.Y - $bounds.Y + $capBounds.Height / 2) }
    $path.Dispose(); $capPath.Dispose(); $matrix.Dispose(); $family.Dispose()
    return $result
}

$outlines = @{
    protected = Get-Outline 'PROTECTED BY' 10
    secured = Get-Outline 'Secured by' 12
    maintained = Get-Outline 'MAINTAINED BY' 10
    brand = Get-Outline 'DiOfTeSo' 25 $true
    brandSmall = Get-Outline 'DiOfTeSo' 17 $true
    brandSignature = Get-Outline 'DiOfTeSo' 26 $true
    heading = Get-Outline 'DiOfTeSo' 46 $true
    subtitle = Get-Outline 'Trắng tinh tế. Rainbow vừa đủ.' 16
    option1 = Get-Outline '01  PRISM' 12 $true
    option2 = Get-Outline '02  HALO' 12 $true
    option3 = Get-Outline '03  SIGNATURE' 12 $true
    caption1 = Get-Outline 'Viền phổ màu mảnh' 14
    caption2 = Get-Outline 'Gọn cho footer' 14
    caption3 = Get-Outline 'Chữ ký bảo trì' 14
    dimensions1 = Get-Outline '280 × 72 px' 12
    dimensions2 = Get-Outline '280 × 52 px' 12
    dimensions3 = Get-Outline '280 × 80 px' 12
    footer = Get-Outline 'Logo gốc · SVG vector · PNG nền trong suốt' 13
}
$outlines | ConvertTo-Json -Depth 5 -Compress | Set-Content -LiteralPath (Join-Path $outputDirectory 'outlines.json') -Encoding utf8
Copy-Item -LiteralPath 'C:\Users\OS\Downloads\logo-text.svg' -Destination (Join-Path $outputDirectory 'original-logo.svg')
Write-Output 'Created portable vector lettering and copied original logo.'
