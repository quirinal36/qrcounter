import { signInWithKakao } from '../actions'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">관리자 로그인</h1>
        <p className="mb-8 text-sm text-gray-500">카카오 계정으로 로그인하세요</p>

        <form action={signInWithKakao}>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FEE500] px-4 py-3 text-sm font-medium text-[#191919] hover:bg-[#F0D900]"
          >
            {/* 카카오 로고 */}
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#191919">
              <path d="M12 3C6.477 3 2 6.582 2 11.026c0 2.836 1.822 5.325 4.584 6.77l-.926 3.45a.3.3 0 0 0 .437.337l4.04-2.676A11.8 11.8 0 0 0 12 19.05c5.523 0 10-3.582 10-8.024S17.523 3 12 3z" />
            </svg>
            카카오로 계속하기
          </button>
        </form>
      </div>
    </div>
  )
}
