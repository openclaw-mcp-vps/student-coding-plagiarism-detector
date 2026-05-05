export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Tech
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Detect Code Plagiarism
          <span className="block text-[#58a6ff]">Before It Becomes a Problem</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Advanced AST-based similarity detection across Python, Java, C++, and more. Catches variable renaming, structural rewrites, and copy-paste tricks in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start for $15/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "Multi-Language", desc: "Python, Java, C++, JavaScript, and more supported out of the box." },
            { title: "AST Parsing", desc: "Goes beyond text matching — detects structural and semantic similarity." },
            { title: "Instant Reports", desc: "Side-by-side diff reports with similarity scores for every submission pair." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest">Pro Plan</span>
          <div className="mt-4 mb-2">
            <span className="text-5xl font-extrabold text-white">$15</span>
            <span className="text-[#8b949e] text-lg">/mo</span>
          </div>
          <p className="text-[#8b949e] mb-8">Everything you need to keep your class honest.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited submissions per month",
              "All supported programming languages",
              "AST + token-based detection",
              "Downloadable PDF reports",
              "Email alerts on high similarity",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which programming languages are supported?",
              a: "CodeGuard supports Python, Java, C, C++, JavaScript, TypeScript, and Ruby. More languages are added regularly based on user requests."
            },
            {
              q: "Can it detect plagiarism if students rename variables?",
              a: "Yes. Our AST-based engine normalizes identifiers and analyzes code structure, so renaming variables or functions does not fool the detector."
            },
            {
              q: "How do I submit assignments for analysis?",
              a: "Upload a ZIP file of student submissions through the dashboard. CodeGuard automatically pairs and compares every submission, then generates a full similarity report."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} CodeGuard. All rights reserved.
      </footer>
    </main>
  )
}
