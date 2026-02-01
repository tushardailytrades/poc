"use client"

export default function DhanLoginButton() {
  const login = async () => {
    const res = await fetch("/api/dhan/login")
    const data = await res.json()
    window.location.href = data.url
  }

  return (
    <button
      onClick={login}
      className="px-4 py-2 bg-black text-white rounded"
    >
      Login with Dhan
    </button>
  )
}
