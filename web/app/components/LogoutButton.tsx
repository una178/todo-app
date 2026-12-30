"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    setErrorMessage(null);

    const { error } = await createClient().auth.signOut();
    if (error) {
      setErrorMessage(error.message);
      setIsSigningOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="rounded-full bg-field px-6 py-3 text-sm font-bold text-sub disabled:opacity-60"
      >
        {isSigningOut ? "로그아웃 중..." : "로그아웃"}
      </button>
      {errorMessage && (
        <span role="alert" className="text-xs text-rose-600">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
