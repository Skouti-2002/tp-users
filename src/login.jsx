// import { useNavigate } from 'react-router-dom'
function Login({virefyusername,virefypassword,setVirefyusername,
                setVirefypassword,searchById,errorusername,errorpassword
             }){
    // const navication = useNavigate()
    // const lhome = ()=> {
                // searchById()
      //           setTimeout(()=>{    
                  //  if(errorusername && errorpassword){
      // navication("/home",{state:{virefyusername}}) 
                    
      // }
      // },100)
        // }
      
         
     return (
        <>
          username:
          <input type="text" onChange={(e)=>setVirefyusername(e.target.value)} value={virefyusername}/><br/>
          <p style={{color:"red"}}>{errorusername}</p>
          password:
          <input  type="text" onChange={(e)=>setVirefypassword(e.target.value)}  value={virefypassword}/>
          <p style={{color:"red"}}>{errorpassword}</p>
          <button onClick={searchById} >login</button>
        </>
    )
}
export default Login