import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const alt = DEFAULT_OG_IMAGE.alt;
export const size = {
  width: DEFAULT_OG_IMAGE.width,
  height: DEFAULT_OG_IMAGE.height,
};
export const contentType = "image/png";

const logo = await readFile(
  join(process.cwd(), "src/assets/brand/logo-dark.png"),
);
const logoUrl = `data:image/png;base64,${logo.toString("base64")}`;

const TICK_GAP = 24;
const TICKS = Array.from(
  { length: size.width / TICK_GAP },
  (_, index) => index,
);

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a0a09",
      }}
    >
      <div
        style={{
          width: 460,
          height: 440,
          backgroundImage: `url(${logoUrl})`,
          backgroundSize: "460px 440px",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 22,
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        {TICKS.map((tick) => (
          <div
            key={tick}
            style={{
              width: TICK_GAP,
              height: tick % 5 === 0 ? 22 : 10,
              borderLeft: "2px solid #c8a15a",
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
