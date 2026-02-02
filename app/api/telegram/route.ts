import { NextRequest, NextResponse } from "next/server"

const BOT_TOKEN = "8536706460:AAFPaSwcqm4GkmYN3z07Uuo8W5rwbAnJslE"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { chatId, message } = body

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId || "@ReachToTBot",
          text: message,
          parse_mode: "Markdown",
        }),
      }
    )

    const data = await response.json()

    if (!data.ok) {
      console.error("Telegram API error:", data)
      return NextResponse.json(
        { error: "Failed to send message", details: data },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Telegram notification error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
