import SectionHeading from "@/components/SectionHeading";
import TimelineItem from "@/components/cards/TimelineItem";

const Experience = () => (
  <section
    id="experience"
    className="mx-auto max-w-5xl scroll-mt-32 px-4 py-16 md:px-6 lg:px-8"
  >
    <SectionHeading title="Experience & Journey" />
    <div className="mt-8 space-y-10 text-sm text-slate-300">
      <TimelineItem
        period="May 2023 – Aug 2024"
        title={
          <>
            Senior Consultant EI (UMG Enterprise Service) —{" "}
            <span className="text-blue-200">InvenioLSI, Hyderabad</span>
          </>
        }
        points={[
          "Supported 400+ integration interfaces for Universal Music Group (UMG).",
          "Handled File ↔ IDOC and WebService ↔ File patterns based on business needs.",
          "Investigated production failures and kept data flows stable.",
          "Managed AWS SQS, EventBridge, and Lambda for event-driven integrations.",
          "Used ActiveMQ, SAP Logon, SFTP tools, Linux servers, and WinSCP daily.",
          "Performed deployments via Jenkins and MuleSoft Management Console (MMC).",
        ]}
      />
      <TimelineItem
        period="Aug 2022 – Apr 2023"
        title={
          <>
            Intern / Trainee Consultant —{" "}
            <span className="text-blue-200">InvenioLSI</span>
          </>
        }
        points={[
          "Completed Java training by building a banking-focused application.",
          "Developed APIs using MuleSoft while learning platform best practices.",
          "Explored Angular basics and CSS for clean UI implementation.",
          "Assisted with real-time project tasks during the training period.",
        ]}
      />
      <TimelineItem
        period="2019 – 2023"
        title={
          <>
            B.Tech in Computer Science Engineering —{" "}
            <span className="text-blue-200">GIET University, Odisha</span>
          </>
        }
        points={[
          "Graduated with a CGPA of 8.87.",
          "Built a Digital Banking Web Application as a major project.",
          "Strengthened core programming skills in Python and Java.",
        ]}
      />
    </div>
  </section>
);

export default Experience;

