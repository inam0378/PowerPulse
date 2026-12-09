// Pages render straight away (no entrance animation), which keeps first paint fast on mobile.
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
