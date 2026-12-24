import { useEffect, useState } from "react";

export function UseModalRoot(){
    const [modalRoot, setModalRoot] = useState<HTMLElement | null>(null);

    useEffect(() => {
        // Check if modal-root already exists
        let root = document.getElementById('modal-root');
        
        if (!root) {
          // Create new root element and append to body
          root = document.createElement('div');
          root.id = 'modal-root';
          document.body.appendChild(root);
        }
    
        // Store in state for component re-renders
        setModalRoot(root);
    
        // Cleanup when component unmounts
        return () => {            
          // Remove root if no children remain
          if (root) {
            document.body.removeChild(root);
          }
        };
      }, []);

      return modalRoot;
}