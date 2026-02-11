import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { SceneHeader } from "./SceneHeader";

const useCases = [
  { icon: "🏥", industry: "Healthcare", use: "Appointment booking & reminders" },
  { icon: "🏠", industry: "Real Estate", use: "Lead qualification & tours" },
  { icon: "🛡️", industry: "Insurance", use: "Claims & policy renewals" },
  { icon: "🏦", industry: "Banking", use: "Loan inquiries & support" },
  { icon: "🛒", industry: "E-commerce", use: "Order status & returns" },
  { icon: "👔", industry: "Recruitment", use: "Candidate screening" },
  { icon: "🎓", industry: "Education", use: "Admissions & inquiries" },
  { icon: "🏨", industry: "Hospitality", use: "Reservations & concierge" },
  { icon: "🚚", industry: "Logistics", use: "Delivery updates" },
];

export const UseCaseGrid: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const footerOpacity = interpolate(frame, [260, 290], [0, 1], {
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
        padding: 80,
      }}
    >
      {/* Persistent Header */}
      <SceneHeader />

      {/* Title */}
      <h2
        style={{
          fontSize: 160,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 800,
          color: "#1a1a2e",
          margin: 0,
          marginBottom: 60,
          marginTop: 80,
          opacity: titleOpacity,
        }}
      >
        Voice AI for <span style={{ color: "#ff8c00" }}>Every Industry</span>
      </h2>

      {/* Grid - 3 rows of 3 with visible boxes */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* Row 1 */}
        <div style={{ display: "flex", justifyContent: "center", gap: 40 }}>
          {useCases.slice(0, 3).map((useCase, i) => {
            const delay = 25 + i * 15;
            const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={i}
                style={{
                  width: 600,
                  height: 200,
                  borderRadius: 32,
                  background: "white",
                  border: "5px solid #ff8c00",
                  boxShadow: "0 15px 50px rgba(255, 140, 0, 0.2)",
                  padding: "30px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                  opacity: cardOpacity,
                }}
              >
                <div style={{ fontSize: 80, flexShrink: 0 }}>
                  {useCase.icon}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span
                    style={{
                      fontSize: 52,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 700,
                      color: "#1a1a2e",
                    }}
                  >
                    {useCase.industry}
                  </span>
                  <span
                    style={{
                      fontSize: 36,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 600,
                      color: "#ff8c00",
                    }}
                  >
                    {useCase.use}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2 */}
        <div style={{ display: "flex", justifyContent: "center", gap: 40 }}>
          {useCases.slice(3, 6).map((useCase, i) => {
            const delay = 25 + (i + 3) * 15;
            const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={i + 3}
                style={{
                  width: 600,
                  height: 200,
                  borderRadius: 32,
                  background: "white",
                  border: "5px solid #ff8c00",
                  boxShadow: "0 15px 50px rgba(255, 140, 0, 0.2)",
                  padding: "30px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                  opacity: cardOpacity,
                }}
              >
                <div style={{ fontSize: 80, flexShrink: 0 }}>
                  {useCase.icon}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span
                    style={{
                      fontSize: 52,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 700,
                      color: "#1a1a2e",
                    }}
                  >
                    {useCase.industry}
                  </span>
                  <span
                    style={{
                      fontSize: 36,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 600,
                      color: "#ff8c00",
                    }}
                  >
                    {useCase.use}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 3 */}
        <div style={{ display: "flex", justifyContent: "center", gap: 40 }}>
          {useCases.slice(6, 9).map((useCase, i) => {
            const delay = 25 + (i + 6) * 15;
            const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={i + 6}
                style={{
                  width: 600,
                  height: 200,
                  borderRadius: 32,
                  background: "white",
                  border: "5px solid #ff8c00",
                  boxShadow: "0 15px 50px rgba(255, 140, 0, 0.2)",
                  padding: "30px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                  opacity: cardOpacity,
                }}
              >
                <div style={{ fontSize: 80, flexShrink: 0 }}>
                  {useCase.icon}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span
                    style={{
                      fontSize: 52,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 700,
                      color: "#1a1a2e",
                    }}
                  >
                    {useCase.industry}
                  </span>
                  <span
                    style={{
                      fontSize: 36,
                      fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                      fontWeight: 600,
                      color: "#ff8c00",
                    }}
                  >
                    {useCase.use}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer message */}
      <p
        style={{
          fontSize: 90,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 700,
          color: "#1a1a2e",
          margin: 0,
          marginTop: 60,
          opacity: footerOpacity,
        }}
      >
        Your Industry. Your Voice.{" "}
        <span style={{ color: "#ff8c00" }}>Our AI.</span>
      </p>
    </AbsoluteFill>
  );
};
