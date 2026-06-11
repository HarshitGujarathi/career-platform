import { motion } from "framer-motion";

export default function Hero() {
  const scrollToResume = () => {
    document
      .getElementById("resume-section")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <span className="badge">
          🚀 Career Growth Platform
        </span>

        <h1>
          Helping IT Professionals
          <br />

          Get Opportunities In

          <span className="gradient-text">
            {" "}
            Data Engineering,
            AI/ML,
            Cloud &
            Software Technologies
          </span>
        </h1>

        <p>
          ATS Resume Preparation,
          LinkedIn Optimization,
          Interview Preparation,
          Mock Interviews and
          Career Support.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started
          </button>

          <button
            className="secondary-btn"
            onClick={scrollToResume}
          >
            Upload Resume
          </button>

        </div>
      </motion.div>
    </section>
  );
}