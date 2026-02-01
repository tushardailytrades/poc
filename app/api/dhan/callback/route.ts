import { NextResponse } from "next/server"
import { consumeConsent } from "@/lib/dhan"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const tokenId = searchParams.get("tokenId")

  if (!tokenId) {
    return NextResponse.json(
      { error: "Missing tokenId" },
      { status: 400 }
    )
  }

  try {
    const auth = await consumeConsent(tokenId)

    /**
     * auth = {
     *  accessToken,
     *  dhanClientId,
     *  dhanClientName,
     *  dhanClientUcc,
     *  ddpiStatus,
     *  tokenExpiry
     * }
     */

    // TODO: persist to DB
    console.log("Dhan Auth Success:", auth)

    return NextResponse.redirect(
      new URL("/dashboard", req.url)
    )
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    )
  }
}