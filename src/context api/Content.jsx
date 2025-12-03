import React,{useContext} from 'react'
import LanguageProvider from './LanguageProvider'
import {LanguageContext} from './LanguageContext'

const Content = () => {
    const {translations}=useContext(LanguageContext)
  return (
    <div>
        <h2>{translations.welcome}</h2>
      <p>{translations.instruction}</p>
    </div>
  )
}

export default Content
