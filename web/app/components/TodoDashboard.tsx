"use client";

import { useEffect, useState } from "react";
import Character, { type CharacterStatus } from "@/app/components/Character";
import LogoutButton from "@/app/components/LogoutButton";
import TaskForm, { type TaskFormValues } from "@/app/components/TaskForm";
import TaskList from "@/app/components/TaskList";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  type Task,
} from "@/lib/tasks";

type TodoDashboardProps = {
  userId: string;
};

function getTaskErrorMessage(error: unknown, fallback: string) {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "object" &&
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

export default function TodoDashboard({ userId }: TodoDashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [characterStatus, setCharacterStatus] =
    useState<CharacterStatus>("default");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getTasks(userId)
      .then((loadedTasks) => {
        if (isMounted) {
          setTasks(loadedTasks);
          setHasLoadError(false);
        }
      })
      .catch((error: unknown) => {
        if (!isMounted) return;
        setHasLoadError(true);
        setErrorMessage(
          getTaskErrorMessage(error, "할 일을 불러오지 못했어요."),
        );
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  async function handleSaveTask(
    taskId: number | null,
    values: TaskFormValues,
  ): Promise<boolean> {
    try {
      setIsSaving(true);
      setErrorMessage(null);

      if (taskId !== null) {
        const updatedTask = await updateTask(taskId, userId, values);
        setTasks((currentTasks) =>
          currentTasks.map((task) =>
            task.id === taskId ? updatedTask : task,
          ),
        );
        setEditingTask(null);
      } else {
        const newTask = await createTask(values, userId);
        setTasks((currentTasks) => [newTask, ...currentTasks]);
        setCharacterStatus("happy");
      }

      return true;
    } catch (error) {
      setErrorMessage(
        getTaskErrorMessage(error, "할 일을 저장하지 못했어요."),
      );
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleTask(task: Task) {
    try {
      setErrorMessage(null);
      const updatedTask = await updateTask(task.id, userId, {
        is_done: !task.is_done,
      });
      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item.id === task.id ? updatedTask : item,
        ),
      );
    } catch (error) {
      setErrorMessage(
        getTaskErrorMessage(error, "완료 상태를 바꾸지 못했어요."),
      );
    }
  }

  async function handleDeleteTask(task: Task) {
    if (!window.confirm(`"${task.title}" 할 일을 삭제할까요?`)) return;

    try {
      setErrorMessage(null);
      await deleteTask(task.id, userId);
      setTasks((currentTasks) =>
        currentTasks.filter((item) => item.id !== task.id),
      );
      if (editingTask?.id === task.id) setEditingTask(null);
    } catch (error) {
      setErrorMessage(
        getTaskErrorMessage(error, "할 일을 삭제하지 못했어요."),
      );
    }
  }

  const completedCount = tasks.filter((task) => task.is_done).length;

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      <header className="mb-7 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold tracking-wide text-violet-500">
            LITTLE STEPS, BIG DAYS
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-800">
            오늘의 할 일
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-100 sm:px-4">
            <span className="mr-1.5" aria-hidden="true">
              ✨
            </span>
            {completedCount}개 완료
          </div>
          <LogoutButton />
        </div>
      </header>

      <section
        aria-label="함께하는 캐릭터"
        className="mb-8 rounded-[2rem] bg-gradient-to-br from-violet-100 via-fuchsia-50 to-amber-50 p-5 shadow-sm sm:p-7"
      >
        <Character status={characterStatus} affection={0} level={1} />
      </section>

      <section aria-labelledby="task-list-heading">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400">하나씩 해내 봐요</p>
            <h2
              id="task-list-heading"
              className="mt-0.5 text-xl font-extrabold text-slate-800"
            >
              할 일 목록
            </h2>
          </div>
          <span className="text-sm font-semibold text-slate-400">
            {tasks.length}개
          </span>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
          >
            {errorMessage}
          </p>
        )}

        <TaskList
          tasks={tasks}
          isLoading={isLoading}
          hasLoadError={hasLoadError}
          onToggle={handleToggleTask}
          onEdit={setEditingTask}
          onDelete={handleDeleteTask}
        />
      </section>

      <section
        aria-labelledby="task-form-heading"
        className="mt-8 rounded-[1.75rem] bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-6"
      >
        <div className="mb-5">
          <p className="text-sm font-medium text-violet-500">새로운 한 걸음</p>
          <h2
            id="task-form-heading"
            className="mt-0.5 text-lg font-extrabold text-slate-800"
          >
            {editingTask ? "할 일 수정하기" : "할 일 추가하기"}
          </h2>
        </div>
        <TaskForm
          key={editingTask?.id ?? "new-task"}
          taskToEdit={editingTask}
          onSave={handleSaveTask}
          onCancel={() => setEditingTask(null)}
          isSaving={isSaving}
        />
      </section>

      <p className="mt-7 text-center text-xs font-medium text-slate-400">
        작은 일도 해내면 충분히 멋져요 🌱
      </p>
    </main>
  );
}
