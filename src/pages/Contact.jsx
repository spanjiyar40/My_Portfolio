import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show a success message
    setStatus("Your message is ready to send!");

    // Prepare email link
    const mailtoLink = `mailto:spanjiyar@student.ysu.edu?subject=Message from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    // Open the email client
    window.location.href = mailtoLink;

    // Clear form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="max-w-xl mx-auto mt-16 p-8 bg-white rounded-2xl shadow-lg text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-2">Get in Touch</h2>

      <p className="text-gray-600 mb-4">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>

      {/* Email visually */}
      <p className="text-gray-800 font-medium mb-6">
        📧 spanjiyar@student.ysu.edu
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label className="text-gray-700 font-medium">Name</label>
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="text-gray-700 font-medium">Email</label>
          <input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="text-gray-700 font-medium">Message</label>
          <textarea
            name="message"
            required
            placeholder="How can I help you?"
            className="w-full border h-28 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          Send Message 🚀
        </button>
      </form>

      {status && (
        <p className="text-green-600 mt-4 font-medium">{status}</p>
      )}
    </section>
  );
}

export default Contact;
