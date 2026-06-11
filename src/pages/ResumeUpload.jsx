import { useState } from "react";

export default function ResumeForm() {
  const [name, setName] = useState("");

  return (
    <section
      id="resume-section"
      className="form-section"
    >
      <h2>Upload Resume</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />
    </section>
  );
}