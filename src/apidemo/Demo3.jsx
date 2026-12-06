import axios from 'axios'
import React, { useState } from 'react'

export default function Demo3() {

   const [data,setData] = useState([])
   const [error,setError]=useState("")

  const url = "https://fakestoreapi.com/products"

  axios.get(url)
  .then(response => setData(response.data))
  .catch(error => setError(error.message))


  return (
    <div>
        <h3>
            API DEMO - axios then catch
            {  data.length>0 ?  (
                <table align='center' border={1}>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Description</th>
                  </tr>
 
              {
                data.map( (product,index)   => (
                     <tr key={index}>
                      <td>{product.id}</td>
                      <td>{product.title}</td>
                      <td>{product.price}</td>
                      <td>{product.category}</td>
                     </tr>
                ))}
                         </table>      
           ) :
               
               error ? <p>{error}</p>  :
 
               <p>Loading Data .................</p>
        }
        </h3>



    </div>
  )
}
