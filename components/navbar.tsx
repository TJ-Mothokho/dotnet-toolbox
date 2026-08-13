import { useState } from "react";
import type { Colors, Page, NavFn } from "@/lib/theme";
import  Icon  from "@/components/icons";

interface NavbarProps {
  dark: boolean;
  setDark: (v: boolean) => void;
  page: Page;
  nav: NavFn;
  c: Colors;
}

function Logo({ c }: { c: Colors }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <div
        style={{
          width: 30,
          height: 30,
          background: `linear-gradient(135deg, ${c.blue}, ${c.purple})`,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round">
          <rect x="2" y="10" width="20" height="12" rx="2" />
          <path d="M9 10V8a3 3 0 0 1 6 0v2" />
          <line x1="2" y1="16" x2="22" y2="16" />
        </svg>
      </div>
      <div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 15,
            color: c.text,
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}>
          .NET Toolbox
        </div>
        <div
          style={{
            fontSize: 10,
            color: c.textSubtle,
            lineHeight: 1,
            letterSpacing: "0.01em",
          }}>
          Developer Tools
        </div>
      </div>
    </div>
  );
}

export function Navbar({ dark, setDark, page, nav, c }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: "Tools", page: "tools" },
    { label: "Database", page: "db-builder" },
    { label: "Converters", page: "cs-ts" },
    { label: "Code Gen", page: "cs-json" },
  ];

  const linkStyle = (active: boolean): React.CSSProperties => ({
    fontSize: 14,
    fontWeight: active ? 600 : 400,
    color: active ? c.text : c.textMuted,
    background: active ? c.surface : "transparent",
    border: "none",
    padding: "5px 10px",
    borderRadius: 6,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "color 0.15s",
    textDecoration: "none",
    display: "block",
    whiteSpace: "nowrap",
  });

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: c.bg,
        borderBottom: `1px solid ${c.border}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}>
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          height: 56,
          gap: 24,
        }}>
        {/* Logo */}
        <button
          onClick={() => nav("home")}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            flexShrink: 0,
          }}>
          <Logo c={c} />
        </button>

        {/* Desktop nav */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}
          className="hidden md:flex">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => nav(item.page)}
              style={linkStyle(page === item.page)}>
              {item.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginLeft: "auto",
            flexShrink: 0,
          }}>
          {/* Free badge */}
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: c.green,
              background: c.greenSubtle,
              border: `1px solid ${c.green}30`,
              borderRadius: 20,
              padding: "2px 8px",
              letterSpacing: "0.02em",
            }}
            className="hidden sm:inline">
            Free & Open
          </span>

          {/* GitHub */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              color: c.textMuted,
              border: `1px solid ${c.border}`,
              borderRadius: 7,
              background: "transparent",
              textDecoration: "none",
              transition: "color 0.15s, border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = c.text;
              el.style.borderColor = c.textMuted;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = c.textMuted;
              el.style.borderColor = c.border;
            }}>
            <Icon name="github" size={16} />
          </a>

          {/* Theme toggle */}
          <button
            onClick={() => setDark(!dark)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              color: c.textMuted,
              border: `1px solid ${c.border}`,
              borderRadius: 7,
              background: "transparent",
              cursor: "pointer",
              transition: "color 0.15s, border-color 0.15s",
            }}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = c.text;
              el.style.borderColor = c.textMuted;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = c.textMuted;
              el.style.borderColor = c.border;
            }}>
            <Icon name={dark ? "sun" : "moon"} size={16} />
          </button>

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              color: c.textMuted,
              border: `1px solid ${c.border}`,
              borderRadius: 7,
              background: "transparent",
              cursor: "pointer",
            }}
            className="md:hidden">
            <Icon name={mobileOpen ? "x" : "menu"} size={16} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: c.surface,
            borderTop: `1px solid ${c.border}`,
            padding: "8px 24px 16px",
          }}
          className="md:hidden">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => {
                nav(item.page);
                setMobileOpen(false);
              }}
              style={{
                ...linkStyle(page === item.page),
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                marginBottom: 2,
              }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
