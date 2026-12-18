import React from 'react';

const Certificates = () => {
  const docs = [
    {
      title: "Internship Certificate",
      desc: "Completion of Future Intern Full-Stack program.",
      file: "/assets/certificate and recommendation/ALULA MUZEY ARAYA Internship Certificate.pdf"
    },
    {
      title: "Letter of Recommendation",
      desc: "Official recommendation from Future Intern.",
      file: "/assets/certificate and recommendation/ALULA MUZEY ARAYA LoR.pdf"
    },
    {
      title: "Certificate of Achievement",
      desc: "Alula Muzey Araya Achievement Record.",
      file: "/assets/certificate and recommendation/Alula Muzey Araya.pdf"
    },
    {
      title: "EGATE Cybersecurity Certificate",
      desc: "Foundation of Excellence (FOE) completion in Cybersecurity by EGATE, MInT & FARIS Technology Institute (Oct 1, 2026).",
      file: "/assets/certificate and recommendation/Egate certificate.jpg"
    }
  ];

  return (
    <section id="certificates" className="py-20 px-4 bg-white dark:bg-[#0d1321] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">Achievements</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          My <span className="text-primary">Certificates</span>
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {docs.map((doc, idx) => {
            const isPdf = /\.pdf$/i.test(doc.file);
            return (
              <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 80}ms` }} className="bg-slate-50 dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 p-6 rounded-xl hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,0,0,0.2)] transition-all duration-300 flex flex-col items-start text-left">
                {/* Document Preview */}
                <div className="w-full h-52 mb-6 rounded-lg overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 relative group">
                  <a href={doc.file} target="_blank" rel="noreferrer" className="absolute inset-0 z-10 cursor-pointer bg-transparent group-hover:bg-primary/5 transition-colors flex items-center justify-center">
                     <div className="opacity-0 group-hover:opacity-100 bg-black/80 text-white px-4 py-2 rounded-full font-medium transition-opacity duration-300 flex items-center gap-2">
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                       Click to Expand
                     </div>
                  </a>
                  {isPdf ? (
                    <iframe 
                      src={`${doc.file}#toolbar=0&navpanes=0&view=FitH`}
                      className="w-full h-[120%] -mt-10 pointer-events-none"
                      title={doc.title}
                    />
                  ) : (
                    <img
                      src={doc.file}
                      alt={doc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{doc.title}</h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm mb-6 flex-1">{doc.desc}</p>
                <a href={doc.file} target="_blank" rel="noreferrer" className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors font-medium w-full text-center">
                  View Document
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
