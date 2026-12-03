"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.21 7.21 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l3.99-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.94 6.72-4.94z"
      />
    </svg>
  );
}

function LoginCard() {
  const searchParams = useSearchParams();
  const errorCode = searchParams.get("error");
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const errorMessage =
    localError ||
    (errorCode === "unauthorized"
      ? "อีเมลนี้ไม่ได้รับอนุญาตให้เข้าใช้งานระบบ กรุณาเลือกบัญชี Google ที่ได้รับสิทธิ์"
      : errorCode === "auth_failed"
      ? "ไม่สามารถเข้าสู่ระบบด้วย Google ได้ กรุณาลองใหม่อีกครั้ง"
      : null);

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            prompt: "select_account",
          },
        },
      });
      if (error) {
        setLocalError(error.message || "เกิดข้อผิดพลาดในการเชื่อมต่อกับ Google");
        setLoading(false);
      }
    } catch {
      setLocalError("เกิดข้อผิดพลาดที่ไม่คาดคิด กรุณาลองใหม่อีกครั้ง");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_12px_40px_rgba(15,23,42,0.08)] border border-slate-200/80 p-8 sm:p-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white flex items-center justify-center shadow-lg mb-5">
            <span className="material-symbols-outlined text-3xl">task_alt</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            HR Tracker
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1.5">
            เข้าสู่ระบบเพื่อจัดการงาน HR ส่วนตัวของคุณ
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3.5 flex items-start gap-2.5 text-left"
          >
            <span className="material-symbols-outlined text-red-600 text-xl shrink-0 mt-0.5">
              error
            </span>
            <p className="text-sm font-semibold text-red-800 leading-relaxed">
              {errorMessage}
            </p>
          </div>
        )}

        {/* Google Sign-In Button */}
        <div className="mt-7">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-[0.99] text-slate-800 font-bold text-sm border border-slate-300 shadow-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="w-5 h-5 rounded-full border-2 border-slate-300 border-t-primary animate-spin" />
                <span>กำลังเชื่อมต่อกับ Google...</span>
              </>
            ) : (
              <>
                <GoogleIcon />
                <span>เข้าสู่ระบบด้วย Google</span>
              </>
            )}
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span>เฉพาะบัญชีที่ได้รับอนุญาตเท่านั้น</span>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center p-4">
          <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-primary animate-spin" />
        </div>
      }
    >
      <LoginCard />
    </Suspense>
  );
}
