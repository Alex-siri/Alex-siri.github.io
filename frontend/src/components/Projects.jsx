import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Tenaye-info",
      description: "A platform providing safe medicine knowledge for Ethiopians. Features include medicine search, OCR package upload, a pharmacy locator, and an AI health assistant.",
      tags: ["Node.js", "Express", "HTML", "JS", "Tailwind CSS", "MongoDB", "AI ChatBot"],
      img: "/assets/project-images/Tenaye-info.png",
      links: [
        { label: "PrivateCode", url: "#", icon: "github" },
        { label: "Live", url: "#", icon: "live" }
      ]
    },
    {
      title: "AI-Based Vulnerability Prioritization Engine",
      description: "Combines CVSS, asset criticality, exploitability, exposure, business impact and CISA KEV data to rank vulnerabilities into Critical, High, Medium and Low patch priorities.",
      tags: ["Python", "pandas", "Streamlit", "Cybersecurity", "Vulnerability Management", "Risk Scoring"],
      img: null,
      links: [
        { label: "Project details", url: "#vuln-priority-project-details", icon: "details" },
        { label: "Private code", url: "https://github.com/<my-username>/vuln-priority-engine", icon: "github" }
      ]
    },
    {
      title: "Future Intern Projects",
      description: "A comprehensive one-month internship program where I successfully completed 3 distinctive web development tasks, demonstrating practical problem-solving skills and technical adaptability.",
      tags: ["HTML", "CSS", "JS"],
      img: "/assets/project-images/future-intern.png",
      links: [
        { label: "Task1", url: "https://github.com/Alex-siri/FUTURE_FS_01", icon: "github" },
        { label: "Task2", url: "https://github.com/Alex-siri/FUTURE_FS_02", icon: "github" },
        { label: "Task3", url: "https://github.com/Alex-siri/FUTURE_FS_03", icon: "github" }
      ]
    },
    {
      title: "Python Mini Projects",
      description: "A comprehensive collection of practical Python applications built while learning the language, featuring interactive games, web scrapers, and automation tools.",
      tags: ["Python", "Automation", "Scripting"],
      img: "/assets/project-images/pong game.png",
      links: [
        { label: "Code", url: "https://github.com/Alex-siri", icon: "github" },
        { label: "Live", url: "#", icon: "live" }
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-[#090d1a] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">Portfolio</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          Featured <span className="text-primary">Work</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 100}ms` }} className="relative rounded-2xl overflow-hidden group min-h-[450px] flex items-center justify-center text-center p-8 border border-white/10 hover:shadow-[0_0_40px_rgba(255,0,0,0.4)] hover:border-primary/40 transition-all duration-500">

              {/* Background Image & Overlay */}
              <div className="absolute inset-0 z-0 bg-[#0e162b]">
                {project.img && (
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-80 group-hover:brightness-110 mix-blend-luminosity group-hover:mix-blend-normal" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1a] via-[#090d1a]/80 to-[#090d1a]/60 group-hover:via-[#090d1a]/60 group-hover:to-[#090d1a]/40 transition-all duration-700"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-start w-full h-full justify-between text-left">
                <div>
                  <h3 className="text-3xl font-serif font-bold mb-4 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-gray-300 text-[15px] leading-relaxed mb-6 max-w-sm">{project.description}</p>
                </div>

                <div className="flex flex-col items-center gap-6 mt-auto w-full">
                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-5 py-2 bg-white/5 backdrop-blur-md text-gray-300 text-xs font-medium rounded-full border border-white/10 hover:border-primary/50 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex items-center justify-center gap-6 w-full pt-4">
                    {project.links.map((link, i) => (
                      <a key={i} href={link.url} target={link.icon === "details" ? undefined : "_blank"} rel={link.icon === "details" ? undefined : "noreferrer"} className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors font-medium text-sm">
                        {link.icon === "github" ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                        ) : link.icon === "details" ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5h8M8 9h8m-8 4h5m-8 7h14a2 2 0 002-2V6a2 2 0 00-2-2H9L5 8v10a2 2 0 002 2z"></path></svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        )}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <article id="vuln-priority-project-details" data-scroll-reveal="fade-up" className="mt-20 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e162b] p-6 md:p-10 shadow-xl">
          <div className="max-w-4xl mx-auto">
            <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-3">Project details</p>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">
              AI-Based Vulnerability Prioritization Engine
            </h3>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
              A scoring engine that turns thousands of raw vulnerability scan findings into a single ranked, business-aware remediation queue.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <span className="text-slate-500 dark:text-gray-400">Built in 7 days as a trainee security project</span>
              <a href="https://github.com/<my-username>/vuln-priority-engine" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
                Private code
              </a>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Problem</h4>
                <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                  Vulnerability scanners can surface thousands of findings, while security teams have limited capacity to patch. CVSS-only ranking can overlook business context: a lower-scoring issue on an internet-facing payment API may be more urgent than a higher-scoring issue on an isolated test system. Asset importance is also missing from scanner output, and spreadsheet-based manual triage does not scale.
                </p>
              </section>
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Solution</h4>
                <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                  Load a scanner CSV and asset criticality data, enrich findings with CISA Known Exploited Vulnerabilities (KEV) context, then apply a transparent weighted score. The result is a ranked remediation list with a priority tier and suggested patch target for each finding.
                </p>
              </section>
            </div>

            <section className="mt-10">
              <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-4">How it works</h4>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  ["1. Ingest", "Load the scanner export (CSV) and asset criticality table."],
                  ["2. Enrich", "Join findings to assets by asset ID and flag CVEs found in the local CISA KEV catalog."],
                  ["3. Score", "Calculate a weighted risk score from normalized factors, scaled from 0 to 100."],
                  ["4. Tier", "Map the score to Critical, High, Medium or Low."],
                  ["5. Override", "Escalate any KEV-listed CVE to Critical regardless of its calculated score."],
                  ["6. Deliver", "Review and filter a sortable, color-coded Streamlit dashboard, then export the queue as CSV."]
                ].map(([step, description]) => (
                  <li key={step} className="rounded-xl border border-slate-200 dark:border-white/10 p-4">
                    <h5 className="font-semibold text-slate-900 dark:text-white mb-2">{step}</h5>
                    <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed">{description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-10">
              <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-4">Scoring model</h4>
              <p className="text-slate-600 dark:text-gray-300 mb-4">Risk score = weighted sum of normalized factors, scaled to 0–100.</p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Factor</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Weight</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-600 dark:text-gray-300">
                    {[
                      ["CVSS base score", "25%"],
                      ["Asset criticality (tier 1–5)", "20%"],
                      ["Exploitability (exploit code available)", "20%"],
                      ["Internet exposure", "15%"],
                      ["Business impact (1–5)", "10%"],
                      ["Known exploitation (CISA KEV signal)", "10%"]
                    ].map(([factor, weight]) => (
                      <tr key={factor}>
                        <th scope="row" className="px-4 py-3 font-medium">{factor}</th>
                        <td className="px-4 py-3">{weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 mt-5">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Tier</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Score</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Suggested remediation target</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-600 dark:text-gray-300">
                    {[
                      ["Critical", "≥ 80", "Patch immediately"],
                      ["High", "≥ 60", "Within 7 days"],
                      ["Medium", "≥ 40", "Planned remediation"],
                      ["Low", "< 40", "Monitor"]
                    ].map(([tier, score, target]) => (
                      <tr key={tier}>
                        <th scope="row" className="px-4 py-3 font-medium">{tier}</th>
                        <td className="px-4 py-3">{score}</td>
                        <td className="px-4 py-3">{target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-slate-500 dark:text-gray-400">A CVE in the CISA KEV catalog is always escalated to Critical, regardless of score.</p>
            </section>

            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Features</h4>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-gray-300">
                  <li>Prioritized, sortable and filterable dashboard</li>
                  <li>Color-coded severity tiers</li>
                  <li>Explainable scores traceable to their factor values</li>
                  <li>Automatic KEV escalation and tier-to-deadline mapping</li>
                  <li>CSV export of the remediation queue</li>
                  <li>Seven pytest tests for tier boundaries, score range, KEV override and the full pipeline</li>
                </ul>
              </section>
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Tech stack</h4>
                <p className="text-slate-600 dark:text-gray-300 leading-relaxed">Python 3, pandas, Streamlit and pytest. The project runs fully locally on sample data, with no live scanning or production integrations.</p>
              </section>
            </div>

            <section className="mt-10">
              <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Dashboard screenshots</h4>
              <p className="text-slate-600 dark:text-gray-300 mb-4">Replace each labeled placeholder with a screenshot saved at the path shown.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  ["Ranked remediation queue", "/assets/project-images/vuln-priority-engine/ranked-table.png"],
                  ["Color-coded priority tiers", "/assets/project-images/vuln-priority-engine/tier-colors.png"],
                  ["KEV-escalated finding", "/assets/project-images/vuln-priority-engine/kev-escalated-row.png"]
                ].map(([label, path]) => (
                  <figure key={path}>
                    <div role="img" aria-label={`${label} screenshot placeholder`} className="aspect-video rounded-xl border-2 border-dashed border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-[#090d1a] flex flex-col items-center justify-center text-center p-4">
                      <span className="text-xs uppercase tracking-widest text-primary font-semibold">Screenshot placeholder</span>
                      <span className="mt-2 text-sm text-slate-600 dark:text-gray-300">{label}</span>
                    </div>
                    <figcaption className="mt-2">
                      <span className="block text-sm font-medium text-slate-700 dark:text-gray-200">{label}</span>
                      <code className="block mt-1 text-xs text-slate-500 dark:text-gray-400 break-all">{path}</code>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Scope notes</h4>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-gray-300">
                  <li>Built on sample/mock data, not a live environment.</li>
                  <li>The KEV catalog is a local snapshot of CISA’s public list; live download is future work.</li>
                  <li>An “exploit code available” flag stands in for a real EPSS feed.</li>
                  <li>Weights are reasoned starting values, not statistically tuned.</li>
                </ul>
              </section>
              <section>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Future improvements</h4>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-gray-300">
                  <li>Pull the live CISA KEV feed and real EPSS scores via API.</li>
                  <li>Import real Nessus/OpenVAS exports.</li>
                  <li>Tune weights using historical remediation data.</li>
                  <li>Add ticketing integration and remediation tracking for closed-loop vulnerability management.</li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;
