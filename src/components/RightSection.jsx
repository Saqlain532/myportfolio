import React from 'react'
import { useAppContext } from '../context/AppContext';

const RightSection = () => {
  const {setContactsPage, setProjectsPage, setExpSkillsPage, isAnimated} = useAppContext(); 
  return (
   
    <div className='flex  pt-8 justify-center gap-4 md:gap-8  min-h-[550px] w-full relative overflow-hidden'>
      
      <div onClick={()=>setExpSkillsPage()}
        title='Open Experience and Skills section'
        className={`w-20 h-20 md:w-32 md:h-32 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center md:text-sm  text-[10px] text-white font-bold cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.5)] ${isAnimated ? 'animate-collide-left' : ''} hover:scale-110 transition-transform z-10`}>
        Exper.& Skills
      </div>
      
      <div onClick={()=>setProjectsPage()} 
            title='Open Projects section'
        className={`w-20 h-20 md:w-32 md:h-32 shrink-0 rounded-full bg-gradient-to-br from-pink-600 to-red-600 flex items-center justify-center md:text-sm text-[10px] text-white font-bold cursor-pointer shadow-[0_0_15px_rgba(219,39,119,0.5)] ${isAnimated ? 'animate-collide-center' : ''}  hover:scale-110 transition-transform z-20`}>
        Projects
      </div>
      
      <div onClick={()=>setContactsPage()} 
            title='Open Contacts Section'
        className={`w-20 h-20 md:w-32 md:h-32 shrink-0 rounded-full bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center md:text-sm text-[10px] text-white font-bold cursor-pointer shadow-[0_0_15px_rgba(5,150,105,0.5)]  ${isAnimated ? 'animate-collide-right' : ''} hover:scale-110 transition-transform z-10`}>
        Contacts
      </div>
      
    </div>
  )
}

export default RightSection