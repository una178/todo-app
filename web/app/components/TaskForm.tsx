"use client";

import { useState, type FormEvent } from "react";
import type { Task } from "@/lib/tasks";

export type TaskFormValues = {
  title: string;
  due_at: string | null;
  importance: number;
};

type TaskFormProps = {
  taskToEdit: Task | null;
  onSave: (taskId: number | null, values: TaskFormValues) => Promise<boolean>;
  onCancel: () => void;
  isSaving: boolean;
};

function getLocalDateAndTime(dueAt: string | null) {
  if (!dueAt) return { date: "", time: "" };

  const parsedDate = new Date(dueAt);
  if (Number.isNaN(parsedDate.getTime())) return { date: "", time: "" };

  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    date: `${parsedDate.getFullYear()}-${pad(parsedDate.getMonth() + 1)}-${pad(parsedDate.getDate())}`,
    time: `${pad(parsedDate.getHours())}:${pad(parsedDate.getMinutes())}`,
  };
}

export default function TaskForm({
  taskToEdit,
  onSave,
  onCancel,
  isSaving,
}: TaskFormProps) {
  const [title, setTitle] = useState(() => taskToEdit?.title ?? "");
  const [dueDate, setDueDate] = useState(
    () => getLocalDateAndTime(taskToEdit?.due_at ?? null).date,
  );
  const [dueTime, setDueTime] = useState(
    () => getLocalDateAndTime(taskToEdit?.due_at ?? null).time,
  );
  const [importance, setImportance] = useState(
    () => String(taskToEdit?.importance ?? 2),
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || isSaving) return;

    // 선택한 현지 날짜와 24시간제 시간을 Supabase timestamptz로 저장해요.
    const dueAtIso =
      dueDate && dueTime
        ? new Date(`${dueDate}T${dueTime}`).toISOString()
        : null;
    const wasSaved = await onSave(taskToEdit?.id ?? null, {
      title: trimmedTitle,
      due_at: dueAtIso,
      importance: Number(importance),
    });
    if (wasSaved && !taskToEdit) {
      setTitle("");
      setDueDate("");
      setDueTime("");
      setImportance("2");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-slate-600">
          {taskToEdit ? "할 일 제목 수정" : "할 일 제목"}
        </span>
        <input
          required
          maxLength={200}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="예: 산책하며 커피 사기"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-slate-600">
            마감 날짜
          </span>
          <input
            type="date"
            value={dueDate}
            required={Boolean(dueTime)}
            onChange={(event) => setDueDate(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-slate-600">
            마감 시간 <span className="font-medium text-slate-400">(24시간)</span>
          </span>
          <input
            type="time"
            lang="en-GB"
            step="60"
            value={dueTime}
            required={Boolean(dueDate)}
            onChange={(event) => setDueTime(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-slate-600">
            중요도
          </span>
          <select
            value={importance}
            onChange={(event) => setImportance(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
          >
            <option value="1">낮음</option>
            <option value="2">보통</option>
            <option value="3">높음</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        disabled={!title.trim() || isSaving}
        className="w-full rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:cursor-not-allowed disabled:bg-violet-300"
      >
        {isSaving
          ? "저장하고 있어요..."
          : taskToEdit
            ? "수정 완료"
            : "+ 할 일 추가"}
      </button>
      {taskToEdit && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
        >
          수정 취소
        </button>
      )}
    </form>
  );
}
