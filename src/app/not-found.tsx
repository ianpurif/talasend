import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f2f2f7] text-[#1c1c1e] flex flex-col items-center justify-center p-4">
      <div className="ios-glass-card rounded-[28px] p-8 max-w-sm w-full text-center shadow-lg">
        <div className="w-14 h-14 mx-auto mb-4 rounded-[18px] bg-[#ff3b30]/10 text-[#ff3b30] flex items-center justify-center">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-[#1c1c1e] mb-1">
          Page Not Found
        </h2>
        <p className="text-xs text-[#3c3c43]/60 mb-6 leading-relaxed">
          The requested page could not be located.
        </p>
        <Link
          href="/"
          className="ios-press inline-flex w-full py-3 px-5 rounded-2xl bg-[#007aff] hover:bg-[#006ee6] text-white text-sm font-semibold justify-center shadow-sm shadow-[#007aff]/30"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
