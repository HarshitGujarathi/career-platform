export default function CompanyLogos() {
  const companies = [
    "TCS",
    "Infosys",
    "Accenture",
    "Wipro",
    "Capgemini",
    "Cognizant",
  ];

  return (
    <section className="company-section">
      <h2>Trusted By Candidates Joining</h2>

      <div className="company-grid">
        {companies.map((company) => (
          <div
            key={company}
            className="company-card"
          >
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}