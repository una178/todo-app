import { Suspense } from "react";
import BottomNav from "@/app/components/BottomNav";
import LoadingScreen from "@/app/components/LoadingScreen";
import { requireUser } from "@/lib/supabase/user";

// 피그마 09 캘린더 화면을 여기에 만들어요. (9주차)
async function CalendarContent() {
  await requireUser();
  return (
    <main className="screen-frame">
      <h1 className="text-[27px] font-extrabold">캘린더</h1>
      <p className="py-16 text-center text-sub">준비 중이에요.</p>
      <BottomNav current="calendar" />
    </main>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <CalendarContent />
    </Suspense>
  );
}
