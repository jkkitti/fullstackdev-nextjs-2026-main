import supabase from "./supabase"

function getAuthRedirectUrl(nextPath = "/") {
  const redirectUrl = new URL("/auth/callback", window.location.origin)
  redirectUrl.searchParams.set("next", nextPath)
  return redirectUrl.toString()
}

export async function signInWithGithub(nextPath = "/") {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: getAuthRedirectUrl(nextPath),
    },
  })
  return { data, error }
}

export async function getUser() {
  const { data, error } = await supabase.auth.getUser()

  if (error) {
    return null
  }

  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}
