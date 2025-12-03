import React, { useState } from 'react'
import {LanguageContext}  from "./LanguageContext";

const LanguageProvider = ({children}) => {
  const [language,setLanguage]=useState("en")
   const translations = {
    en: {
      title: " Language Context Example",
      welcome: "Welcome",
      instruction: "Click the button to change the language",
      button: "Switch Language",
    },
    hi: {
      title: " भाषा संदर्भ उदाहरण",
      welcome: "स्वागत है",
      instruction: "भाषा बदलने के लिए बटन दबाएं",
      button: "भाषा बदलें",
    },
  };
   const currentTranslations = translations[language] || translations["en"];
  const toggleLanguage=()=>{
    setLanguage(prev=>(prev==="en"?"hi":"en"))
  }

  return (
    
       <LanguageContext.Provider value={{ language, translations: currentTranslations, toggleLanguage }}>
           {children}
       </LanguageContext.Provider>
    
  )
}

export default LanguageProvider
