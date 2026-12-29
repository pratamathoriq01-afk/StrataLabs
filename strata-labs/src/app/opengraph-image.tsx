import { readFileSync } from "fs";
import path from "path";
import { ImageResponse } from "next/og";

export const alt =
  "Strata Labs | Sistem Bisnis, Dashboard Profit SAK EMKM & AI Custom";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getBrandMarkDataUri(): string {
  const filePath = path.join(
    process.cwd(),
    "public",
    "images",
    "stratalab-mark.png"
  );
  const base64 = readFileSync(filePath).toString("base64");
  return `data:image/png;base64,${base64}`;
}

export default function OpenGraphImage() {
  const markSrc = getBrandMarkDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#F9F9FB",
          backgroundImage:
            "linear-gradient(135deg, #EEF2FF 0%, #F9F9FB 52%, #ECFDF5 100%)",
          color: "#141416",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={markSrc}
              alt="Strata Labs"
              width={52}
              height={52}
              style={{ borderRadius: 12 }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 26, fontWeight: 800 }}>Strata Labs</span>
              <span style={{ fontSize: 15, color: "#64646E" }}>
                Founder-Led Portfolio & AI Systems Studio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              border: "1px solid #E2E4F0",
              background: "#FFFFFF",
              padding: "10px 20px",
              fontSize: 16,
              fontWeight: 700,
              color: "#4338CA",
            }}
          >
            0% Sewa Bulanan · Beli Putus
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              maxWidth: 960,
            }}
          >
            Sistem bisnis, dashboard profit, dan AI custom milik penuh perusahaan Anda.
          </div>
          <div style={{ fontSize: 24, color: "#64646E", maxWidth: 880 }}>
            MarginLab SAK EMKM · EquiLens 841+ IDX · Menu Digital AI · ServeCore
            POS PSAK 118
          </div>
        </div>

        {/* Bottom trust strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E6EE",
            paddingTop: 24,
            fontSize: 18,
            color: "#64646E",
          }}
        >
          <span>Thoriq · Financial & AI Systems Builder</span>
          <span style={{ fontWeight: 700, color: "#141416" }}>
            Malang, Surabaya & Remote ID
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
