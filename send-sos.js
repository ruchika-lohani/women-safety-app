import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { recipients, location, userName, userEmail, timestamp } = req.body;

    // Create a transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.VITE_EMAIL_USER,
        pass: process.env.VITE_EMAIL_PASSWORD
      }
    });

    // Email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">🚨 EMERGENCY ALERT - SOS ACTIVATED</h2>
        
        <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #dc2626;">User Information</h3>
          <p><strong>Name:</strong> ${userName}</p>
          <p><strong>Email:</strong> ${userEmail}</p>
          <p><strong>Time of Alert:</strong> ${new Date(timestamp).toLocaleString()}</p>
        </div>

        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #0369a1;">Location Information</h3>
          <p><strong>Latitude:</strong> ${location.latitude}</p>
          <p><strong>Longitude:</strong> ${location.longitude}</p>
          <p><strong>Accuracy:</strong> ${location.accuracy} meters</p>
          <a href="https://www.google.com/maps?q=${location.latitude},${location.longitude}" 
             style="display: inline-block; background-color: #0369a1; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; margin-top: 10px;">
            View on Google Maps
          </a>
        </div>

        <div style="margin-top: 20px; padding: 20px; background-color: #f8fafc; border-radius: 8px;">
          <p style="color: #64748b; font-size: 14px;">
            This is an automated emergency alert. Please respond immediately if you are an emergency contact or authority.
          </p>
        </div>
      </div>
    `;

    // Send email to all recipients
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: recipients.join(', '),
      subject: '🚨 EMERGENCY ALERT - SOS ACTIVATED',
      html: emailContent
    });

    res.status(200).json({ message: 'SOS alerts sent successfully' });
  } catch (error) {
    console.error('Error sending SOS alerts:', error);
    res.status(500).json({ message: 'Failed to send SOS alerts', error: error.message });
  }
} 