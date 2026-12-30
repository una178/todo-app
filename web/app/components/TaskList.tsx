import Link from "next/link";
import { splitDueAt } from "@/lib/dates";
import type { Task } from "@/lib/tasks";

type TaskListProps = {
  tasks: Task[];
  showDate?: boolean;
  onToggle: (task: Task) => void;
};

const importanceLabels: Record<number, string> = {
  1: "낮음",
  2: "보통",
  3: "높음",
};

function formatDueAt(dueAt: string | null, showDate: boolean) {
  const { date, time } = splitDueAt(dueAt);
  const [, month, day] = date.split("-").map(Number);
  return [showDate && date && `${month}월 ${day}일`, time]
    .filter(Boolean)
    .join(" · ");
}

export default function TaskList({ tasks, showDate = false, onToggle }: TaskListProps) {
  return (
    <ul className="divide-y divide-line border-b border-line">
      {tasks.map((task) => {
        const dueText = formatDueAt(task.due_at, showDate);
        return (
          <li key={task.id} className="flex items-center gap-1">
            <button
              type="button"
              role="checkbox"
              aria-checked={Boolean(task.is_done)}
              aria-label={`${task.title} 완료`}
              onClick={() => onToggle(task)}
              className="group -ml-2.5 grid size-11 shrink-0 place-items-center"
            >
              <span className="grid size-[23px] place-items-center rounded-full border-[1.5px] border-slate-400 text-xs text-transparent group-aria-checked:border-brand group-aria-checked:bg-brand group-aria-checked:text-white">
                ✓
              </span>
            </button>

            <Link href={`/tasks/${task.id}`} className="min-w-0 flex-1 py-3 wrap-anywhere">
              <span className={`block font-bold ${task.is_done ? "text-sub line-through" : ""}`}>
                {task.title}
              </span>
              {dueText && <span className="block text-sm text-sub">{dueText}</span>}
            </Link>

            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs ${
                task.importance === 3
                  ? "bg-[#ffe6e1] font-bold text-[#a83425]"
                  : "bg-field text-sub"
              }`}
            >
              {importanceLabels[task.importance ?? 2] ?? "보통"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
