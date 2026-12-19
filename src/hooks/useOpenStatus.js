import { useEffect, useState } from 'react'
import { getStatus } from '../utils/hours'

export default function useOpenStatus() {
  const [status, setStatus] = useState(() => getStatus())
  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 30000)
    return () => clearInterval(id)
  }, [])
  return status
}
