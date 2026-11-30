"use client";

import { useState, type FormEvent } from "react";

type TaskFormProps = {
  onAdd: (
    title: string,
    dueAt: string | null,
    importance: number,
  ) => Promise<boolean>;
  isSaving: boolean;
};

export default function TaskForm({ onAdd, isSaving }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [importance, setImportance] = useState("2");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || isSaving) return;

    // 선택한 현지 날짜와 24시간제 시간을 Supabase timestamptz로 저장해요.
    const dueAtIso =
      dueDate && dueTime
        ? new Date(`${dueDate}T${dueTime}`).toISOString()
        : null;
    const wasAdded = await onAdd(trimmedTitle, dueAtIso, Number(importance));
    if (wasAdded) {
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
          할 일 제목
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
        {isSaving ? "추가하고 있어요..." : "+ 할 일 추가"}
      </button>
    </form>
  );
}
