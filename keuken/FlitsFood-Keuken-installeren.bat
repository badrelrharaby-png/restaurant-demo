@echo off
rem FlitsFood Keuken - snelkoppeling installeren (Windows).
rem Maakt op het bureaublad een snelkoppeling "FlitsFood Keuken" die de keuken opent in een eigen venster van
rem Chrome (of Edge) en bonnen zonder afdrukvenster naar de gekozen bonprinter stuurt (--kiosk-printing).
rem Er wordt niets geinstalleerd en niets aan Windows of aan andere programma's (Takeaway, OrderBuddy) veranderd.
title FlitsFood Keuken installeren
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=[IO.File]::ReadAllText('%~f0'); $m='#'+'PS'+'-START'; iex $s.Substring($s.IndexOf($m))"
echo.
pause
exit /b

#PS-START
$ErrorActionPreference = 'Stop'
try {
  Write-Host ''
  Write-Host '  FlitsFood Keuken - snelkoppeling installeren' -ForegroundColor Red
  Write-Host '  ---------------------------------------------'
  Write-Host ''

  $url = 'https://flitsfood.com/keuken/?kassa=1'
  $kandidaten = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
  )
  $browser = $kandidaten | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
  if (-not $browser) { throw 'Geen Google Chrome of Microsoft Edge gevonden. Installeer Chrome en probeer opnieuw.' }
  Write-Host "  Browser: $browser"

  # Printers van deze computer (zonder PDF, XPS, OneNote en fax).
  $printers = @()
  try { $printers = @(Get-Printer | Select-Object -ExpandProperty Name) } catch { $printers = @(Get-CimInstance Win32_Printer | Select-Object -ExpandProperty Name) }
  $printers = @($printers | Where-Object { $_ -notmatch 'PDF|XPS|OneNote|Fax' })
  if ($printers.Count -eq 0) { throw 'Er is geen printer geinstalleerd in Windows. Installeer eerst de bonprinter.' }

  $gok = 0
  for ($i = 0; $i -lt $printers.Count; $i++) {
    if ($printers[$i] -match 'POS|80|58|TM-|Star|Xprinter|Receipt|Bon|Thermal|Epson|Bixolon|Citizen|Rongta|Munbyn|Sunmi|Zjiang|Gprinter') { $gok = $i; break }
  }
  Write-Host ''
  Write-Host '  Welke printer is de bonprinter?'
  for ($i = 0; $i -lt $printers.Count; $i++) { Write-Host ("   {0}. {1}" -f ($i + 1), $printers[$i]) }
  $keuze = Read-Host ("  Typ het nummer en druk Enter (Enter = {0})" -f ($gok + 1))
  if ([string]::IsNullOrWhiteSpace($keuze)) { $nr = $gok } else { $nr = [int]$keuze - 1 }
  if ($nr -lt 0 -or $nr -ge $printers.Count) { throw 'Dat nummer bestaat niet.' }
  $printer = $printers[$nr]
  Write-Host "  Bonprinter: $printer" -ForegroundColor Green

  # Eigen profiel voor het keukenvenster: zo gelden de instellingen alleen hier, niet in je gewone browser.
  $profiel = Join-Path $env:LOCALAPPDATA 'FlitsFood\Keuken'
  $map = Join-Path $profiel 'Default'
  New-Item -ItemType Directory -Force -Path $map | Out-Null
  $exe = Split-Path $browser -Leaf
  $draait = Get-CimInstance Win32_Process -Filter "Name='$exe'" | Where-Object { $_.CommandLine -like "*FlitsFood\Keuken*" }
  if ($draait) { throw 'Het venster FlitsFood Keuken is nog open. Sluit het en start dit bestand opnieuw.' }

  # De gekozen printer als vaste bestemming, zonder marges en zonder kop- en voettekst.
  $app = @{
    version = 2
    recentDestinations = @(@{ id = $printer; origin = 'local'; account = ''; capabilities = ''; displayName = $printer; extensionId = ''; extensionName = '' })
    marginsType = 1
    isHeaderFooterEnabled = $false
    isCssBackgroundEnabled = $true
    scaling = '100'
    scalingType = 0
  } | ConvertTo-Json -Depth 6 -Compress
  $pad = Join-Path $map 'Preferences'
  $prefs = $null
  if (Test-Path $pad) { try { $prefs = Get-Content $pad -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $prefs = $null } }
  if (-not $prefs) { $prefs = New-Object PSObject }
  $printing = New-Object PSObject
  $printing | Add-Member -NotePropertyName print_preview_sticky_settings -NotePropertyValue (New-Object PSObject -Property @{ appState = $app })
  $prefs | Add-Member -NotePropertyName printing -NotePropertyValue $printing -Force
  [IO.File]::WriteAllText($pad, ($prefs | ConvertTo-Json -Depth 30 -Compress), (New-Object Text.UTF8Encoding $false))

  # Snelkoppeling op het bureaublad.
  $argumenten = "--user-data-dir=`"$profiel`" --kiosk-printing --no-first-run --no-default-browser-check --app=$url"
  $shell = New-Object -ComObject WScript.Shell
  $bureaublad = [Environment]::GetFolderPath('Desktop')
  $lnk = Join-Path $bureaublad 'FlitsFood Keuken.lnk'
  $sc = $shell.CreateShortcut($lnk)
  $sc.TargetPath = $browser
  $sc.Arguments = $argumenten
  $sc.WorkingDirectory = Split-Path $browser
  $sc.IconLocation = "$browser,0"
  $sc.Description = 'FlitsFood keuken: bestellingen en bonnen zonder afdrukvenster'
  $sc.Save()
  Write-Host "  Snelkoppeling gemaakt: $lnk" -ForegroundColor Green

  $start = Read-Host '  Ook automatisch starten als de computer opstart? (j/n)'
  if ($start -match '^[jJyY]') {
    Copy-Item $lnk (Join-Path ([Environment]::GetFolderPath('Startup')) 'FlitsFood Keuken.lnk') -Force
    Write-Host '  Start voortaan automatisch.' -ForegroundColor Green
  }

  Write-Host ''
  Write-Host '  Klaar. De keuken opent nu. Log een keer in met je keukencode.'
  Write-Host '  Tip: druk bij Instellingen > Printer op "Testprint" om te controleren.'
  Start-Process -FilePath $browser -ArgumentList $argumenten
} catch {
  Write-Host ''
  Write-Host ("  Er ging iets mis: " + $_.Exception.Message) -ForegroundColor Yellow
}
