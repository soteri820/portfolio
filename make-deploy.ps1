# Rebuilds C:\PORTFOLIO\deploy from the working site. Upload the contents of deploy\ as-is.
# The site goes at the root (index.html), with data\ and only the images it actually uses.
$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$out  = Join-Path $root "deploy"
$page = Join-Path $root "sites\01-workbench\index.html"

# Empty the folder rather than delete it, so an open terminal or window inside it doesn't block the rebuild.
if (Test-Path $out) { Get-ChildItem $out -Force | Remove-Item -Recurse -Force }
New-Item -ItemType Directory -Force -Path $out, "$out\data", "$out\assets\img", "$out\assets\models" | Out-Null

# The page, with paths rewritten for the root.
$html = (Get-Content $page -Raw -Encoding UTF8) -replace '\.\./\.\./', ''
[IO.File]::WriteAllText("$out\index.html", $html, (New-Object Text.UTF8Encoding $false))
Copy-Item "$root\data\content.js" "$out\data\"

# Copy only assets the page or content file names.
$text = $html + (Get-Content "$root\data\content.js" -Raw -Encoding UTF8)
$used = [regex]::Matches($text, 'assets/(img|models)/[A-Za-z0-9._-]+') | ForEach-Object { $_.Value } | Sort-Object -Unique
foreach ($f in $used) {
  $src = Join-Path $root $f
  if (-not (Test-Path $src)) { throw "Missing asset: $f" }
  Copy-Item $src (Join-Path $out $f)
}
"Built deploy\ with $($used.Count) assets."
