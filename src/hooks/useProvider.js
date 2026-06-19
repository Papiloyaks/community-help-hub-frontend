import { useState, useEffect } from 'react'
import { providerService } from '../services/providerService'

export function useProvider(id = null) {
  const [provider, setProvider] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true)
        const data = id
          ? await providerService.getById(id)
          : await providerService.getMyProfile()
        setProvider(data)
      } catch (err) {
        setError(err.message || 'Failed to load provider')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  return { provider, loading, error, setProvider }
}
