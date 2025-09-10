import { useEffect, useState } from "react"

// Custom hook der henter en liste af data
export const useDataList = () => {
  const [dataList, setDataList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {

    const getDataList = async () => {
      // API-endpoint
      const url = `${import.meta.env.VITE_API_URL}/products`
      try {
        // Hent data (forventer JSON)
        const response = await fetch(url, {
          method: "GET",
          headers: { Accept: "application/json" }
        })
        // Parse body til JavaScript-objekt
        const result = await response.json()
        // Læg data i state
        setDataList(result)
      } catch (error) {
        // Hvis noget fejler, gem fejlen
        setError(error)
      } finally {
        // Uanset hvad: vi er færdige med at loade
        setLoading(false)
      }
    }

    getDataList()
  }, [])

  // Eksponér liste, loading og error til komponenter der skal bruge hook'et
  return { dataList, loading, error }
}