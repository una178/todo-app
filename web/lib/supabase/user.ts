import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string; nickname: string };

export async function getCurrentUser(): Promise<CurrentUser | null> {
  // 로그인 확인은 미리 만들어 두지 않고 실제 요청이 왔을 때 실행해요.
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims?.sub) return null;

  const nickname = claims.user_metadata?.nickname;
  return {
    id: claims.sub,
    email: claims.email ?? "",
    nickname: typeof nickname === "string" && nickname ? nickname : "친구",
  };
}

// 로그인이 필요한 화면에서 사용해요. 로그인하지 않았으면 로그인 화면으로 보내요.
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
