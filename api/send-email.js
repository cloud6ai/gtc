import { Client } from '@microsoft/microsoft-graph-client';
import { ClientSecretCredential } from '@azure/identity';

// Rate limiting (simple in-memory counter)
const emailCounts = new Map();
const MAX_EMAILS_PER_HOUR = 50;

function checkRateLimit(email) {
  const now = Date.now();
  const hourAgo = now - 3600000;
  
  // Clean old entries
  for (const [key, value] of emailCounts.entries()) {
    if (value.timestamp < hourAgo) {
      emailCounts.delete(key);
    }
  }
  
  // Check current email
  const emailData = emailCounts.get(email) || { count: 0, timestamp: now };
  if (emailData.count >= MAX_EMAILS_PER_HOUR) {
    return false;
  }
  
  emailCounts.set(email, { count: emailData.count + 1, timestamp: now });
  return true;
}

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, company, phone, service, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check environment variables
    const tenantId = process.env.AZURE_TENANT_ID;
    const clientId = process.env.AZURE_CLIENT_ID;
    const clientSecret = process.env.AZURE_CLIENT_SECRET;

    console.log('Environment check:', {
      hasTenantId: !!tenantId,
      hasClientId: !!clientId,
      hasClientSecret: !!clientSecret
    });

    if (!tenantId || !clientId || !clientSecret) {
      return res.status(500).json({ 
        error: 'Server configuration error',
        details: 'Missing Azure credentials'
      });
    }

    // Rate limiting check
    if (!checkRateLimit(email)) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded. Please try again later.' 
      });
    }

    // Initialize Microsoft Graph client with OAuth2
    const credential = new ClientSecretCredential(
      tenantId,
      clientId,
      clientSecret
    );

    const client = Client.initWithMiddleware({
      authProvider: {
        getAccessToken: async () => {
          const token = await credential.getToken('https://graph.microsoft.com/.default');
          return token.token;
        }
      }
    });

    // Prepare email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Contact Form Submission</h2>
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company || 'Not provided'}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Service Interest:</strong> ${service}</p>
        </div>
        <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #2563eb; margin: 20px 0;">
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: 1px solid #e5e7eb; margin: 20px 0;">
        <p style="color: #6b7280; font-size: 12px;">
          This email was sent from the GlobalTechnoCorp contact form.
        </p>
      </div>
    `;

    // Send email to your business address using Microsoft Graph API
    const notificationEmail = {
      message: {
        subject: `New Contact Form: ${name} - ${service}`,
        body: {
          contentType: 'HTML',
          content: emailContent
        },
        toRecipients: [
          {
            emailAddress: {
              address: 'sales@globaltechnocorp.com'
            }
          }
        ],
        replyTo: [
          {
            emailAddress: {
              address: email
            }
          }
        ]
      },
      saveToSentItems: 'true'
    };

    await client
      .api(`/users/${process.env.EMAIL_USER}/sendMail`)
      .post(notificationEmail);

    // Send auto-reply to customer
    const autoReplyContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Thank You for Reaching Out!</h2>
          <p>Dear ${name},</p>
          <p>Thank you for contacting GlobalTechnoCorp. We have received your message and our team will review it shortly.</p>
          <p>We typically respond within 24 hours during business days.</p>
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p>Best regards,<br>
          <strong>GlobalTechnoCorp Team</strong></p>
          <hr style="border: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280; font-size: 12px;">
            If you need immediate assistance, please call us or email touch@globaltechnocorp.com
          </p>
        </div>
      `;

    const autoReplyEmail = {
      message: {
        subject: 'Thank you for contacting GlobalTechnoCorp',
        body: {
          contentType: 'HTML',
          content: autoReplyContent
        },
        toRecipients: [
          {
            emailAddress: {
              address: email
            }
          }
        ]
      },
      saveToSentItems: 'true'
    };

    await client
      .api(`/users/${process.env.EMAIL_USER}/sendMail`)
      .post(autoReplyEmail);

    // Log successful email send (for monitoring)
    console.log(`✅ Email sent successfully to ${email} at ${new Date().toISOString()}`);

    return res.status(200).json({ 
      success: true, 
      message: 'Email sent successfully' 
    });

  } catch (error) {
    console.error('❌ Email Error:', error);
    return res.status(500).json({ 
      error: 'Failed to send email',
      details: error.message 
    });
  }
}
