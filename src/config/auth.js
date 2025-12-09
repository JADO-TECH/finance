import { supabase } from "./supabaseClient"

// SIGNUP + CREATE PROFILE
export async function signUp(fullnames, email, password) {
  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) return { error: authError }

  const user = authData.user

  // 2. Create profile record
  const { error: profileError } = await supabase
    .from("profiles")
    .insert({
      new_user_id: user.id,
      fullnames,
      password,       // (Not recommended to store plain password)
    })

  if (profileError) return { error: profileError }

  return { data: user }
}

// LOGIN
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

// LOGOUT
export async function logout() {
  await supabase.auth.signOut()
}
