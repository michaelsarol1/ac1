Set-Location $PSScriptRoot
Write-Host "Starting Michael Shoes at http://localhost:8080/index.html"
Write-Host "Press Ctrl+C to stop the server."
Start-Process "http://localhost:8080/index.html"
python serve.py
