import { createContext, useReducer } from "react";
const ThemeContexttt = createContext();

const initialData = {
  theme:
    localStorage.getItem("theme-change") === null
      ? "Light"
      : localStorage.getItem("theme-change") === "Light"
      ? "Light"
      : "dark",
};

function reducer(state, action) {
  switch (action.type) {
    case "CHANGE_THEME": {
      return { ...state, theme: action.newValue };
    }
  }
}
// const reducer = () => {}
export function ThemeProvider({ children }) {
  const [firstState, dispatch] = useReducer(reducer, initialData);
  const changeTheme = (newName) => {
    localStorage.setItem("theme-change", newName);
    console.log(newName);
    
    dispatch({
      type: "CHANGE_THEME",
      newValue: newName,
    });
  };
  return (
    <ThemeContexttt.Provider value={{ ...firstState, changeTheme }}>
      {children}
    </ThemeContexttt.Provider>
  );
}

export default ThemeContexttt;
