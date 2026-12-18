import React, { useState } from 'react';
import SocialLinks from './SocialLinks';

const getApiUrl = (path) => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:3001' : '');
  if (!apiBaseUrl) {
    throw new Error('Email delivery is not configured yet. Please email me directly.');
  }
  return `${apiBaseUrl.replace(/\/+$/, '')}${path}`;
};

const createEmailFallback = (subject, body) =>
  `mailto:alulamuzey@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const Contact = ({ isFeedbackOpen, onOpenFeedback, onCloseFeedback }) => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, message: '', isError: false, fallbackUrl: '' });
  const [rating, setRating] = useState(0);
  const [feedbackData, setFeedbackData] = useState({ name: '', title: '', message: '', email: '' });
  const [feedbackStatus, setFeedbackStatus] = useState({ submitting: false, message: '', isError: false, fallbackUrl: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, message: '', isError: false, fallbackUrl: '' });

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      };
      const fallbackUrl = createEmailFallback(
        `Portfolio message from ${payload.name}`,
        [`Name: ${payload.name}`, `Email: ${payload.email}`, `Phone: ${payload.phone}`, '', payload.message].join('\n')
      );

      const response = await fetch(getApiUrl('/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setStatus({ submitting: false, message: 'Message sent successfully!', isError: false, fallbackUrl: '' });
        setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
      } else {
        setStatus({
          submitting: false,
          message: data.message || 'Failed to send message.',
          isError: true,
          fallbackUrl
        });
      }
    } catch (err) {
      const fallbackUrl = createEmailFallback(
        `Portfolio message from ${formData.firstName} ${formData.lastName}`,
        [
          `Name: ${formData.firstName} ${formData.lastName}`,
          `Email: ${formData.email}`,
          `Phone: ${formData.phone}`,
          '',
          formData.message
        ].join('\n')
      );
      setStatus({
        submitting: false,
        message: err instanceof TypeError ? 'Could not reach the email service.' : err.message || 'Network error. Please try again later.',
        isError: true,
        fallbackUrl
      });
    }
  };

  const handleFeedbackChange = (e) => {
    setFeedbackData({ ...feedbackData, [e.target.name]: e.target.value });
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackData.message.trim() && rating === 0) {
      setFeedbackStatus({ submitting: false, message: 'Add a comment or choose a star rating.', isError: true });
      return;
    }

    setFeedbackStatus({ submitting: true, message: '', isError: false, fallbackUrl: '' });
    try {
      const payload = {
        ...feedbackData,
        name: feedbackData.name.trim(),
        email: feedbackData.email.trim(),
        message: feedbackData.message.trim(),
        rating
      };
      const fallbackUrl = createEmailFallback(
        `Portfolio feedback from ${payload.name}`,
        [
          `Name: ${payload.name}`,
          `Title: ${payload.title || 'Not provided'}`,
          `Email: ${payload.email || 'Not provided'}`,
          `Rating: ${rating || 'Not provided'}`,
          '',
          payload.message || 'No written comment.'
        ].join('\n')
      );
      const response = await fetch(getApiUrl('/feedback'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setFeedbackStatus({ submitting: false, message: 'Thanks! Your feedback was sent.', isError: false, fallbackUrl: '' });
        setFeedbackData({ name: '', title: '', message: '', email: '' });
        setRating(0);
      } else {
        setFeedbackStatus({
          submitting: false,
          message: data.message || 'Failed to send feedback.',
          isError: true,
          fallbackUrl
        });
      }
    } catch (err) {
      const fallbackUrl = createEmailFallback(
        `Portfolio feedback from ${feedbackData.name}`,
        [
          `Name: ${feedbackData.name}`,
          `Title: ${feedbackData.title || 'Not provided'}`,
          `Email: ${feedbackData.email || 'Not provided'}`,
          `Rating: ${rating || 'Not provided'}`,
          '',
          feedbackData.message || 'No written comment.'
        ].join('\n')
      );
      setFeedbackStatus({
        submitting: false,
        message: err instanceof TypeError ? 'Could not reach the email service.' : err.message || 'Network error. Please try again later.',
        isError: true,
        fallbackUrl
      });
    }
  };

  return (
    <>
      <section id="contact" className="py-20 px-4 pt-24 bg-slate-100 dark:bg-[#0f172a] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: Let's Work Together */}
          <div data-scroll-reveal="fade-right" className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 p-8 rounded-2xl shadow-xl">
            <div>
              <h2 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">Let&apos;s Work Together</h2>
              <p className="text-slate-600 dark:text-gray-400 mb-8 text-sm">Have a project in mind or want to discuss potential opportunities? Feel free to reach out.</p>
              
              <div className="space-y-4">
                {/* Phone Card */}
                <div className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl p-5 flex items-center gap-5 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                  <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-gray-400 text-xs uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-slate-900 dark:text-white font-medium">+251963512932</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl p-5 flex items-center gap-5 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                  <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-gray-400 text-xs uppercase tracking-wider mb-1">Email</p>
                    <p className="text-slate-900 dark:text-white font-medium">alulamuzey@gmail.com</p>
                  </div>
                </div>

                {/* Address Card */}
                <div className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl p-5 flex items-center gap-5 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                  <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-gray-400 text-xs uppercase tracking-wider mb-1">Address</p>
                    <p className="text-slate-900 dark:text-white font-medium">Addis Ababa, Ethiopia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <SocialLinks
              className="pt-8 flex flex-wrap gap-3"
              itemClassName="w-10 h-10 bg-slate-100 dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-full flex items-center justify-center text-slate-600 dark:text-gray-400 hover:text-white dark:hover:text-white hover:bg-primary dark:hover:bg-primary hover:border-primary dark:hover:border-primary transition-all"
            />
            <button
              type="button"
              onClick={onOpenFeedback}
              className="mt-6 text-sm font-semibold text-primary hover:text-red-600 transition-colors"
            >
              Share your feedback
            </button>
          </div>
          
          {/* Right Column: Contact Form */}
          <div data-scroll-reveal="fade-left" className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="bg-slate-50/70 dark:bg-[#1e293b]/55 border border-slate-200 dark:border-white/10 p-6 max-[639px]:px-9 rounded-xl h-full flex flex-col justify-between max-[639px]:justify-start">
              <div>
                <h2 className="text-[1.8rem] sm:text-[32px] leading-[35px] sm:leading-[39px] font-bold text-slate-900 dark:text-white">Contact <span className="text-primary">Me!</span></h2>
                <div className="w-12 h-1 bg-primary rounded-full mt-2 mb-[6px] max-[639px]:mb-1"></div>
              </div>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-y-2 sm:gap-y-[10px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 sm:gap-y-[10px]">
                  <div>
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full h-[39px] sm:h-[44px] bg-white dark:bg-[#1e293b]/80 border border-slate-300 dark:border-white/10 rounded-lg px-3 text-[13px] sm:text-[14.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" placeholder="First Name" />
                  </div>
                  <div>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full h-[39px] sm:h-[44px] bg-white dark:bg-[#1e293b]/80 border border-slate-300 dark:border-white/10 rounded-lg px-3 text-[13px] sm:text-[14.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" placeholder="Last Name" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 sm:gap-y-[10px]">
                  <div>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full h-[39px] sm:h-[44px] bg-white dark:bg-[#1e293b]/80 border border-slate-300 dark:border-white/10 rounded-lg px-3 text-[13px] sm:text-[14.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" placeholder="Email" />
                  </div>
                  <div>
                    <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full h-[39px] sm:h-[44px] bg-white dark:bg-[#1e293b]/80 border border-slate-300 dark:border-white/10 rounded-lg px-3 text-[13px] sm:text-[14.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" placeholder="Phone Number" />
                  </div>
                </div>

                <div>
                  <textarea name="message" required rows="5" value={formData.message} onChange={handleChange} className="w-full h-[125px] sm:h-[140px] bg-white dark:bg-[#1e293b]/80 border border-slate-300 dark:border-white/10 rounded-lg px-3 py-3 text-[13px] sm:text-[14.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Your Message"></textarea>
                </div>
                
                <button type="submit" disabled={status.submitting} className="w-full h-[27px] sm:h-[47px] bg-primary text-white text-[11.65px] sm:text-base font-semibold py-0 rounded-[11px] hover:bg-red-600 transition-colors shadow-[0_5px_18px_rgba(255,0,0,0.35)] disabled:opacity-50 mt-1 sm:mt-2">
                  {status.submitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {status.message && (
                  <p className={`text-center text-sm font-medium ${status.isError ? 'text-red-500 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                    {status.message}
                    {status.fallbackUrl && <> <a href={status.fallbackUrl} className="underline underline-offset-2">Email me directly</a></>}
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Feedback Modal */}
      {isFeedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-lg relative p-8 shadow-2xl">
            <button onClick={onCloseFeedback} className="absolute top-4 right-4 text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 bg-primary/15 rounded-full flex items-center justify-center text-primary mb-4 border border-primary/30">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Enjoyed your visit?</h3>
              <p className="text-slate-500 dark:text-gray-400 text-center mt-1 text-sm">Share your experience! Your feedback helps me improve.</p>
            </div>

            <form className="space-y-4" onSubmit={handleFeedbackSubmit}>
              <input type="text" name="name" value={feedbackData.name} onChange={handleFeedbackChange} placeholder="Your name *" required className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />
              <input type="text" name="title" value={feedbackData.title} onChange={handleFeedbackChange} placeholder="Your title or position (e.g. CEO, Designer, Client)" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />
              <textarea name="message" value={feedbackData.message} onChange={handleFeedbackChange} placeholder="Your feedback (optional but appreciated!)" rows="4" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
              
              <div>
                <p className="text-slate-500 dark:text-gray-400 mb-2 text-sm">Rate your experience</p>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(star => (
                    <button key={star} type="button" aria-label={`Rate ${star} out of 5`} aria-pressed={rating === star} onClick={() => setRating(star)} className={`w-8 h-8 ${rating >= star ? 'text-primary' : 'text-slate-300 dark:text-gray-600'} hover:text-primary transition-colors`}>
                      <svg fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    </button>
                  ))}
                </div>
              </div>

              <input type="email" name="email" value={feedbackData.email} onChange={handleFeedbackChange} placeholder="Email (optional)" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />

              <button type="submit" disabled={feedbackStatus.submitting} className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors mt-6 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,0,0,0.4)] disabled:opacity-50">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                {feedbackStatus.submitting ? 'Sending...' : 'Submit Feedback'}
              </button>
              {feedbackStatus.message && (
                <p role="status" className={`text-center text-sm font-medium ${feedbackStatus.isError ? 'text-red-500 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                  {feedbackStatus.message}
                  {feedbackStatus.fallbackUrl && <> <a href={feedbackStatus.fallbackUrl} className="underline underline-offset-2">Email me directly</a></>}
                </p>
              )}
              <p className="text-center text-slate-400 dark:text-gray-500 text-xs mt-2">Takes only 30 seconds</p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
