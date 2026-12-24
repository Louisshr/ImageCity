import React, { useState } from 'react';
import LikeIcon from '../../LikeIcon/LikeIcon';
import { BoardItem } from '../../Data';
import styles from './Card.module.css';

interface CardProps{
    imageUrl: string;
    onClick: (e: React.MouseEvent<HTMLImageElement>, imageUrl: string) => void;
    boards: BoardItem[];
    selectedBoard: string;
    setSelectedBoard: (title: string) => void;   
}

export default function Card({imageUrl, onClick, boards, selectedBoard, setSelectedBoard} : CardProps){      
    const [showDropdown, setShowDropdown] = useState<boolean>(false);     

    return(
        <div role={'button'} tabIndex={0} className={styles.container}>            
            <img draggable={false} className={styles.main_image} src={`/Images/${imageUrl}`} onClick={(e) => onClick(e, imageUrl)} alt="" />
            <div className={`${styles.actions_container} ${showDropdown ? `${styles.expand}` : ''}`} onMouseDown={(e) => e.stopPropagation()}>   
                <div className={styles.actions_wrapper}>                         
                    <button className={styles.change_board_button} onClick={() => setShowDropdown(prev => !prev)}>
                        <span className={`${styles.default_text} ${styles.selected_board_text}`} style={{fontSize: '16px'}}>{selectedBoard}</span>
                        <svg className={`${styles.arrow_down_icon} ${showDropdown ? `${styles.rotate}` : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#9C5AC3">
                            <path d="M12,10.8L7.4,15.4L6,14l6-6l6,6l-1.4,1.4L12,10.8Z"/>
                        </svg>
                    </button>
                    <div className={styles.like_wrapper}>
                        <LikeIcon size={24} color={`rgba(156, 90, 195, 1)`}/>{/* rgb(156 90 195) */}                                            
                    </div>  
                </div>        

                <div className={styles.boardlist_wrapper}>
                    <ul className={styles.boardlist}>
                        {boards.filter(x => x.title !== selectedBoard).map((b, i) => (
                        <button
                        key={i}
                        className={styles.boardlist_button}
                        onClick={() => {
                            setSelectedBoard(b.title);
                            setShowDropdown(false);  
                        }}
                        ><li className={styles.default_text} style={{fontSize: '14px'}}>{b.title}</li></button>
                        ))}                                                              
                    </ul>
                </div>       
            </div>
        </div>
    )
}