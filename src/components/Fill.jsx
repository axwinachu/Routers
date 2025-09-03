import React, {  useState } from 'react'
import {useNavigate} from 'react-router-dom'

function Fill({setBlog,blog}) {
    let [tittle,setTitle]=useState('')
    let [body,setBody]=useState('')
    let nav=useNavigate()
function handleSubmit(e){
    e.preventDefault()
    setBlog([...blog,{id:blog.length+1,tittle,body}])
    nav('/tittle')
}
  return (
    <form >
        <input type="text" placeholder='enter the title' value={tittle} onChange={(e)=>setTitle(e.target.value)}/><br />
        <textarea placeholder='enter the details' value={body} onChange={(e)=>setBody(e.target.value)}></textarea><br/>
        <button type='submit' onClick={handleSubmit}>submit</button>
        
    </form>
  )
}

export default Fill