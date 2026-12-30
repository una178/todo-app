import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/app/components/AuthForm";
import LoadingScreen from "@/app/components/LoadingScreen";
import { getCurrentUser } from "@/lib/supabase/user";

async function SignupContent() {
  if (await getCurrentUser()) redirect("/");

  return <AuthForm mode="signup" />;
}

export default function SignupPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <SignupContent />
    </Suspense>
  );
}
