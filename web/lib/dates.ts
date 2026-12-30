// 시간을 고르지 않은 할 일은 그날 23:59로 저장하고, 화면에는 시간을 보여주지 않아요.
export const NO_TIME = "23:59";

const pad = (value: number) => String(value).padStart(2, "0");

export function toDateText(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function splitDueAt(dueAt: string | null) {
  const date = dueAt ? new Date(dueAt) : null;
  if (!date || Number.isNaN(date.getTime())) return { date: "", time: "" };

  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return { date: toDateText(date), time: time === NO_TIME ? "" : time };
}
