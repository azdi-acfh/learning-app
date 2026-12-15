import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "40px",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #4338ca 100%)",
        }}
      >
        <svg
          width="110"
          height="110"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.5 22C8.5 18.2 11.6 15.5 15.2 15.5H16.8C20.4 15.5 23.5 12.8 23.5 9.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="22" r="2.9" fill="#818CF8" />
          <circle cx="23.5" cy="9.5" r="2.9" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
