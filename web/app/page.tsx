import { Suspense } from "react";
import LoadingScreen from "@/app/components/LoadingScreen";
import StartScreen from "@/app/components/StartScreen";
import TodoDashboard from "@/app/components/TodoDashboard";
import { getCurrentUser } from "@/lib/supabase/user";

async function HomeContent() {
  const user = await getCurrentUser();
  if (!user) return <StartScreen />;
  return <TodoDashboard userId={user.id} nickname={user.nickname} />;
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <HomeContent />
    </Suspense>
  );
}
