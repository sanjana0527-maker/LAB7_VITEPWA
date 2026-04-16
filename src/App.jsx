import { useEffect, useState } from "react"
import "./App.css"

function App() {

const [quote,setQuote] = useState("")
const [author,setAuthor] = useState("")

const getQuote = async () => {

const res = await fetch("https://api.quotable.io/random")
const data = await res.json()

setQuote(data.content)
setAuthor(data.author)

}

useEffect(()=>{
getQuote()
},[])

return (

<div style={{textAlign:"center",marginTop:"50px"}}>

<h1>Quote Generator PWA</h1>

<div className="card">

<p>{quote}</p>
<p>- {author}</p>

</div>

<button onClick={getQuote}>New Quote</button>

</div>

)

}

export default App