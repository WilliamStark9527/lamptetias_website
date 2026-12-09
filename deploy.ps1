# ============================================================
# 一键打包部署脚本（Windows PowerShell）
# 排除 .vscode / node_modules / .git / 缓存图片 等无关文件
# ============================================================

$source = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist   = Join-Path $source "_deploy"
$zip    = Join-Path $source "website-deploy.zip"

# 清理上次残留
if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }
if (Test-Path $zip)  { Remove-Item -Force $zip }

# 创建目录结构
New-Item -ItemType Directory -Force -Path $dist | Out-Null

# 复制需要的文件
$includes = @("*.html", "css", "js", "images", "fonts", "nginx-website.conf")
foreach ($item in $includes) {
    $srcPath = Join-Path $source $item
    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination $dist -Recurse -Force
        Write-Host "  [OK]  已复制 $item"
    }
}

# 打包成 zip
Compress-Archive -Path (Join-Path $dist "*") -DestinationPath $zip -CompressionLevel Optimal

# 清理临时目录
Remove-Item -Recurse -Force $dist

$size = [math]::Round((Get-Item $zip).Length / 1MB, 2)
Write-Host ""
Write-Host "✅ 打包完成：$zip"
Write-Host "📦 大小：$size MB"
Write-Host ""
Write-Host "下一步：远程桌面拖进服务器，解压到 Nginx 站点目录即可。"
