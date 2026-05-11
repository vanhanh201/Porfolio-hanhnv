import React from 'react';

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#111827]">
      {/* Simple Navigation Demo */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tight">
            NH<span className="text-blue-500">.</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#" className="px-5 py-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section Demo */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
              Available for work
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9]">
              Designing <br />
              Digital <br />
              <span className="text-blue-600">Futures.</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
              I'm Hanh, a Product Designer & BA focused on creating intuitive, high-performance web experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl hover:-translate-y-1 active:translate-y-0">
                View My Work
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                Read Resume
              </button>
            </div>
          </div>

          {/* Right Content - Abstract Shape Demo (instead of image) */}
          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-teal-400 rounded-[4rem] rotate-6 opacity-10 animate-pulse"></div>
            <div className="absolute inset-4 bg-white border border-gray-100 rounded-[3.5rem] shadow-2xl flex items-center justify-center overflow-hidden">
               {/* This is where a Three.js canvas or a premium image would go */}
               <div className="text-center p-12 space-y-4">
                 <div className="w-24 h-24 bg-blue-100 rounded-3xl mx-auto flex items-center justify-center text-blue-600">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-bold">Fast by default.</h3>
                 <p className="text-gray-500">Built with Next.js 15 and Tailwind CSS for peak performance.</p>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Demo (shadcn style) */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Clean Code", desc: "Maintainable, scalable React components." },
              { title: "Premium UI", desc: "Aesthetics inspired by top-tier Dribbble shots." },
              { title: "High SEO", desc: "Optimized for Google right out of the box." }
            ].map((feature, i) => (
              <div key={i} className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 font-bold">
                  0{i+1}
                </div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
