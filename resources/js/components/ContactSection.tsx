import React, { useRef, useState } from 'react';

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);

  // Modal state
  const [modal, setModal] = useState({ show: false, title: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mkgqlngy', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setModal({ show: true, title: '✅ Message Sent!', message: "Thank you for contacting us. We'll get back to you soon." });
        form.reset();
      } else {
        setModal({ show: true, title: '❌ Oops!', message: 'There was a problem sending your message. Please try again later.' });
      }
    } catch (error) {
      setModal({ show: true, title: '⚠️ Network Error', message: 'Please check your connection and try again.' });
    }
  };

  return (
    <section id="contact-section" className="relative w-full min-h-screen overflow-hidden bg-black">



      {/* Contact Form Card */}
      <div className="relative z-10 flex items-center justify-start min-h-screen px-4 py-16 md:px-20">
        <div className="j-panel w-full max-w-xl p-5 sm:p-8">
          <div className="text-left mb-6">
            <h2 className="j-section-title">
              Contact & Feedback
            </h2>
            <p className="mt-2 text-sm j-muted">
              We value your input. Send us your questions, ideas, or bug reports!
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium j-muted">Your Name</label>
              <input type="text" id="name" name="name" placeholder="Your Name" required
                className="j-input mt-1"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium j-muted">Email Address</label>
              <input type="email" id="email" name="_replyto" placeholder="Your Email" required
                className="j-input mt-1"
              />
            </div>

            <div>
              <label htmlFor="feedback" className="block text-sm font-medium j-muted">Feedback / Message</label>
              <textarea id="feedback" name="message" placeholder="Your Message" rows={4} required
                className="j-input mt-1"
              ></textarea>
            </div>

            <button type="submit" className="j-btn j-btn-primary w-full">
              Send Feedback
            </button>
          </form>
        </div>
      </div>

      {/* Modal */}
      {modal.show && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="j-panel p-6 w-96 max-w-[90vw] text-center">
            <h3 className="text-xl font-bold mb-2">{modal.title}</h3>
            <p className="mb-4">{modal.message}</p>
            <button className="j-btn j-btn-primary" onClick={() => setModal({ ...modal, show: false })}>
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
