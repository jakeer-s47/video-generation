import { Img, staticFile } from "remotion";

export const SceneHeader: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 80,
        display: "flex",
        alignItems: "center",
        gap: 30,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div
        style={{
          borderRadius: 28,
          overflow: "hidden",
          boxShadow: "0 10px 35px rgba(255, 140, 0, 0.3)",
        }}
      >
        <Img
          src={staticFile("logo.png")}
          style={{
            width: 120,
            height: 120,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Company Name */}
      <span
        style={{
          fontSize: 56,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 800,
          color: "#1a1a2e",
          letterSpacing: -1,
        }}
      >
        <span style={{ color: "#ff8c00" }}>ZINGARO</span>{" "}
        <span style={{ fontWeight: 500, color: "#475569" }}>AI</span>
      </span>
    </div>
  );
};
