import React, { useState } from 'react';
import SocialLinks from './SocialLinks';

const Contact = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, message: '', isError: false });
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, message: '', isError: false });

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      };

      const response = await fetch('http://localhost:3001/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setStatus({ submitting: false, message: 'Message sent successfully!', isError: false });
        setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
      } else {
        setStatus({ submitting: false, message: data.message || 'Failed to send message.', isError: true });
      }
    } catch (err) {
      setStatus({ submitting: false, message: 'Network error. Please try again later.', isError: true });
    }
  };

  return (
    <>
      <section id="contact" className="py-20 px-4 pt-24 bg-slate-100 dark:bg-[#0f172a] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: Let's Work Together */}
          <div className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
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
          </div>
          
          {/* Right Column: Contact Form */}
          <div className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="bg-slate-50/70 dark:bg-[#1e293b]/55 border border-slate-200 dark:border-white/10 p-6 rounded-xl h-full flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Contact <span className="text-primary">Me!</span></h2>
                <div className="w-12 h-1 bg-primary rounded-full mt-2 mb-6"></div>
              </div>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors shadow-sm" placeholder="First Name" />
                  </div>
                  <div>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors shadow-sm" placeholder="Last Name" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors shadow-sm" placeholder="Email" />
                  </div>
                  <div>
                    <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors shadow-sm" placeholder="Phone Number" />
                  </div>
                </div>

                <div>
                  <textarea name="message" required rows="5" value={formData.message} onChange={handleChange} className="w-full bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors resize-none shadow-sm" placeholder="Your Message"></textarea>
                </div>
                
                <button type="submit" disabled={status.submitting} className="w-full bg-primary text-white font-bold py-3.5 rounded-lg hover:bg-red-600 transition-colors shadow-[0_0_20px_rgba(255,0,0,0.4)] disabled:opacity-50 mt-2">
                  {status.submitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {status.message && (
                  <p className={`text-center text-sm font-medium ${status.isError ? 'text-red-500 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Floating Feedback Button */}
      <button 
        onClick={() => setIsFeedbackOpen(true)}
        aria-label="Leave Feedback"
        className="fixed bottom-6 right-6 bg-primary text-white p-3.5 rounded-xl shadow-[0_0_20px_rgba(255,0,0,0.45)] hover:bg-red-600 hover:scale-105 transition-all z-40 flex items-center gap-2 group"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"></path></svg>
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-sm font-semibold">Leave Feedback</span>
      </button>

      {/* Feedback Modal */}
      {isFeedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#182235] border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-lg relative p-8 shadow-2xl">
            <button onClick={() => setIsFeedbackOpen(false)} className="absolute top-4 right-4 text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 bg-primary/15 rounded-full flex items-center justify-center text-primary mb-4 border border-primary/30">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Enjoyed your visit?</h3>
              <p className="text-slate-500 dark:text-gray-400 text-center mt-1 text-sm">Share your experience! Your feedback helps me improve.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Feedback submitted! Thank you."); setIsFeedbackOpen(false); }}>
              <input type="text" placeholder="Your name *" required className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />
              <input type="text" placeholder="Your title or position (e.g. CEO, Designer, Client)" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />
              <textarea placeholder="Your feedback (optional but appreciated!)" rows="4" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
              
              <div>
                <p className="text-slate-500 dark:text-gray-400 mb-2 text-sm">Rate your experience</p>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(star => (
                    <button key={star} type="button" onClick={() => setRating(star)} className={`w-8 h-8 ${rating >= star ? 'text-primary' : 'text-slate-300 dark:text-gray-600'} hover:text-primary transition-colors`}>
                      <svg fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-dashed border-slate-300 dark:border-white/20 rounded-lg p-4 flex items-center justify-center gap-3 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/40 cursor-pointer w-48 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span className="text-sm">Upload your photo</span>
              </div>

              <input type="email" placeholder="Email (optional)" className="w-full bg-slate-50 dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-primary transition-colors" />

              <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors mt-6 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,0,0,0.4)]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                Submit Feedback
              </button>
              <p className="text-center text-slate-400 dark:text-gray-500 text-xs mt-2">Takes only 30 seconds</p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
