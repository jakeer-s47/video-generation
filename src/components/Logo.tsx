import { Img, staticFile } from "remotion";

interface LogoProps {
  size?: number;
  style?: React.CSSProperties;
}

export const Logo: React.FC<LogoProps> = ({ size = 150, style }) => {
  return (
    <Img
      src={staticFile("logo.png")}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        ...style,
      }}
    />
  );
};

// Fallback SVG logo if image not available
export const LogoFallback: React.FC<{ size?: number; glowIntensity?: number }> = ({
  size = 150,
  glowIntensity = 0.7,
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 0 ${60 * glowIntensity}px ${20 * glowIntensity}px rgba(6, 182, 212, 0.4)`,
      }}
    >
      <svg
        width={size * 0.53}
        height={size * 0.53}
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M35 40 L35 60 L55 50 Z"
          fill="white"
          transform="translate(5, 0)"
        />
        <circle cx="70" cy="35" r="8" fill="white" opacity="0.8" />
        <circle cx="70" cy="65" r="6" fill="white" opacity="0.6" />
      </svg>
    </div>
  );
};
