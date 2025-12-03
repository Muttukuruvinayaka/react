import React, { useRef } from 'react'

const VideoPlayer = () => {
    const VideoRef=useRef(null)
    const handlePlay=()=>{
        VideoRef.current.play()
    }
    const handlePause=()=>{
        VideoRef.current.pause()
    }
  return (
    <>
      <div>
        <video ref={VideoRef} controls={false}>
            <source src="https://www.w3schools.com/html/mov_bbb.mp4"
          type="video/mp4"/>
        </video>
        <div>
            <button onClick={handlePlay}>▶ Play</button>
            <button onClick={handlePause}>⏸ Pause</button>
        </div>
      </div>
    </> 
  )
}
export default VideoPlayer
