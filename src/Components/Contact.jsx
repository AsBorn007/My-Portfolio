import emailjs from "@emailjs/browser";
import { useState } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../Data/StaticData.js";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const signSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const Contact = () => {
  const [submitStatus, setSubmitStatus] = useState("");
  const { contact } = portfolioData;
  const { eyebrow, title, description, details } = contact;

  const onSubmitData = async (data) => {
    setSubmitStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          message: data.message,
          subject: "New Portfolio Contact Inquiry",
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSubmitStatus("success");
      reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setSubmitStatus("error");
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 pt-10 text-white sm:px-8 lg:py-25"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-teal-400/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-teal-400">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
            {eyebrow}
          </span>

          <h2 className="w-full text-center mb-5  text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            {description}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Left Side */}
          <div className="lg:col-span-2">
            <div className="mb-7">
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Get in touch
              </span>

              <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                Let's build something{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">
                  amazing together.
                </span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Have a project in mind or just want to say hello? Feel free to
                reach out. I'm always open to discussing new projects and
                creative ideas.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {details.map(({ icon, value, label, href }, i) => (
                <Link
                  to={href}
                  key={i}
                  className="group flex items-center gap-4 rounded-xl border border-[#1c2b43] bg-[#0d1728]/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-[#101e32] hover:shadow-[0_8px_30px_rgba(45,212,191,0.06)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-400/10 bg-teal-400/10 text-xl text-teal-400 transition-all duration-300 group-hover:border-teal-400/30 group-hover:bg-teal-400/20">
                    {icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      {label}
                    </span>

                    <span className="block break-all text-sm font-semibold text-slate-200 transition-colors group-hover:text-teal-300">
                      {value}
                    </span>
                  </div>

                  <span className="text-lg text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-teal-400">
                    ↗
                  </span>
                </Link>
              ))}
            </div>

            {/* Availability Card */}
            <div className="mt-5 rounded-xl border border-[#1c2b43] bg-[#0d1728]/70 p-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
                <span className="text-xs font-semibold text-teal-300">
                  Available for opportunities
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-400">
                Open to freelance projects, collaborations and exciting
                development opportunities.
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="relative lg:col-span-3">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-400/20 via-transparent to-teal-400/10 blur-sm" />

            <div className="relative rounded-2xl border border-[#20304a] bg-[#0c1525] p-6 shadow-2xl shadow-black/20 sm:p-9">
              {/* Form Header */}
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400">
                    Contact form
                  </span>

                  <h3 className="text-2xl font-bold text-white">
                    Send me a message
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Have something in mind? I'd love to hear about it.
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-xl text-teal-400">
                  ↗
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmitData)} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold text-slate-300"
                  >
                    Your name
                  </label>

                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    {...register("name")}
                    className="w-full rounded-lg border border-[#263650] bg-[#080f1c] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 hover:border-slate-600 focus:border-teal-400/70 focus:ring-4 focus:ring-teal-400/5"
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold text-slate-300"
                  >
                    Email address
                  </label>

                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full rounded-lg border border-[#263650] bg-[#080f1c] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 hover:border-slate-600 focus:border-teal-400/70 focus:ring-4 focus:ring-teal-400/5"
                  />

                  {errors.email && (
                    <p className="mt-2 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold text-slate-300"
                  >
                    Your message
                  </label>

                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Tell me about your project..."
                    {...register("message")}
                    className="w-full resize-none rounded-lg border border-[#263650] bg-[#080f1c] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 hover:border-slate-600 focus:border-teal-400/70 focus:ring-4 focus:ring-teal-400/5"
                  />

                  {errors.message && (
                    <p className="mt-2 text-xs text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-cyan-400 to-teal-300 px-5 py-4 text-sm font-bold text-[#07111e] shadow-lg shadow-teal-400/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-400/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </button>

                {submitStatus === "success" && (
                  <p className="text-center text-sm text-teal-400">
                    Message sent successfully! I'll get back to you soon.
                  </p>
                )}

                {submitStatus === "error" && (
                  <p className="text-center text-sm text-red-400">
                    Something went wrong. Please try again.
                  </p>
                )}

                <p className="text-center text-[11px] text-slate-500">
                  I'll get back to you as soon as possible.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
