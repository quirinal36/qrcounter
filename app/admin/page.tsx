import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import LogoutButton from './LogoutButton'

type Inquiry = {
  id: number
  business_name: string
  phone: string
  content: string
  created_at: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  const { data: inquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">문의 관리</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-700">
            문의 목록{' '}
            <span className="ml-1 rounded-full bg-blue-100 px-2 py-0.5 text-sm text-blue-700">
              {inquiries?.length ?? 0}건
            </span>
          </h2>
        </div>

        {!inquiries || inquiries.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center text-gray-400 shadow-sm">
            접수된 문의가 없습니다.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">번호</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">상호명</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">전화번호</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">문의 내용</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">접수일시</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {(inquiries as Inquiry[]).map((inquiry, idx) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-400">{inquiries.length - idx}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{inquiry.business_name}</td>
                    <td className="px-4 py-3 text-gray-600">{inquiry.phone}</td>
                    <td className="max-w-xs px-4 py-3 text-gray-600">
                      <p className="truncate">{inquiry.content}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-400">
                      {formatDate(inquiry.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
