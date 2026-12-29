import { Icon, a } from './theme.jsx';

// ═════════════════════════════════════════════════════════════
// Phone — fixed 390x844 design canvas inside a bezel, scaled to `width`.
// (The Flutter frame adds 10px padding + 1.5px border inside 410x864,
//  so the screen is actually laid out at 387x841.)
// ═════════════════════════════════════════════════════════════
const BEZEL = 10;
export const SCREEN = { w: 390, h: 844 };

export function PhoneFrame({ width = 280, children, dark = false, statusColor }) {
  const outerW = SCREEN.w + BEZEL * 2;
  const outerH = SCREEN.h + BEZEL * 2;
  const scale = width / outerW;
  const glyph = statusColor ?? (dark ? '#FFFFFF' : '#111111');

  return (
    <div className="phone" style={{ width, height: outerH * scale }}>
      <div className="phone-body" style={{ width: outerW, height: outerH, transform: `scale(${scale})` }}>
        <div className="phone-screen">
          <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
          {/* Status bar */}
          <div className="phone-status" style={{ color: glyph }}>
            <span style={{ fontSize: 15, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>9:41</span>
            <span style={{ flex: 1 }} />
            <Icon n="signal_cellular_alt" s={16} c={glyph} />
            <span style={{ width: 5 }} />
            <Icon n="wifi" s={16} c={glyph} />
            <span style={{ width: 5 }} />
            <Icon n="battery_full" s={19} c={glyph} />
          </div>
          {/* Dynamic island */}
          <div className="phone-island" style={{ left: (SCREEN.w - 100) / 2 }} />
          {/* Home indicator */}
          <div className="phone-home" style={{ left: (SCREEN.w - 128) / 2, background: a(glyph, 0.85) }} />
        </div>
      </div>
    </div>
  );
}
