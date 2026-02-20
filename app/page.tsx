import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { createServerSupabaseClient } from '@/lib/supabase-server'

const REDIRECT_URL = 'https://landing.comings.co.kr'

export default async function Page() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent') ?? null
  const ip =
    headersList.get('x-forwarded-for')?.split(',')[0].trim() ??
    headersList.get('x-real-ip') ??
    null

  const supabase = await createServerSupabaseClient()
  await supabase.from('page_visits').insert({ user_agent: userAgent, ip_address: ip })

  redirect(REDIRECT_URL)
}
