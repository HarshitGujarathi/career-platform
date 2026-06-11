const technologies = [
  "Data Engineering",
  "Data Science",
  "AI / ML",
  "Salesforce",
  "Java Full Stack",
  "DevOps",
  "Python",
  "Cloud"
];

export default function Technologies() {
  return (
    <section className="tech-section">

      <h2>
        Technologies Covered
      </h2>

      <div className="tech-grid">

        {technologies.map((tech) => (
          <div
            key={tech}
            className="tech-card"
          >
            {tech}
          </div>
        ))}

      </div>

    </section>
  );
}