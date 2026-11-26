export function Logo({ light = false }: { light?: boolean }) {
  return <span className={light ? "logo logo-w" : "logo"} role="img" aria-label="Soothsayer Analytics" />;
}
