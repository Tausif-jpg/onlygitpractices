import React, { useEffect, useState } from "react";

function useTausif(url) {
    const [data, setdata] = useState([])
    const [error, seterror] = useState('')

    async function fethData() {
        try {

            const res = await fetch(url)
            const data = await res.json()
            setdata(data)


        }
        catch (err) {
            seterror(err)
        }
    }
    useEffect(() => {
        fethData()
    }, [])

    return [data, error]
}
export default useTausif