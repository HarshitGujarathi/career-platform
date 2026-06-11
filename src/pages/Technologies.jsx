import {
  FaPython,
  FaJava,
  FaAws,
  FaCloud
} from "react-icons/fa";

import {
  SiSalesforce,
  SiTensorflow,
  SiApacheairflow,
  SiDatabricks,
  SiDocker
} from "react-icons/si";

export default function Technologies() {
  const technologies = [
    {
      name: "Data Engineering",
      icon: <SiApacheairflow />
    },

    {
      name: "Data Science",
      icon: <SiDatabricks />
    },

    {
      name: "AI / ML",
      icon: <SiTensorflow />
    },

    {
      name: "Salesforce",
      icon: <SiSalesforce />
    },

    {
      name: "Java Full Stack",
      icon: <FaJava />
    },

    {
      name: "DevOps",
      icon: <SiDocker />
    },

    {
      name: "Python",
      icon: <FaPython />
    },

    {
      name: "Cloud Technologies",
      icon: <FaCloud />
    },

    {
      name: "AWS",
      icon: <FaAws />
    }
  ];

  return (
    <div className="page-container">

      <h1 className="page-title">
        Technologies Covered
      </h1>

      <p className="page-subtitle">
        We provide training, resume support,
        interview preparation and real-world
        project guidance across modern IT
        technologies.
      </p>

      <div className="tech-grid">

        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="tech-card"
          >
            <div className="tech-icon">
              {tech.icon}
            </div>

            <h3>{tech.name}</h3>

            <p>
              Industry-oriented training,
              project assistance and
              interview preparation.
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}