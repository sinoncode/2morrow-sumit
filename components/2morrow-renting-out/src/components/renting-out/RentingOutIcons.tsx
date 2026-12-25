/** Fine line icons for the Rent page (stroke = currentColor). */
export type RentingOutIconName = "key" | "income" | "door" | "globe";

const P: Record<RentingOutIconName, React.ReactNode> = {
  key: (
    <>
      <circle cx="11" cy="16" r="5" />
      <path d="M16 16h12M24 16v4M28 16v3" />
      <circle cx="11" cy="16" r="1.5" />
    </>
  ),
  income: (
    <>
      <rect x="5" y="7" width="22" height="20" rx="3" />
      <path d="M5 12h22M10 4v5M22 4v5" />
      <path d="M16 15.5v8M18.6 17.2c-.5-.8-1.5-1.2-2.6-1.2-1.6 0-2.6.8-2.6 1.9 0 2.6 5.4 1.4 5.4 4 0 1.1-1.1 1.9-2.8 1.9-1.2 0-2.2-.5-2.7-1.3" />
    </>
  ),
  door: (
    <>
      <path d="M7 27V6h14v21" />
      <path d="M21 9l5 2v16" />
      <path d="M4 27h24" />
      <circle cx="17.5" cy="17" r="1" />
    </>
  ),
  globe: (
    <>
      <circle cx="16" cy="16" r="10" />
      <path d="M6 16h20M16 6c2.8 2.8 4.2 6.1 4.2 10s-1.4 7.2-4.2 10c-2.8-2.8-4.2-6.1-4.2-10S13.2 8.8 16 6Z" />
    </>
  ),
};

export function RentingOutIcon({ name }: { name: RentingOutIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
