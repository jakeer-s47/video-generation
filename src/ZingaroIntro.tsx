import { AbsoluteFill, Sequence } from "remotion";
import { OpeningHook } from "./components/OpeningHook";
import { WorkflowShowcase } from "./components/WorkflowShowcase";
import { IntegrationsScene } from "./components/IntegrationsScene";
import { MetricsScene } from "./components/MetricsScene";
import { UseCaseGrid } from "./components/UseCaseGrid";
import { CTAScene } from "./components/CTAScene";

export const ZingaroIntro: React.FC = () => {
  // Scene durations - Total: 1800 frames = 60 seconds @ 30fps
  // NO GAPS - each scene ends exactly where the next begins
  const openingDuration = 180;      // 6 seconds
  const workflowDuration = 480;     // 16 seconds (4 workflows)
  const integrationsDuration = 270; // 9 seconds
  const metricsDuration = 240;      // 8 seconds
  const useCaseDuration = 330;      // 11 seconds
  const ctaDuration = 300;          // 10 seconds

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
      }}
    >
      {/* Scene 1: Opening Hook */}
      <Sequence from={0} durationInFrames={openingDuration}>
        <OpeningHook />
      </Sequence>

      {/* Scene 2: Workflow Showcase */}
      <Sequence from={openingDuration} durationInFrames={workflowDuration}>
        <WorkflowShowcase />
      </Sequence>

      {/* Scene 3: Integrations */}
      <Sequence from={openingDuration + workflowDuration} durationInFrames={integrationsDuration}>
        <IntegrationsScene />
      </Sequence>

      {/* Scene 4: Key Metrics */}
      <Sequence from={openingDuration + workflowDuration + integrationsDuration} durationInFrames={metricsDuration}>
        <MetricsScene />
      </Sequence>

      {/* Scene 5: Use Case Grid */}
      <Sequence from={openingDuration + workflowDuration + integrationsDuration + metricsDuration} durationInFrames={useCaseDuration}>
        <UseCaseGrid />
      </Sequence>

      {/* Scene 6: CTA */}
      <Sequence from={openingDuration + workflowDuration + integrationsDuration + metricsDuration + useCaseDuration} durationInFrames={ctaDuration}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
