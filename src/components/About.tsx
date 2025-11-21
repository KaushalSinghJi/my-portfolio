import SectionHeading from "@/components/SectionHeading";
import MiniCard from "@/components/cards/MiniCard";

const About = () => (
  <section
    id="about"
    className="mx-auto max-w-5xl scroll-mt-32 px-4 py-16 md:px-6 lg:px-8"
  >
    <SectionHeading title="About" />
    <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-[2fr,1.2fr]">
      <div className="space-y-5 text-base leading-relaxed text-slate-300">
        <p>
          Computer Science Engineer with an integration-heavy background at
          InvenioLSI, progressing from Trainee/Intern to Senior Consultant EI in
          the Universal Music Group (UMG) enterprise service team.
        </p>
        <p>
          Oversaw a large portfolio of MuleSoft and AWS interfaces, resolved
          file-based and IDOC/WebService issues, restarted production apps, and
          kept queues and data movement healthy across business-critical
          workflows.
        </p>
        <p>
          Daily toolkit: AWS SQS, EventBridge, Lambda, ActiveMQ, SAP Logon,
          WinSCP, Linux servers, and Jenkins deployments through MuleSoft MMC —
          plus compact full-stack projects and automation tools such as the
          home-services startup <span className="font-semibold text-blue-300">GrihFix</span>.
        </p>
      </div>
      <div className="space-y-4 text-sm text-slate-300">
        <MiniCard
          label="What I like working on"
          items={[
            "Integration workflows",
            "Backend automation",
            "Useful, real-world tools",
          ]}
        />
        <MiniCard
          label="Currently exploring"
          items={[
            "MuleSoft & AWS patterns",
            "Next.js & modern web dev",
            "Product ideas like GrihFix",
          ]}
        />
      </div>
    </div>
  </section>
);

export default About;

