"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import TopBar from "@/app/components/TopBar";
import bear from "@/app/images/bear.png";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

const errorMessages: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 맞지 않아요.",
  email_not_confirmed: "메일함에서 가입 확인 링크를 먼저 눌러 주세요.",
  user_already_exists: "이미 가입한 이메일이에요. 로그인해 주세요.",
  email_exists: "이미 가입한 이메일이에요. 로그인해 주세요.",
  weak_password: "비밀번호가 너무 쉬워요. 더 길게 만들어 주세요.",
  over_email_send_rate_limit: "확인 메일을 너무 많이 보냈어요. 잠시 후 다시 시도해 주세요.",
};

function getAuthErrorMessage(error: unknown) {
  if (!(error instanceof Error)) return "요청을 처리하지 못했어요.";
  const code = "code" in error ? String(error.code) : "";
  return errorMessages[code] ?? error.message;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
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
      const supabase = createClient();
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { nickname: nickname.trim() },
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
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="screen-frame">
      <TopBar title={isSignup ? "회원가입" : "로그인"} backHref="/" />

      <div className="mb-7 flex items-center justify-between">
        <h2 className="text-[28px] leading-snug font-extrabold">
          {isSignup ? "처음 만나서" : "어서 와요,"}
          <br />
          <span className="gradient-text">반가워요!</span>
        </h2>
        <Image src={bear} alt="" width={104} className="rounded-3xl" />
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5">
        {isSignup && (
          <label className="grid gap-2 text-sm font-bold">
            닉네임
            <input
              autoComplete="nickname"
              required
              maxLength={12}
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              placeholder="닉네임을 입력해 주세요"
              className="text-input"
            />
          </label>
        )}

        <label className="grid gap-2 text-sm font-bold">
          이메일
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="이메일 주소를 입력해 주세요"
            className="text-input"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold">
          비밀번호
          <input
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            minLength={isSignup ? 8 : undefined}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={isSignup ? "8자 이상 입력해 주세요" : "비밀번호를 입력해 주세요"}
            className="text-input"
          />
        </label>

        {!isSignup && (
          <Link href="/forgot-password" className="justify-self-end text-sm font-bold text-brand">
            비밀번호를 잊었나요?
          </Link>
        )}

        {message && (
          <p role="status" className="rounded-2xl bg-blue-50 p-3 text-sm">
            {message}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} className="primary-button mt-2">
          {isSubmitting ? "처리 중..." : isSignup ? "가입하기" : "로그인"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-sub">
        {isSignup ? "이미 계정이 있나요?" : "처음 오셨나요?"}{" "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="inline-block p-2 font-bold text-brand"
        >
          {isSignup ? "로그인" : "회원가입"}
        </Link>
      </p>
    </main>
  );
}
