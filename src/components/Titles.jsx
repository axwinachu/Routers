import React from 'react'
import {Link} from 'react-router-dom'
function Titles({blog}) {
   
    if(blog.length==0){
        return(<>no blogs found</>) 
    }
   
  return (
    <div>{blog.map((data)=><h1 key={data.id}>{data.tittle} <Link to={`/details/${data.id}`}>readmore</Link></h1>)}</div>
  )
}

export default Titles