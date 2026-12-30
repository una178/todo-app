"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import TaskForm from "@/app/components/TaskForm";
import TopBar from "@/app/components/TopBar";
import {
  createTask,
  deleteTask,
  getTask,
  getTaskErrorMessage,
  updateTask,
  type Task,
  type TaskInput,
} from "@/lib/tasks";

type TaskEditorProps = { userId: string; taskId: number | null };

const noSubscribe = () => () => {};

export default function TaskEditor({ userId, taskId }: TaskEditorProps) {
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // 오늘 날짜는 서버가 아니라 사용자의 기기 시간을 기준으로 채워요.
  const isBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);

  useEffect(() => {
    if (taskId === null) return;
    getTask(taskId, userId)
      .then(setTask)
      .catch(() => setErrorMessage("할 일을 찾을 수 없어요."));
  }, [taskId, userId]);

  async function run(work: () => Promise<unknown>, fallback: string) {
    setIsSaving(true);
    setErrorMessage(null);
    try {
      await work();
      // Next.js가 떠난 화면의 상태를 기억하므로, 다음에 열 때를 위해 비워 둬요.
      setTask(null);
      setFormKey((key) => key + 1);
      router.push("/");
    } catch (error) {
      setErrorMessage(getTaskErrorMessage(error, fallback));
    } finally {
      setIsSaving(false);
    }
  }

  function handleSave(values: TaskInput) {
    return run(
      () =>
        taskId === null
          ? createTask(values, userId)
          : updateTask(taskId, userId, values),
      "할 일을 저장하지 못했어요.",
    );
  }

  function handleDelete() {
    if (!task || !window.confirm(`"${task.title}" 할 일을 삭제할까요?`)) return;
    void run(() => deleteTask(task.id, userId), "할 일을 삭제하지 못했어요.");
  }

  const isReady = taskId === null ? isBrowser : task !== null;

  return (
    <main className="screen-frame">
      <TopBar title={taskId === null ? "할 일 추가" : "할 일 수정"} backHref="/" />
      {errorMessage && (
        <p role="alert" className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </p>
      )}
      {isReady && (
        <TaskForm
          key={formKey}
          taskToEdit={task}
          onSave={handleSave}
          isSaving={isSaving}
        />
      )}
      {task && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={isSaving}
          className="mx-auto mt-4 block px-5 py-2.5 font-semibold text-rose-600 disabled:opacity-60"
        >
          삭제하기
        </button>
      )}
    </main>
  );
}
