# Simple Vercel Deploy - Just answers the prompts automatically
Write-Host "🚀 Deploying to Vercel with environment variables..." -ForegroundColor Cyan
Write-Host ""

# Create .vercelignore to avoid uploading unnecessary files
@"
node_modules
dist
.env
src
public
*.md
.git
"@ | Out-File -FilePath ".vercelignore" -Encoding UTF8

# Deploy with environment variables inline
$env:EMAIL_USER = "sales@globaltechnocorp.com"
$env:AZURE_TENANT_ID = $Env:AZURE_TENANT_ID    # Set in your environment or .env file
$env:AZURE_CLIENT_ID = $Env:AZURE_CLIENT_ID
$env:AZURE_CLIENT_SECRET = $Env:AZURE_CLIENT_SECRET  # NEVER hardcode secrets here

Write-Host "⚠️  Answer the prompts:" -ForegroundColor Yellow
Write-Host "  1. Set up and deploy? YES (press y)" -ForegroundColor White
Write-Host "  2. Which scope? globaltechnocorp's projects (press Enter)" -ForegroundColor White
Write-Host "  3. Link to existing? NO (press n)" -ForegroundColor White
Write-Host "  4. Project name? gtc-backend (or press Enter)" -ForegroundColor White
Write-Host "  5. Directory? ./ (press Enter)" -ForegroundColor White
Write-Host "  6. Override settings? NO (press n)" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to start deployment..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Start deployment
vercel --prod

Write-Host ""
Write-Host "Deployment started!" -ForegroundColor Green
Write-Host "After deployment completes, copy the Production URL" -ForegroundColor Cyan
