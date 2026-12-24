import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

interface NavbarProps{
    showSearchBar: boolean;
}

interface StyleSearchbar{
    height: number;
    width: number;
    fontSize: number;
    iconSize: number;
}

export default function Navbar({showSearchBar}: NavbarProps){    

    const [logoFontSize, setLogoFontSize] = useState<number>(36); 
    const [marginTop, setMarginTop] = useState<number>(27);
    const [showStaticNavbar, setShowStaticNavbar] = useState<boolean>(true);    
    const [styleSearchbar, setStyleSearchbar] = useState<StyleSearchbar>({
      height: 57,
      width: 302,
      fontSize: 20,
      iconSize: 24
    });   
    
    useEffect(() => {        
        const handleScroll = () => {
            if (window.scrollY <= 27){                
                if (!showStaticNavbar){setShowStaticNavbar(true); }    
                const newFontSize = Math.max(30, 36 -  (window.scrollY * 0.2));       
                const newMarginTop = Math.max(0, 27 - window.scrollY);   
                const newHeightSearchbar = Math.max(35, 57 - window.scrollY);
                const newWidthSearchbar = Math.max(238, 302 - (window.scrollY * 2.37));
                const newFontSizeSearchbar = Math.max(15, 20 - (window.scrollY * 0.18));
                const newIconSizeSearchbar = Math.max(20, 24 - (window.scrollY * 0.14));
                setMarginTop(newMarginTop);     
                setLogoFontSize(newFontSize);                         
                setStyleSearchbar({height: newHeightSearchbar, width: newWidthSearchbar, fontSize: newFontSizeSearchbar, iconSize: newIconSizeSearchbar});                  
            }else{
                if (showStaticNavbar){setShowStaticNavbar(false);}
            }                          
        };         

        
        // fetch 1340 og 713     
        const widthTemp = window.innerWidth;   
        const columnCount = widthTemp >= 1340 ? 4 : widthTemp <= 713 ? 2 : 3                     
        
        window.addEventListener('scroll', handleScroll);           
        return () => window.removeEventListener('scroll', handleScroll);    
      }, [showStaticNavbar]);

    return(     
        <div className={`${styles.navbar_container} ${!showStaticNavbar ? `${styles.scrolled}` : ''}`}>
            <h1 id={styles.logo} style={{ fontSize: `${showStaticNavbar ? logoFontSize : 30}px`, marginTop: `${showStaticNavbar ? marginTop : 4}px`}}>ImageCity</h1>            
            { showSearchBar &&
                <div className={styles.searchbar_container} style={{ marginTop: `${showStaticNavbar ? marginTop : 4}px`}}>
                    <form className={styles.search_form} action="" style={{ width: `${showStaticNavbar ? styleSearchbar.width : 238}px`}}>
                        <input 
                        className={`${styles.searchbar_input} ${!showStaticNavbar ? 'search-bar-small' : ''}`}
                        style={{ height: `${showStaticNavbar ? styleSearchbar.height : 35}px`, fontSize: `${showStaticNavbar ? styleSearchbar.fontSize : 15}px` }}
                        type="text" 
                        placeholder="search..." />         
                        <button className={styles.search_button} type='submit' aria-label='search Imagecity' >
                            <span className="material-symbols-outlined" style={{color: '#9C5AC3', fontSize: `${showStaticNavbar ? styleSearchbar.iconSize : 20}px`}}>wand_stars</span>       
                        </button>
                    </form> 
                </div>
            }
        </div>            
    )
}