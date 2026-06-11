 
import { useState } from "react";

export default function ResumeForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    technology: "",
  });

  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name =
        "Name must be at least 3 characters";
    } else if (
      !/^[a-zA-Z\s]+$/.test(formData.name)
    ) {
      newErrors.name =
        "Only letters and spaces allowed";
    }

    // Email
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !emailRegex.test(formData.email)
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    // Phone
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !phoneRegex.test(formData.phone)
    ) {
      newErrors.phone =
        "Enter a valid 10-digit mobile number";
    }

    // Technology
    if (!formData.technology) {
      newErrors.technology =
        "Please select a technology";
    }

    // Resume
    if (!resume) {
      newErrors.resume =
        "Please upload your resume";
    } else {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (
        !allowedTypes.includes(resume.type)
      ) {
        newErrors.resume =
          "Only PDF, DOC and DOCX files allowed";
      }

      if (
        resume.size >
        5 * 1024 * 1024
      ) {
        newErrors.resume =
          "File size must be under 5MB";
      }
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    const submission = {
      ...formData,
      resumeName: resume.name,
      submittedAt:
        new Date().toISOString(),
    };

    const existing =
      JSON.parse(
        localStorage.getItem("resumes")
      ) || [];

    existing.push(submission);

    localStorage.setItem(
      "resumes",
      JSON.stringify(existing)
    );

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      technology: "",
    });

    setResume(null);
    setErrors({});
  };

  return (
    <section
      id="resume-section"
      className="form-section"
    >
      <h2>Upload Resume</h2>

      {success && (
        <div className="success-message">
          Resume Submitted Successfully!
        </div>
      )}

      <form
        className="form-container"
        onSubmit={handleSubmit}
      >
        <label>
          Full Name *
        </label>

        <input
          type="text"
          placeholder="Enter Full Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        {errors.name && (
          <p className="error">
            {errors.name}
          </p>
        )}

        <label>
          Email Address *
        </label>

        <input
          type="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        {errors.email && (
          <p className="error">
            {errors.email}
          </p>
        )}

        <label>
          Phone Number *
        </label>

        <input
          type="tel"
          maxLength="10"
          placeholder="Enter Mobile Number"
          value={formData.phone}
          onChange={(e) => {
            const value =
              e.target.value.replace(
                /\D/g,
                ""
              );

            setFormData({
              ...formData,
              phone: value,
            });
          }}
        />

        {errors.phone && (
          <p className="error">
            {errors.phone}
          </p>
        )}

        <label>
          Technology *
        </label>

        <select
          value={formData.technology}
          onChange={(e) =>
            setFormData({
              ...formData,
              technology:
                e.target.value,
            })
          }
        >
          <option value="">
            Select Technology
          </option>

          <option>
            Data Engineering
          </option>

          <option>
            Data Science
          </option>

          <option>
            AI / ML
          </option>

          <option>
            Salesforce
          </option>

          <option>
            Java Full Stack
          </option>

          <option>
            DevOps
          </option>

          <option>
            Python
          </option>

          <option>
            Cloud Technologies
          </option>
        </select>

        {errors.technology && (
          <p className="error">
            {errors.technology}
          </p>
        )}

        <label>
          Upload Resume *
        </label>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setResume(
              e.target.files[0]
            )
          }
        />

        {resume && (
          <p className="resume-name">
            📄 {resume.name}
          </p>
        )}

        {errors.resume && (
          <p className="error">
            {errors.resume}
          </p>
        )}

        <button type="submit">
          Submit Resume
        </button>
      </form>
    </section>
  );
}
 
