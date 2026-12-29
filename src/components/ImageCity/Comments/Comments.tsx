import { useLayoutEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CommentItem } from "../../Data";
import { ApiCommentItem } from "../../Utils/ApiModels";
import styles from './Comments.module.css';
import SingleComment from "../SingleComment/SingleComment";


interface CommentsProps{
    comments: CommentItem[];   
    runCloseCommentsAnimation: boolean;
    handleCloseComments: () => void;
}

export default function Comments({comments, runCloseCommentsAnimation, handleCloseComments} : CommentsProps){
    const [comment, setComment] = useState<string>("");    
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);    
     
/* Api-call if program is used with backend
    const {data} = useQuery({
        queryKey: ['commentKey'],
        queryFn: async (): Promise<ApiCommentItem[]> => {
            const options = { 
                method: `GET`,    
                headers: new Headers({
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin':'*'
                })    
            };            
            const APIurl = `url/imageGuid`; 
            const response = await fetch (APIurl, options);
            if (!response.ok) throw new Error('Failed to fetch comments')
            return await response.json();
        },
        staleTime: 2 * 60 * 1000
    });*/

    useLayoutEffect(() => {
        const textarea = textareaRef.current;        
        if (!textarea) return;        
  
        textarea.style.height = `auto`;           
        textarea.style.height = `${textarea.scrollHeight}px`;     
     
    }, [comment]);  
    
    return (
        <>           
            { 
            <div
            className={`${runCloseCommentsAnimation ? `${styles.comment_container}` : ''}`}                                
            onAnimationEnd={handleCloseComments}
            >                  
                <div               
                onAnimationEnd={(e) => e.stopPropagation()} 
                onClick={(e) => e.stopPropagation()} 
                className={styles.comment_container2}                   
                >
                    <div className={styles.comment_wrapper}>
                        <h1 className={styles.comment_title}>Comments</h1>
                                            
                        {comments.length === 0 &&
                        <span className={styles.no_comment_text}>No comments. Write the first one!</span>}
                
                        {comments.length > 0 &&
                        <div className={styles.comment_wrapper2}>
                        {/*<div className="imagepreview-top-blur"></div>*/}                    

                            {/* THIS IS EACH INDIVIDUAL COMMENT */}
                            {/* {comments.slice(0, 4).map((c, i) => ( */}
                            
                            {/* This is used if running the program with hardcoded data */}
                            {comments.map((c, i) => (
                                <SingleComment key={i} commentItem={c}/>
                            ))}

                            {/* This is used if running the program with backend */}
                            {/*data?.map((c,i) => {

                                // this is a temporary solution to avoid clutter in component: SingleComment, whilst hardcoded data can be used.     
                                const obj: CommentItem = {
                                    username: c.username,
                                    profilePicture: c.profilePicture,
                                    comment: c.comment,
                                    likes: c.likes.toString(),
                                    numberOfReplies: 10,
                                    replies: [],
                                } 
                             
                               return <SingleComment key={i} commentItem={obj}/>
                            })*/}

                            

                        <button className={styles.loadMoreComments_button}>
                            <span className={styles.loadMoreComments_text}>load more comments</span>
                        </button>
                        {/*<div className="imagepreview-bottom-blur"></div>*/}
                        </div>} 
                        
                        <div className={styles.input_wrapper}>                                
                            <textarea
                            ref={textareaRef}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Write a comment..."
                            rows={1}
                            className={styles.imagepreview_textarea}
                            maxLength={150}
                            />                            
                            <button className={styles.send_button}>{`↵`}</button>
                        </div>                            
                    </div>
                </div>
            </div>}
        </>
    )
}