import nodemailer from "nodemailer";
import type { InquiryFormData } from "./validations";

function getTransporter() {
  // In development, log to console if no email credentials
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

export async function sendInquiryEmail(data: InquiryFormData) {
  const transporter = getTransporter();

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #16423c, #1a5c52); padding: 30px; border-radius: 12px 12px 0 0;">
        <h1 style="color: #c8a951; margin: 0; font-size: 24px;">🚗 New Vehicle Inquiry</h1>
        <p style="color: #ffffff; margin: 5px 0 0;">Ceylon Rides - Rental Inquiry</p>
      </div>
      <div style="background: #ffffff; padding: 30px; border: 1px solid #e5dcc8; border-top: none; border-radius: 0 0 12px 12px;">
        <h2 style="color: #16423c; border-bottom: 2px solid #c8a951; padding-bottom: 10px;">Guest Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 40%;">Name:</td><td style="padding: 8px 0; font-weight: bold;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Email:</td><td style="padding: 8px 0;">${data.email}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Phone:</td><td style="padding: 8px 0;">${data.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Customer Type:</td><td style="padding: 8px 0; text-transform: capitalize;">${data.customerType}</td></tr>
        </table>
        
        <h2 style="color: #16423c; border-bottom: 2px solid #c8a951; padding-bottom: 10px; margin-top: 20px;">Booking Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 40%;">Travel Dates:</td><td style="padding: 8px 0;">${data.travelDateFrom} to ${data.travelDateTo}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Vehicle Category:</td><td style="padding: 8px 0; text-transform: capitalize;">${data.vehicleCategory}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Service Type:</td><td style="padding: 8px 0; text-transform: capitalize;">${data.serviceType.replace("-", " ")}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Pickup:</td><td style="padding: 8px 0;">${data.pickupLocation}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Drop-off:</td><td style="padding: 8px 0;">${data.dropoffLocation || "Same as pickup"}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Passengers:</td><td style="padding: 8px 0;">${data.passengers || "Not specified"}</td></tr>
        </table>
        
        ${data.message ? `
        <h2 style="color: #16423c; border-bottom: 2px solid #c8a951; padding-bottom: 10px; margin-top: 20px;">Additional Message</h2>
        <p style="background: #f5f0e8; padding: 15px; border-radius: 8px; color: #1a1a2e;">${data.message}</p>
        ` : ""}
        
        <div style="margin-top: 30px; padding: 15px; background: #f5f0e8; border-radius: 8px; text-align: center;">
          <p style="margin: 0; color: #6b7280; font-size: 12px;">This inquiry was submitted via ceylonrides.com</p>
        </div>
      </div>
    </div>
  `;

  if (!transporter) {
    console.log("📧 Email would be sent (dev mode):");
    console.log(`To: ${process.env.INQUIRY_NOTIFICATION_EMAIL}`);
    console.log(`Subject: New Vehicle Inquiry from ${data.name}`);
    console.log(`Data:`, JSON.stringify(data, null, 2));
    return { success: true, dev: true };
  }

  await transporter.sendMail({
    from: `"Ceylon Rides" <${process.env.EMAIL_FROM}>`,
    to: process.env.INQUIRY_NOTIFICATION_EMAIL,
    replyTo: data.email,
    subject: `🚗 New Vehicle Inquiry from ${data.name} - ${data.vehicleCategory}`,
    html: htmlContent,
  });

  // Send confirmation to guest
  await transporter.sendMail({
    from: `"Ceylon Rides" <${process.env.EMAIL_FROM}>`,
    to: data.email,
    subject: `Thank you for your inquiry - Ceylon Rides`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #16423c, #1a5c52); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: #c8a951; margin: 0;">Ceylon Rides</h1>
          <p style="color: #ffffff; margin: 5px 0 0;">Your Journey Begins Here</p>
        </div>
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e5dcc8; border-top: none; border-radius: 0 0 12px 12px;">
          <h2 style="color: #16423c;">Thank you, ${data.name}! 🙏</h2>
          <p>We've received your vehicle inquiry and will get back to you within 24 hours.</p>
          <p>In the meantime, feel free to reach us on WhatsApp for a quicker response:</p>
          <a href="https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}" 
             style="display: inline-block; background: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    `,
  });

  return { success: true };
}
