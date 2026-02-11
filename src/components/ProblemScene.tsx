import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const problems = [
  { old: "Missed calls = Lost deals", new: "24/7 AI answers every call" },
  { old: "Expensive call centers", new: "Scale infinitely, pay less" },
  { old: "Slow response times", new: "Instant AI voice response" },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 120,
      }}
    >
      {/* Problems List */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 80,
          alignItems: "center",
        }}
      >
        {problems.map((problem, index) => {
          const itemDelay = 15 + index * 60;
          const itemOpacity = interpolate(frame, [itemDelay, itemDelay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const strikeProgress = interpolate(
            frame,
            [itemDelay + 25, itemDelay + 40],
            [0, 100],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const newTextOpacity = interpolate(
            frame,
            [itemDelay + 35, itemDelay + 50],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 80,
                opacity: itemOpacity,
              }}
            >
              {/* Old way (struck through) */}
              <div style={{ position: "relative", minWidth: 800 }}>
                <span
                  style={{
                    fontSize: 80,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 600,
                    color: strikeProgress > 50 ? "#94a3b8" : "#334155",
                    transition: "color 0.3s",
                  }}
                >
                  {problem.old}
                </span>
                {/* Strike-through line */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    height: 8,
                    width: `${strikeProgress}%`,
                    backgroundColor: "#ef4444",
                    transform: "translateY(-50%)",
                    borderRadius: 4,
                  }}
                />
              </div>

              {/* Arrow */}
              <span
                style={{
                  fontSize: 80,
                  color: "#ff8c00",
                  opacity: newTextOpacity,
                  fontWeight: 700,
                }}
              >
                →
              </span>

              {/* New way */}
              <span
                style={{
                  fontSize: 80,
                  fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                  fontWeight: 700,
                  color: "#059669",
                  opacity: newTextOpacity,
                  minWidth: 750,
                }}
              >
                {problem.new}
              </span>
            </div>
          );
        })}
      </div>

      {/* Transition question */}
      <h2
        style={{
          fontSize: 120,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 800,
          color: "#1a1a2e",
          margin: 0,
          marginTop: 100,
          textAlign: "center",
          opacity: interpolate(frame, [220, 250], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        One <span style={{ color: "#ff8c00" }}>AI Voice Agent</span> handles it ALL
      </h2>
    </AbsoluteFill>
  );
};
