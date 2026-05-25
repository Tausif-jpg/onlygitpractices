import { useEffect, useState } from "react";

function useTausif(url) {
  const [data, setdata] = useState([]);
  const [error, seterror] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(url);
        const data = await res.json();
        setdata(data);
      } catch (err) {
        seterror(err);
      }
    }

    fetchData();
  }, [url]);

  return [data, error];
}

export default useTausif;



// import React from "react";
// import { useEffect } from "react";
// import { useState } from "react";

// function useTausif(url) {
//     const [data, setdata] = useState([])
//     const [error, seterror] = useState()

//     async function fetchData() {
//         try {
//             const res = await fetch(URL)
//             const data = await res.json()
//             setdata(data)
//         }
//         catch (err) {
//             seterror(err)
//         }
//     }
//         useEffect(() => {
//             fetchData()
//         }, [URL])

//         return [data, error]
    

// }
// export default useTausif












// // import React from "react";
// // import { useState } from "react";
// // const[data,setdata]=useState([])
// // const[error,seterror]=useState()

// // async function useTausif(url)
// // {
// // try
// // {
// //     const res=await res(url);
// //     const data=await res.json();
// //     console.log(data)
// // }
// // catch(err)
// // {

// // }

// // return[data,error]
// // }

// // export default useTausif