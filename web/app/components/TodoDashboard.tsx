"use client";

import { useEffect, useState } from "react";
import BottomNav from "@/app/components/BottomNav";
import Character from "@/app/components/Character";
import LoadingScreen from "@/app/components/LoadingScreen";
import TaskList from "@/app/components/TaskList";
import { splitDueAt, toDateText } from "@/lib/dates";
import { getTaskErrorMessage, getTasks, updateTask, type Task } from "@/lib/tasks";

type TodoDashboardProps = { userId: string; nickname: string };

// 중요한 일 먼저, 중요도가 같으면 마감이 빠른 일 먼저
function byImportance(a: Task, b: Task) {
  return (
    (b.importance ?? 2) - (a.importance ?? 2) ||
    (a.due_at ? Date.parse(a.due_at) : Infinity) -
      (b.due_at ? Date.parse(b.due_at) : Infinity) ||
    a.id - b.id
  );
}

function getMessage(done: number, total: number) {
  if (total > 0 && done === total) return "오늘 할 일을 다 했어요. 최고예요!";
  if (done > 0) return `벌써 ${done}개나 했어요!`;
  return "한 걸음이 가장 커요";
}

export default function TodoDashboard({ userId, nickname }: TodoDashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getTasks(userId)
      .then((loadedTasks) => {
        if (isMounted) setTasks(loadedTasks);
      })
      .catch((error: unknown) => {
        if (!isMounted) return;
        setHasLoadError(true);
        setErrorMessage(getTaskErrorMessage(error, "할 일을 불러오지 못했어요."));
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  async function handleToggle(task: Task) {
    try {
      setErrorMessage(null);
      const updatedTask = await updateTask(task.id, userId, { is_done: !task.is_done });
      setTasks((current) =>
        current.map((item) => (item.id === task.id ? updatedTask : item)),
      );
    } catch (error) {
      setErrorMessage(getTaskErrorMessage(error, "완료 상태를 바꾸지 못했어요."));
    }
  }

  if (isLoading) return <LoadingScreen />;

  const now = new Date();
  const today = toDateText(now);
  const sorted = [...tasks].sort(byImportance);
  const dateOf = (task: Task) => splitDueAt(task.due_at).date;
  // 마감이 없는 할 일은 오늘 목록에 함께 보여줘요.
  const todayTasks = sorted.filter((task) => !dateOf(task) || dateOf(task) === today);
  const lateTasks = sorted.filter((task) => dateOf(task) && dateOf(task) < today && !task.is_done);
  const laterTasks = sorted.filter((task) => dateOf(task) > today);
  const doneCount = todayTasks.filter((task) => task.is_done).length;

  return (
    <main className="screen-frame pb-32">
      <p className="text-sm text-sub">
        {now.toLocaleDateString("ko-KR", { month: "long", day: "numeric", weekday: "long" })}
      </p>
      <h1 className="mt-1.5 mb-4 text-[27px] leading-snug font-extrabold">
        {nickname}님, 오늘도
        <br />
        <span className="gradient-text">한 걸음씩 해봐요</span>
      </h1>

      {/* 레벨은 characters 표를 연결하면 실제 값으로 바꿔요. (7주차) */}
      <Character level={1} message={getMessage(doneCount, todayTasks.length)} />

      {errorMessage && (
        <p role="alert" className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </p>
      )}

      {lateTasks.length > 0 && (
        <section>
          <h2 className="mt-7 mb-1 text-lg font-bold">밀린 할 일</h2>
          <TaskList tasks={lateTasks} showDate onToggle={handleToggle} />
        </section>
      )}

      {!hasLoadError && (
        <section>
          <h2 className="mt-7 mb-1 flex items-baseline justify-between text-lg font-bold">
            오늘 할 일
            <span className="text-sm font-normal text-sub">
              <b className="text-brand">{doneCount}</b> / {todayTasks.length} 완료
            </span>
          </h2>
          {todayTasks.length > 0 ? (
            <TaskList tasks={todayTasks} onToggle={handleToggle} />
          ) : (
            <p className="py-8 text-center text-sub">
              아직 오늘 할 일이 없어요.
              <br />
              아래 + 버튼으로 하나 담아 볼까요?
            </p>
          )}
        </section>
      )}

      {laterTasks.length > 0 && (
        <section>
          <h2 className="mt-7 mb-1 text-lg font-bold">다가오는 할 일</h2>
          <TaskList tasks={laterTasks} showDate onToggle={handleToggle} />
        </section>
      )}

      <BottomNav current="today" />
    </main>
  );
}
