import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const applications = [
  { icon: "🏥", name: "Healthcare", desc: "Patient engagement & scheduling" },
  { icon: "🏠", name: "Real Estate", desc: "Lead qualification & tours" },
  { icon: "🛡️", name: "Insurance", desc: "Claims & policy assistance" },
  { icon: "💼", name: "Recruitment", desc: "Candidate screening & interviews" },
  { icon: "🛒", name: "E-Commerce", desc: "Customer support & orders" },
  { icon: "🏦", name: "Banking", desc: "Account services & inquiries" },
];

export const ApplicationsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Rotating showcase effect
  const rotation = interpolate(frame, [0, 180], [0, 10], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0a0f 0%, #0f1729 50%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      {/* Animated globe/network background */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          border: "1px solid rgba(249, 115, 22, 0.1)",
          transform: `rotate(${rotation}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "1px solid rgba(249, 115, 22, 0.15)",
          transform: `rotate(${-rotation * 1.5}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          border: "1px solid rgba(249, 115, 22, 0.2)",
          transform: `rotate(${rotation * 2}deg)`,
        }}
      />

      {/* Section Title */}
      <h2
        style={{
          fontSize: 64,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 700,
          color: "white",
          margin: 0,
          marginBottom: 20,
          opacity: titleOpacity,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        Transforming <span style={{ color: "#f97316" }}>Industries</span>
      </h2>

      <p
        style={{
          fontSize: 24,
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#64748b",
          marginBottom: 50,
          opacity: titleOpacity,
          zIndex: 10,
        }}
      >
        Real-world AI voice automation at scale
      </p>

      {/* Applications Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 30,
          maxWidth: 1200,
          zIndex: 10,
        }}
      >
        {applications.map((app, index) => {
          const delay = 25 + index * 15;
          const cardProgress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          const isActive = Math.floor((frame / 30) % applications.length) === index;
          const glowOpacity = isActive ? 0.6 : 0.2;

          return (
            <div
              key={index}
              style={{
                width: 180,
                padding: 25,
                borderRadius: 16,
                background: isActive
                  ? "linear-gradient(145deg, rgba(249, 115, 22, 0.2) 0%, rgba(249, 115, 22, 0.05) 100%)"
                  : "rgba(15, 23, 41, 0.6)",
                border: `1px solid rgba(249, 115, 22, ${isActive ? 0.5 : 0.15})`,
                opacity: interpolate(frame, [delay, delay + 15], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${Math.min(cardProgress, 1)}) ${isActive ? "translateY(-5px)" : ""}`,
                textAlign: "center",
                boxShadow: isActive
                  ? `0 10px 40px rgba(249, 115, 22, ${glowOpacity})`
                  : "none",
                transition: "box-shadow 0.3s, transform 0.3s",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{app.icon}</div>
              <h3
                style={{
                  fontSize: 20,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: isActive ? "#f97316" : "white",
                  margin: 0,
                  marginBottom: 8,
                }}
              >
                {app.name}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  color: "#64748b",
                  margin: 0,
                  lineHeight: 1.4,
                }}
              >
                {app.desc}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
