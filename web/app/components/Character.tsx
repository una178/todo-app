import Image from "next/image";
import bear from "@/app/images/bear.png";

type CharacterProps = { level: number; message: string };

export default function Character({ level, message }: CharacterProps) {
  return (
    <section
      aria-label="함께하는 캐릭터"
      className="flex items-center justify-between gap-3 rounded-3xl bg-linear-to-r from-[#e3e9ff] to-[#efe9fb] py-3 pr-3 pl-5"
    >
      <div>
        <p className="font-bold">
          곰 <span className="ml-1 text-sm text-brand">Lv. {level}</span>
        </p>
        <p className="mt-1 text-sm text-sub">{message}</p>
      </div>
      <Image src={bear} alt="곰 캐릭터" width={96} className="rounded-3xl" />
    </section>
  );
}
