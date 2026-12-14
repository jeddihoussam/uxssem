$folder = Join-Path $PSScriptRoot "images"
$files = Get-ChildItem $folder -File | Where-Object { $_.Extension -match '\.(jpe?g|png|webp)$' } | Sort-Object Name

$lines = @()
foreach ($f in $files) {
  $name = $f.BaseName
  if ($name -match '^([^-_ ]+)[-_]') { $cat = $Matches[1].ToLower() } else { $cat = "more" }
  $title = ($name -replace '[-_]', ' ')
  $lines += '  { file: "' + $f.Name + '", cat: "' + $cat + '", title: "' + $title + '" },'
}
$out = "const photos = [`n" + ($lines -join "`n") + "`n];"
Set-Content -Path (Join-Path $PSScriptRoot "photos.js") -Value $out -Encoding UTF8
Write-Host "Done! $($files.Count) photos added."
