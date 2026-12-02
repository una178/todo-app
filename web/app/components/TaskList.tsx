import type { Task } from "@/lib/tasks";

type TaskListProps = {
  tasks: Task[];
  isLoading: boolean;
  hasLoadError: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

const importanceLabels: Record<number, string> = {
  1: "낮음",
  2: "보통",
  3: "높음",
};

function formatDueAt(dueAt: string | null) {
  if (!dueAt) return "마감 시간 없음";

  const date = new Date(dueAt);
  if (Number.isNaN(date.getTime())) return "마감 시간 없음";

  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export default function TaskList({
  tasks,
  isLoading,
  hasLoadError,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  if (isLoading) {
    return (
      <p className="rounded-2xl bg-white px-5 py-8 text-center text-sm font-medium text-slate-400 shadow-sm ring-1 ring-slate-100">
        할 일을 불러오고 있어요...
      </p>
    );
  }

  if (tasks.length === 0 && hasLoadError) return null;

  if (tasks.length === 0) {
    return (
      <p className="rounded-2xl bg-white px-5 py-8 text-center text-sm font-medium text-slate-400 shadow-sm ring-1 ring-slate-100">
        아직 할 일이 없어요. 아래에서 첫 할 일을 추가해 보세요!
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:gap-4 sm:px-5"
        >
          <button
            type="button"
            aria-label={
              task.is_done
                ? `${task.title} 완료 취소`
                : `${task.title} 완료 처리`
            }
            aria-pressed={Boolean(task.is_done)}
            onClick={() => onToggle(task)}
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
              task.is_done
                ? "border-violet-500 bg-violet-500 text-white"
                : "border-slate-300 bg-white hover:border-violet-400"
            }`}
          >
            {task.is_done && (
              <span aria-hidden="true" className="text-sm leading-none">
                ✓
              </span>
            )}
          </button>

          <div className="min-w-0 flex-1">
            <p
              className={`truncate font-bold ${
                task.is_done ? "text-slate-400 line-through" : "text-slate-800"
              }`}
            >
              {task.title}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400">
              {formatDueAt(task.due_at)}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                task.importance === 3
                  ? "bg-rose-50 text-rose-600"
                  : task.importance === 1
                    ? "bg-slate-100 text-slate-500"
                    : "bg-amber-50 text-amber-600"
              }`}
            >
              중요도 {importanceLabels[task.importance ?? 2] ?? "보통"}
            </span>
            <div className="flex gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="text-violet-600 hover:text-violet-800"
              >
                수정
              </button>
              <button
                type="button"
                onClick={() => onDelete(task)}
                className="text-rose-500 hover:text-rose-700"
              >
                삭제
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
