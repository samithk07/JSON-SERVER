import axios from 'axios'
import React, { useEffect, useState } from 'react'

const GetData = () => {
    let [pro,setPro]=useState([])
    let val=5
    useEffect(() => {
    axios(`http://localhost:5000/products?_page=1&_limit=${val}`)
    .then((a)=>setPro(a.data))
    .catch((err)=>console.log(err)
    )
    }, [])
  return (
    <div>
      <ul>
        {pro.sort((a,b)=>a.price-b.price)
        .filter((a)=>a.price>10000)
        .map((a)=>(
            <li key={a.id}>
                Title:{a.title}<br/>
                Price:{a.price}<br/>
                Category:{a.category}<br/>
            </li>
        ))}
      </ul>
    </div>
  )
}

export default GetData
