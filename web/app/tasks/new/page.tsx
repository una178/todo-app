import { Suspense } from "react";
import LoadingScreen from "@/app/components/LoadingScreen";
import TaskEditor from "@/app/components/TaskEditor";
import { requireUser } from "@/lib/supabase/user";

async function NewTask() {
  const user = await requireUser();
  return <TaskEditor userId={user.id} taskId={null} />;
}

export default function NewTaskPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <NewTask />
    </Suspense>
  );
}
