import { Suspense } from "react";
import LoadingScreen from "@/app/components/LoadingScreen";
import TaskEditor from "@/app/components/TaskEditor";
import { requireUser } from "@/lib/supabase/user";

async function EditTask({ params }: Pick<PageProps<"/tasks/[id]">, "params">) {
  const user = await requireUser();
  const { id } = await params;
  return <TaskEditor userId={user.id} taskId={Number(id)} />;
}

export default function EditTaskPage({ params }: PageProps<"/tasks/[id]">) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <EditTask params={params} />
    </Suspense>
  );
}
