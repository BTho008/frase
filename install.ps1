# Installs or updates Frase on Windows (no administrator rights needed):
#   irm https://raw.githubusercontent.com/BTho008/frase/main/install.ps1 | iex
# ASCII only on purpose: Windows PowerShell 5.1 misreads UTF-8 files without BOM.
& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $repo = 'BTho008/frase'
  $dir = Join-Path ([IO.Path]::GetTempPath()) ('frase-' + [Guid]::NewGuid())
  New-Item -ItemType Directory -Path $dir | Out-Null
  try {
    $exe = Join-Path $dir 'Frase-Windows.exe'
    if ($env:FRASE_FIL) { Copy-Item $env:FRASE_FIL $exe }   # used by the automated test
    else {
      $base = "https://github.com/$repo/releases/latest/download"
      Write-Host 'Laster ned Frase (ca. 120 MB) ...'
      Invoke-WebRequest "$base/Frase-Windows.exe" -OutFile $exe -UseBasicParsing
      $sums = Join-Path $dir 'SHA256SUMS.txt'
      Invoke-WebRequest "$base/SHA256SUMS.txt" -OutFile $sums -UseBasicParsing
      $want = (Get-Content $sums | Where-Object { $_ -match 'Frase-Windows\.exe$' }) -split '\s+' | Select-Object -First 1
      if (-not $want -or (Get-FileHash $exe -Algorithm SHA256).Hash -ne $want) { throw 'Nedlastingen ble skadet (feil sjekksum). Kjor kommandoen igjen.' }
    }
    Write-Host 'Installerer ...'
    $p = Start-Process $exe -ArgumentList '/S' -Wait -PassThru
    if ($p.ExitCode -ne 0) { throw "Installasjonen feilet (kode $($p.ExitCode))." }
    $app = Join-Path $env:LOCALAPPDATA 'Programs\Frase\Frase.exe'
    if (-not (Test-Path $app)) { throw "Fant ikke $app etter installasjonen." }
    Write-Host 'Ferdig! Frase ligger i Start-menyen.'
    if (-not $env:FRASE_FIL) { Start-Process $app }
  } finally { Remove-Item $dir -Recurse -Force -ErrorAction SilentlyContinue }
}
