import type { Colors, NavFn } from "@/lib/theme";
import Icon from "@/components/icons";

interface HomePageProps {
  nav: NavFn;
  c: Colors;
}

function ToolCard({
  icon,
  title,
  description,
  badge,
  badgeColor,
  onClick,
  c,
}: {
  icon: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
  onClick: () => void;
  c: Colors;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        background: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: 12,
        padding: "28px 28px 22px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        transition: "border-color 0.15s, transform 0.2s, box-shadow 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = c.blue + "55";
        el.style.transform = "translateY(-3px)";
        el.style.boxShadow = `0 12px 32px rgba(0,0,0,0.25)`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = c.border;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}>
      {/* Top row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}>
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 12,
            background: c.blueSubtle,
            border: `1px solid ${c.blue}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c.blue,
            flexShrink: 0,
          }}>
          <Icon name={icon} size={22} />
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: badgeColor,
            background: badgeColor + "18",
            border: `1px solid ${badgeColor}30`,
            borderRadius: 20,
            padding: "3px 10px",
            letterSpacing: "0.04em",
          }}>
          {badge}
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 19,
            color: c.text,
            marginBottom: 8,
            letterSpacing: "-0.015em",
            lineHeight: 1.2,
          }}>
          {title}
        </div>
        <div style={{ fontSize: 14, color: c.textMuted, lineHeight: 1.65 }}>
          {description}
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          fontWeight: 600,
          color: c.blue,
        }}>
        Open Tool
        <Icon name="arrow-right" size={14} />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  c,
}: {
  icon: string;
  title: string;
  description: string;
  c: Colors;
}) {
  return (
    <div
      style={{
        background: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: 10,
        padding: "18px 20px",
        display: "flex",
        gap: 14,
        alignItems: "flex-start",
      }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 8,
          flexShrink: 0,
          background: c.blueSubtle,
          border: `1px solid ${c.blue}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: c.blue,
        }}>
        <Icon name={icon} size={16} />
      </div>
      <div>
        <div
          style={{
            fontWeight: 600,
            fontSize: 14,
            color: c.text,
            marginBottom: 4,
          }}>
          {title}
        </div>
        <div style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.55 }}>
          {description}
        </div>
      </div>
    </div>
  );
}

const HomePage = ({ nav, c }: HomePageProps) => {
  return (
    <div style={{ background: c.bg }}>
      {/* Hero */}
      <div
        style={{
          background: c.surface,
          borderBottom: `1px solid ${c.border}`,
        }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "80px 24px 72px",
            textAlign: "center",
            position: "relative",
          }}>
          {/* Subtle dot grid decoration */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              overflow: "hidden",
              borderRadius: 0,
              backgroundImage: `radial-gradient(circle, ${c.border} 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
              opacity: 0.35,
            }}
          />

          <div style={{ position: "relative" }}>
            {/* Pill badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 28,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: c.blue,
                background: c.blueSubtle,
                border: `1px solid ${c.blue}30`,
                borderRadius: 20,
                padding: "5px 14px",
              }}>
              <Icon name="sparkles" size={11} />
              Free, open source, and runs entirely in your browser
            </div>

            <h1
              style={{
                fontSize: "clamp(34px, 5.5vw, 60px)",
                fontWeight: 900,
                color: c.text,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                marginBottom: 20,
              }}>
              Your .NET Developer
              <br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${c.blue}, ${c.purple})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                Toolbox.
              </span>
            </h1>

            <p
              style={{
                fontSize: "clamp(16px, 2.2vw, 19px)",
                color: c.textMuted,
                lineHeight: 1.7,
                maxWidth: 560,
                margin: "0 auto 36px",
              }}>
              Build databases, convert C# models, and generate developer-ready
              code — all in your browser.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}>
              <button
                onClick={() => nav("tools")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 26px",
                  background: c.blue,
                  color: "#fff",
                  border: "none",
                  borderRadius: 9,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  letterSpacing: "0.01em",
                  boxShadow: `0 4px 16px ${c.blue}40`,
                  transition: "opacity 0.15s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.opacity = "0.88";
                  b.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.opacity = "1";
                  b.style.transform = "translateY(0)";
                }}>
                <Icon name="layers" size={16} />
                Explore Tools
              </button>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 26px",
                  background: "transparent",
                  color: c.text,
                  border: `1px solid ${c.border}`,
                  borderRadius: 9,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "none",
                  fontFamily: "inherit",
                  transition: "border-color 0.15s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.borderColor =
                    c.textMuted)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.borderColor =
                    c.border)
                }>
                <Icon name="github" size={16} />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Tools */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: c.blue,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
            Popular Tools
          </div>
          <h2
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: c.text,
              letterSpacing: "-0.025em",
              marginBottom: 8,
            }}>
            Everything you need for .NET development
          </h2>
          <p
            style={{
              fontSize: 15,
              color: c.textMuted,
              maxWidth: 500,
              lineHeight: 1.6,
            }}>
            Purpose-built utilities for the C# and .NET ecosystem. No setup, no
            installs, no account required.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}>
          <ToolCard
            icon="database"
            title="Database Builder"
            description="Design relational databases visually and generate EF Core-ready C# entities, DbContext, and Fluent API configurations."
            badge="Advanced"
            badgeColor={c.purple}
            onClick={() => nav("db-builder")}
            c={c}
          />
          <ToolCard
            icon="code"
            title="C# → TypeScript"
            description="Convert C# classes into clean TypeScript interfaces and types. Handles DateTime, Guid, List<T>, and nullable types automatically."
            badge="Converter"
            badgeColor={c.blue}
            onClick={() => nav("cs-ts")}
            c={c}
          />
          <ToolCard
            icon="file-json"
            title="C# → JSON"
            description="Generate representative JSON sample data from your C# class definitions. Ideal for API docs, tests, and mock fixtures."
            badge="Converter"
            badgeColor={c.blue}
            onClick={() => nav("cs-json")}
            c={c}
          />
        </div>
      </div>

      {/* Features */}
      <div
        style={{
          background: c.surface,
          borderTop: `1px solid ${c.border}`,
          borderBottom: `1px solid ${c.border}`,
        }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px" }}>
          <div style={{ marginBottom: 36 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: c.purple,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}>
              Built for .NET Developers
            </div>
            <h2
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: c.text,
                letterSpacing: "-0.025em",
              }}>
              Designed for real workflows
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 14,
            }}>
            {[
              {
                icon: "shield",
                title: "Client-side Only",
                description:
                  "All processing happens in your browser. Your code never leaves your machine.",
              },
              {
                icon: "eye",
                title: "No Account Required",
                description:
                  "Open a tool and start working immediately. Zero friction, zero sign-ups.",
              },
              {
                icon: "copy",
                title: "One-click Copy",
                description:
                  "Copy generated code directly to your clipboard. Paste straight into your IDE.",
              },
              {
                icon: "cpu",
                title: "Developer Focused",
                description:
                  "Built by .NET developers. Opinionated, practical, and tuned for real code.",
              },
              {
                icon: "git-branch",
                title: "Open Source",
                description:
                  "Fully open source on GitHub. Contribute, fork, extend, or self-host.",
              },
              {
                icon: "zap",
                title: "Always Free",
                description:
                  "No hidden costs, no premium tiers, no paywalls. Every tool is free forever.",
              },
            ].map((f, i) => (
              <FeatureCard key={i} {...f} c={c} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: c.bg,
          borderTop: `1px solid ${c.border}`,
          padding: "28px 24px",
        }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}>
          <div style={{ fontSize: 13, color: c.textMuted }}>
            .NET Toolbox — Developer utilities for the .NET ecosystem.
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: "GitHub", href: "https://github.com/tj-mothokho" },
              { label: "Tools", onClick: () => nav("tools") },
              { label: "Feedback", href: "https://github.com/issues/new" },
            ].map((item, i) =>
              item.href ? (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 13,
                    color: c.textMuted,
                    textDecoration: "none",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      c.text)
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      c.textMuted)
                  }>
                  {item.label}
                </a>
              ) : (
                <button
                  key={i}
                  onClick={item.onClick}
                  style={{
                    fontSize: 13,
                    color: c.textMuted,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    padding: 0,
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      c.text)
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      c.textMuted)
                  }>
                  {item.label}
                </button>
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
