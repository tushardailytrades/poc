import { NextResponse } from "next/server"
import { generateConsent, getLoginUrl } from "@/lib/dhan"

export async function GET() {
  try {
    const consentAppId = await generateConsent()
    const url = getLoginUrl(consentAppId)

    return NextResponse.json({ url })
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    )
  }
}
