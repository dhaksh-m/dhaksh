'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Send, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { socialsData } from '../../data/socials';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Glow from '../ui/Glow';
import Button from '../ui/Button';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getIcon = (type: string) => {
    switch (type) {
      case 'github': return <FaGithub className="w-5 h-5 text-[#8B949E]" />;
      case 'linkedin': return <FaLinkedin className="w-5 h-5 text-[#0A66C2]" />;
      case 'instagram': return <FaInstagram className="w-5 h-5 text-[#E1306C]" />;
      case 'email': return <Mail className="w-5 h-5 text-primary" />;
      default: return <FileText className="w-5 h-5 text-secondary" />;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      // Reset success banner after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <Section id="contact" className="bg-background relative">
      {/* Ambient aurora backlights */}
      <Glow variant="primary" className="w-[500px] h-[500px] top-[10%] left-[-10%] opacity-15" />
      <Glow variant="secondary" className="w-[450px] h-[450px] bottom-[10%] right-[-10%] opacity-10" />

      <Container>
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-secondary font-semibold">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Contact Me
          </h2>
          <p className="text-muted text-sm sm:text-base mt-2 max-w-md">
            Have a project in mind, want to collaborate, or just want to say hi? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Social Channels Sheet (Left Column) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            <Card className="bg-surface/30 border border-white/5 h-full flex flex-col justify-between p-8">
              <div>
                <h3 className="text-xl font-bold text-white tracking-wide mb-3">Direct Connects</h3>
                <p className="text-xs text-muted leading-relaxed mb-6">
                  You can contact me through my social profiles, submit the feedback form, or directly write an email.
                </p>

                <div className="flex flex-col gap-4">
                  {socialsData.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 group"
                    >
                      <div className="p-2 rounded-lg bg-surface/50 border border-white/5 group-hover:scale-105 transition-transform duration-300">
                        {getIcon(social.type)}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-semibold text-white group-hover:text-primary transition-colors">{social.name}</span>
                        <span className="text-[10px] text-muted font-mono mt-0.5">{social.label}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Message Form Box (Right Column) */}
          <div className="lg:col-span-7 w-full">
            <Card className="bg-surface/30 border border-primary/20 p-8 relative">
              <h3 className="text-xl font-bold text-white tracking-wide mb-6">Send A Message</h3>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Name */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="name" className="text-xs font-semibold text-muted">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="glass-input px-4 py-3 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="email" className="text-xs font-semibold text-muted">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                    className="glass-input px-4 py-3 text-sm"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="message" className="text-xs font-semibold text-muted">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="Describe your request..."
                    className="glass-input px-4 py-3 text-sm resize-none"
                  />
                </div>

                {/* Success Banner */}
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-xs flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                  className="w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>

              </form>
            </Card>
          </div>

        </div>
      </Container>
    </Section>
  );
}
