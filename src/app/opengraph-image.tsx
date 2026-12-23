import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 12% 15%, rgba(16, 185, 129, 0.16), transparent 42%), linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span
              style={{
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#fafafa",
              }}
            >
              {profile.brand}
            </span>
            <span
              style={{
                fontSize: "20px",
                color: "#52525b",
              }}
            >
              /
            </span>
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.14em",
                color: "#a1a1aa",
              }}
            >
              PORTFOLIO
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              fontSize: "18px",
              color: "#6ee7b7",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span>{profile.availability}</span>
          </div>
        </div>

        {/* Center hero content */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "740px",
            }}
          >
            <div
              style={{
                fontSize: "76px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                color: "#fafafa",
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: 600,
                color: "#10b981",
              }}
            >
              {profile.role}
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.4,
                color: "#a1a1aa",
                marginTop: "4px",
              }}
            >
              {profile.headline}
            </div>
          </div>

          {profile.avatarUrl && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "236px",
                height: "236px",
                borderRadius: "9999px",
                border: "4px solid rgba(255, 255, 255, 0.14)",
                boxShadow: "0 0 60px rgba(16, 185, 129, 0.18)",
                overflow: "hidden",
                flexShrink: 0,
                backgroundColor: "#18181b",
              }}
            >
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                width={236}
                height={236}
                style={{
                  width: "236px",
                  height: "236px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            fontSize: "20px",
            color: "#71717a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <span style={{ color: "#d4d4d8" }}>{profile.location}</span>
            <span>·</span>
            <span>Next.js · TypeScript · Node.js · AI</span>
          </div>
          <span
            style={{
              color: "#fafafa",
              fontWeight: 700,
              letterSpacing: "-0.01em",
            }}
          >
            harshverma.tech
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
