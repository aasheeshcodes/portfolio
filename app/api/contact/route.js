import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    console.log('Received:', { name, email, subject })  // check terminal

    const { data, error } = await resend.emails.send({
      from:    'Portfolio <onboarding@resend.dev>',
      to:      'ashish.htmlcoder@gmail.com',
      subject: `Portfolio: ${subject}`,
      html: `
        <h2>New Portfolio Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Message:</b><br/>${message}</p>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return Response.json({ error: error.message }, { status: 500 })
    }

    return Response.json({ success: true })

  } catch (err) {
    console.error('Catch error:', err.message)
    return Response.json({ error: err.message }, { status: 500 })
  }
}