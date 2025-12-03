import React,{useState} from 'react'
import { SettingsContext } from './SettingsContext';

const SettingsProvider = ({children}) => {
  const [fontSize, setFontSize] = useState("16px");
  const [color, setColor] = useState("black");

  const increaseFont = () =>
    setFontSize((prev) => `${parseInt(prev) + 2}px`);

  const decreaseFont = () =>
    setFontSize((prev) => `${Math.max(parseInt(prev) - 2, 10)}px`);

  const toggleColor = () =>
    setColor((prev) => (prev === "black" ? "blue" : "black"));
  return (

      <SettingsContext.Provider value={{fontSize,color,increaseFont,decreaseFont,toggleColor}}>
         {children}
      </SettingsContext.Provider>
   
  )
}

export default SettingsProvider
