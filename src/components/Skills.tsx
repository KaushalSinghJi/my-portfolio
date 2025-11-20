import SectionHeading from "@/components/SectionHeading";
import SkillGroup from "@/components/cards/SkillGroup";

const Skills = () => (
  <section
    id="skills"
    className="mx-auto max-w-5xl scroll-mt-32 px-4 py-16 md:px-6 lg:px-8"
  >
    <SectionHeading title="Skills" />
    <p className="mt-3 text-sm text-slate-400">
      Tools and platforms I rely on for development, integrations, and support.
    </p>
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
      <SkillGroup
        title="Development"
        items={[
          "Python (DSA, scripting, automation)",
          "Java (Spring Boot & backend services)",
          "MySQL, SQL Workbench",
          "HTML, CSS, JavaScript",
          "React, Next.js, Tailwind CSS",
          "JSP, basic Angular",
        ]}
      />
      <SkillGroup
        title="Enterprise & Integration Technologies"
        items={[
          "MuleSoft: APIs, flows, integration handling",
          "AWS: SQS, EventBridge, Lambda monitoring",
          "SAP Logon: IDOCs & file workflows",
          "ActiveMQ: queues and topics",
          "SFTP tools (WinSCP), SOLAR Putty",
          "Linux: commands, log analysis, file systems",
          "Jenkins & MuleSoft Management Console",
          "File ↔ IDOC ↔ WebService interfaces",
        ]}
      />
      <SkillGroup
        title="Additional Skills"
        items={[
          "Debugging & root-cause analysis",
          "Production / UAT support",
          "Backend workflow design",
          "Automation & internal tooling",
          "Responsive UI/UX fundamentals",
        ]}
      />
    </div>
  </section>
);

export default Skills;

