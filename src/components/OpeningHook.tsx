import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
  staticFile,
} from "remotion";
import { SceneHeader } from "./SceneHeader";

export const OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Persistent Header */}
      <SceneHeader />

      {/* Logo */}
      <div
        style={{
          opacity: logoOpacity,
          marginBottom: 60,
        }}
      >
        <div
          style={{
            borderRadius: 80,
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(255, 140, 0, 0.4)",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: 480,
              height: 480,
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* Company Name */}
      <h1
        style={{
          fontSize: 400,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 900,
          color: "#1a1a2e",
          margin: 0,
          opacity: titleOpacity,
          letterSpacing: -16,
        }}
      >
        <span style={{ color: "#ff8c00" }}>ZINGARO</span>{" "}
        <span style={{ fontWeight: 400, color: "#475569" }}>AI</span>
      </h1>

      {/* Tagline */}
      <p
        style={{
          fontSize: 100,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 700,
          color: "#1a1a2e",
          margin: 0,
          marginTop: 50,
          letterSpacing: 1,
          opacity: taglineOpacity,
        }}
      >
        AI Voice Agents That Never Sleep
      </p>

      {/* Sub-tagline */}
      <p
        style={{
          fontSize: 72,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 600,
          color: "#ff8c00",
          margin: 0,
          marginTop: 30,
          opacity: taglineOpacity,
        }}
      >
        Automate Every Call. Close Every Deal.
      </p>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: interpolate(frame, [50, 100], [0, 2400], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 10,
          background: "linear-gradient(90deg, transparent, #ff8c00, transparent)",
          borderRadius: 5,
        }}
      />
    </AbsoluteFill>
  );
};
