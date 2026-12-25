/** Fine line icons for the Renovate page (stroke = currentColor). */
export type RenovateIconName = "comfort" | "energy" | "rent" | "return";

const P: Record<RenovateIconName, React.ReactNode> = {
  comfort: (
    <>
      <path d="M6 22v-6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6" />
      <path d="M4 22h24v4H4zM9 13V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
    </>
  ),
  energy: (
    <>
      <path d="M5 15 16 6l11 9" />
      <path d="M8 13v13h16V13" />
      <path d="m17 14-3.5 5h5L15 24" />
    </>
  ),
  rent: (
    <>
      <circle cx="11" cy="16" r="5" />
      <path d="M16 16h12M24 16v4M28 16v3" />
    </>
  ),
  return: (
    <>
      <path d="M26 16a10 10 0 1 1-3-7.1" />
      <path d="M26 6v5h-5" />
      <path d="M12 17l3 3 5-6" />
    </>
  ),
};

export function RenovateIcon({ name }: { name: RenovateIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
