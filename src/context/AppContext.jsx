import { createContext, useContext, useState , useEffect } from "react";
import emailjs from '@emailjs/browser'

const AppContext = createContext();


export const useAppContext = () => useContext(AppContext);

export const AppContextProvider = ({ children }) => {
   
    const [home, setHome] = useState(true);
    const [projects, setProjects] = useState(false);
    
   
    const [expSkills, setExpSkills] = useState(false);
    const [contacts, setContacts] = useState(false);

    const [isAnimated, setIsAnimated] = useState(true);
    
    const [formData, setFormData] = useState({ name: '', email: '', message: '' }); 
    const [status, setStatus] = useState('idle') 
    const [message, setMessage] = useState('')

    useEffect(() => {
    emailjs.init(import.meta.env.VITE_PUBLIC_KEY)
    }, []);



    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('loading')

        try {
        
        const now = new Date()
        const time = now.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })

        
        await emailjs.send(
            import.meta.env.VITE_SERVICE_ID, 
            import.meta.env.VITE_TEMPLATE_ID, 
            {
            to_email: 'saqlainmustaque532@gmail.com', 
            from_name: formData.name,
            phone: formData.phone,
            message: formData.query,
            time: time,
            reply_to: formData.email || 'noreply@example.com'
            }
        )

        setStatus('success')
        setMessage('Message sent successfully! I will get back to you soon.')
        setFormData({ name: '', phone: '', query: '' })
        setTimeout(() => {
            onClose()
            setStatus('idle')
        }, 2000)
        } catch (error) {
        setStatus('error')
        setMessage('Failed to send message. Please try again.')
        console.error('Error sending email:', error)
        }
   }

    const setHomePage = ()=>{
        setHome(true);
        setProjects(false);
        setExpSkills(false);
        setContacts(false);
    }


    const setContactsPage = ()=>{
        setHome(false);
        setProjects(false);
        setExpSkills(false);
        setContacts(true);
    }

    const setProjectsPage = ()=>{
        setHome(false);
        setProjects(true);
        setExpSkills(false);
        setContacts(false);
    }
    
    const setExpSkillsPage = ()=>{
        setHome(false);
        setProjects(false);
        setExpSkills(true);
        setContacts(false);
    }
   

   
    return (
        
        <AppContext.Provider 
            value={{ 
                home, setHome, 
                projects, setProjects, 
                expSkills, setExpSkills, 
                contacts, setContacts ,
                setHomePage,
                setContactsPage,
                setExpSkillsPage,
                setProjectsPage,
                isAnimated, setIsAnimated,
                formData, setFormData,
                handleSubmit, status, setStatus,
                message, setMessage
            }}
        >
            {children}
        </AppContext.Provider>
    );
};