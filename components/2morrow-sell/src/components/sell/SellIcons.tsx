/** Fine line icons for section 03 (stroke = currentColor, 2Morrow blue by default). */
export type IconName = "capital" | "abroad" | "retire" | "reinvest" | "simplify" | "family";

const P: Record<IconName, React.ReactNode> = {
  // key opening a house
  capital: (
    <>
      <path d="M4 15.5 16 6l12 9.5" />
      <path d="M7 13.5V26h18V13.5" />
      <circle cx="13.5" cy="19.5" r="2.6" />
      <path d="M16 19.5h5.5M19.5 19.5v2.2" />
    </>
  ),
  // globe + plane path
  abroad: (
    <>
      <circle cx="15" cy="17" r="9" />
      <path d="M6 17h18M15 8c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S12.4 10.6 15 8Z" />
      <path d="m22 6.5 5 -1-1 5" />
      <path d="M27 5.5 21.5 11" />
    </>
  ),
  // sun over horizon
  retire: (
    <>
      <path d="M5 22h22M8 26h16" />
      <path d="M9.5 22a6.5 6.5 0 0 1 13 0" />
      <path d="M16 8v3M8.2 11.2l2.1 2.1M23.8 11.2l-2.1 2.1M4.5 17.5h2.5M25 17.5h2.5" />
    </>
  ),
  // rising chart with coin
  reinvest: (
    <>
      <path d="M5 26h22" />
      <path d="M7 21l6-6 4 4 8-9" />
      <path d="M20 10h5v5" />
      <circle cx="9.5" cy="9" r="3.5" />
    </>
  ),
  // feather / lightness
  simplify: (
    <>
      <path d="M8 24c0-9 6-15 17-17-1 9-7 16-17 17Z" />
      <path d="M8 24 19 13" />
      <path d="M5 27l3-3" />
    </>
  ),
  // family under roof
  family: (
    <>
      <path d="M4 14 16 5l12 9" />
      <circle cx="12" cy="15.5" r="2.5" />
      <circle cx="20.5" cy="17" r="2" />
      <path d="M7.5 26v-2.5a4.5 4.5 0 0 1 9 0V26M17 26v-2a3.5 3.5 0 0 1 7 0v2" />
    </>
  ),
};

export function GoalIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </svg>
  );
}
