type DhanSession = {
  dhanClientId: string
  accessToken: string
  tokenValidity: string
}

const store = new Map<string, DhanSession>()

export function saveSession(userId: string, data: DhanSession) {
  store.set(userId, data)
}

export function getSession(userId: string) {
  return store.get(userId)
}
