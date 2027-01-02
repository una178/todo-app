"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import TopBar from "@/app/components/TopBar";
import { createClient } from "@/lib/supabase/client";

const errorMessages: Record<string, string> = {
  over_email_send_rate_limit: "메일을 너무 많이 보냈어요. 잠시 후 다시 시도해 주세요.",
  weak_password: "비밀번호가 너무 쉬워요. 더 길게 만들어 주세요.",
  same_password: "이전과 다른 비밀번호를 입력해 주세요.",
};

// request: 재설정 메일 받기, reset: 새 비밀번호 저장하기
export default function PasswordForm({ mode }: { mode: "request" | "reset" }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRequest = mode === "request";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const supabase = createClient();
      const { error } = isRequest
        ? await supabase.auth.resetPasswordForEmail(value.trim(), {
            redirectTo: `${window.location.origin}/auth/confirm?next=/reset-password`,
          })
        : await supabase.auth.updateUser({ password: value });

      if (error) {
        setErrorMessage(errorMessages[error.code ?? ""] ?? error.message);
      } else if (isRequest) {
        setMessage("가입된 주소라면 재설정 메일이 가요. 이 브라우저에서 링크를 열어 주세요.");
      } else {
        router.replace("/");
        router.refresh();
      }
    } catch {
      setErrorMessage("요청을 처리하지 못했어요. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="screen-frame">
      <TopBar
        title={isRequest ? "비밀번호 찾기" : "새 비밀번호"}
        backHref={isRequest ? "/login" : "/"}
      />

      <form onSubmit={handleSubmit} className="grid gap-5">
        <label className="grid gap-2 text-sm font-bold">
          {isRequest ? "이메일" : "새 비밀번호"}
          <input
            type={isRequest ? "email" : "password"}
            autoComplete={isRequest ? "email" : "new-password"}
            minLength={isRequest ? undefined : 8}
            required
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={isRequest ? "가입한 이메일 주소" : "8자 이상 입력해 주세요"}
            className="text-input"
          />
        </label>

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
          {isSubmitting ? "처리 중..." : isRequest ? "재설정 메일 받기" : "비밀번호 바꾸기"}
        </button>
      </form>

      {isRequest && (
        <p className="mt-4 text-center text-sm">
          <Link href="/login" className="inline-block p-2 font-bold text-brand">
            로그인으로 돌아가기
          </Link>
        </p>
      )}
    </main>
  );
}
