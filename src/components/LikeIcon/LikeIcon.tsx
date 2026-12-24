import { useState } from 'react';
import styles from './LikeIcon.module.css';

interface LikeIconProps{
    size: number,
    color: string,
}

export default function LikeIcon({size, color} : LikeIconProps){
    const [like, setLike] = useState<boolean>(false);    
    
    return(
          
        <button 
        className={`${styles.button}`}
        onClick={() => setLike(prev => !prev)}
        >                               
            <span                   
            style={{fontSize: `${size ?? 30}px`, color: `${color === undefined || color === "" ? 'rgba(232, 168, 255, 0.64)' : color}`}}
            className={`material-symbols-outlined ${styles.heart_icon} ${like ? `${styles.bounce}` : ''}`}                               
            >
            favorite
            </span>   
            <span                   
            style={{fontSize: `${size ?? 30}px`, color: `${color === undefined || color === "" ? 'rgba(232, 168, 255, 0.64)' : color}`}}
            className={`material-symbols-outlined ${styles.heart_icon_ghost} ${like ? `${styles.expand}` : ''}`}                    
            >
            favorite
            </span>  
        </button>           
    )
}