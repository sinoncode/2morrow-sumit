/** Fine line icons for the Develop or densify page (stroke = currentColor). */
export type DevelopDensifyIconName = "extend" | "convert" | "unit" | "rebuild";

const P: Record<DevelopDensifyIconName, React.ReactNode> = {
  extend: (
    <>
      <path d="M4 16 12 9l8 7" />
      <path d="M6 14v12h12V14" />
      <path d="M18 18h9v8h-9" strokeDasharray="2 2" />
    </>
  ),
  convert: (
    <>
      <path d="M5 14 16 5l11 9" />
      <path d="M8 12v14h16V12" />
      <path d="M12 26v-6h8v6M13 15h6" />
    </>
  ),
  unit: (
    <>
      <rect x="6" y="6" width="20" height="20" rx="1.5" />
      <path d="M6 16h20M16 6v20" />
      <path d="M21 9.5v3M19.5 11h3" />
    </>
  ),
  rebuild: (
    <>
      <path d="M4 26h24" />
      <path d="M8 26V12h7v14M15 26V7h9v19" />
      <path d="M18 11h3M18 15h3M18 19h3M10.5 16h2M10.5 20h2" />
    </>
  ),
};

export function DevelopDensifyIcon({ name }: { name: DevelopDensifyIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
