import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { business_name, phone, content } = body

  if (!business_name?.trim() || !phone?.trim() || !content?.trim()) {
    return NextResponse.json({ error: '모든 필드를 입력해주세요.' }, { status: 400 })
  }

  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.from('inquiries').insert({
    business_name: business_name.trim(),
    phone: phone.trim(),
    content: content.trim(),
  })

  if (error) {
    return NextResponse.json({ error: '문의 접수 중 오류가 발생했습니다.' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
