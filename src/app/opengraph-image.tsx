import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Castle Builders Custom Remodeling Inc. — custom home remodeling in Warner Robins, GA";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-header.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#fafafa",
          padding: "64px 80px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logoSrc}
            width={168}
            height={168}
            alt=""
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 700,
              color: "#2d2d2d",
              lineHeight: 1.1,
            }}
          >
            Custom Home Remodeling,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 700,
              color: "#f5c518",
              lineHeight: 1.1,
            }}
          >
            Built to Last
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 24,
              color: "#6b7280",
            }}
          >
            Warner Robins, GA · Kitchens, bathrooms, and whole-home remodels
          </div>
        </div>
        <div
          style={{
            display: "flex",
            height: 10,
            width: "100%",
            background: "#f5c518",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
