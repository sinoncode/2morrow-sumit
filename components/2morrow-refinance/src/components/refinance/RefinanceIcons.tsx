/** Fine line icons for the Refinance page (stroke = currentColor). */
export type RefinanceIconName = "restructure" | "release" | "adapt" | "rate";

const P: Record<RefinanceIconName, React.ReactNode> = {
  restructure: (
    <>
      <rect x="5" y="6" width="9" height="9" rx="1.5" />
      <rect x="18" y="17" width="9" height="9" rx="1.5" />
      <path d="M18 10h4a3 3 0 0 1 3 3v1M14 22h-4a3 3 0 0 1-3-3v-1" />
      <path d="m23 12 2 2 2-2M5 20l2-2 2 2" />
    </>
  ),
  release: (
    <>
      <path d="M5 15 16 6l11 9" />
      <path d="M8 13v13h16V13" />
      <path d="M16 24v-8M13 19l3-3 3 3" />
    </>
  ),
  adapt: (
    <>
      <circle cx="16" cy="16" r="10" />
      <path d="M16 10v6l4 3" />
      <path d="M26 6v4h-4" />
    </>
  ),
  rate: (
    <>
      <path d="M8 24 24 8" />
      <circle cx="10" cy="10" r="3" />
      <circle cx="22" cy="22" r="3" />
    </>
  ),
};

export function RefinanceIcon({ name }: { name: RefinanceIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
