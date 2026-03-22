# Vercel Deployment Script for GTC Backend
# This script deploys the backend with all environment variables

Write-Host "🚀 Starting Vercel Deployment..." -ForegroundColor Cyan

# Read environment variables from .env file
$envVars = @{
    "EMAIL_USER" = "sales@globaltechnocorp.com"
    "AZURE_TENANT_ID" = $Env:AZURE_TENANT_ID        # Load from environment
    "AZURE_CLIENT_ID" = $Env:AZURE_CLIENT_ID
    "AZURE_CLIENT_SECRET" = $Env:AZURE_CLIENT_SECRET  # NEVER hardcode secrets
}

Write-Host "📝 Environment variables loaded" -ForegroundColor Green

# Deploy to Vercel
Write-Host "`n🔨 Deploying to Vercel..." -ForegroundColor Cyan
Write-Host "⚠️  When prompted:" -ForegroundColor Yellow
Write-Host "  - Select 'globaltechnocorp's projects'" -ForegroundColor Yellow
Write-Host "  - Project name: gtc-backend (or press Enter)" -ForegroundColor Yellow
Write-Host "  - Framework: Other (or press Enter)" -ForegroundColor Yellow
Write-Host "  - Don't modify settings (press Enter)" -ForegroundColor Yellow
Write-Host ""

# Initial deployment
vercel --yes

# Get the project name from .vercel/project.json
$projectJson = Get-Content ".vercel\project.json" | ConvertFrom-Json
$projectName = $projectJson.name

Write-Host "`n✅ Project created: $projectName" -ForegroundColor Green

# Add environment variables
Write-Host "`n🔐 Adding environment variables..." -ForegroundColor Cyan

foreach ($key in $envVars.Keys) {
    $value = $envVars[$key]
    Write-Host "  Adding $key..." -ForegroundColor Gray
    
    # Create a temp file with the value
    $value | Out-File -FilePath "temp_env.txt" -NoNewline -Encoding ASCII
    
    # Add environment variable using the file
    Get-Content "temp_env.txt" | vercel env add $key production --yes 2>&1 | Out-Null
    
    Remove-Item "temp_env.txt" -ErrorAction SilentlyContinue
}

Write-Host "✅ Environment variables added" -ForegroundColor Green

# Deploy to production
Write-Host "`n🚀 Deploying to production..." -ForegroundColor Cyan
$deployment = vercel --prod --yes

Write-Host "`n🎉 Deployment Complete!" -ForegroundColor Green
Write-Host "📍 Your API URL: $deployment" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Copy the URL above" -ForegroundColor White
Write-Host "2. Update Contact.tsx to use this URL" -ForegroundColor White
Write-Host "3. Rebuild and upload to Hostinger" -ForegroundColor White
Write-Host ""
