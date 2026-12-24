import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import ImageCity from '../ImageCity/ImageCity';
import SignInModal from '../SignInModal/SignInModal';
import { useAuth } from '../Utils/AuthProvider';


const queryClient = new QueryClient()

export default function Homepage(){   
    const user = useAuth(); 
    const location = useLocation();    
    const [isOpen, setIsOpen] = useState<boolean>(true);             

    useEffect(() => {
        let originalPaddingRight;
        if (location.pathname == "/signin"){
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            originalPaddingRight = window.getComputedStyle(document.body).paddingRight;
            document.body.style.paddingRight = `${scrollbarWidth}px`;
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
        }
        else {
            document.body.style.paddingRight = originalPaddingRight || '';
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";            
        }
    },[user?.token])

    return (      
        <>     
            <QueryClientProvider client={queryClient}>                   
                <SignInModal isOpen={location.pathname == "/signin"}/>
                <ImageCity/>           
            </QueryClientProvider>
        </>      
    )
}

/*

*/