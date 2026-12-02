import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import { createClient } from "@/lib/supabase/server";

async function LoginContent() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims?.sub) redirect("/");

  return <AuthForm mode="login" />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center text-sm font-medium text-slate-400">
          페이지를 불러오고 있어요...
        </main>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
