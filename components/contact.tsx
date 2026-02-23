"use client";

import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="scroll-mt-8 py-20 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-[#8b7355] mb-4">
            Get In Touch
          </p>
          <h2 className="font-serif text-5xl font-bold text-gray-900">
            Say Hello
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                placeholder="Message subject"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                placeholder="Your message..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#8b7355] hover:bg-[#7a6347] text-white px-6 py-3 rounded font-semibold transition-colors"
            >
              Send Message
            </button>
          </form>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
                Connect With Us
              </h3>
              <p className="text-gray-600 mb-8">
                Have questions or want to make a reservation? Feel free to reach
                out. We'd love to hear from you!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3 items-center">
                <Facebook className="text-[#8b7355]" size={20} />
                <a
                  href="https://www.facebook.com/ITAEWONSTCAFE"
                  target="_blank"
                  rel="noopener"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Facebook
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Instagram className="text-[#8b7355]" size={20} />
                <a
                  href="https://www.instagram.com/itaewonstcafe/"
                  target="_blank"
                  rel="noopener"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
