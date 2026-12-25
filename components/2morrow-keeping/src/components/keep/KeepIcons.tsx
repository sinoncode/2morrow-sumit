/** Fine line icons for the Keep page (stroke = currentColor). */
export type KeepIconName = "shield" | "market" | "return" | "family" | "wallet" | "file" | "tools" | "distance";

const P: Record<KeepIconName, React.ReactNode> = {
  shield: (
    <>
      <path d="M16 4 26 8v7c0 6.5-4.2 11-10 13-5.8-2-10-6.5-10-13V8l10-4Z" />
      <path d="m11.5 16 3 3 6-6.5" />
    </>
  ),
  market: (
    <>
      <path d="M5 26h22" />
      <path d="M7 21l5-5 4 3 9-9" />
      <path d="M20 10h5v5" />
    </>
  ),
  return: (
    <>
      <path d="M5 15 16 6l11 9" />
      <path d="M8 13v13h16V13" />
      <path d="M19.5 21h-7M15 18.5 12.5 21l2.5 2.5" />
    </>
  ),
  family: (
    <>
      <circle cx="11" cy="11" r="3" />
      <circle cx="21.5" cy="13" r="2.4" />
      <path d="M5.5 26v-3a5.5 5.5 0 0 1 11 0v3M17 26v-2.5a4.5 4.5 0 0 1 9 0V26" />
    </>
  ),
  wallet: (
    <>
      <rect x="4" y="9" width="24" height="17" rx="3" />
      <path d="M4 13h24M7 9l13-4 2 4" />
      <circle cx="22" cy="19" r="1.4" />
    </>
  ),
  file: (
    <>
      <path d="M8 4h11l6 6v18H8Z" />
      <path d="M19 4v6h6M12 16h9M12 20h9M12 24h6" />
    </>
  ),
  tools: (
    <>
      <path d="M19.5 6.5a5 5 0 0 0-6.2 6.4L5.5 20.7a2.4 2.4 0 0 0 3.4 3.4l7.8-7.8a5 5 0 0 0 6.4-6.2l-3 3-3-.6-.6-3Z" />
    </>
  ),
  distance: (
    <>
      <circle cx="8" cy="22" r="3" />
      <circle cx="24" cy="10" r="3" />
      <path d="M10.5 20c3-1 4-3 5.5-5.5S20 11 21.5 11" strokeDasharray="2 2.5" />
    </>
  ),
};

export function KeepIcon({ name }: { name: KeepIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
