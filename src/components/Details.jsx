import React from 'react'
import {useParams} from 'react-router-dom'
function Details({blog}) {
    let {id}=useParams()
    let f=blog.find((data)=>data.id==id)
    if(blog.length==0){
        return (<>no blogs found</>)
    }
  return (
    <div><p>{f.body}</p></div>
  )
}

export default Details