import React,{useEffect,useRef,useCallback} from 'react'

const UseDebounce = (callback, delay, deps = []) => {
  const timerRef = useRef(null);

  const debouncedFn = useCallback((...args) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay,...deps]);

 //   cleanup when component unmounts
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return debouncedFn;
}

export default UseDebounce
