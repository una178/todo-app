import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import LoadingScreen from "@/app/components/LoadingScreen";
import { getCurrentUser } from "@/lib/supabase/user";

async function LoginContent() {
  if (await getCurrentUser()) redirect("/");

  return <AuthForm mode="login" />;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <LoginContent />
    </Suspense>
  );
}
