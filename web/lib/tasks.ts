import { createClient } from "@/lib/supabase/client";

// DB tasks 테이블에서 사용하는 컬럼만 화면에서 공유해요.
export type Task = {
  id: number;
  user_id: string;
  title: string;
  due_at: string | null;
  importance: number | null;
  is_done: boolean | null;
  postpone_count: number | null;
  created_at: string | null;
};

export type TaskInput = Pick<Task, "title" | "due_at" | "importance">;
export type TaskChanges = Partial<
  Pick<Task, "title" | "due_at" | "importance" | "is_done">
>;

const taskColumns =
  "id, user_id, title, due_at, importance, is_done, postpone_count, created_at";

export async function getTasks(userId: string): Promise<Task[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select(taskColumns)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getTask(id: number, userId: string): Promise<Task> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select(taskColumns)
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (error) throw error;
  return data;
}

export async function createTask(
  task: TaskInput,
  userId: string,
): Promise<Task> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("tasks")
    .insert({ ...task, user_id: userId })
    .select(taskColumns)
    .single();

  if (error) throw error;
  return data;
}

export async function updateTask(
  id: number,
  userId: string,
  changes: TaskChanges,
): Promise<Task> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("tasks")
    .update(changes)
    .eq("id", id)
    .eq("user_id", userId)
    .select(taskColumns)
    .single();

  if (error) throw error;
  return data;
}

export async function deleteTask(id: number, userId: string): Promise<void> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", userId)
    .select("id")
    .single();

  if (error) throw error;
  if (!data) throw new Error("삭제할 할 일을 찾지 못했어요.");
}

export function getTaskErrorMessage(error: unknown, fallback: string) {
  const message =
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
      ? error.message
      : "";

  if (message.toLowerCase().includes("fetch")) {
    return "Supabase에 연결하지 못했어요. web/.env.local의 URL과 네트워크를 확인해 주세요.";
  }
  return message || fallback;
}
