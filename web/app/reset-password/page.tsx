import { Suspense } from "react";
import { redirect } from "next/navigation";
import LoadingScreen from "@/app/components/LoadingScreen";
import PasswordForm from "@/app/components/PasswordForm";
import { getCurrentUser } from "@/lib/supabase/user";

async function ResetContent() {
  // 메일 링크로 로그인된 상태에서만 새 비밀번호를 정할 수 있어요.
  if (!(await getCurrentUser())) redirect("/forgot-password");

  return <PasswordForm mode="reset" />;
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <ResetContent />
    </Suspense>
  );
}
