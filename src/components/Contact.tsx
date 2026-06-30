import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [responseMessage, setResponseMessage] = useState("");

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.phone.trim() && !/^[0-9+\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message details are required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setResponseMessage(data.message || "Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setSubmitStatus("error");
        setResponseMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setSubmitStatus("error");
      setResponseMessage("Network error: Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-indigo-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <MessageSquare size={13} />
            <span>Connect</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Have an exciting idea or need a professional freelance developer? Send a quick enquiry.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Info Card Column (Left - 5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-slate-900 shadow-xl space-y-8">
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xl text-white">Let's discuss a project</h3>
                <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                  Fill out the form to secure a free consultations session, or connect directly through WhatsApp.
                </p>
              </div>

              {/* Direct Info list */}
              <div className="space-y-6 font-sans text-xs sm:text-sm text-slate-300">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-500 uppercase">Write to me</span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="font-medium text-white hover:text-blue-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-500 uppercase">Call me</span>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="font-medium text-white hover:text-blue-400 transition-colors">
                      +91 {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-500 uppercase">Location</span>
                    <span className="font-medium text-white">{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Enquiry Button */}
              <div className="border-t border-slate-950/40 pt-6">
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2.5 py-3.5 px-4 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs sm:text-sm font-semibold font-display shadow-md hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all hover:-translate-y-0.5"
                  id="contact-whatsapp-enquiry"
                >
                  <MessageSquare size={16} />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

          {/* Form Card Column (Right - 7/12) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-slate-900 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-mono text-slate-400 uppercase">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-sm font-sans focus:outline-none focus:ring-1 transition-all ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                        : "border-slate-800 focus:ring-blue-500 focus:border-blue-500"
                    }`}
                    placeholder="Enter your name"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <p className="flex items-center space-x-1 text-xs text-red-500 font-sans mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-mono text-slate-400 uppercase">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-sm font-sans focus:outline-none focus:ring-1 transition-all ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                        : "border-slate-800 focus:ring-blue-500 focus:border-blue-500"
                    }`}
                    placeholder="name@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p className="flex items-center space-x-1 text-xs text-red-500 font-sans mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-mono text-slate-400 uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-sm font-sans focus:outline-none focus:ring-1 transition-all ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                        : "border-slate-800 focus:ring-blue-500 focus:border-blue-500"
                    }`}
                    placeholder="+91 1234567890 (optional)"
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <p className="flex items-center space-x-1 text-xs text-red-500 font-sans mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-mono text-slate-400 uppercase">
                    Message Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-white text-sm font-sans focus:outline-none focus:ring-1 transition-all resize-none ${
                      errors.message
                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                        : "border-slate-800 focus:ring-blue-500 focus:border-blue-500"
                    }`}
                    placeholder="Tell me about your project requirements..."
                    disabled={isSubmitting}
                  />
                  {errors.message && (
                    <p className="flex items-center space-x-1 text-xs text-red-500 font-sans mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2.5 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold font-display shadow-md hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all cursor-pointer disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
                    id="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Feedback Alerts */}
                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-xl bg-green-950/40 border border-green-900/40 text-green-400 text-xs sm:text-sm font-sans flex items-start space-x-3 mt-3"
                    >
                      <CheckCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{responseMessage}</span>
                    </motion.div>
                  )}

                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-xl bg-red-950/40 border border-red-900/40 text-red-400 text-xs sm:text-sm font-sans flex items-start space-x-3 mt-3"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{responseMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
