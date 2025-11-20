import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/cards/ProjectCard";

const Projects = () => (
  <section
    id="projects"
    className="mx-auto max-w-5xl scroll-mt-32 px-4 py-16 md:px-6 lg:px-8"
  >
    <SectionHeading title="Projects" />
    <p className="mt-3 text-sm text-slate-400">
      Selected work spanning enterprise integrations, full-stack builds, and
      local product ideas.
    </p>
    <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
      <ProjectCard
        title="Digital Banking Web Application"
        tag="Academic Project"
        tech={["Spring Boot", "MySQL", "JSP", "JavaScript"]}
        description="Full-stack banking platform with dedicated Admin and Customer experiences for reliable transactions and account controls."
        bullets={[
          "Built role-based dashboards covering approvals and customer insights.",
          "Implemented account creation, deposit, withdrawal, and history tracking.",
          "Maintained clear separation of responsibilities across workflows.",
        ]}
      />
      <ProjectCard
        title="Integration Monitoring & Support Toolkit"
        tag="Enterprise Toolkit"
        tech={["Python", "SQL", "Linux", "MuleSoft", "AWS"]}
        description="Scripts and workflows that streamline monitoring and troubleshooting for enterprise integration interfaces."
        bullets={[
          "Analyzed logs and databases to trace failed file or IDOC processing.",
          "Automated checks across ActiveMQ, SQS, and event-driven flows.",
          "Reduced time to pinpoint and resolve production incidents.",
        ]}
      />
      <ProjectCard
        title="GrihFix – Home Services Platform"
        tag="Startup • In Progress"
        tech={["Next.js", "Tailwind CSS", "Node.js"]}
        description="Home-services platform for Darbhanga offering cleaning, plumbing, water tank, and electrical services with transparent pricing."
        bullets={[
          "Crafted a mobile-first landing page with clearly grouped services.",
          "Designed an estimate flow tailored to different home types.",
          "Aligned copy and visuals with local branding for better reach.",
        ]}
      />
    </div>
  </section>
);

export default Projects;

