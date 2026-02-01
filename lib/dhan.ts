const AUTH_BASE_URL = "https://auth.dhan.co"

function extractClientIdAndKey(apiKey: string) {
  if (apiKey.includes(":::")) {
    const [clientId, key] = apiKey.split(":::")
    return { clientId, apiKey: key }
  }
  return { clientId: null, apiKey }
}

export async function generateConsent(dhanClientId?: string) {
  const rawKey = process.env.BROKER_API_KEY!
  const appSecret = process.env.BROKER_API_SECRET!

  const { clientId: extractedClientId, apiKey } =
    extractClientIdAndKey(rawKey)

  const finalClientId = dhanClientId || extractedClientId
  if (!finalClientId) {
    throw new Error("Dhan Client ID is required")
  }

  const url = `${AUTH_BASE_URL}/app/generate-consent?client_id=${finalClientId}`

  const res = await fetch(url, {
    method: "POST",
    headers: {
      app_id: apiKey,
      app_secret: appSecret,
    },
  })

  const text = await res.text()
  if (!res.ok) {
    throw new Error(text)
  }

  const data = JSON.parse(text)
  if (data.status !== "success") {
    throw new Error("Consent generation failed")
  }

  return data.consentAppId as string
}

export function getLoginUrl(consentAppId: string) {
  return `${AUTH_BASE_URL}/login/consentApp-login?consentAppId=${consentAppId}`
}

export async function consumeConsent(tokenId: string) {
  const rawKey = process.env.BROKER_API_KEY!
  const appSecret = process.env.BROKER_API_SECRET!

  const { apiKey } = extractClientIdAndKey(rawKey)

  const res = await fetch(
    `${AUTH_BASE_URL}/app/consumeApp-consent?tokenId=${tokenId}`,
    {
      method: "POST",
      headers: {
        app_id: apiKey,
        app_secret: appSecret,
        "Content-Type": "application/json",
      },
    }
  )

  const data = await res.json()

  if (!res.ok || !data.accessToken) {
    throw new Error("Failed to consume consent")
  }

  return {
    accessToken: data.accessToken,
    dhanClientId: data.dhanClientId,
    dhanClientName: data.dhanClientName,
    dhanClientUcc: data.dhanClientUcc,
    ddpiStatus: data.givenPowerOfAttorney ?? false,
    tokenExpiry: data.expiryTime,
  }
}
