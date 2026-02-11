import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
  staticFile,
} from "remotion";
import { SceneHeader } from "./SceneHeader";
import { FaHubspot, FaWhatsapp } from "react-icons/fa";
import { SiGooglecalendar, SiGooglesheets, SiGmail, SiSalesforce, SiZapier } from "react-icons/si";

const integrations = [
  { name: "Google Calendar", desc: "Auto-book meetings", icon: SiGooglecalendar, color: "#4285f4", isImage: false },
  { name: "Google Sheets", desc: "Live data sync", icon: SiGooglesheets, color: "#0f9d58", isImage: false },
  { name: "Gmail", desc: "Smart follow-ups", icon: SiGmail, color: "#ea4335", isImage: false },
  { name: "Salesforce", desc: "CRM on autopilot", icon: SiSalesforce, color: "#00a1e0", isImage: false },
  { name: "HubSpot", desc: "Marketing unified", icon: FaHubspot, color: "#ff7a59", isImage: false },
  { name: "Zapier", desc: "Connect anything", icon: SiZapier, color: "#ff4a00", isImage: false },
  { name: "WhatsApp", desc: "Omnichannel ready", icon: FaWhatsapp, color: "#25d366", isImage: false },
  { name: "Zoho", desc: "Business suite", icon: null, color: "#e42527", isImage: true, logo: "logos/zoho.svg" },
];

export const IntegrationsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const badgeOpacity = interpolate(frame, [180, 210], [0, 1], {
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
          marginBottom: 25,
          marginTop: 80,
          opacity: titleOpacity,
        }}
      >
        Voice AI + <span style={{ color: "#ff8c00" }}>Your Tools</span>
      </h2>

      <p
        style={{
          fontSize: 70,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 500,
          color: "#475569",
          margin: 0,
          marginBottom: 60,
          opacity: titleOpacity,
        }}
      >
        Seamless integrations with your existing stack
      </p>

      {/* Integration Grid - 2 rows of 4 with visible boxes */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 50,
        }}
      >
        {/* Row 1 */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 50,
          }}
        >
          {integrations.slice(0, 4).map((integration, i) => {
            const delay = 25 + i * 12;
            const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const IconComponent = integration.icon;

            return (
              <div
                key={i}
                style={{
                  width: 420,
                  height: 320,
                  borderRadius: 32,
                  background: "white",
                  border: "5px solid #ff8c00",
                  boxShadow: "0 15px 50px rgba(255, 140, 0, 0.2)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  opacity: cardOpacity,
                }}
              >
                {integration.isImage ? (
                  <Img
                    src={staticFile(integration.logo!)}
                    style={{ width: 100, height: 100, objectFit: "contain" }}
                  />
                ) : (
                  IconComponent && <IconComponent size={100} color={integration.color} />
                )}
                <span
                  style={{
                    fontSize: 48,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    color: "#1a1a2e",
                    textAlign: "center",
                  }}
                >
                  {integration.name}
                </span>
                <span
                  style={{
                    fontSize: 36,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 600,
                    color: "#ff8c00",
                  }}
                >
                  {integration.desc}
                </span>
              </div>
            );
          })}
        </div>

        {/* Row 2 */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 50,
          }}
        >
          {integrations.slice(4, 8).map((integration, i) => {
            const delay = 25 + (i + 4) * 12;
            const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const IconComponent = integration.icon;

            return (
              <div
                key={i + 4}
                style={{
                  width: 420,
                  height: 320,
                  borderRadius: 32,
                  background: "white",
                  border: "5px solid #ff8c00",
                  boxShadow: "0 15px 50px rgba(255, 140, 0, 0.2)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  opacity: cardOpacity,
                }}
              >
                {integration.isImage ? (
                  <Img
                    src={staticFile(integration.logo!)}
                    style={{ width: 100, height: 100, objectFit: "contain" }}
                  />
                ) : (
                  IconComponent && <IconComponent size={100} color={integration.color} />
                )}
                <span
                  style={{
                    fontSize: 48,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    color: "#1a1a2e",
                    textAlign: "center",
                  }}
                >
                  {integration.name}
                </span>
                <span
                  style={{
                    fontSize: 36,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 600,
                    color: "#ff8c00",
                  }}
                >
                  {integration.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 100+ Integrations badge */}
      <div
        style={{
          marginTop: 60,
          opacity: badgeOpacity,
        }}
      >
        <div
          style={{
            padding: "40px 120px",
            borderRadius: 100,
            background: "linear-gradient(135deg, #ff8c00 0%, #f97316 100%)",
            boxShadow: "0 20px 60px rgba(255, 140, 0, 0.4)",
          }}
        >
          <span
            style={{
              fontSize: 100,
              fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
              fontWeight: 800,
              color: "white",
            }}
          >
            100+ Integrations
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
