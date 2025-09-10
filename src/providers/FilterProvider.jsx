import { createContext, useContext, useState } from "react"

const FilterContext = createContext()

export const FilterProvider = ({ children }) => {
    const [ isSugarFree, setIsSugarFree ] = useState(false)
    const [ price, setPrice ] = useState(20)

    return (
        <FilterContext.Provider value={{ 
            isSugarFree, 
            setIsSugarFree,
            price, 
            setPrice,
        }}>
            {children}
        </FilterContext.Provider>
    )
}

export const useFilter = () => {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilter must be used within <FilterProvider>");
  return ctx;
};