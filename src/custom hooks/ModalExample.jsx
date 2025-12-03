import React, { useEffect,useRef,useState } from 'react'

const useOnClickOutside=(ref,handler)=>{
    useEffect(()=>{
        const listener = (event) => {
      // ✅ If ref doesn't exist or click is inside the element → do nothing
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }

      // 🧠 Otherwise, the click happened outside → call the handler
      handler(event);
    };
     document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    // 🧹 Cleanup when the component unmounts
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
    }, [ref, handler])
}

const ModalExample = () => {
    const [open, setOpen] = useState(false);
  const modalRef = useRef(null);

  // Close modal when clicking outside of it
  useOnClickOutside(modalRef, () => setOpen(false));

  return (
    <div>
      <button onClick={() => setOpen(true)}>Open Modal</button>
       {open && (
        <div
          ref={modalRef}
          style={{
            margin: "20px auto",
            padding: "20px",
            width: "300px",
            background: "#f0f0f0",
            border: "1px solid #ccc",
            borderRadius: "10px",
          }}
        >
          <h3>Modal Content</h3>
          <p>Click outside this box to close it.</p>
        </div>
      )}
    </div>
  )
}

export default ModalExample
