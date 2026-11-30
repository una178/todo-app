import SpeechBubble from "@/app/components/SpeechBubble";

export type CharacterStatus = "default" | "happy" | "levelup";

type CharacterProps = {
  status: CharacterStatus;
  affection: number;
  level: number;
};

const characterLooks: Record<
  CharacterStatus,
  { emoji: string; label: string; message: string }
> = {
  default: {
    emoji: "🐻",
    label: "기본 모습의 곰 캐릭터",
    message: "오늘은 뭐부터 해볼까?",
  },
  happy: {
    emoji: "🐻‍❄️",
    label: "기뻐하는 곰 캐릭터",
    message: "좋아! 하나씩 같이 해보자!",
  },
  levelup: {
    emoji: "🐻✨",
    label: "레벨업한 곰 캐릭터",
    message: "우와, 한 단계 더 성장했어!",
  },
};

export default function Character({
  status,
  affection,
  level,
}: CharacterProps) {
  const appearance = characterLooks[status];

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      {/* 이 이모지 영역은 나중에 캐릭터 이미지 컴포넌트로 바꿀 수 있어요. */}
      <div
        role="img"
        aria-label={appearance.label}
        className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white/80 text-5xl shadow-sm ring-4 ring-white/60 sm:h-32 sm:w-32 sm:text-6xl"
      >
        {appearance.emoji}
      </div>

      <div className="min-w-0 flex-1">
        <SpeechBubble message={appearance.message} />
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold sm:text-sm">
          <span className="rounded-full bg-white/80 px-3 py-1.5 text-rose-500">
            ♥ 친밀도 {affection}
          </span>
          <span className="rounded-full bg-violet-500 px-3 py-1.5 text-white">
            Lv. {level}
          </span>
        </div>
      </div>
    </div>
  );
}
