import React,{useState,useMemo}from 'react'
import styled,{ThemeProvider} from "styled-components";

const MemoizedTheme = () => {
    const ThemedBox = styled.div`
  background-color: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  padding: 20px;
  border-radius: 10px;
  text-align: center;
`;
  const [dark, setDark] = useState(false);
   const theme = useMemo(() => {
    return {
      bg: dark ? "#222" : "#eee",
      text: dark ? "#fff" : "#000"
    };
  }, [dark]);
  return (
   <>
     <ThemeProvider theme={theme}>
      <ThemedBox>
        <h1>{dark ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>
        <button onClick={() => setDark((prev) => !prev)}>
          Toggle Theme
        </button>
      </ThemedBox>
    </ThemeProvider>
   </>
  )
}

export default MemoizedTheme
