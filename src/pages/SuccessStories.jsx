const stories = [
  {
    name: "Rahul Sharma",
    role: "Data Engineer",
    company: "TCS",
    text:
      "Received 12 interview calls after ATS optimization."
  },

  {
    name: "Priya Verma",
    role: "Salesforce Developer",
    company: "Accenture",
    text:
      "Successfully switched career through our guidance."
  },

  {
    name: "Aman Gupta",
    role: "DevOps Engineer",
    company: "Infosys",
    text:
      "Cracked multiple interviews within 30 days."
  }
];

export default function SuccessStories() {
  return (
    <div className="page-container">

      <h1 className="page-title">
        Success Stories
      </h1>

      <div className="stories-grid">

        {stories.map((story, index) => (
          <div
            key={index}
            className="story-card"
          >
            <h3>{story.name}</h3>

            <p>
              {story.role}
            </p>

            <p>
              {story.company}
            </p>

            <p>
              {story.text}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}