import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';


const Contacts = () => {
  const { home, projects, expSkills, contacts ,  formData, setFormData, handleSubmit, status, setStatus, message, setMessage } = useAppContext();

 
 
  const contactInfo = [
    {
      icon: "fa-solid fa-envelope",
      label: "Email",
      value: "saqlainmustaque532@gmail.com",
      link: "saqlainmustaque532@gmail.com"
    },
    {
      icon: "fa-solid fa-location-dot",
      label: "Location",
      value: "Varanasi, India",
      link: "#"
    },
    {
      icon: "fa-brands fa-linkedin",
      label: "LinkedIn",
      value: "Saqlain Mustaque Ansari",
      link: "https://www.linkedin.com/in/saqlain-mustaque-790029330/"
    },
    {
      icon: "fa-brands fa-github",
      label: "GitHub",
      value: "github.com/Saqlain532",
      link: "https://github.com/Saqlain532"
    }
  ];

  return (
    !home && !projects && !expSkills && contacts && (
      <div className='flex flex-col items-center justify-center bg-slate-950 p-4 md:p-10 min-h-screen overflow-x-hidden font-sans relative'>
        
        {/* Top Notch / Camera Cutout */}
        <div className='border-t border-l border-r border-amber-300 h-7 w-24 md:w-32 rounded-b-2xl flex justify-center items-center z-10 bg-slate-900 shadow-lg mb-[-1px] '>
        <div className='h-2 w-2 md:h-3 md:w-3 rounded-full border border-amber-300 bg-black shadow-[0_0_5px_rgba(255,255,255,0.1)]'></div>
      </div>
        {/* Main Screen Container */}
        <div className="bg-slate-900/50 backdrop-blur-xl h-[85vh] w-full max-w-7xl flex flex-col border border-amber-300 shadow-2xl shadow-blue-900/10 rounded-2xl overflow-hidden  md:mt-0 relative">
          
          {/* Header & Navigation */}
          <div className="flex flex-col gap-6 p-6 md:p-8 border-b border-amber-300 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
            <Navbar />
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Let's Connect
              </h2>
              <p className="text-slate-400 text-sm mt-1 hidden md:block">Reach out for collaborations, opportunities, or just to say hi.</p>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent flex-1">
            
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 max-w-6xl mx-auto">
              
              {/* Left Side: Contact Information */}
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                <h3 className="text-xl font-bold text-slate-200 mb-2">Contact Details</h3>
                
                <div className="flex flex-col gap-4 ">
                  {contactInfo.map((info, index) => (
                    <a 
                      key={index} 
                      href={info.link}
                      target={info.icon.includes('brands') ? "_blank" : "_self"}
                      rel="noreferrer"
                      className="group flex items-center gap-4 p-4 bg-slate-950/40 border border-slate-800 rounded-xl hover:border-slate-600 hover:bg-slate-900 transition-all duration-300 overflow-auto"
                    >
                      <div className="md:h-10 md:w-10  h-8 w-8 p-2 md:p-0 lg:p-2 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors shadow-lg ">
                        <i className={`${info.icon} text-md`}></i>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{info.label}</p>
                        <p className="text-slate-300 font-medium group-hover:text-blue-300 transition-colors ">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Side: The Form */}
              <div className="w-full lg:w-2/3">
                <div className="bg-slate-950/60 p-6 md:p-8 border border-slate-800/80 rounded-2xl shadow-xl">
                  <h3 className="text-xl font-bold text-slate-200 mb-6">Send a Message</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                          placeholder="Your name"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Email</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                          placeholder="mail@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Message</label>
                      <textarea 
                        required
                        rows="5"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600 resize-none"
                        placeholder="Hello Saqlain, I'd like to talk about..."
                      ></textarea>
                    </div>
                     {status === 'error' && (
                    <div className='p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm'>
                        {message}
                    </div>
                    )}
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 md:py-4 cursor-pointer rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] flex justify-center items-center gap-2 mt-4"
                    >
                        {status === "loading" ? (
                        "Sending..."
                    ) : (
                        <>
                        Send Message
                        <i className="fa-solid fa-paper-plane ml-2"></i>
                        </>
                    )}
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default Contacts;