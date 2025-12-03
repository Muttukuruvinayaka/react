import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

const LanguageButton = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);
  return (
    <div>
      <button onClick={toggleLanguage}>Language:{language}</button>
    </div>
  );
};

export default LanguageButton;
