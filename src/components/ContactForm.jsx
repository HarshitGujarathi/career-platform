import { useState } from "react";

export default function ContactForm() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const contacts =
      JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.push(contact);

    localStorage.setItem(
      "contacts",
      JSON.stringify(contacts)
    );

    alert("Message Sent!");

    setContact({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="form-section">
      <h2>Contact Us</h2>

      <form
        className="form-container"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Your Name"
          name="name"
          value={contact.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={contact.email}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Message"
          name="message"
          rows="5"
          value={contact.message}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}