import { useState } from "react";

export default function ResumeForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    technology: "",
  });

  const [resume, setResume] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const submission = {
      ...formData,
      resumeName: resume?.name || "",
      submittedAt: new Date().toISOString(),
    };

    const existing =
      JSON.parse(localStorage.getItem("resumes")) || [];

    existing.push(submission);

    localStorage.setItem(
      "resumes",
      JSON.stringify(existing)
    );

    alert("Resume submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      technology: "",
    });

    setResume(null);
  };

  return (
    <section className="form-section">
      <h2>Upload Resume</h2>

      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          placeholder="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="technology"
          value={formData.technology}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Technology
          </option>

          <option>Data Engineering</option>
          <option>AI / ML</option>
          <option>Salesforce</option>
          <option>DevOps</option>
          <option>Java Full Stack</option>
          <option>Python</option>
        </select>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setResume(e.target.files[0])
          }
        />

        <button type="submit">
          Submit Resume
        </button>
      </form>
    </section>
  );
}