import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image (LinkedIn, WhatsApp, X…). Generated at build time. */
export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.portrait.src));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f3ee", color: "#1a1a1a" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: "#5f5a54" }}>
            Portfolio — Vol. 01
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 120, lineHeight: 0.95, fontFamily: "serif", letterSpacing: -3 }}>{profile.firstName}</div>
            <div style={{ fontSize: 120, lineHeight: 0.95, fontFamily: "serif", fontStyle: "italic", color: "#1f3bd1" }}>
              {profile.name.split(" ").slice(1).join(" ")}
            </div>
            <div style={{ marginTop: 36, fontSize: 30, color: "#1a1a1a" }}>{profile.title}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#5f5a54" }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#1f3bd1" }} />
            {profile.availability}
          </div>
        </div>
        <img src={photoSrc} alt="" width={504} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    size
  );
}
