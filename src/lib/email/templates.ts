import { demoBusiness } from "@/config/business";

export function brandedEmail(title: string, body: string, reference?: string) {
  return `<!doctype html><html><body style="margin:0;background:#F4EEE4;font-family:Arial,sans-serif;color:#29231F"><div style="max-width:600px;margin:auto;padding:32px 20px"><div style="background:#29231F;color:white;padding:24px;text-align:center;font-family:Georgia,serif;font-size:24px">${demoBusiness.name}</div><div style="background:#FAF7F2;padding:36px;border:1px solid #D8CDBF"><p style="color:#A34F3D;font-size:11px;letter-spacing:2px;text-transform:uppercase">${demoBusiness.name}</p><h1 style="font-family:Georgia,serif;font-weight:normal;font-size:36px">${title}</h1><div style="font-size:15px;line-height:1.7">${body}</div>${reference ? `<p style="margin-top:24px;border-top:1px solid #D8CDBF;padding-top:18px;font-size:12px">Reference: <strong>${reference}</strong></p>` : ""}</div><p style="font-size:11px;color:#756A60;text-align:center;margin-top:20px">${demoBusiness.contact.address}<br>${demoBusiness.contact.email}</p></div></body></html>`;
}
export const emailTemplates = {
  orderReceived: (id: string) => ["We received your order", "Thank you. We’ll send another update when payment is confirmed.", id],
  paymentConfirmed: (id: string) => ["Payment confirmed", "Your order is confirmed and our team has everything they need.", id],
  orderPreparing: (id: string) => ["Your order is being prepared", "Our team is getting everything ready.", id],
  readyForPickup: (id: string) => ["Your order is ready", "Come by the café and let a team member know your order number.", id],
  orderCompleted: (id: string) => ["Enjoy", "Your order is complete. Thank you for visiting us.", id],
  bookingReceived: (id: string) => ["Booking request received", "We’re checking the details and will contact you when it is confirmed.", id],
  bookingConfirmed: (id: string) => ["Your table is confirmed", "We look forward to welcoming you.", id],
  bookingCancelled: (id: string) => ["Booking cancelled", "Your booking has been cancelled. Contact us if you did not request this.", id],
  bookingReminder: (id: string) => ["We’ll see you soon", "This is a reminder about your upcoming reservation.", id],
  cateringReceived: (id: string) => ["Catering inquiry received", "Thank you for thinking of us. Our events team will be in touch.", id],
  contactReceived: (id: string) => ["We received your message", "Thank you for contacting us. A member of our team will reply shortly.", id],
  refundConfirmed: (id: string) => ["Your refund is confirmed", "The refund has been issued to your original payment method. Your bank may take several days to post it.", id],
} as const;
