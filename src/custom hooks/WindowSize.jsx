import { useState, useEffect } from 'react';

const useWindowSize=()=> {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    // Handler to call on window resize
    const handleResize=()=>{
      // Set window width and height to state
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    // Add event listener
    window.addEventListener('resize', handleResize);
    handleResize();
    // Remove event listener on cleanup
    // This is crucial for performance and avoiding memory leaks
    return () => window.removeEventListener('resize', handleResize);
  }, []); 

  return windowSize;
}



const WindowSize = () => {
    const { width, height } = useWindowSize();
  return (
    <div>
       <h2>Current Window Size</h2>
       {width !== undefined && height !== undefined ? (
        <>
          <p>
            <strong>Width:</strong> {width}px
          </p>
          <p>
            <strong>Height:</strong> {height}px
          </p>
        </>
      ) : (
        <p>Loading window size...</p>
      )}
    </div>
  )
}
export default WindowSize
