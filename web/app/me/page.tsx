import { Suspense } from "react";
import BottomNav from "@/app/components/BottomNav";
import LoadingScreen from "@/app/components/LoadingScreen";
import LogoutButton from "@/app/components/LogoutButton";
import { requireUser } from "@/lib/supabase/user";

async function MeContent() {
  const user = await requireUser();
  return (
    <main className="screen-frame">
      <h1 className="mb-6 text-[27px] font-extrabold">내 정보</h1>
      <p className="text-lg font-bold">{user.nickname}</p>
      <p className="mb-8 text-sm break-all text-sub">{user.email}</p>
      <LogoutButton />
      <BottomNav current="me" />
    </main>
  );
}

export default function MePage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <MeContent />
    </Suspense>
  );
}
