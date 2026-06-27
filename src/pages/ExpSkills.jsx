import React from 'react';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Skills from '../components/Skills';

const ExpSkills = () => {
  const { home, projects, expSkills, contacts } = useAppContext();

  const experiences = [
    {
      id: 1,
      company: "Matnite Infotech",
      role: "Frontend Web Developer Intern (Virtual)",
      duration: "Apr 2026 – May 2026",
      details: [
        "Designed and developed a responsive personal portfolio website to effectively showcase technical projects, skills, and professional achievements.",
        "Engineered a lightweight backend service utilizing Node.js and the Gmail API to securely process and route user inquiries directly from the web contact form."
      ]
    },
    {
      id: 2,
      company: "CodSoft",
      role: "Web Developer Intern (Virtual)",
      duration: "Mar 2026 – Apr 2026",
      details: [
        "Completed a 4-week task-based virtual internship focused on developing scalable full-stack web applications and robust user interfaces.",
        "Built Zenith Mart, a comprehensive full-stack e-commerce platform managing product catalogs, dynamic shopping cart logic, and user flows.",
        "Developed SprintFlow, a full-stack project management tool designed to streamline task tracking, issue states, and team collaboration features."
      ]
    }
  ];

  return (
    !home && !projects && expSkills && !contacts && (
      <div className='flex flex-col items-center justify-center bg-slate-950 p-4 md:p-10 min-h-screen overflow-x-hidden font-sans relative'>
        
        {/* Top Notch / Camera Cutout */}
        <div className='border-t border-l border-r border-amber-300 h-7 w-24 md:w-32 rounded-b-2xl flex justify-center items-center z-10 bg-slate-900 shadow-lg mb-[-1px]'>
        <div className='h-2 w-2 md:h-3 md:w-3 rounded-full border border-amber-300 bg-black shadow-[0_0_5px_rgba(255,255,255,0.1)]'></div>
      </div>

        {/* Main Screen Container */}
        <div className="bg-slate-900/50 backdrop-blur-xl h-[85vh] w-full max-w-7xl flex flex-col border border-amber-300 shadow-2xl shadow-blue-900/10 rounded-2xl overflow-hidden mt-12 md:mt-0 relative">
          
          {/* Header & Navigation */}
          <div className="flex flex-col gap-6 p-6 md:p-8 border-b border-amber-300 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
            <Navbar />
            
            <div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Experience & Skills
                </h2>
                <p className="text-slate-400 text-sm mt-1 hidden md:block">Professional background and technical capabilities.</p>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent flex-1 flex flex-col gap-12 lg:gap-16">
            
            {/* Experience Section */}
            <section>
              <h3 className="text-slate-300 font-bold text-xl mb-6 flex items-center gap-3">
                <i className="fa-solid fa-briefcase text-blue-500"></i> Professional Experience
              </h3>
              
              <div className="flex flex-col gap-6 border-l-2 border-slate-800 ml-3 md:ml-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-6 md:pl-8 group">
                    {/* Timeline Node */}
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-slate-900 border-2 border-blue-500 rounded-full group-hover:bg-blue-500 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300"></div>
                    
                    {/* Experience Card */}
                    <div className="bg-slate-950/60 border border-slate-800/80 p-5 md:p-6 rounded-xl hover:border-slate-700 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                        <div>
                          <h4 className="text-lg font-bold text-slate-200">{exp.role}</h4>
                          <h5 className="text-blue-400 text-sm font-semibold">{exp.company}</h5>
                        </div>
                        <span className="text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 rounded-full w-fit border border-slate-700">
                          {exp.duration}
                        </span>
                      </div>
                      
                      <ul className="list-disc list-outside ml-4 mt-4 space-y-2 text-sm text-slate-400">
                        {exp.details.map((point, idx) => (
                          <li key={idx} className="pl-2">{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Separator */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

            {/* Skills Section Container */}
            <section>
              <Skills />
            </section>

          </div>
        </div>
      </div>
    )
  );
};

export default ExpSkills;