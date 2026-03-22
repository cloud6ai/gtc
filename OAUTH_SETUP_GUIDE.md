# Microsoft Graph API OAuth2 Setup Guide

## Why This is More Secure 🔒

✅ **No passwords stored** - Only OAuth tokens
✅ **Limited permissions** - Only "send email" permission
✅ **Instant revocation** - Disable from Azure portal anytime
✅ **Audit logs** - Track all email activity
✅ **Rate limiting** - Max 50 emails per hour per sender
✅ **Enterprise-grade** - What Microsoft recommends

---

## Step 1: Register Application in Azure AD

### 1.1 Go to Azure Portal
- Visit: https://portal.azure.com
- Sign in with your admin account

### 1.2 Navigate to Azure Active Directory
- Click **"Azure Active Directory"** (left sidebar)
- Or search for "Azure Active Directory" in top search bar

### 1.3 Register New Application
1. Click **"App registrations"** (left menu)
2. Click **"+ New registration"**
3. Fill in:
   - **Name:** `GlobalTechnoCorp Contact Form`
   - **Supported account types:** `Accounts in this organizational directory only`
   - **Redirect URI:** Leave blank (not needed for backend)
4. Click **"Register"**

### 1.4 Note Your IDs
After registration, you'll see:
- **Application (client) ID** - Copy this! (looks like: `12345678-1234-1234-1234-123456789abc`)
- **Directory (tenant) ID** - Copy this! (looks like: `87654321-4321-4321-4321-cba987654321`)

---

## Step 2: Create Client Secret

### 2.1 Go to Certificates & Secrets
1. In your app, click **"Certificates & secrets"** (left menu)
2. Click **"+ New client secret"**
3. Add description: `Contact Form Secret`
4. Expires: Choose **"24 months"** (or your preference)
5. Click **"Add"**

### 2.2 Copy the Secret
⚠️ **IMPORTANT:** Copy the **Value** immediately! You'll only see it once!
- Secret looks like: `abc~DEF123ghi456JKL789mno~012PQR345`

---

## Step 3: Configure API Permissions

### 3.1 Add Permissions
1. Click **"API permissions"** (left menu)
2. Click **"+ Add a permission"**
3. Select **"Microsoft Graph"**
4. Choose **"Application permissions"** (NOT Delegated)
5. Search and select:
   - ✅ **Mail.Send** - Allows sending emails
6. Click **"Add permissions"**

### 3.2 Grant Admin Consent
⚠️ **Required Step:**
1. Click **"Grant admin consent for [Your Organization]"**
2. Click **"Yes"** to confirm
3. Status should show **green checkmarks** ✅

---

## Step 4: Configure Application

### 4.1 Update .env File
Open `d:\Projects\gtc\.env` and fill in:

```env
# Microsoft Graph API OAuth2 Configuration
EMAIL_USER=sales@globaltechnocorp.com
AZURE_TENANT_ID=your-tenant-id-here          # From Step 1.4
AZURE_CLIENT_ID=your-client-id-here          # From Step 1.4
AZURE_CLIENT_SECRET=your-client-secret-here  # From Step 2.2
```

**Example (with fake values):**
```env
EMAIL_USER=sales@globaltechnocorp.com
AZURE_TENANT_ID=87654321-4321-4321-4321-cba987654321
AZURE_CLIENT_ID=12345678-1234-1234-1234-123456789abc
AZURE_CLIENT_SECRET=abc~DEF123ghi456JKL789mno~012PQR345
```

---

## Step 5: Install Dependencies and Test

### 5.1 Install Required Packages
```powershell
npm install
```

### 5.2 Start Both Servers
```powershell
npm run dev:all
```

This starts:
- Frontend: http://localhost:5173
- API Server: http://localhost:3001

### 5.3 Test Contact Form
1. Open http://localhost:5173 in browser
2. Fill out contact form
3. Submit
4. Check `sales@globaltechnocorp.com` inbox
5. Check customer email for auto-reply

---

## Security Features Included ✅

### Rate Limiting
- Max 50 emails per hour per email address
- Prevents spam attacks
- Automatic cleanup of old entries

### OAuth2 Token Security
- No passwords stored anywhere
- Tokens expire and refresh automatically
- Can be revoked instantly from Azure portal

### Monitoring
- All emails logged with timestamp
- Easy to track in console
- Can integrate with logging service

### Audit Trail
- Azure AD shows all API calls
- Track when and from where emails sent
- Compliance-ready

---

## How to Revoke Access (If Compromised)

### Instant Disable:
1. Go to Azure Portal → Azure AD
2. Click "App registrations"
3. Find "GlobalTechnoCorp Contact Form"
4. Click "Delete"
   
**Result:** All access immediately revoked, no more emails can be sent!

### Rotate Secret:
1. Go to "Certificates & secrets"
2. Delete old secret
3. Create new secret
4. Update `.env` file
5. Restart server

---

## Troubleshooting

### Error: "Insufficient privileges"
- Make sure you granted **admin consent** (Step 3.2)
- Wait 5 minutes for permissions to propagate

### Error: "Invalid client secret"
- Check secret in `.env` matches Azure
- Secret might have expired, create new one
- No extra spaces in `.env` file

### Error: "Tenant not found"
- Verify Tenant ID is correct
- Make sure you're using the right Azure account

### Emails not sending?
- Check all 4 values in `.env` are correct
- Verify `sales@globaltechnocorp.com` exists
- Check API server is running on port 3001
- Look at console logs for detailed errors

---

## Production Deployment Checklist

Before going live:

- [ ] All Azure credentials stored in production environment variables
- [ ] `.env` file added to `.gitignore` (never commit secrets!)
- [ ] Rate limiting configured appropriately
- [ ] Monitoring/logging set up
- [ ] Test emails from production environment
- [ ] Set up alerts for API failures
- [ ] Document secret rotation schedule
- [ ] Configure backup email method

---

## Need Help?

**Common Issues:**
- Permission errors → Check admin consent granted
- 401/403 errors → Verify client secret and IDs
- Connection errors → Check firewall/network settings

**Azure Documentation:**
- https://docs.microsoft.com/en-us/graph/auth-v2-service
- https://docs.microsoft.com/en-us/graph/api/user-sendmail

---

## Summary of What We Did

1. ✅ Removed password-based authentication
2. ✅ Implemented OAuth2 with Microsoft Graph API
3. ✅ Added rate limiting (50 emails/hour)
4. ✅ Added monitoring and logging
5. ✅ Configured proper permissions (Mail.Send only)
6. ✅ Made system easily revocable

**You're now using enterprise-grade security! 🎉**
