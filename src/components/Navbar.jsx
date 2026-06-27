import React from 'react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { 
    home, projects, expSkills, contacts,
    setHomePage, setProjectsPage, setExpSkillsPage, setContactsPage 
  } = useAppContext();

  if (home) return null;

  const navItems = [
    { name: 'Home', isActive: home, action: setHomePage, icon: 'fa-solid fa-house' },
    { name: 'Projects', isActive: projects, action: setProjectsPage, icon: 'fa-solid fa-briefcase' },
    { name: 'Experience & Skills', isActive: expSkills, action: setExpSkillsPage, icon: 'fa-solid fa-laptop-code' },
    { name: 'Contacts', isActive: contacts, action: setContactsPage, icon: 'fa-solid fa-envelope' }
  ];

  return (
    <div className="w-full flex justify-center z-50 ">
      <nav className="bg-slate-900/80 backdrop-blur-xl border border-amber-300 shadow-lg shadow-black/30 rounded-full px-2 py-2 flex items-center justify-between md:justify-center md:gap-4 overflow-x-auto scrollbar-hide w-full max-w-2xl">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={item.action}
            className={`
              relative flex items-center justify-center gap-2 px-4 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap transition-all duration-300
              ${item.isActive 
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }
            `}
          >
            <i className={item.icon}></i>
            <span className="hidden sm:inline-block">{item.name}</span>
            
            {item.isActive && (
              <span className="sm:hidden absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"></span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;