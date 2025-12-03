import React, { useEffect, useRef, useState } from 'react'

const MeasureBox = () => {
    const boxRef=useRef(null)
    const [dimensions,setDimensions]=useState({width:0,height:0})
    useEffect(()=>{
        if(boxRef.current){
            const rec=boxRef.current.getBoundingClientRect()
            setDimensions({
                 width:rec.width,
                 height:rec.height
            })
        }
    },[])
  return (
    <>
     <div ref={boxRef}   style={{
          width: "250px",
          height: "150px",
          backgroundColor: "lightblue",
          margin: "auto",
          border: "2px solid navy",
        }}>
      <p>width:{dimensions.width}</p>
      <p>height:{dimensions.height}</p>
    </div>
    </>
  )
}

export default MeasureBox
