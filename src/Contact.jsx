import React, { useState } from "react";

const Contact = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">

      <div className="w-full max-w-lg p-8 rounded-3xl border border-cyan-500 shadow-[0_0_40px_rgba(0,255,255,0.3)]">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-6 text-cyan-400">
          🚀 Contact Me
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-black border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-black border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <textarea
            name="message"
            placeholder="Your Message..."
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="w-full p-3 rounded-xl bg-black border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-cyan-500 text-black font-bold hover:shadow-[0_0_20px_cyan] transition duration-300"
          >
            Send Message ⚡
          </button>

        </form>

      </div>

    </div>
  );
};

export default Contact;