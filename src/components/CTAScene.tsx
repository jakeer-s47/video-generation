import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
  staticFile,
} from "remotion";
import { SceneHeader } from "./SceneHeader";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subheadOpacity = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [70, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Seamless loop fade out (last 20 frames)
  const loopFadeOut = interpolate(frame, [280, 300], [1, 0], {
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
        opacity: loopFadeOut,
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
            borderRadius: 70,
            overflow: "hidden",
            boxShadow: "0 30px 100px rgba(255, 140, 0, 0.4)",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: 420,
              height: 420,
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* Main headline */}
      <h1
        style={{
          fontSize: 180,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 900,
          color: "#1a1a2e",
          margin: 0,
          textAlign: "center",
          opacity: headlineOpacity,
          lineHeight: 1.2,
        }}
      >
        AI Voice Agents
        <br />
        <span style={{ color: "#ff8c00" }}>That Close Deals</span>
      </h1>

      {/* Subheadline */}
      <p
        style={{
          fontSize: 80,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 600,
          color: "#1a1a2e",
          margin: 0,
          marginTop: 60,
          opacity: subheadOpacity,
        }}
      >
        Go live in 24 hours. Scale to millions of calls.
      </p>

      {/* CTA Button */}
      <div
        style={{
          marginTop: 90,
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            padding: "60px 160px",
            borderRadius: 100,
            background: "linear-gradient(135deg, #ff8c00 0%, #f97316 100%)",
            boxShadow: "0 25px 80px rgba(255, 140, 0, 0.45)",
          }}
        >
          <span
            style={{
              fontSize: 120,
              fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
              fontWeight: 800,
              color: "white",
              letterSpacing: 2,
            }}
          >
            zingaro.ai
          </span>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: interpolate(frame, [100, 150], [0, 2200], {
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
