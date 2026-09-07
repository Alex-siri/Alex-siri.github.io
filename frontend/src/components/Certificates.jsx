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
    }
  ];

  return (
    <section id="certificates" className="py-20 px-4 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">Achievements</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-16">
          My <span className="text-primary">Certificates</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {docs.map((doc, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-xl hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)] transition-all duration-300 flex flex-col items-start text-left">
              {/* PDF Preview */}
              <div className="w-full h-56 mb-6 rounded-lg overflow-hidden border border-white/10 bg-white/5 relative group">
                <a href={doc.file} target="_blank" rel="noreferrer" className="absolute inset-0 z-10 cursor-pointer bg-transparent group-hover:bg-primary/5 transition-colors flex items-center justify-center">
                   <div className="opacity-0 group-hover:opacity-100 bg-black/80 text-white px-4 py-2 rounded-full font-medium transition-opacity duration-300 flex items-center gap-2">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                     Click to Expand
                   </div>
                </a>
                <iframe 
                  src={`${doc.file}#toolbar=0&navpanes=0&view=FitH`}
                  className="w-full h-[120%] -mt-10 pointer-events-none"
                  title={doc.title}
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{doc.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-1">{doc.desc}</p>
              <a href={doc.file} target="_blank" rel="noreferrer" className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-black transition-colors font-medium w-full">
                View Document
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
