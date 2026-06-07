import { useState } from "react";
import Container from "../ui/Container";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.text(); // ✅ Expect plain text now
      console.log("Backend response:", data); // 🔎 Debug log

      if (res.ok) {
        alert(data);
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message.");
      }
    } catch (err) {
      console.error("Frontend error:", err);
      alert("Error sending message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#1f1d2b] text-center">
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#22f0c8] mb-6">
          What's Next?
        </h2>
        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-200 mb-4">
          Get In Touch
        </h3>
        <p className="text-gray-400 max-w-[600px] mx-auto mb-8">
          I'm currently looking for new opportunities. Whether you have a
          question or just want to say hi, I'll try my best to get back to you!
        </p>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-[500px] mx-auto space-y-4 text-left">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-[#111827] border border-[#22f0c8] text-gray-200 focus:outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-[#111827] border border-[#22f0c8] text-gray-200 focus:outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full p-3 rounded-lg bg-[#111827] border border-[#22f0c8] text-gray-200 focus:outline-none"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className={`w-full border border-[#22f0c8] font-semibold py-3 rounded-lg transition ${
              loading
                ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                : "text-[#22f0c8] hover:bg-[#22f0c8] hover:text-black"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </Container>
    </section>
  );
}
