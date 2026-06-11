import {
  FaFileAlt,
  FaLinkedin,
  FaUserTie,
  FaLaptopCode,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";

const services = [
  {
    title: "ATS Resume Preparation",
    icon: <FaFileAlt />,
    desc: "Professional ATS-friendly resumes."
  },
  {
    title: "LinkedIn Optimization",
    icon: <FaLinkedin />,
    desc: "Increase recruiter visibility."
  },
  {
    title: "Interview Preparation",
    icon: <FaUserTie />,
    desc: "Technical and HR interview guidance."
  },
  {
    title: "Technical Guidance",
    icon: <FaLaptopCode />,
    desc: "Technology-specific mentorship."
  },
  {
    title: "Career Support",
    icon: <FaChartLine />,
    desc: "Career growth planning."
  },
  {
    title: "Vendor Marketing",
    icon: <FaUsers />,
    desc: "Marketing support for consultants."
  },
];

export default function Services() {
  return (
    <div className="page-container">

      <h1 className="page-title">
        Our Services
      </h1>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card"
          >
            <div className="icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}