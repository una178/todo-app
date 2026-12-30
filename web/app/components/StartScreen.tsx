import Image from "next/image";
import Link from "next/link";
import friends from "@/app/images/friends.png";

export default function StartScreen() {
  return (
    <main className="screen-frame flex flex-col justify-center bg-linear-to-b from-sky via-[#f5f3fe] via-60% to-white to-85% text-center">
      <h1 className="text-[38px] leading-tight font-black tracking-tighter text-[#33283a]">
        Todo Pocket
      </h1>
      <p className="text-sub">할 일 하나씩, 친구와 한 뼘씩</p>
      <Image
        src={friends}
        alt="포켓 친구 곰, 코끼리쥐, 족제비, 고슴도치"
        preload
        className="max-h-[44dvh] w-full object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_88%,transparent)]"
      />
      <h2 className="text-[26px] leading-snug font-extrabold">
        작은 할 일이 모여
        <br />
        <span className="gradient-text">친구가 자라요</span>
      </h2>
      <p className="mt-2 text-sm text-sub">
        오늘의 첫걸음을 포켓 친구와 함께해요.
      </p>
      <Link href="/signup" className="primary-button mt-7">
        포켓 친구 만나기
      </Link>
      <p className="mt-4 text-sm text-sub">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="inline-block p-2 font-bold text-brand">
          로그인
        </Link>
      </p>
    </main>
  );
}
