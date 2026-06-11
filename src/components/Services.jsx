import {
  FaFileAlt,
  FaLinkedin,
  FaUserTie,
  FaLaptopCode
} from "react-icons/fa";

const services = [
  {
    title: "ATS Resume",
    icon: <FaFileAlt />
  },
  {
    title: "LinkedIn Optimization",
    icon: <FaLinkedin />
  },
  {
    title: "Mock Interviews",
    icon: <FaUserTie />
  },
  {
    title: "Technical Guidance",
    icon: <FaLaptopCode />
  }
];

export default function Services() {
  return (
    <section className="services-section">

      <h2>
        Our Services
      </h2>

      <div className="services-grid">

        {services.map((service) => (
          <div
            className="service-card"
            key={service.title}
          >

            <div className="icon">
              {service.icon}
            </div>

            <h3>
              {service.title}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}