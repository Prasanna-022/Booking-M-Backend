import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

console.log("Email User:", process.env.EMAIL_USER); 
console.log("Email Pass:", process.env.EMAIL_PASS ? "Loaded" : "Not Loaded"); 
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const sendTicketEmail = async (booking) => {
    try {
        const mailOptions = {
            from: `"QuickShow Tickets" <${process.env.EMAIL_USER}>`,
            to: booking.userEmail,
            subject: `Booking Confirmed: ${booking.movieTitle}`,
            html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #000; color: #fff; padding: 20px; border-radius: 10px;">
                <div style="text-align: center; padding-bottom: 20px; border-bottom: 1px solid #333;">
                    <h1 style="color: #F84565; margin: 0;">QuickShow</h1>
                    <p style="color: #888; font-size: 14px;">Your Ticket is Confirmed!</p>
                </div>
                
                <div style="padding: 20px 0;">
                    ${booking.poster ? `<img src="${booking.poster}" alt="Poster" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">` : ''}
                    
                    <h2 style="margin: 0 0 10px 0; font-size: 24px;">${booking.movieTitle}</h2>
                    <p style="color: #ccc; margin: 0 0 20px 0;">${booking.theater}</p>

                    <table style="width: 100%; border-collapse: collapse; background-color: #111; border-radius: 8px; overflow: hidden;">
                        <tr>
                            <td style="padding: 15px; border-bottom: 1px solid #222; color: #888;">Date</td>
                            <td style="padding: 15px; border-bottom: 1px solid #222; font-weight: bold; text-align: right;">${booking.date}</td>
                        </tr>
                        <tr>
                            <td style="padding: 15px; border-bottom: 1px solid #222; color: #888;">Time</td>
                            <td style="padding: 15px; border-bottom: 1px solid #222; font-weight: bold; text-align: right;">${booking.time}</td>
                        </tr>
                        <tr>
                            <td style="padding: 15px; border-bottom: 1px solid #222; color: #888;">Seats</td>
                            <td style="padding: 15px; border-bottom: 1px solid #222; font-weight: bold; text-align: right; color: #F84565;">${Array.isArray(booking.seats) ? booking.seats.join(", ") : booking.seats}</td>
                        </tr>
                        <tr>
                            <td style="padding: 15px; border-bottom: 1px solid #222; color: #888;">Total Price</td>
                            <td style="padding: 15px; border-bottom: 1px solid #222; font-weight: bold; text-align: right;">₹ ${booking.totalPrice}</td>
                        </tr>
                    </table>
                </div>

                <div style="text-align: center; margin-top: 20px; color: #555; font-size: 12px;">
                    <p>Please show this email at the cinema entrance.</p>
                </div>
            </div>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(" Email sent successfully:", info.response);
    } catch (error) {
        console.error(" Email Error:", error);
    }
};