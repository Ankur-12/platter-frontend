import React, { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    projectType: "",
    confirm: false, 
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

      const response = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", phone: "", location: "", projectType: "", confirm: false });
        alert("Thanks! Your inquiry has been sent.");
      } else {
        setStatus("error");
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      alert("Network error. Could not reach the server.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-semibold mb-12">
          Let’s Architect Your Venture
        </h2>

        {/* Contact Form - Wired to handleSubmit */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full p-4 rounded-lg border"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full p-4 rounded-lg border"
          />

          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            required
            className="w-full p-4 rounded-lg border"
          />

          <input
            type="text"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            placeholder="Project Type"
            required
            className="w-full p-4 rounded-lg border"
          />

          {/* Simple Confirmation Checkbox added to match Keshav's list */}
          <div className="flex items-center text-left px-2">
            <input
              type="checkbox"
              id="confirm"
              name="confirm"
              checked={formData.confirm}
              onChange={handleChange}
              required
              className="w-5 h-5 mr-3"
            />
            <label htmlFor="confirm" className="text-gray-700">
              I confirm the details provided are correct.
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-black text-white py-4 rounded-lg font-semibold"
          >
            {status === "loading" ? "Submitting..." : "Submit Inquiry"}
          </button>
        </form>

        {/* Your exact footer text section, completely untouched */}
        <div className="mt-10 text-gray-600 text-sm space-y-3">
          <h3 className="font-semibold text-lg">Office Contact</h3>
          <p>
            📞 <a href="tel:+918988557555">+91 8988557555</a>
          </p>
          <p>
            ✉ <a href="mailto:keshavarora@theplatter.in">keshavarora@theplatter.in</a>
          </p>
          <p>
            📍 1820, Sector 6<br />
            New Housing Board<br />
            Karnal, Haryana 132001
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;