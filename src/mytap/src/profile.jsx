import './profile.css'
import Bnner from "./Bnner"
import Seved from "./seved"
import Watchlog from './watchlog'
import Favorites from './favorites'
import { useState } from 'react'
function Profile({svd,cliksev,setCliksev,onsvd,setSvd}){
      const [statwtchlog,setStatwtchlog] = useState(true)
      const [statefavorit,setStatefavorit] = useState(true)
      const[stateloading,setStateloading] = useState(true)
   return(<>
        
      <div style={{overflowX:"hidden"}}>
            <Bnner/>
            <div className="menu">
            <div className='imgeandh4' > 
                  <img src="user.svg"/>
                  <h4>redwan</h4>
            </div>
            <div className='h4'>
                  <h4 onClick={()=> {setCliksev(false),setStatwtchlog(true),setStatefavorit(false),setStateloading(false)}} style={{color:statwtchlog?"#1327bf":""}}>watch log</h4>
                  <h4 onClick={()=> {setCliksev(false),setStatwtchlog(false),setStatefavorit(true),setStateloading(false)}} style={{color:statefavorit?"#1327bf":""}}>favorites list</h4>
                  <h4 onClick={()=> {setCliksev(true),onsvd(),setStatwtchlog(false),setStatefavorit(false),setStateloading(false)}} style={{color:cliksev?"#1327bf":""}}>saved list</h4>
                  <h4 onClick={()=> {setCliksev(false),setStatwtchlog(false),setStatefavorit(false),setStateloading(true)}} style={{color:stateloading?"#1327bf":""}}>loading list</h4>
            </div>
             
          </div>
          {cliksev && <Seved  svd={svd} cliksev={cliksev}
             setCliksev={setCliksev} 
             onsvd={onsvd}
             setSvd={setSvd}
            />}
          {statwtchlog && <Watchlog/>}
          {statefavorit && <Favorites />}
       </div> </>)
}
export default Profile