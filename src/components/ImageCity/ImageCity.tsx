import { useEffect, useState } from 'react';
import { ImageData, ImageItem, BoardsData } from '../Data';
import styles from './ImageCity.module.css';

// components
import Card from './Card/Card';
import ImagePreview from './ImagePreview/ImagePreview';
import Navbar from './Navbar/Navbar';


// this must be added
//import { useAuth } from './utils/authprovider';

interface windowSize{
  width: number | undefined;
  height: number | undefined;
}

export default function ImageCity() {     
    const [imageList, setImageList] = useState<ImageItem[]>([]);        
    const [windowSize, setWindowSize] = useState<windowSize>({
        width: undefined,
        height: undefined
    });
    
    const [selectedImage, setSelectedImage] = useState<null | string>(null);
    const [imagePreviewIsOpen, setImagePreviewIsOpen] = useState<boolean>(false);        
    const [loadingImages, setLoadingImages] = useState<boolean>(false);
    const [moreImagesExists, setMoreImagesExists] = useState<boolean>(true);
    const [imagePagination, setImagePagination] = useState<number>(0);   
    const [selectedBoard, setSelectedBoard] = useState<string>(BoardsData[0].title);
    

    const openImage2 = (e: React.MouseEvent<HTMLImageElement>, imageUrl: string) => {
      setImagePreviewIsOpen(true);
      setSelectedImage(imageUrl);
    }  

    function closeImagePreview(){
      setSelectedImage(null);
      setImagePreviewIsOpen(false);
    }

    useEffect(() => {          
        if (typeof window !== "undefined"){            
          // TODO: sjekk om resize og verdi er annerledes fra amountColumns, hvis forskjellige verdier, kall ny funksjon som endrer struktur på bilde listen
          function handleResize(){
              setWindowSize({ width: window.innerWidth, height: window.innerHeight });                      
          }
          window.addEventListener('resize', handleResize); 
          handleResize();
                               
          const widthTemp = window.innerWidth;   
          const columnCount = widthTemp >= 1340 ? 4 : widthTemp <= 713 ? 2 : 3                                             
          return () => window.removeEventListener('resize', handleResize);   
        } 
      }, []);  

      /* Disable scroll when imagepreview is open */
    useEffect(() => {
      let originalPaddingRight; 

      if (imagePreviewIsOpen){
        // Calculate scrollbar width
        const scrollbarWidth: number = window.innerWidth - document.documentElement.clientWidth;
        originalPaddingRight = window.getComputedStyle(document.body).paddingRight;
        console.log("scrollbarwidth: " + scrollbarWidth)
        
        // Add padding to body to prevent layout shift 
        // (the scrollbar has a width. Without this code, the content on the page moves slightly to the right when the scrollbar dissapears) 
        document.body.style.paddingRight = `${scrollbarWidth}px`;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
      }
      else {
        document.body.style.paddingRight = originalPaddingRight || '';
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      }

      return () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      };
    }, [imagePreviewIsOpen])

    /* Load more pictures when the user has scrolled close to the bottom of the page */
    useEffect(() => {      
      /*
      const observer = new IntersectionObserver(
        ([etnry]) => {                     
            if (etnry.isIntersecting && !loadingImages){
              setLoadingImages(true);                              
            
              const startIndex = imagePagination * 8;
              const endIndex = startIndex + 8;              
                    
              const newImages = ImageData.slice(startIndex, endIndex)              
              .map((image, index) => ({
                imageUrl: image,
                imageColumn: (index % 4) + 1,
              }));
              
              if (newImages.length === 0){
                setMoreImagesExists(false);
              }
              else{
                setImageList(prev => [...prev, ...newImages]);        
                setImagePagination(prev => prev + 1);     
              }          
              setLoadingImages(false);           
            }      
          
        },
        {
          rootMargin: "0px",
          threshold: 0
        }        
      );

      const sentinel = document.querySelector("#scroll-sentinel");
      if (sentinel){ observer.observe(sentinel)};          
      return () => {
        observer.disconnect();      
      }  
      */     
    }, [imagePagination, loadingImages]);   

    useEffect(() => {
      const startIndex = imagePagination * 8;
      const endIndex = startIndex + 8;              
      
      const newImages = ImageData.slice(startIndex, endIndex)              
      .map((image, index) => ({
        imageUrl: image,
        imageColumn: (index % 4) + 1,
      }));
      
      if (newImages.length === 0){
        setMoreImagesExists(false);
      }
      else{
        setImageList(prev => [...prev, ...newImages]);        
        setImagePagination(prev => prev + 1);     
      }          
      setLoadingImages(false);        
    },[])

    return(
        <div className={styles.screen}>             
          <Navbar showSearchBar={true}/>                 
          {
            selectedImage && (
              <ImagePreview imageSrc={selectedImage} onClosed={() => closeImagePreview()}/>
            )
          }                                
            <div className={styles.container}>
                <div className={styles.wrapper}>                  
                    <div className={styles.column}> {/* COLUMN 1 */}
                        {imageList.filter(x => x.imageColumn === 1).map((image, i) => (
                          <Card key={i} imageUrl={image.imageUrl} onClick={openImage2} selectedBoard={selectedBoard} boards={BoardsData} setSelectedBoard={setSelectedBoard}/>
                        ))}
                    </div>                    
                    <div className={styles.column}> {/* COLUMN 2 */}
                        {imageList.filter(x => x.imageColumn === 2).map((image, i) => (
                          <Card key={i} imageUrl={image.imageUrl} onClick={openImage2} selectedBoard={selectedBoard} boards={BoardsData} setSelectedBoard={setSelectedBoard}/>
                        ))}
                    </div>
                    <div className={styles.column}> {/* COLUMN 3 */}
                        {imageList.filter(x => x.imageColumn === 3).map((image, i) => (
                          <Card key={i} imageUrl={image.imageUrl} onClick={openImage2} selectedBoard={selectedBoard} boards={BoardsData} setSelectedBoard={setSelectedBoard}/>
                        ))}
                    </div>
                    
                    {windowSize.width && windowSize?.width >= 1340 && 
                        <div className={styles.column}> {/* COLUMN 4 */}
                            {imageList.filter(x => x.imageColumn === 4).map((image, i) => (
                            <Card key={i} imageUrl={image.imageUrl} onClick={openImage2} selectedBoard={selectedBoard} boards={BoardsData} setSelectedBoard={setSelectedBoard}/> 
                            ))}
                        </div>
                    }
                    
                </div>
                {(moreImagesExists && !loadingImages) && <div id={styles.scroll_sentinel}></div>}                                         
            </div>                                          
        </div>
    )
}