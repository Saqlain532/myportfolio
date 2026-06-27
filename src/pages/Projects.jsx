import React from 'react';
import { useAppContext } from '../context/AppContext';
import { projects as projectData } from '../data/projectsData'; 
import Navbar from '../components/Navbar';

const Projects = () => {
  const { home, projects, expSkills, contacts } = useAppContext();
  
  return (
    !home && projects && !expSkills && !contacts && (
      <div className='flex flex-col items-center justify-center bg-slate-950 p-4 md:p-10 min-h-screen overflow-x-hidden font-sans relative'>
        
        {/* Top Notch / Camera Cutout Effect */}
        <div className='border-t border-l border-r border-amber-300 h-7 w-24 md:w-32 rounded-b-2xl flex justify-center items-center z-10 bg-slate-900 shadow-lg mb-[-1px]'>
        <div className='h-2 w-2 md:h-3 md:w-3 rounded-full border border-amber-300 bg-black shadow-[0_0_5px_rgba(255,255,255,0.1)]'></div>
      </div>

        {/* Main Screen Container */}
        <div className="bg-slate-900/50 backdrop-blur-xl h-[85vh] w-full max-w-7xl flex flex-col border border-amber-300 shadow-2xl shadow-blue-900/10 rounded-2xl overflow-hidden mt-12 md:mt-0 relative">
          
          {/* Header & Navigation - Now stacked and sticky together */}
          <div className="flex flex-col gap-6 p-6 md:p-8 border-b border-amber-300 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
            {/* Embedded Navbar */}
            <Navbar/>
            
            {/* Title Section */}
            <div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Featured Projects
                </h2>
                <p className="text-slate-400 text-sm mt-1 hidden md:block">Real-world applications engineered for scale and resilience.</p>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent flex-1">
            
            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
              {projectData.map((project) => (
                <div key={project.id} className="group flex flex-col bg-slate-950/60 border border-amber-300 rounded-xl overflow-hidden hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-slate-600">
                  
                  {/* Image Section */}
                  <div className="h-48 sm:h-56 bg-slate-900 relative overflow-hidden flex items-center justify-center border-b border-slate-800/50">
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                    
                    <img 
                        src={project.image} 
                        alt={`${project.title} preview`} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<i class="fa-solid fa-laptop-code text-5xl text-slate-700"></i>';
                        }}
                    />
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-1 relative z-20 bg-slate-950/60">
                    <h3 className="text-xl font-bold text-slate-200 mb-3">{project.title}</h3>
                    
                    <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all duration-300">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, index) => (
                        <span key={index} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-slate-800/80 text-blue-300 border border-slate-700 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex gap-4 mt-auto pt-5 border-t border-slate-800/80">
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-2 group/link">
                        <i className="fa-solid fa-arrow-up-right-from-square group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"></i> Live App
                      </a>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-2 ml-auto">
                        <i className="fa-brands fa-github text-lg"></i> Code
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    )
  );
};

export default Projects;