# Vercel Deployment Troubleshooting Guide
## GlobalTechnoCorp Backend API

---

## 📋 **Quick Reference**

**Production URL:** `https://gtc-seven.vercel.app`
**API Endpoint:** `https://gtc-seven.vercel.app/api/send-email`
**Frontend:** `https://globaltechnocorp.com`

---

## ✅ **Current Working Setup**

### **Environment Variables (All Required)**
```
EMAIL_USER=sales@globaltechnocorp.com
AZURE_TENANT_ID=<your-tenant-id>
AZURE_CLIENT_ID=<your-client-id>
AZURE_CLIENT_SECRET=<your-client-secret>  # Never commit real secrets
```

### **File Structure**
```
gtc/
├── api/
│   └── send-email.js          # Serverless function (ES modules)
├── vercel.json                # Vercel configuration
└── package.json               # Dependencies (type: "module")
```

### **Key Files**

**vercel.json:**
```json
{
  "buildCommand": "echo 'No build needed'",
  "outputDirectory": "api"
}
```

**api/send-email.js:**
- Uses ES modules (`import`/`export default`)
- CORS headers set to `*` (allows all origins)
- Microsoft Graph API with OAuth2
- Rate limiting: 50 emails/hour per address

---

## 🐛 **Common Issues & Solutions**

### **1. CORS Errors**

**Error Message:**
```
Access to fetch at 'https://gtc-seven.vercel.app/api/send-email' from origin 
'https://globaltechnocorp.com' has been blocked by CORS policy
```

**Solution:**
```javascript
// In api/send-email.js - Add these headers
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

// Handle preflight
if (req.method === 'OPTIONS') {
  return res.status(200).end();
}
```

**Deploy:**
```powershell
vercel --prod
```

---

### **2. Environment Variables Not Loading**

**Error Message:**
```
ClientSecretCredential: clientSecret is a required parameter
```

**Symptoms:**
- 500 Internal Server Error
- "Missing Azure credentials"
- Logs show: `hasClientSecret: false`

**Solutions:**

**A. Verify Variables in Vercel Dashboard:**
1. Go to: `https://vercel.com/globaltechnocorps-projects/gtc/settings/environment-variables`
2. Check all 4 variables exist
3. Verify **"Production"** is selected (not Preview/Development)
4. Click eye icon to reveal value and verify it's correct

**B. Redeploy After Adding Variables:**
Environment variables only apply to NEW deployments!
```powershell
# Method 1: Redeploy via CLI
vercel --prod

# Method 2: Via Dashboard
Go to Deployments → Click "..." → Redeploy
```

**C. Check Variable Names (Case-Sensitive):**
```
❌ azure_client_secret
❌ AzureClientSecret
✅ AZURE_CLIENT_SECRET
```

---

### **3. Module Import Errors**

**Error Message:**
```
ReferenceError: require is not defined in ES module scope
```

**Solution:**
Your `package.json` has `"type": "module"`, so use ES modules:

```javascript
// ❌ Wrong (CommonJS)
const { Client } = require('@microsoft/microsoft-graph-client');
module.exports = async function handler(req, res) { }

// ✅ Correct (ES Modules)
import { Client } from '@microsoft/microsoft-graph-client';
export default async function handler(req, res) { }
```

**Deploy:**
```powershell
vercel --prod
```

---

### **4. Function Timeout**

**Error Message:**
```
Task timed out after 10.00 seconds
```

**Solution:**
Add timeout configuration in `vercel.json`:

```json
{
  "functions": {
    "api/send-email.js": {
      "maxDuration": 30
    }
  }
}
```

**Note:** Free tier has 10s limit, Pro has up to 60s.

---

### **5. Build Failures**

**Error Message:**
```
Error: Command "npm run build" exited with 1
```

**Solution:**
Vercel tries to build frontend. Override with:

```json
{
  "buildCommand": "echo 'No build needed'",
  "outputDirectory": "api"
}
```

Or create `.vercelignore`:
```
node_modules
dist
src
public
.env
*.md
.git
```

---

### **6. Wrong API URL in Frontend**

**Symptom:**
- Network error: ERR_NAME_NOT_RESOLVED
- 404 Not Found

**Check Contact.tsx:**
```typescript
// ❌ Wrong
const response = await fetch('/api/send-email', {

// ✅ Correct
const response = await fetch('https://gtc-seven.vercel.app/api/send-email', {
```

**After fixing, rebuild frontend:**
```powershell
npm run build
# Upload new dist/ files to Hostinger
```

---

### **7. Rate Limiting Issues**

**Error Message:**
```
Rate limit exceeded. Please try again later.
```

**Solution:**
Current limit: 50 emails/hour per email address

**Increase limit in api/send-email.js:**
```javascript
const MAX_EMAILS_PER_HOUR = 100; // Change from 50
```

**Or implement Redis-based rate limiting** for production.

---

## 🔍 **Debugging Steps**

### **Step 1: Check Vercel Logs**
```
Dashboard → Logs → Filter by "Error"
```

**Common log patterns:**
- `hasClientSecret: false` → Missing env variable
- `require is not defined` → Module format mismatch
- `CORS` → Headers issue

