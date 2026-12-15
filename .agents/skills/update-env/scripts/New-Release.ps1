#Requires -Version 5.1
[CmdletBinding()]
param([string]$OfflineNpmCache)

$ErrorActionPreference = 'Stop'
$workspace = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..\..\..\..')).Path
$apiProject = 'backend/PersonalTool.Api'
$releaseRoot = $workspace
foreach ($directoryName in @('.local', 'ops-001')) {
    $releaseRoot = Join-Path $releaseRoot $directoryName
    if (-not (Test-Path -LiteralPath $releaseRoot)) {
        [void][System.IO.Directory]::CreateDirectory($releaseRoot)
    }
    $directory = Get-Item -LiteralPath $releaseRoot -Force
    if (-not $directory.PSIsContainer -or ($directory.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw "Release directory must be a regular directory: $releaseRoot"
    }
}

Push-Location -LiteralPath $workspace
try {
    $lockPath = Join-Path $releaseRoot 'build.lock'
    $buildLock = [IO.File]::Open($lockPath, 'OpenOrCreate', 'ReadWrite', 'None')
    try {
        $source = @('Git metadata unavailable. Package source is the current workspace.')
        if (Test-Path -LiteralPath '.git' -PathType Any) {
            $head = & git rev-parse --verify --quiet HEAD
            if ($LASTEXITCODE -ne 0) { $head = '(no commit)' }
            $changes = & git status --short --untracked-files=all
            if ($LASTEXITCODE -ne 0) { throw 'Could not inspect Git status.' }
            $source = @("Git HEAD: $head", 'Git status:')
            $source += if ($changes) { $changes } else { '(clean)' }
        }
        $source | Write-Host

        $installArgs = @('--prefix', 'frontend', 'ci')
        if ($OfflineNpmCache) {
            $cachePath = (Resolve-Path -LiteralPath $OfflineNpmCache).Path
            $installArgs += @('--offline', '--no-audit', '--no-fund', '--cache', $cachePath)
        }
        & npm.cmd @installArgs
        if ($LASTEXITCODE -ne 0) { throw "npm ci failed with exit code $LASTEXITCODE." }
        & npm.cmd --prefix frontend run build
        if ($LASTEXITCODE -ne 0) { throw "Frontend build failed with exit code $LASTEXITCODE." }

        $releaseId = '{0}-{1}' -f [DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss'), [Guid]::NewGuid().ToString('N')
        $releasePath = Join-Path $releaseRoot $releaseId
        $publishPath = Join-Path $releasePath 'publish'
        & dotnet publish $apiProject -c Release -o $publishPath
        if ($LASTEXITCODE -ne 0) { throw "dotnet publish failed with exit code $LASTEXITCODE." }

        foreach ($relativePath in @('PersonalTool.Api.dll', 'web.config', 'wwwroot/index.html')) {
            if (-not (Test-Path -LiteralPath (Join-Path $publishPath $relativePath) -PathType Leaf)) {
                throw "Package is missing $relativePath."
            }
        }
        Set-Content -LiteralPath (Join-Path $releasePath 'source.txt') -Value $source -Encoding UTF8
        Write-Host "Package ready: $publishPath"
    }
    finally {
        $buildLock.Dispose()
    }
}
finally {
    Pop-Location
}
