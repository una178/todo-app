type SpeechBubbleProps = {
  message: string;
};

export default function SpeechBubble({ message }: SpeechBubbleProps) {
  return (
    <div className="relative rounded-2xl bg-white px-4 py-3 text-center text-sm font-bold text-slate-700 shadow-sm sm:text-base">
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-8 h-3 w-3 rotate-45 bg-white"
      />
      <p className="relative">{message}</p>
    </div>
  );
}
