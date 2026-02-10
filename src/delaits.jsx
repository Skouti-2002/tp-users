import { useState } from "react"
import AfichierDlait from "./afichierDelait"
function Delaits({sevd}){
    const [delaiuser,setDelaituser] = useState(null)
    const [oneuser,setOneuser] = useState([])
    const [hide,setHide] = useState(true)
   
    const listdetait = (id)=>{
    const newlistdetait = sevd.filter((e)=> e.id === id)
    setOneuser(newlistdetait)
    setDelaituser(id)
    }
    return(
        <>
        {sevd?.map((e,i)=>
        <div key={i} style={{display:"flex"}}>
            <div>
          <h3 > user:{e.username}</h3>
          {delaiuser == e.id && hide &&<AfichierDlait oneuser={oneuser}/>}
          </div>
          <a href="#"><h3 style={{height:"40px",position:"absolute",left:"350px"}} onClick={() => {listdetait(e.id),setHide(!hide)}} >delaits</h3></a>
        </div>  )} 
        
        </>
    )
}
export default Delaits