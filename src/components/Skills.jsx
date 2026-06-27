import React from 'react';

const Skills = () => {
  const skillRows = [
    { title: "Languages", items: "C • C++ • Javascript • Python • TypeScript", dir: "scrollLeft" },
    { title: "Core Concepts", items: "DSA • Object-Oriented Programming (OOP) • RESTful APIs", dir: "scrollRight" },
    { title: "Frontend", items: "React • HTML/CSS • Tailwind CSS (v4) • Bootstrap • EJS", dir: "scrollLeft" },
    { title: "Backend & DBs", items: "Node.js • Express • MongoDB • MySQL • Firebase", dir: "scrollRight" },
    { title: "Cloud & DevOps", items: "AWS • Docker • CI/CD (Basic) • Vercel • Render", dir: "scrollLeft" },
    { title: "Data Science & AI", items: "NumPy • Pandas • Jupyter Lab • AI Integration (LLMs)", dir: "scrollRight" },
    { title: "Tools & Utils", items: "Git • GitHub • Postman (API Testing) • Stripe API", dir: "scrollLeft" },
  ];

  return (
    <div className="w-full flex flex-col gap-4 md:gap-5 justify-start items-center overflow-hidden pb-8">
      <h3 className="text-slate-300 w-full text-left font-bold text-xl mb-2 flex items-center gap-3">
        <i className="fa-solid fa-microchip text-purple-500"></i> Technical Arsenal
      </h3>
      
      {skillRows.map((row, index) => (
        <div 
            key={index} 
            className="flex w-full relative border rounded-lg border-slate-700/80 bg-slate-950/50 max-w-full overflow-hidden shadow-md group hover:border-slate-600 transition-colors"
        >
          
          {/* TITLE CONTAINER */}
          <div className='bg-slate-800/80 border-r border-slate-700/80 w-1/3 md:w-48 px-3 py-3 md:py-4 z-10 shrink-0 flex justify-center items-center shadow-[4px_0_15px_rgba(0,0,0,0.4)] backdrop-blur-sm'>
            <h3 className='text-blue-300 font-bold text-[10px] sm:text-xs md:text-sm text-center leading-tight tracking-wider uppercase'>
              {row.title}
            </h3>
          </div>
          
          {/* MARQUEE CONTAINER */}
          <div className="flex-1 overflow-hidden relative flex items-center bg-slate-900/30">
            
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
            
            <div
              className="text-slate-400 font-mono text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider whitespace-nowrap pl-4 flex items-center group-hover:text-slate-200 transition-colors duration-300"
              style={{ animation: `${row.dir} 30s linear infinite` }}
            >
              <span className="pr-12">{row.items}</span>
              <span className="pr-12">{row.items}</span>
              <span className="pr-12">{row.items}</span>
            </div>
            
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>
          </div>
          
        </div>
      ))}
    </div>
  );
};

export default Skills;