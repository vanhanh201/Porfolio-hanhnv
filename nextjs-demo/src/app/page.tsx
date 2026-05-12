'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MotionSection } from '@/components/MotionSection';
import { TiltCard } from '@/components/TiltCard';
import { HeroScene } from '@/components/HeroScene';
import { 
  Briefcase, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code, 
  Palette, 
  BarChart3, 
  Users, 
  ChevronRight,
  ArrowRight,
  PenTool,
  Smartphone
} from 'lucide-react';

export default function PortfolioV2() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-700">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter group cursor-pointer">
            HANH<span className="text-blue-600 group-hover:animate-pulse">.</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10 text-[13px] font-bold uppercase tracking-widest text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
            <a href="#contact" className="px-6 py-2.5 bg-slate-900 text-white rounded-full hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-200 active:scale-95">
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative pt-48 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
             <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200 blur-[120px] rounded-full"></div>
             <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-100 blur-[120px] rounded-full"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                <span>Open for Collaboration</span>
              </div>

              <motion.h1 
                initial={{ opacity: 0, x: -100, rotateY: -20 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-7xl md:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.85] text-slate-900"
              >
                Business <br />
                Analyst <br />
                <span className="text-blue-600">&</span> Designer.
              </motion.h1>

              <p className="text-xl md:text-2xl text-slate-500 max-w-xl leading-relaxed font-medium">
                Bridging technical complexity with elegant user experiences. Based in Ho Chi Minh City.
              </p>

              <div className="flex flex-wrap gap-5">
                <a href="#experience" className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 hover:-translate-y-1 flex items-center group">
                  View Projects
                  <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center">
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative group h-[500px]">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
              <div className="relative h-full w-full bg-transparent rounded-[2.5rem] overflow-hidden border border-slate-200/50 shadow-2xl">
                <HeroScene />
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <MotionSection id="about" className="py-32 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-20 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 px-6 py-2 bg-blue-50/50 border border-blue-100 rounded-full text-blue-600 text-[11px] font-black uppercase tracking-[0.2em]">
                <User size={14} />
                <span>About Me</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-black tracking-tight">
                Value Proposition
              </h3>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
                Bridging technical complexity with elegant user experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div className="space-y-8">
                <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                  <p>
                    I am <strong className="text-slate-900">Nguyen Van Hanh</strong>, a recent IT graduate with a deep-rooted passion for technology and its ability to transform business operations.
                  </p>
                  <p>
                    My career is oriented towards ERP software implementation and system optimization. I am a self-driven learner who enjoys discovering new technologies and finding ways to express my potential.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {['ERP Specialist', 'Continuous Learner', 'Collaborative'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: <Briefcase size={24} />, title: "ERP Implementation", desc: "Passionate about deploying software to improve business logic." },
                  { icon: <Users size={24} />, title: "Teamwork", desc: "Supporting product development through communication." },
                  { icon: <Palette size={24} />, title: "UI/UX Design", desc: "Creating intuitive interfaces in Figma and beyond." },
                  { icon: <Code size={24} />, title: "Technical Specs", desc: "Documenting SRS and BluePrint with precision." }
                ].map((s, i) => (
                  <div key={i} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors mb-6">
                      {s.icon}
                    </div>
                    <h4 className="font-black text-lg mb-2">{s.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>

        {/* Experience Section */}
        <MotionSection id="experience" className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-20 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 px-6 py-2 bg-blue-50/50 border border-blue-100 rounded-full text-blue-600 text-[11px] font-black uppercase tracking-[0.2em]">
                <Briefcase size={14} />
                <span>Experience</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-black tracking-tight">Professional Journey</h3>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
                Hands-on roles bridging business requirements and technical implementation.
              </p>
            </div>

            <div className="space-y-12">
              {[
                {
                  company: "HQSOFT",
                  logo: "HQ",
                  role: "Solution Expert Intern",
                  time: "Jul 2024 — Present",
                  loc: "Ho Chi Minh City",
                  tasks: [
                    "Elicited business requirements and documented complex operational workflows.",
                    "Managed technical documentation including SRS and BluePrint.",
                    "Spearheaded implementation of the MCP (Map Call Plan) module.",
                    "Designed high-fidelity mockups in Figma for Retail Visit."
                  ],
                  badge: "Distribution & Retail"
                },
                {
                  company: "Sichain Technology",
                  logo: "ST",
                  role: "BA / UI UX Intern",
                  time: "2024 (2 Months)",
                  loc: "Ho Chi Minh City",
                  tasks: [
                    "Researched Blockchain Networks and Smart Contract logic.",
                    "Mapped complex Web3 user flows and designed intuitive interfaces.",
                    "Collaborated with developers to translate constraints into UI components."
                  ],
                  badge: "Blockchain & Web3"
                }
              ].map((exp, i) => (
                <TiltCard key={i} className="group relative bg-white border border-slate-100 rounded-[2.5rem] p-10 hover:shadow-2xl transition-all">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4 space-y-6">
                      <div className="flex items-center space-x-5">
                        <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl">
                          {exp.logo}
                        </div>
                        <div>
                          <h4 className="text-2xl font-black">{exp.company}</h4>
                          <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">{exp.role}</span>
                        </div>
                      </div>
                      <div className="space-y-2 text-slate-400 font-bold text-sm">
                        <div className="flex items-center"><Briefcase size={16} className="mr-2" /> {exp.time}</div>
                        <div className="flex items-center"><MapPin size={16} className="mr-2" /> {exp.loc}</div>
                      </div>
                      <div className="inline-block px-4 py-2 bg-slate-50 rounded-xl text-xs font-black uppercase text-slate-500">
                        {exp.badge}
                      </div>
                    </div>
                    <div className="lg:col-span-8">
                      <h5 className="text-lg font-black mb-6 flex items-center">
                        Key Responsibilities <ChevronRight size={20} className="ml-1 text-blue-600" />
                      </h5>
                      <ul className="space-y-4">
                        {exp.tasks.map((t, j) => (
                          <li key={j} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2.5 mr-4 flex-shrink-0"></span>
                            <p className="text-slate-600 leading-relaxed font-medium">{t}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Skills Section */}
        <MotionSection id="skills" className="py-32 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-20 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-blue-400 text-[11px] font-black uppercase tracking-[0.2em]">
                <Code size={14} />
                <span>Expertise</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-black tracking-tight">Skills & Tools</h3>
              <p className="text-slate-400 font-medium max-w-2xl mx-auto text-lg">
                The technical stack and methodologies I use to solve complex problems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  title: "Technical", 
                  skills: ["Sketch", "Wireframe", "Mockup", "Prototype", "Use Case", "HTML/CSS", "ERP/DMS"],
                  icon: <Code className="text-blue-400" />
                },
                { 
                  title: "Tools", 
                  skills: ["Figma", "Draw.io", "VS Code", "Word", "Excel", "PowerPoint"],
                  icon: <PenTool className="text-rose-400" />
                },
                { 
                  title: "Languages", 
                  skills: ["Vietnamese (Native)", "English (Professional)"],
                  icon: <Users className="text-emerald-400" />
                }
              ].map((cat, i) => (
                <div key={i} className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                    {cat.icon}
                  </div>
                  <h4 className="text-2xl font-black mb-6">{cat.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map(s => (
                      <span key={s} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Contact Section */}
        <MotionSection id="contact" className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
                <div className="space-y-10">
                  <div className="space-y-6">
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                      Let's work <br /> together.
                    </h2>
                    <p className="text-blue-100 text-xl font-medium max-w-sm">
                      Currently available for new opportunities in Product Design and BA.
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    {[
                      { icon: <Mail />, val: "nguyenhanh030201@gmail.com" },
                      { icon: <Phone />, val: "0866 003 201" },
                      { icon: <MapPin />, val: "District 9, Ho Chi Minh City" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                          {item.icon}
                        </div>
                        <span className="text-lg font-bold">{item.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] p-10 text-slate-900 shadow-xl">
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Name</label>
                      <input type="text" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all font-bold" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
                      <input type="email" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all font-bold" placeholder="example@email.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400">Message</label>
                      <textarea rows={4} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all font-bold resize-none" placeholder="How can I help you?"></textarea>
                    </div>
                    <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-xl font-black tracking-tighter">
            HANH<span className="text-blue-600">.</span>
          </div>
          <p className="text-slate-400 font-bold text-sm">
            &copy; {new Date().getFullYear()} Nguyen Van Hanh. All rights reserved.
          </p>
          <div className="flex space-x-6 text-slate-400 font-bold text-sm uppercase tracking-widest">
            <a href="#" className="hover:text-blue-600 transition-colors">Dribbble</a>
            <a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
