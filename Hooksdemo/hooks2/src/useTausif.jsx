import { useEffect, useState } from 'react'

function useTausif(url) {

  const [data, setdata] = useState([])
  const [error, seterror] = useState(null)

  useEffect(() => {
    fetchData()
  }, [url])

  async function fetchData() {
    try {
      const res = await fetch(url)
      const result = await res.json()

      // ✅ FIX HERE
      setdata(result.data)

    } catch (err) {
      seterror(err)
    }
  }

  return [data, error]
}

export default useTausif