const SibApiV3Sdk = require('@sendinblue/client')
async function sendEmail({ to, subject, html }) {
  if (!process.env.BREVO_API_KEY) return { accepted: false, reason: 'BREVO_API_KEY is not configured' }
  const api = new SibApiV3Sdk.TransactionalEmailsApi()
  api.setApiKey(SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY)
  const sender = { email: process.env.BREVO_SENDER_EMAIL, name: process.env.BREVO_SENDER_NAME || 'Youth Parliament Jaman South' }
  await api.sendTransacEmail({ sender, to: [{ email: to }], subject, htmlContent: html })
  return { accepted: true }
}
module.exports = { sendEmail }
