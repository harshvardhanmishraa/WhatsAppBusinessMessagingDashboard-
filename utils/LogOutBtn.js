
'use client'

import { createClient } from '@/utils/supabase/client'

export default function SignOutButton() {
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <button onClick={handleSignOut} className='text-zinc-200 hover:bg-zinc-800 px-4 py-1 rounded-2xl transition-all duration-200 font-semibold text-base'>Sign Out</button>
  )
}
