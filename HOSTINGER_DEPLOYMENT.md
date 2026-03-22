# Hostinger Deployment Guide for GlobalTechnoCorp

## ✅ Build Complete!
Your production build is ready in the `dist` folder (228.98 kB JS, 40.48 kB CSS).

---

## 🚀 Quick Deployment Steps

### **Option A: Using Hostinger File Manager (Easiest)**

1. **Login to Hostinger Control Panel** (hPanel)
   - Go to: https://hpanel.hostinger.com

2. **Navigate to File Manager**
   - Click on "File Manager" in your hosting control panel
   - Navigate to `public_html` folder (or your domain's root folder)

3. **Upload Your Site**
   - **Delete** any existing files in `public_html` (if this is a new site)
   - Upload **ALL files from the `dist` folder** to `public_html`:
     ```
     dist/
     ├── index.html          → public_html/index.html
     ├── assets/            → public_html/assets/
     │   ├── index-*.css
     │   ├── index-*.js
     │   └── logo-*.jpg
     └── .htaccess          → public_html/.htaccess
     ```

4. **Copy .htaccess file**
   - Copy the `.htaccess` file from the project root to `public_html`
   - This ensures React Router works correctly

5. **Create images folder**
   - In `public_html`, create folder: `images/partners/`
   - Upload your cloud provider images (Azure.png, AWS.png, googlecloud.png)

---

### **Option B: Using FTP (FileZilla)**

1. **Get FTP Credentials**
   - In hPanel, go to "FTP Accounts"
   - Note: Hostname, Username, Password, Port (21)

2. **Connect with FileZilla**
   - Download FileZilla: https://filezilla-project.org/
   - Connect using your FTP credentials

3. **Upload Files**
   - Navigate to `public_html` on remote (right side)
   - Navigate to `dist` folder on local (left side)
   - Drag all files from `dist` to `public_html`
   - Upload `.htaccess` file as well

---

## 📧 Backend Email Server Setup

Your contact form uses **Microsoft Graph API** which needs a Node.js server. Hostinger offers Node.js hosting:

### **Option 1: Use Hostinger Node.js Hosting**

1. **Enable Node.js** in hPanel
   - Go to "Advanced" → "Select PHP version"
   - Switch to "Node.js"

2. **Upload Backend Files**
   - Upload these files to a separate folder (e.g., `api/`):
     - `server.js`
     - `api/send-email.js`
     - `.env`
     - `package.json`

3. **Install Dependencies**
   - Use SSH Terminal in hPanel
   - Run: `npm install`

4. **Start Server**
   - Run: `npm run server`
   - Configure it to run as a daemon/background process

5. **Update API Endpoint**
   - Your site will need to point to: `https://yourdomain.com:3001/api/send-email`
   - Or configure a reverse proxy

### **Option 2: Use External Backend (Recommended)**

Since Hostinger's basic plans might not support long-running Node.js processes well, consider:

- **Vercel** (Free): Deploy backend separately
- **Railway** (Free tier): Host Node.js backend
- **Render** (Free tier): Backend hosting
- **Azure App Service**: Since you're using Microsoft services

**To deploy backend to Vercel (Free):**
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd d:\Projects\gtc

# Deploy
vercel
```

Then update your Contact.tsx to use the Vercel URL instead of `/api/send-email`.

---

## 🔧 Post-Deployment Configuration

### 1. **Update Email API Endpoint** (if using external backend)

In `src/components/sections/Contact.tsx`, change:
```typescript
const response = await fetch('/api/send-email', {
```
To:
```typescript
const response = await fetch('https://your-backend-url.vercel.app/api/send-email', {
```

### 2. **Verify .htaccess is Working**
- Visit: `https://yourdomain.com`
- Click on navigation links
- If you get 404 errors, ensure `.htaccess` is uploaded

### 3. **Test Contact Form**
- Try submitting the contact form
- Check if emails are received at `sales@globaltechnocorp.com`

### 4. **Check Images**
- Verify cloud provider logos load correctly
- Check hero carousel images

---

## 📁 Files to Upload to Hostinger

**From `dist` folder (ALL files):**
- ✅ `index.html`
- ✅ `assets/` (entire folder)

**Additional files:**
- ✅ `.htaccess` (from project root)
- ✅ `images/` folder with Azure.png, AWS.png, googlecloud.png

**DO NOT upload to frontend:**
- ❌ `src/` folder
- ❌ `node_modules/`
- ❌ `.env` (keep this secure, only for backend)
- ❌ Source code files

---

## 🌐 DNS Configuration

If your domain is not pointing to Hostinger yet:

1. **Get Nameservers** from Hostinger
   - Usually: `ns1.dns-parking.com` and `ns2.dns-parking.com`

2. **Update at Domain Registrar**
   - Go to where you bought the domain
   - Update nameservers to Hostinger's

3. **Wait for Propagation**
   - Can take 24-48 hours

---

## ✅ Deployment Checklist

- [ ] Built production files (`npm run build` completed)
- [ ] Logged into Hostinger hPanel
- [ ] Cleared `public_html` folder
- [ ] Uploaded all files from `dist` folder
- [ ] Uploaded `.htaccess` file
- [ ] Created `images/partners/` folder
- [ ] Uploaded cloud provider images
- [ ] Decided on backend hosting solution
- [ ] Tested website navigation
- [ ] Tested contact form
- [ ] Verified all images load
- [ ] Checked mobile responsiveness

---

## 🆘 Troubleshooting

**404 Errors on page refresh?**
→ Upload `.htaccess` file to `public_html`

**Contact form not working?**
→ Backend needs to be deployed separately (see backend setup above)

**Images not loading?**
→ Check image paths and ensure folders exist in `public_html`

**CSS/JS not loading?**
→ Clear browser cache and check file permissions in File Manager

---

## 🎉 You're Ready!

Your frontend is built and ready to deploy. Choose your deployment method above and follow the steps.

**Need help?** 
- Hostinger Support: https://www.hostinger.com/contact
- Check your build files: `dist` folder

---

**Current Build Size:**
- HTML: 0.71 kB
- CSS: 40.48 kB (6.62 kB gzipped)
- JS: 228.98 kB (65.97 kB gzipped)
- Total: ~270 kB (very fast loading!)
