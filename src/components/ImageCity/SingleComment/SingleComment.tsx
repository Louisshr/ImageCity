import { useState } from 'react';
import { CommentItem } from '../../Data';
import LikeIcon from '../../LikeIcon/LikeIcon';
import styles from './SingleComment.module.css';

interface SingleCommentProps{
    commentItem: CommentItem;
}

export default function SingleComment({commentItem} : SingleCommentProps){
    const [showReplies, setShowReplies] = useState<boolean>(false);

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <img className={styles.profilePicture} src={`/Images/${commentItem.profilePicture}`} alt="" />      
                <div>
                    <span className={`${styles.default_text} ${styles.comment_text}`} style={{width:"263px", display:"block"}}>
                        <b className={`${styles.username_text} ${styles.default_text}`}>{`@${commentItem.username} `}</b>
                        {`${commentItem.comment}`}
                    </span>  

                    {/* action buttons, for instance to view replies */}
                    <div className={styles.actions_wrapper}>
                        <button className={styles.button_default}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="18px" width="18px" fill="#FFFFFF">
                            <path d="M19,19V15q0-1.25-0.88-2.13T16,12H6.83l3.6,3.6L9,17L3,11L9,5l1.43,1.4L6.83,10H16q2.07,0 3.54,1.46Q21,12.93 21,15v4H19Z"/>
                        </svg>
                        </button>
                        <div className={styles.actions_separator}></div>
                        <span className={styles.default_text} style={{fontSize: "12px", fontWeight:"600"}}>{`${commentItem.numberOfReplies} replies`}</span>
                        <button
                        className={styles.button_default}
                        onClick={() => setShowReplies(prev => !prev)}
                        >
                            <svg 
                            className={`${styles.arrow_icon} ${showReplies ? `${styles.rotate}` : ''}`}
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            height="18px" 
                            width="18px" 
                            fill="#FFFFFF">
                                <path d="M12,10.8L7.4,15.4L6,14l6-6l6,6l-1.4,1.4L12,10.8Z"/>
                            </svg>
                        </button>                            
                    </div>              
                </div>
                <div className={styles.like_wrapper}>
                    <LikeIcon size={30} color={`rgba(232, 168, 255, 0.64)`}/>
                    <span className={styles.default_text} style={{fontWeight: "600"}}>{`${commentItem.likes}`}</span>
                </div>
            </div>


            {/* REPLIES */}

            {showReplies &&   
            <div className={styles.reply_container}>

                {commentItem.replies.map((r, i) => (
                    <div key={i} className={styles.reply_wrapper}>
                    <img className={styles.reply_profilepicture} src={`/Images/${r.profilePicture}`} alt="" />  
                    <div>
                        <span className={`${styles.default_text} ${styles.comment_text}`} style={{width: "259px"}}> 
                        <b className={styles.username_text}>{`@${r.username} `}</b>
                        {r.comment}
                        </span>  
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="15px" width="15px" fill="#FFFFFF">
                                <path d="M19,19V15q0-1.25-0.88-2.13T16,12H6.83l3.6,3.6L9,17L3,11L9,5l1.43,1.4L6.83,10H16q2.07,0 3.54,1.46Q21,12.93 21,15v4H19Z"/>
                            </svg>
                        </div>
                    </div>
                    <div className={styles.reply_likes_wrapper}>
                        <LikeIcon size={25} color={`rgba(232, 168, 255, 0.64)`}/>
                        <span style={{fontSize: "12px", fontWeight:"600"}} className={styles.default_text}>{r.likes}</span>
                    </div>
                </div>
                ) )}                                
            
            </div>}

        </div>
    )
}