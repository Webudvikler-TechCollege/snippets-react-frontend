import { createContext, useContext, useState } from "react"


export const FilterContext = createContext()

export const FilterProvider = ({ children }) => {
    const [ isMember, setIsMember ] = useState(false)
    const [ allowMusic, setAllowMusic ] = useState(false)
    const [ allowSmoking, setAllowSmoking ] = useState(false)
    const [ allowChildren, setAllowChildren ] = useState(false)
    const [ allowPets, setAllowPets ] = useState(false)

    return (
        <FilterContext.Provider value={{ 
            isMember, 
            allowMusic,
            setAllowMusic,
            allowSmoking,
            setAllowSmoking,
            allowChildren,
            setAllowChildren,
            allowPets,
            setAllowPets 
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