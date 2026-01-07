// src/pages/Contact.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiMail, FiMessageCircle } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const res = await fetch('https://formspree.io/f/xwvpddgv', {  // ← REPLACE WITH YOUR REAL ID
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (res.ok) {
        setStatus("Message sent successfully! I'll reply soon 🚀");
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Something went wrong. Try WhatsApp instead.');
      }
    } catch (err) {
      setStatus('Network error. Use WhatsApp or email directly.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact KeysTech | Full-Stack Developer</title>
        <meta name="description" content="Get in touch with Alex Chen (KeysTech) for projects, collaborations, or opportunities." />
      </Helmet>

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16 md:mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Get In <span className="text-accent">Touch</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Have a project? Need a dev? Just want to say hi?<br />
              I'm all ears.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-card/50 border border-white/10 rounded-xl focus:border-accent outline-none transition"
              />

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-card/50 border border-white/10 rounded-xl focus:border-accent outline-none transition"
              />

              <textarea
                name="message"
                placeholder="Your message..."
                rows="8"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-card/50 border border-white/10 rounded-xl focus:border-accent outline-none transition resize-none"
              />

              <button
                type="submit"
                className="w-full py-5 bg-accent text-bg font-bold text-lg rounded-xl hover:bg-accent/90 transition transform hover:scale-105"
              >
                Send Message
              </button>

              {status && (
                <p className={`text-center font-medium ${status.includes('success') || status.includes('sent') ? 'text-green-400' : 'text-red-400'}`}>
                  {status}
                </p>
              )}
            </motion.form>

            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex flex-col justify-center space-y-10"
            >
              <div className="space-y-6">
                <a
                  href="https://wa.me/2349042606968"  // ← REPLACE WITH YOUR REAL NUMBER (no +, country code first)
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-6 bg-green-600/20 border border-green-600/30 rounded-2xl hover:bg-green-600/30 transition group"
                >
                  <div className="p-4 bg-green-600 rounded-xl group-hover:scale-110 transition">
                    <FiMessageCircle size={32} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold">Chat on WhatsApp</p>
                    <p className="text-text-secondary">Fastest reply — usually under 5 mins</p>
                  </div>
                </a>

                <a
                  href="mailto:israelbernd17@gmail.com" 
                  className="flex items-center gap-5 p-6 bg-card border border-white/10 rounded-2xl hover:border-accent/50 transition group"
                >
                  <div className="p-4 bg-accent/20 rounded-xl group-hover:scale-110 transition">
                    <FiMail size={32} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold">israelbernd17@gmail.com</p>
                    <p className="text-text-secondary">I check multiple times a day</p>
                  </div>
                </a>
              </div>

              <p className="text-center text-text-secondary text-lg">
                I reply to all messages within <span className="text-accent font-bold">24 hours</span> — usually much faster.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}