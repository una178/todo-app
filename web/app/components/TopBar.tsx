import Link from "next/link";

type TopBarProps = { title: string; backHref: string };

export default function TopBar({ title, backHref }: TopBarProps) {
  return (
    <header className="-mx-2.5 mb-6 grid grid-cols-[44px_1fr_44px] items-center">
      <Link
        href={backHref}
        aria-label="뒤로 가기"
        className="grid h-11 place-items-center text-3xl leading-none"
      >
        ‹
      </Link>
      <h1 className="text-center text-[17px] font-bold">{title}</h1>
    </header>
  );
}
