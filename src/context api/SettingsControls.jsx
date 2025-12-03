import React,{useContext} from 'react'
import { SettingsContext } from './SettingsContext';

const SettingsControls = () => {
    const { increaseFont, decreaseFont, toggleColor } = useContext(SettingsContext);
  return (
    <div>
        <button onClick={increaseFont}>A+</button>
      <button onClick={decreaseFont}>A−</button>
      <button onClick={toggleColor}>Toggle Color</button>
    </div>
  )
}

export default SettingsControls
