import { useState } from "react";
import { motion } from "framer-motion";

import { Mail, MapPin, Send, ArrowUpRight, MessageCircle } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { Card, CardContent } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "Muhammad-Anas-16@outlook.com",
    href: "mailto:Muhammad-Anas-16@outlook.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karachi, Pakistan",
    href: null,
  },
];

const socialLinks = [
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/muhammad-anas16",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-anas16",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const recipient = "your.email@example.com";

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white sm:px-8 lg:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-indigo-300"
          >
            Get In Touch
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let's Work
            <span className="block bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
            Have a project in mind, a question, or an opportunity? I'd love to
            hear from you. Let's create something meaningful.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <Card className="h-full border-white/10 bg-[#111113] text-white shadow-none">
              <CardContent className="flex h-full flex-col p-7 sm:p-9">
                <div className="mb-8">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                    <MessageCircle size={23} />
                  </div>

                  <h3 className="text-2xl font-semibold">
                    Let's talk about your project
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    I'm always interested in discussing new projects, creative
                    ideas, and opportunities to collaborate.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.label} className="flex items-center gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-indigo-300">
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs text-zinc-500">{item.label}</p>

                          {item.href ? (
                            <a
                              href={item.href}
                              className="break-all text-sm text-zinc-200 transition-colors hover:text-indigo-300"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm text-zinc-200">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto pt-12">
                  <p className="mb-4 text-sm font-medium text-zinc-300">
                    Find me on
                  </p>

                  <div className="flex gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-all duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                        >
                          <Icon size={19} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Card className="border-white/10 bg-[#111113] text-white shadow-none">
              <CardContent className="p-7 sm:p-9">
                <div className="mb-8">
                  <h3 className="text-xl font-semibold">Send me a message</h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    Fill out the form and let's start a conversation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-sm text-zinc-300"
                      >
                        Your Name
                      </label>

                      <Input
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        autoComplete="name"
                        className="h-12 border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-600 focus-visible:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-sm text-zinc-300"
                      >
                        Email Address
                      </label>

                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        autoComplete="email"
                        className="h-12 border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-600 focus-visible:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-subject"
                      className="text-sm text-zinc-300"
                    >
                      Subject
                    </label>

                    <Input
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project discussion"
                      className="h-12 border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-600 focus-visible:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-sm text-zinc-300"
                    >
                      Message
                    </label>

                    <Textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={6}
                      className="resize-none border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-600 focus-visible:ring-indigo-500"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-400">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="h-12 w-full bg-indigo-500 text-white transition-colors hover:bg-indigo-600"
                  >
                    Send Message
                    <Send size={16} className="ml-2" />
                  </Button>

                  <p className="text-center text-xs text-zinc-500">
                    This form opens your default email application.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-zinc-500">
            Have an idea? Let's turn it into something real.
            <ArrowUpRight
              size={15}
              className="ml-1 inline-block text-indigo-400"
            />
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
