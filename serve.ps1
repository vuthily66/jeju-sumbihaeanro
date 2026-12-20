# Seongeup Folk Village guide - local static dev server (no Node/Python needed)
# Usage: powershell -ExecutionPolicy Bypass -File serve.ps1 [-Port 8080]
# (Kept ASCII-only so Windows PowerShell 5.1 parses it regardless of file encoding.)
param([int]$Port = 8080)

$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'public'))
$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
  '.js' = 'application/javascript; charset=utf-8'; '.json' = 'application/json; charset=utf-8'
  '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'; '.ico' = 'image/x-icon'; '.woff2' = 'font/woff2'; '.mp4' = 'video/mp4'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $root at http://localhost:$Port/  (Ctrl+C to stop)"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' -or $path.EndsWith('/')) { $path = $path + 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    $res = $ctx.Response
    if ($file.StartsWith($root) -and (Test-Path -LiteralPath $file -PathType Leaf)) {
      $ext = [IO.Path]::GetExtension($file).ToLower()
      if ($mime.ContainsKey($ext)) { $res.ContentType = $mime[$ext] } else { $res.ContentType = 'application/octet-stream' }
      $res.AddHeader('Cache-Control', 'no-store')
      $res.AddHeader('Accept-Ranges', 'bytes')
      $bytes = [IO.File]::ReadAllBytes($file)
      $status = 200
      # Video: answer Range requests in chunks (max 1 MB) so this one-at-a-time server never blocks on a big file
      $range = $ctx.Request.Headers['Range']
      if ($range -and $range -match '^bytes=(\d*)-(\d*)$') {
        $total = $bytes.Length
        if ($matches[1] -eq '') { $start = [Math]::Max(0, $total - [int64]$matches[2]); $end = $total - 1 }
        else { $start = [int64]$matches[1]; if ($matches[2] -eq '') { $end = $total - 1 } else { $end = [int64]$matches[2] } }
        $end = [Math]::Min([Math]::Min($end, $total - 1), $start + 1048575)
        if ($start -lt $total) {
          $len = $end - $start + 1
          $part = New-Object byte[] $len
          [Array]::Copy($bytes, $start, $part, 0, $len)
          $bytes = $part
          $res.StatusCode = 206
          $res.AddHeader('Content-Range', "bytes $start-$end/$total")
          $status = 206
        }
      }
    } else {
      $res.StatusCode = 404
      $res.ContentType = 'text/plain; charset=utf-8'
      $bytes = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
      $status = 404
    }
    try {
      if ($status -eq 206) { $res.ContentLength64 = $bytes.Length } else { $res.SendChunked = $true }
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      Write-Host "$status /$path"
    } catch {
      Write-Host "ERR /$path : $($_.Exception.Message)"
    } finally {
      try { $res.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
