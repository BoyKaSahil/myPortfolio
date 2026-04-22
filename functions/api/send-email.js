export async function onRequestPost({ request, env }) {
    try {
        const data = await request.json();

        // Template matching the provided image, excluding logo and reply button
        const htmlContent = `
            <div style="background:#f4f6f8;padding:40px 0;font-family:Arial,Helvetica,sans-serif;color:#333;">
                <table align="center" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.08);">
                    <!-- Header -->
                    <tr>
                        <td style="background:#111827;padding:30px;text-align:center;">
                            <h1 style="color:#ffffff;margin:0;font-size:22px;">New Contact Message</h1>
                            <p style="color:#9ca3af;font-size:13px;margin-top:5px;">Portfolio Inquiry</p>
                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding:40px 30px;">
                            <h2 style="margin-top:0;color:#111827;font-size:20px;">Hello Sahil 👋</h2>
                            <p style="color:#555;font-size:15px;line-height:1.6;margin-bottom:25px;">
                                You received a new message from your portfolio contact form.
                            </p>

                            <!-- Details Card -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eee;border-radius:8px;overflow:hidden;margin-bottom:30px;">
                                <tr>
                                    <td style="padding:15px;background:#fafafa;border-bottom:1px solid #eee;font-size:14px;width:30%;"><strong>Name:</strong></td>
                                    <td style="padding:15px;background:#fafafa;border-bottom:1px solid #eee;font-size:14px;">${data.name}</td>
                                </tr>
                                <tr>
                                    <td style="padding:15px;border-bottom:1px solid #eee;font-size:14px;"><strong>Email:</strong></td>
                                    <td style="padding:15px;border-bottom:1px solid #eee;font-size:14px;">${data.email}</td>
                                </tr>
                                <tr>
                                    <td style="padding:15px;font-size:14px;"><strong>Subject:</strong></td>
                                    <td style="padding:15px;font-size:14px;">${data.subject}</td>
                                </tr>
                            </table>

                            <!-- Message Section -->
                            <div style="margin-top:25px;">
                                <h3 style="margin-bottom:12px;color:#111827;font-size:16px;">Message</h3>
                                <div style="background:#f9fafb;border-left:4px solid #2563eb;padding:20px;border-radius:6px;color:#444;font-size:14px;line-height:1.8;white-space:pre-wrap;">${data.message}</div>
                            </div>
                        </td>
                    </tr>
                </table>
            </div>
        `;

        const response = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "accept": "application/json",
                "api-key": env.BREVO_API_KEY
            },
            body: JSON.stringify({
                sender: {
                    name: "Portfolio Contact Form",
                    email: "sahil021mohammad@gmail.com"
                },
                replyTo: {
                    name: data.name,
                    email: data.email
                },
                to: [
                    {
                        email: "sahil021mohammad@gmail.com",
                        name: "Mohammad Sahil"
                    }
                ],
                subject: `New Portfolio Contact: ${data.subject}`,
                htmlContent: htmlContent
            })
        });

        const result = await response.json();

        return new Response(JSON.stringify(result), {
            status: response.status,
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
