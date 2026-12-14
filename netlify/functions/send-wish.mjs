// Joylashuvi: <loyiha>/netlify/functions/send-wish.mjs
//
// Telegram token va chat id bu yerga YOZILMAYDI.
// Ularni Netlify dashboard da o'zingiz qo'yasiz:
//   Site configuration -> Environment variables
//     TELEGRAM_BOT_TOKEN = <BotFather bergan token>
//     TELEGRAM_CHAT_ID   = <xabar boradigan chat / user id>
// Qo'yib bo'lgach saytni qayta deploy qiling.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

export default async (req) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    return json({ ok: false, error: 'Telegram sozlanmagan (environment variables yo\'q)' }, 500)
  }

  let body
  try {
    body = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400)
  }

  const message = String(body?.message ?? '').trim().slice(0, 1000)
  if (!message) {
    return json({ ok: false, error: 'Message is empty' }, 400)
  }

  const text = `🎄 Yangi tilak xabari:\n\n${message}`

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    })

    if (!res.ok) {
      return json({ ok: false, error: 'Telegram rad etdi' }, 502)
    }
    return json({ ok: true })
  } catch {
    return json({ ok: false, error: 'Telegram bilan aloqa yo\'q' }, 502)
  }
}