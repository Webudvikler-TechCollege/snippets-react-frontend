import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

// Custom hook der henter et objekt med detailjer ud fra id
export const useDataDetails = () => {
  const { id } = useParams()
  const [dataDetails, setDataDetails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getDataDetails = async () => {
      const url = `http://localhost:4000/api/products/${id}` // API-endpoint
      try {
        // Hent data (forventer JSON)
        const response = await fetch(url, {
          headers: { Accept: "application/json" }
        })
        // Parse body til JavaScript-objekt
        const result = await response.json()
        // Læg data i state
        setDataDetails(result)
      } catch (error) {
        // Hvis noget fejler, gem fejlen
        setError(error)
      } finally {
        // Uanset hvad: vi er færdige med at loade
        setLoading(false)
      }
    }

    getDataDetails()
  }, [])

  // Eksponér objekt, loading og error til komponenter der skal bruge hook'et
  return { dataDetails, loading, error }
}