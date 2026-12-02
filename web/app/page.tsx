import { Suspense } from "react";
import { redirect } from "next/navigation";
import TodoDashboard from "@/app/components/TodoDashboard";
import { createClient } from "@/lib/supabase/server";

async function AuthenticatedHome() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || !userId) redirect("/login");

  return <TodoDashboard userId={userId} />;
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center text-sm font-medium text-slate-400">
          로그인 상태를 확인하고 있어요...
        </main>
      }
    >
      <AuthenticatedHome />
    </Suspense>
  );
}
