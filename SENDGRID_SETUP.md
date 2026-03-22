# Office 365 Email Setup Instructions

## Step 1: Enable SMTP Authentication in Office 365

1. Sign in to your Office 365 admin center
2. Go to Users → Active users
3. Select the user account you want to use
4. Go to Mail → Manage email apps
5. Ensure "Authenticated SMTP" is enabled

## Step 2: Create App Password (Recommended for Security)

**If you have Multi-Factor Authentication (MFA) enabled:**
1. Go to https://account.microsoft.com/security
2. Select "Advanced security options"
3. Under "App passwords", select "Create a new app password"
4. Copy the generated password (you'll only see it once!)

**If you don't have MFA:**
- You can use your regular Office 365 password, but enabling MFA + app password is more secure

## Step 3: Configure Email Settings

1. Open the `.env` file in the root directory
2. Update with your Office 365 credentials:
   ```
   EMAIL_USER=your-email@globaltechnocorp.com
   EMAIL_PASSWORD=your-app-password-or-regular-password
   ```

## Step 4: Install Dependencies

```powershell
npm install
```

## Step 5: Run Both Servers

```powershell
npm run dev:all
```

This will start:
- Vite dev server on http://localhost:5173 (frontend)
- Express API server on http://localhost:3001 (backend)

## How It Works

1. User fills out contact form on your website
2. Form submits to `/api/send-email` endpoint
3. Express server processes the request using Nodemailer
4. Office 365 SMTP sends two emails:
   - **To you:** Full contact details and message at touch@globaltechnocorp.com
   - **To customer:** Auto-reply confirmation

## Features Included

✅ No third-party service required
✅ Uses your own Office 365 account
✅ Professional email templates with your branding
✅ Auto-reply to customers
✅ All contact details captured
✅ Error handling and validation
✅ CORS configured for security
✅ Secure password storage in environment variables

## Testing

1. Fill out the contact form on your website
2. Check your inbox at `touch@globaltechnocorp.com`
3. Customer should receive auto-reply

## Troubleshooting

**Emails not sending?**
- Verify SMTP authentication is enabled in Office 365
- Check your credentials are correct in `.env`
- If using MFA, make sure you're using an app password (not regular password)
- Check console for error messages
- Verify `smtp.office365.com` port 587 is not blocked by firewall

**Authentication errors?**
- Use app password instead of regular password if MFA is enabled
- Ensure "Authenticated SMTP" is enabled for the account
- Try disabling antivirus/firewall temporarily to test

**API not connecting?**
- Make sure both servers are running (`npm run dev:all`)
- Check port 3001 is not in use
- Verify proxy settings in `vite.config.ts`

## Security Best Practices

✅ Always use app passwords instead of regular passwords
✅ Never commit `.env` file to version control
✅ Enable Multi-Factor Authentication (MFA) on Office 365
✅ Regularly rotate app passwords
✅ Use environment variables for all sensitive data

## Production Deployment

For production:
1. Deploy the Express API server to your hosting (Azure, AWS, etc.)
2. Update frontend to point to production API URL
3. Set environment variables on production server
4. Consider using Azure App Service for seamless Office 365 integration
