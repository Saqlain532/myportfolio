import React from 'react'
import RightSection from '../components/RightSection'
import { Typewriter } from '../components/TypingEffect'
import { useAppContext } from '../context/AppContext'


const HomePage = () => {
  const { home, projects, expSkills, contacts, isAnimated, setIsAnimated } = useAppContext();  


  return (home && !projects && !expSkills && !contacts && (
    <div className='flex flex-col items-center justify-center bg-slate-950 p-4 md:p-10 min-h-screen overflow-x-hidden font-sans '>
      
      {/* Top Notch / Camera Cutout Effect */}
      <div className='border-t border-l border-r border-amber-300 h-7 w-24 md:w-32 rounded-b-2xl flex justify-center items-center z-10 bg-slate-900 shadow-lg mb-[-1px] slide-in-top-second'>
        <div className='h-2 w-2 md:h-3 md:w-3 rounded-full border border-amber-300 bg-black shadow-[0_0_5px_rgba(255,255,255,0.1)]'></div>
      </div>

      {/* Main Screen Container */}
      <div className="bg-slate-900/50 backdrop-blur-xl h-full w-full flex flex-col xl:flex-row border border-amber-300 shadow-2xl shadow-blue-900/10 rounded-2xl overflow-hidden slide-in-top">
        
        {/* Left Side (Intro + Skills) */}
        <div className='flex flex-col w-full xl:w-1/2 p-8 md:p-12 justify-center'>
          
          <div className='flex flex-col-reverse lg:flex-row w-full justify-between gap-10 items-center lg:items-center'>
              
              {/* Text Content */}
              <div className='flex flex-col items-center lg:items-start w-full lg:w-2/3 space-y-6'>
                
                {/*  Name Plate */}
                <div className='w-fit flex items-center justify-center lg:mx-0'>
                  <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent text-center typing pb-1">
                    Saqlain Mustaque Ansari
                  </h2>
                </div>

                <div className="h-8 text-center lg:text-left w-full flex justify-center lg:justify-start text-slate-300 font-medium text-lg">
                  <Typewriter words={["Full Stack Developer", "Software Engineer", "AI Integrations"]} />
                </div>

                {/*  "About Me" Badge & Text */}
                <div className='text-center lg:text-left w-full space-y-4'>
                    <span className='inline-block text-blue-400 text-xs md:text-sm font-semibold uppercase tracking-widest border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 rounded-full'>
                      About Me
                    </span>
                    <p className='text-slate-400 text-sm md:text-base leading-relaxed'>
                      I am a 3rd-year Software Engineering student combining deep expertise in the MERN stack with scalable DevOps practices. I specialize in bridging full-stack architecture with AI integration—building production-grade systems like Gromni's resilient multi-LLM fallback, Finexa's real-time FinnHub trading environment, and BazaarX's end-to-end e-commerce flow.
                    </p>
                </div>
                
                {/*  Action Button */}
                <div className='pt-2'>
                   <button onClick={()=>window.location.href = ('https://drive.google.com/file/d/1u4iC9bExM3pEnQIMupA73ZgMuf8ecqeO/view?usp=drive_link')} 
                     className='text-white cursor-pointer px-8 py-3 md:text-lg font-medium bg-blue-600 hover:bg-blue-500 rounded-full hover:-translate-y-1 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-3'>
                      Resume <i className="fa-solid fa-download text-sm"></i>
                   </button> 
                </div>
                <div className='flex gap-3'>
                  <a href="https://github.com/Saqlain532"><i className="fa-brands fa-github text-slate-500 hover:text-blue-800 text-4xl "></i></a>
                  <a href="https://www.linkedin.com/in/saqlain-mustaque-790029330/"><i class="fa-brands fa-linkedin text-slate-500 hover:text-blue-800 text-4xl "></i></a>
                  <a href="https://leetcode.com/u/Saqlain532/"><img src="/LeetCode_Logo_1.png" alt=""  className='h-10 w-10 hover:opacity-70 hover:bg-blue-800 hover:rounded-full'/></a>
                </div>
              </div>

              {/* Profile Image  */}
              <div className='h-48 w-48 md:h-50 md:w-50 shrink-0 p-1 flex justify-center items-center relative group'>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>
                <img src="/image.png" alt="Saqlain"
                    className="w-full h-full object-cover rounded-full border-2 border-slate-700 relative z-10"
                />
              </div>
          </div>
        </div>

        {/* Right Side Section */}
        <div className='w-full xl:w-1/2 border-t xl:border-t-0 xl:border-l border-slate-800 p-6 md:p-10 flex flex-col bg-slate-950/30 relative'>
            <button 
                onClick={() => setIsAnimated(!isAnimated)}
                className={`absolute top-6 right-6 cursor-pointer h-10 w-10 text-sm z-10 font-medium rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${isAnimated ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)]"}`}
                title={'Toggle orbital animations'}
            >
                {isAnimated ? '⏸' : '▶'}
            </button>
            <RightSection/>
        </div>
      </div>
    </div>
  ))
}

export default HomePage