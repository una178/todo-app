"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignup = mode === "signup";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/confirm`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setMessage("가입 확인 메일을 보냈어요. 메일의 링크를 눌러 가입을 완료해 주세요.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
        router.replace("/");
        router.refresh();
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "요청을 처리하지 못했어요.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <section className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
        <Link
          href="/"
          className="text-sm font-extrabold tracking-wide text-violet-500"
        >
          TODO POCKET
        </Link>
        <h1 className="mt-3 text-2xl font-black text-slate-800">
          {isSignup ? "회원가입" : "로그인"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isSignup
            ? "계정을 만들고 나만의 할 일을 시작해 보세요."
            : "로그인하고 나의 할 일을 이어서 확인해 보세요."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-slate-600">
              이메일
            </span>
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-slate-600">
              비밀번호
            </span>
            <input
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </label>

          {message && (
            <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
              {message}
            </p>
          )}
          {errorMessage && (
            <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:bg-violet-300"
          >
            {isSubmitting
              ? "처리 중..."
              : isSignup
                ? "가입하기"
                : "로그인"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          {isSignup ? "이미 계정이 있나요?" : "아직 계정이 없나요?"}{" "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="font-bold text-violet-600 hover:text-violet-700"
          >
            {isSignup ? "로그인" : "회원가입"}
          </Link>
        </p>
      </section>
    </main>
  );
}
