import Link from "next/link";

const menu = [
  { id: "today", href: "/", label: "오늘", icon: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { id: "calendar", href: "/calendar", label: "캘린더", icon: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4" },
  { id: "me", href: "/me", label: "내 정보", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c0-4 3-6 7-6s7 2 7 6" },
] as const;

type BottomNavProps = { current: (typeof menu)[number]["id"] };

export default function BottomNav({ current }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 mx-auto flex max-w-[430px] items-center justify-center gap-3 bg-linear-to-b from-transparent to-white to-45% px-6 pt-3 pb-[calc(18px+env(safe-area-inset-bottom))]">
      <div className="flex rounded-full bg-white p-1.5 shadow-lg shadow-slate-300/50">
        {menu.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={item.id === current ? "page" : undefined}
            className="grid w-[74px] justify-items-center rounded-full py-1.5 text-[11px] text-sub aria-[current]:bg-blue-50 aria-[current]:font-bold aria-[current]:text-brand"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-[22px] fill-none stroke-current stroke-[1.8]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={item.icon} />
            </svg>
            {item.label}
          </Link>
        ))}
      </div>
      <Link
        href="/tasks/new"
        aria-label="할 일 추가"
        className="grid size-[54px] shrink-0 place-items-center rounded-full bg-linear-to-br from-[#3d84f0] to-brand-violet text-3xl leading-none text-white shadow-lg shadow-blue-300/60"
      >
        +
      </Link>
    </nav>
  );
}
