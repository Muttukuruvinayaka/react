import React,{useState,useCallback} from 'react'

// Child component: memoized to avoid unnecessary re-renders
  const ToggleSwitch = React.memo(({ isOn, onToggle }) => {
  console.log("🔄 ToggleSwitch rendered");

  return (
    <div
      onClick={onToggle}
      style={{
        cursor: "pointer",
        width: "60px",
        height: "30px",
        borderRadius: "15px",
        backgroundColor: isOn ? "limegreen" : "gray",
        position: "relative",
        transition: "background-color 0.3s",
      }}
    >
      <div
        style={{
          width: "26px",
          height: "26px",
          borderRadius: "50%",
          backgroundColor: "white",
          position: "absolute",
          top: "2px",
          left: isOn ? "32px" : "2px",
          transition: "left 0.3s",
        }}
      ></div>
    </div>
  );
});
//  //
const ToggleWrapper = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = useCallback(() => {
    setIsOn((prev) => !prev);
  }, []);
  return (
    <div>
       <div style={{ padding: "20px" }}>
      <h2>Toggle Switch Example</h2>
      <ToggleSwitch isOn={isOn} onToggle={handleToggle} />
      <p>Status: {isOn ? "ON ✅" : "OFF "}</p>
    </div>
    </div>
  )
}

export default ToggleWrapper
