import React, { useEffect, useLayoutEffect, useState, useRef } from 'react';
import { CommentItem, oneCommentData } from '../../Data';
import styles from './ImagePreview.module.css';
import Comments from '../Comments/Comments';

interface ImagePreviewProps{
    imageSrc: string;
    onClosed: () => void;   
}

export default function ImagePreview({imageSrc, onClosed} : ImagePreviewProps){    

    const [closing, setClosing] = useState<boolean>(false);
    const [finishedAnimations, setFinishedAnimations] = useState<number>(0);        

    const [zoomValue, setZoomValue] = useState<number>(1);     
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState<boolean>(false);
    const [start, setStart] = useState({ x: 0, y: 0 });
    
    const [showComments, setShowComments] = useState<boolean>(false);
    const [comments, setComments] = useState<CommentItem[]>([]);
    const [runCloseCommentsAnimation, setRunCloseCommentsAnimation] = useState<boolean>(false); 
  

    /* USEQUERY - UNCOMMENT IF USING THIS PROGRAM WITH BACKEND
    const fetchComments = async () => {   
      const options = 
      { 
      method: `GET`,    
      headers: new Headers({
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin':'*'
      })    
      };
      const APIurl = `APIURL`;
      const response = await fetch(APIurl, options);
      const res = await response.json();
      if (res){
        console.log("reponse: " + res[0].profilePicture);                 
      }
      
      return res;
    }

    const {data} = useQuery({
      queryKey: ['getComments'],
      queryFn: fetchComments
    });    

    */

    function handleShowComments(){
        if (!showComments){
            setShowComments(true);
        }
        else{
            setRunCloseCommentsAnimation(true);
        }
    }

    function handleCloseComments(){
        setShowComments(false);
        setRunCloseCommentsAnimation(false);
    }

    function handleAnimationEnd(){
      if (closing){
        setFinishedAnimations(prev => prev + 1);
      }      
    }
   
    function handleSpacebarPress(e: KeyboardEvent){
        if(e.key === ' ' && !showComments){
            e.preventDefault();        
            setClosing(true);
        }
    }

    function handleZoomIn(){      
      setZoomValue(prev => prev + 0.2);      
    }

    function handleZoomOut(){
      setZoomValue(prev => {
        const newZoomValue = prev - 0.2;
        return newZoomValue < 1 ? 1 : newZoomValue;
      })
      setPosition({x: 0, y:0})  
    }

    const clampPosition = (x: number, y: number, zoom: number) => {
      const container = document.querySelector<HTMLElement>(".carddd-17__card");          
      const imgOffsetWidth = document.querySelector<HTMLElement>(".img-element")?.offsetWidth;
      const imgOffsetHeight = document.querySelector<HTMLElement>(".img-element")?.offsetHeight;  

      if (imgOffsetWidth && imgOffsetHeight && container){      
        const maxX = Math.max(0, (imgOffsetWidth * zoom - container.clientWidth) / 2);
        const maxY = Math.max(0, (imgOffsetHeight * zoom - container.clientHeight) / 2);

        return {
            x: Math.min(maxX, Math.max(-maxX, x)),
            y: Math.min(maxY, Math.max(-maxY, y))
        };
     }
     else{
        return null;
     }
  };


    const handleMouseMove = (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      if (!dragging) return;

      const x = e.clientX - start.x;
      const y = e.clientY - start.y;
    
      const newClampPosition = clampPosition(x,y, zoomValue);
      if (newClampPosition){
        setPosition(newClampPosition);
      }
    };

    const handleMouseDown = (e: React.MouseEvent<HTMLImageElement>) => {
      setDragging(true);
      setStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    };

    const handleMouseUp = () => setDragging(false);    

    
    // UseEffect handles 3D animation on image
    useEffect(() => {
        const root = document.querySelector('.imagepreview-image-container');
        if (!root) return;
        const c = document.querySelector<HTMLElement>('[data-card-17="root"]');
        if (!c) return;

        const handleMouseMove = (e: MouseEvent) => {              
            const r = c.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            c.style.transform = `rotateY(${(px - 0.5) * 20}deg) rotateX(${(0.5 - py) * 20}deg)`;
            c.style.setProperty('--card-17-gx', `${px * 100}%`);
            c.style.setProperty('--card-17-gy', `${py * 100}%`);          
        }

        const handleMouseLeave = () => {     
            c.style.transform = 'rotateY(0) rotateX(0)';          
        }

        c.addEventListener('mousemove', handleMouseMove);      

        c.addEventListener('mouseleave', handleMouseLeave);

          return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
          };
    }, [])
        
    // Handles removing this component only when all exit animations has completed
    useEffect(() => {
      if (closing && finishedAnimations >= 2) {      
        onClosed();
      }
    },[closing, finishedAnimations])

    useEffect(() => {
        document.addEventListener('keydown', handleSpacebarPress);

        return () => {
            document.removeEventListener('keydown', handleSpacebarPress);
        }       
    },[showComments])     

  /* Retrieve Comments. TODO: comments should only be loaded when user has clicked the comments-icon*/
    useEffect(() => {
      setComments(oneCommentData);
    },[])

    return(
        <div        
        className={styles.overlay}
        onClick={() => {     
          setClosing(true)          
        }}
        style={closing ? {backdropFilter: "blur(0px)"} : {backdropFilter: "blur(10px)"}}
        onAnimationEnd={() => handleAnimationEnd()}            
        >
            <div className={`${styles.container} imagepreview-image-container`}>
                <div className={`${closing ? `${styles.light_right_animation}` : `${styles.light_right}`} ${styles.light}`}></div>
                <div className={`${closing ? `${styles.light_left_animation}` : `${styles.light_left}`} ${styles.light}`}></div>   

                <div className={`${styles.wrapper} ${closing ? `${styles.close_animation}` : ''}`}>          
                  <article 
                  className={`${styles.card} carddd-17__card`}
                  data-card-17="root"  
                  onAnimationEnd={() => handleAnimationEnd()}      
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onClick={(e) => e.stopPropagation()}         
                  >
                    <img
                        className={`${styles.main_image} ${closing ? `${styles.close_animation}` : ''} img-element`}
                        src={`/Images/${imageSrc}`}                                             
                        draggable={false}                          
                        onMouseDown={handleMouseDown}          
                        style={{transform: `translate(${position.x}px, ${position.y}px) scale(${zoomValue})`}}
                    />     
                    <div className={styles.card_glare}></div>                     
                  </article>
                  <div 
                  className={`${styles.actions_wrapper} ${closing ? `${styles.close_animation}` : ''}`} onClick={(e) => e.stopPropagation()}>
                    <button className={styles.actions_button} onClick={handleShowComments}>
                      <img src="/Images/comments.png" alt="comments" />
                    </button>
                    <button className={styles.actions_button}>
                      <img src="/Images/wifi.png" alt="wifi" />
                    </button>
                    <button className={styles.actions_button}>
                      <img src="/Images/zoom_in.png" onClick={handleZoomIn} alt="zoom in" />
                    </button>
                    <button className={styles.actions_button}>
                      <img src="/Images/zoom_out.png" onClick={handleZoomOut} alt="zoom out" />
                    </button>                    
                  </div>
                </div>   

                { showComments &&
                    <Comments comments={comments} runCloseCommentsAnimation={runCloseCommentsAnimation} handleCloseComments={handleCloseComments} />
                }                            
            </div>                        
        </div>
    )
}