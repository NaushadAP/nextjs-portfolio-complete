import type { NextApiRequest, NextApiResponse } from 'next'

type Data = { ok: boolean; message?: string }

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== 'POST') return res.status(405).json({ ok:false, message:'Method not allowed' })
  const { name, email, subject, message } = req.body || {}

  if (!email || !message) return res.status(400).json({ ok:false, message:'Missing fields' })

  if (process.env.SENDGRID_API_KEY) {
    const sg = require('@sendgrid/mail')
    sg.setApiKey(process.env.SENDGRID_API_KEY)
    const to = process.env.CONTACT_RECIPIENT || process.env.SENDGRID_FROM
    try {
      await sg.send({
        to,
        from: process.env.SENDGRID_FROM!,
        subject: `[Portfolio] ${subject ?? 'New message'}`,
        text: `From: ${name} <${email}>\n\n${message}`
      })
      return res.status(200).json({ ok:true })
    } catch (err:any) {
      console.error(err)
      return res.status(500).json({ ok:false, message: err.message || 'SendGrid error' })
    }
  }

  if (process.env.SMTP_URL) {
    const nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport(process.env.SMTP_URL)
    try {
      await transporter.sendMail({
        to: process.env.CONTACT_RECIPIENT,
        from: process.env.SMTP_FROM || process.env.SENDGRID_FROM,
        subject: `[Portfolio] ${subject ?? 'New message'}`,
        text: `From: ${name} <${email}>\n\n${message}`
      })
      return res.status(200).json({ ok:true })
    } catch (err:any) {
      console.error(err)
      return res.status(500).json({ ok:false, message: err.message || 'SMTP error' })
    }
  }

  return res.status(500).json({ ok:false, message:'No mail provider configured' })
}
