import { useState, useEffect, useCallback } from 'react'

// Generic fetch hook
export function useFetch(fetcher, deps = []) {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetcher()
      setData(res.data)
    } catch (e) {
      setError(e.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, deps)

  useEffect(() => { load() }, [load])

  return { data, loading, error, refetch: load }
}

// Mutation hook (POST/PUT/DELETE)
export function useMutation(mutator) {
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState(null)

  async function mutate(...args) {
    setLoading(true)
    setError(null)
    try {
      const res = await mutator(...args)
      return res.data
    } catch (e) {
      const msg = e.response?.data?.message || 'Something went wrong'
      setError(msg)
      throw new Error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { mutate, loading, error }
}
