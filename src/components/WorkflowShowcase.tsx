import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { SceneHeader } from "./SceneHeader";

const workflows = [
  {
    icon: "📞",
    title: "Inbound Call Automation",
    flow: "Customer calls → AI answers → Qualifies → Books meeting",
    subtitle: "Never miss a lead again",
  },
  {
    icon: "📤",
    title: "Outbound Sales Calls",
    flow: "AI dials → Pitches → Handles objections → Closes deals",
    subtitle: "1000+ calls per day, zero fatigue",
  },
  {
    icon: "🎯",
    title: "Lead Qualification",
    flow: "AI asks questions → Scores leads → Routes to sales team",
    subtitle: "Only talk to hot leads",
  },
  {
    icon: "💬",
    title: "24/7 Customer Support",
    flow: "Understands issue → Resolves or escalates → Logs in CRM",
    subtitle: "Instant support, always available",
  },
];

const FRAMES_PER_WORKFLOW = 120; // 4 seconds each

export const WorkflowShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  const activeIndex = Math.min(
    Math.floor(frame / FRAMES_PER_WORKFLOW),
    workflows.length - 1
  );

  const frameInWorkflow = frame % FRAMES_PER_WORKFLOW;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Persistent Header */}
      <SceneHeader />

      {/* Progress indicator */}
      <div
        style={{
          position: "absolute",
          top: 200,
          display: "flex",
          gap: 40,
        }}
      >
        {workflows.map((_, i) => (
          <div
            key={i}
            style={{
              width: 150,
              height: 16,
              borderRadius: 8,
              backgroundColor:
                i < activeIndex
                  ? "#ff8c00"
                  : i === activeIndex
                    ? `rgba(255, 140, 0, ${0.3 + (frameInWorkflow / FRAMES_PER_WORKFLOW) * 0.7})`
                    : "rgba(0, 0, 0, 0.1)",
            }}
          />
        ))}
      </div>

      {/* Current workflow display */}
      {workflows.map((workflow, index) => {
        const isActive = index === activeIndex;
        const localFrame = frame - index * FRAMES_PER_WORKFLOW;

        if (!isActive) return null;

        const enterOpacity = interpolate(localFrame, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });

        const exitOpacity = interpolate(
          localFrame,
          [FRAMES_PER_WORKFLOW - 15, FRAMES_PER_WORKFLOW],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        const finalOpacity = Math.min(enterOpacity, exitOpacity);

        return (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: finalOpacity,
              gap: 60,
              marginTop: 100,
            }}
          >
            {/* Icon */}
            <div style={{ fontSize: 260 }}>
              {workflow.icon}
            </div>

            {/* Title */}
            <h2
              style={{
                fontSize: 160,
                fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                fontWeight: 800,
                color: "#1a1a2e",
                margin: 0,
                textAlign: "center",
              }}
            >
              {workflow.title}
            </h2>

            {/* Flow - Black and Orange */}
            <p
              style={{
                fontSize: 85,
                fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                fontWeight: 600,
                color: "#ff8c00",
                margin: 0,
                textAlign: "center",
                maxWidth: 3400,
              }}
            >
              {workflow.flow}
            </p>

            {/* Subtitle - Black */}
            <p
              style={{
                fontSize: 70,
                fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                fontWeight: 500,
                color: "#1a1a2e",
                margin: 0,
              }}
            >
              {workflow.subtitle}
            </p>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
