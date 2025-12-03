import React, { useContext } from 'react'
import {LanguageContext} from './LanguageContext'

const Header = () => {
    const{translations}=useContext(LanguageContext)
  return (

      <h1>{translations.title}</h1>
    
  )
}

export default Header
