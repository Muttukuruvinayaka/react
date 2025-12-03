import React, { useContext } from 'react'
import { SettingsContext } from './SettingsContext'

const SettingsDisplay = () => {
    const {fontSize,color}=useContext(SettingsContext)
  return (
    <div style={{fontSize,color}}>
        <p>This text reflects your current settings</p>
    </div>
  )
}

export default SettingsDisplay