### **Step 2: Test API Directly**
```powershell
# Test with curl (PowerShell)
$body = @{
    name = "Test User"
    email = "test@example.com"
    message = "Test message"
} | ConvertTo-Json

Invoke-WebRequest -Uri "https://gtc-seven.vercel.app/api/send-email" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

### **Step 3: Check Browser Console**
```
F12 → Console → Look for red errors
```

**Network Tab:**
```
Network → send-email → Preview tab
```
Shows actual error response from backend.

### **Step 4: Verify Environment Variables**
Add this temporarily to api/send-email.js:
```javascript
export default async function handler(req, res) {
  // Temporary debug
  console.log('Env check:', {
    hasTenantId: !!process.env.AZURE_TENANT_ID,
    hasClientId: !!process.env.AZURE_CLIENT_ID,
    hasClientSecret: !!process.env.AZURE_CLIENT_SECRET,
  });
  // ... rest of code
}
```

**Check logs** after deployment.

---

## 🚀 **Deployment Checklist**

Before deploying:

- [ ] All 4 environment variables added to Vercel
- [ ] Environment variables set to "Production"
- [ ] `api/send-email.js` uses ES modules (import/export)
- [ ] CORS headers present in handler
- [ ] Frontend Contact.tsx points to correct Vercel URL
- [ ] `vercel.json` configured (buildCommand override)
- [ ] No `.env` file uploaded (keep it local only)

**Deploy:**
```powershell
cd d:\Projects\gtc
vercel --prod
```

**Wait for:**
```
✅  Production: https://gtc-xxx.vercel.app
🔗  Aliased: https://gtc-seven.vercel.app
```

---

## 🔒 **Security Best Practices**

### **1. Environment Variables**
- ✅ Always mark AZURE_CLIENT_SECRET as "Sensitive"
- ✅ Never commit `.env` to Git
- ✅ Use different credentials for dev/prod
- ✅ Rotate secrets every 90 days

### **2. Rate Limiting**
Current: 50 emails/hour per address

**For Production:**
- Implement Redis-based rate limiting
- Use Vercel KV or Upstash
- Add IP-based limits

### **3. Input Validation**
Already implemented:
- Email format validation
- Required field checks
- Message length limits

**Consider adding:**
- Phone number validation
- Sanitize HTML in messages
- CAPTCHA for spam prevention

### **4. CORS**
Current: `Access-Control-Allow-Origin: *`

**For Production:**
```javascript
// Whitelist specific domains
const allowedOrigins = [
  'https://globaltechnocorp.com',
  'https://www.globaltechnocorp.com'
];

const origin = req.headers.origin;
if (allowedOrigins.includes(origin)) {
  res.setHeader('Access-Control-Allow-Origin', origin);
}
```

---

## 📊 **Monitoring**

### **Check Function Health**
```powershell
# Health check endpoint (add this)
Invoke-WebRequest -Uri "https://gtc-seven.vercel.app/api/health"
```

**Add to api/send-email.js:**
```javascript
// Simple health check
if (req.url === '/api/health') {
  return res.status(200).json({ status: 'ok' });
}
```

### **Monitor Logs**
```
Vercel Dashboard → Logs → Set up alerts for:
- 500 errors
- High response times
- Rate limit hits
```

### **Usage Metrics**
```
Vercel Dashboard → Analytics
- Function invocations
- Execution time
- Error rate
```

---

## 🆘 **Emergency Rollback**

**If deployment breaks:**

### **Method 1: Rollback via Dashboard**
```
Deployments → Previous deployment → "..." → Promote to Production
```

### **Method 2: Redeploy Previous Version**
```powershell
# Find deployment ID
vercel ls

# Promote specific deployment
vercel promote <deployment-url> --prod
```

### **Method 3: Quick Fix Deploy**
```powershell
# Revert changes locally
git checkout HEAD~1 api/send-email.js

# Deploy
vercel --prod
```

---

## 📝 **Useful Commands**

### **Deployment**
```powershell
# Deploy to production
vercel --prod

# Deploy with force rebuild
vercel --prod --force

# View deployment list
vercel ls

# View logs
vercel logs
```

### **Environment Variables**
```powershell
# Add variable (interactive)
vercel env add VARIABLE_NAME

# Pull env vars to local
vercel env pull

# Remove variable
vercel env rm VARIABLE_NAME
```

### **Project Management**
```powershell
# Link project
vercel link

# Remove project
vercel remove

# Open dashboard
vercel open
```

---

## 🔗 **Important Links**

- **Vercel Dashboard:** https://vercel.com/globaltechnocorps-projects/gtc
- **Environment Variables:** https://vercel.com/globaltechnocorps-projects/gtc/settings/environment-variables
- **Logs:** https://vercel.com/globaltechnocorps-projects/gtc/logs
- **Deployments:** https://vercel.com/globaltechnocorps-projects/gtc/deployments
- **Vercel Docs:** https://vercel.com/docs
- **Serverless Functions:** https://vercel.com/docs/functions

---

## ✅ **Current Status**

**✅ Working:** Contact form sending emails successfully
**✅ Configured:** All environment variables in place
**✅ Secured:** Client secret marked as sensitive
**✅ CORS:** Fixed and allowing all origins
**✅ Modules:** ES modules format correct
**✅ Rate Limiting:** 50 emails/hour active

---

## 📞 **Need Help?**

1. **Check Logs First:** Vercel Dashboard → Logs
2. **Test API Directly:** Use curl/Postman to isolate frontend vs backend
3. **Verify Env Vars:** Are all 4 present and set to Production?
4. **Check This Guide:** Most issues covered above
5. **Vercel Support:** https://vercel.com/support

---

**Last Updated:** December 17, 2025
**Backend URL:** https://gtc-seven.vercel.app
**Status:** ✅ Operational
