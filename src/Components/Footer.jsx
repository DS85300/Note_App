import { useEffect, useState } from "react"


const Footer = () => {

    const [date,setDate] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(()=> setDate(new Date()),1000);
        // return clearInterval(timer);
    },[])

    return (
        <>
        <footer>
            <p>
              <span> 
                © Parkstern Ltd. {date.toLocaleDateString().replaceAll('.','/')} - {date.toLocaleTimeString()}
              </span>
            </p>
        </footer>
        
        </>

    );
};

export default Footer;
