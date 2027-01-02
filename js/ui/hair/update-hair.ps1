$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$files = @(Get-ChildItem -Filter *.glb | Sort-Object Name | ForEach-Object { $_.Name })
# manifest.json for hosting
ConvertTo-Json @($files) | Set-Content -Encoding ascii manifest.json
# hair-list.js for local file:// launch
$list = ($files | ForEach-Object { '"' + $_ + '"' }) -join ','
"window.RifHairFiles=[$list];" | Set-Content -Encoding ascii hair-list.js
# data/<name>.js with base64 model for local file:// launch
New-Item -ItemType Directory -Force data | Out-Null
foreach ($f in $files) {
  $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $PSScriptRoot $f)))
  $out = Join-Path $PSScriptRoot ('data\' + [IO.Path]::GetFileNameWithoutExtension($f) + '.js')
  "window.RifHairData=window.RifHairData||{};window.RifHairData[`"$f`"]=`"$b64`";" | Set-Content -Encoding ascii $out
}
Write-Host ("Done: " + $files.Count + " hairstyles")
