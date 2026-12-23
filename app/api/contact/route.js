import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const body = await req.json();

    // Validate input (IMPORTANT)
    if (!body.email || !body.firstName) {
      return new Response(
        JSON.stringify({ ok: false, message: 'Missing required fields' }),
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `AdBliss <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: body.email, // 👈 important
      subject: `New Contact from ${body.firstName} ${body.lastName}`,
      html: `
        <h3>New Contact Request</h3>
        <p><b>Name:</b> ${body.firstName} ${body.lastName}</p>
        <p><b>Email:</b> ${body.email}</p>
        <p><b>Company:</b> ${body.company || 'N/A'}</p>
        <p><b>Country:</b> ${body.country || 'N/A'}</p>
        <p><b>Comments:</b> ${body.comments || 'None'}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
    });
  } catch (error) {
    console.error('EMAIL ERROR:', error);

    return new Response(
      JSON.stringify({ ok: false, error: 'Email failed' }),
      { status: 500 }
    );
  }
}