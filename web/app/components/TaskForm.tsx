"use client";

import { useState, type FormEvent } from "react";
import { NO_TIME, splitDueAt, toDateText } from "@/lib/dates";
import type { Task, TaskInput } from "@/lib/tasks";

type TaskFormProps = {
  taskToEdit: Task | null;
  onSave: (values: TaskInput) => Promise<void>;
  isSaving: boolean;
};

const importanceOptions = [
  { value: 3, label: "높음" },
  { value: 2, label: "보통" },
  { value: 1, label: "낮음" },
];

export default function TaskForm({ taskToEdit, onSave, isSaving }: TaskFormProps) {
  const [title, setTitle] = useState(taskToEdit?.title ?? "");
  const [due, setDue] = useState(() =>
    taskToEdit
      ? splitDueAt(taskToEdit.due_at)
      : { date: toDateText(new Date()), time: "" },
  );
  const [importance, setImportance] = useState(taskToEdit?.importance ?? 2);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || isSaving) return;

    void onSave({
      title: title.trim(),
      // 선택한 현지 날짜와 시간을 Supabase timestamptz로 저장해요.
      due_at: due.date
        ? new Date(`${due.date}T${due.time || NO_TIME}`).toISOString()
        : null,
      importance,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <label className="grid gap-1 text-sm font-bold">
        할 일
        <input
          required
          autoFocus
          maxLength={200}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="무엇을 해볼까요?"
          className="w-full border-b-2 border-line py-2 text-[22px] font-bold outline-none focus:border-brand"
        />
      </label>

      <fieldset>
        <legend className="mb-2 text-sm font-bold">중요도</legend>
        <div className="flex gap-2">
          {importanceOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={importance === option.value}
              onClick={() => setImportance(option.value)}
              className="rounded-full bg-field px-5 py-2.5 text-sm aria-pressed:bg-brand aria-pressed:font-bold aria-pressed:text-white"
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="divide-y divide-line rounded-2xl border border-line bg-white font-semibold">
        <label className="flex items-center justify-between px-4 py-3">
          날짜
          <input
            type="date"
            value={due.date}
            required={Boolean(due.time)}
            onChange={(event) => setDue({ ...due, date: event.target.value })}
            className="font-normal"
          />
        </label>
        <label className="flex items-center justify-between px-4 py-3">
          시간
          <input
            type="time"
            value={due.time}
            onChange={(event) => setDue({ ...due, time: event.target.value })}
            className="font-normal"
          />
        </label>
      </div>

      <button type="submit" disabled={!title.trim() || isSaving} className="primary-button">
        {isSaving ? "저장하고 있어요..." : "저장하기"}
      </button>
    </form>
  );
}
