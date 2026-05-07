import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 32, height: 32 };

export const contentType = "image/png";

/** Space Grotesk Latin 700 (WOFF — Satori / ImageResponse) */
const SPACE_GROTESK_BOLD_WOFF =
  "https://cdn.jsdelivr.net/npm/@fontsource/space-grotesk@5.0.18/files/space-grotesk-latin-700-normal.woff";

export default async function Icon() {
  const fontData = await fetch(SPACE_GROTESK_BOLD_WOFF).then((res) =>
    res.arrayBuffer(),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#ffffff",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          fontFamily: "Space Grotesk",
        }}
      >
        SQ
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Space Grotesk",
          data: fontData,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
