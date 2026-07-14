import { useCallback, useEffect, useRef, useState } from 'react'

interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

export function useAsyncResource<T>(
  loader: () => Promise<T>,
  deps: unknown[] = [],
) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  })
  const requestId = useRef(0)

  const reload = useCallback(async () => {
    const id = ++requestId.current
    setState((prev) => ({ ...prev, loading: true, error: null }))
    try {
      const data = await loader()
      if (id === requestId.current) {
        setState({ data, loading: false, error: null })
      }
    } catch (err) {
      if (id === requestId.current) {
        const message =
          err instanceof Error ? err.message : 'No se pudo cargar la información'
        setState({ data: null, loading: false, error: message })
      }
    }
  }, deps)

  useEffect(() => {
    void reload()
  }, [reload])

  return { ...state, reload }
}
