import { supabase } from "@/lib/supabase";

// DB tasks 테이블에서 사용하는 컬럼만 화면에서 공유해요.
export type Task = {
  id: number;
  title: string;
  due_at: string | null;
  importance: number | null;
  is_done: boolean | null;
  postpone_count: number | null;
  created_at: string | null;
};

type NewTask = Pick<Task, "title" | "due_at" | "importance">;

const taskColumns =
  "id, title, due_at, importance, is_done, postpone_count, created_at";

export async function getTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from("tasks")
    .select(taskColumns)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function createTask(task: NewTask): Promise<Task> {
  const { data, error } = await supabase
    .from("tasks")
    .insert(task)
    .select(taskColumns)
    .single();

  if (error) throw error;
  return data;
}

export async function updateTaskCompletion(
  id: number,
  isDone: boolean,
): Promise<void> {
  const { error } = await supabase
    .from("tasks")
    .update({ is_done: isDone })
    .eq("id", id);

  if (error) throw error;
}
