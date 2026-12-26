/** Thin line flanked by two diamonds — the invitation's signature separator. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="divider__diamond" />
      <span className="divider__line" />
      <span className="divider__diamond" />
    </div>
  );
}
