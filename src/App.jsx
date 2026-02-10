// import Test from './test'
// import './App.css'
// import Testt from './test'
// const donner = ["radwan", "skoti"]
import { useEffect, useState } from "react"
// import { Routes, Route } from 'react-router-dom'
// import Uesr from "./user"
// import Searchusers from "./searchuesrs"
import Login from "./login"
import Home from "./home"
import Delaits from "./delaits"
function App() {

  const [sevd,setSevd] = useState([])
  // const [search,setsearch] =useState("")
  const [loading,setLoading] = useState(true)
  const [virefyusername,setVirefyusername] = useState("")
  const [virefypassword,setVirefypassword] = useState("")
  
  const [errorusername,setErrorusername] = useState("")
  const [errorpassword,setErrorpassword] = useState("")
  const [sevdiduser,setSevdiduser] = useState("")

  const [change,setChange] = useState(false)
  useEffect(()=>{
    // const cached = localStorage.getItem("pa");

  //  if (cached) {
  //    setSevd(JSON.parse(cached))
  //     setLoading(false) 
  //     return;
  //   }
     
     async function allUsers() {
          const res = await fetch(`https://jsonplaceholder.typicode.com/users`)
          const json =await res.json()
          const all = json.map((e)=>({id:e.id,name:e.name,username:e.username,email:e.email,
                                      address:e.address,phone:e.phone,website:e.website,company:e.company}))
          
      setSevd(all)
      // localStorage.setItem("pa", JSON.stringify(all)); 
      //  setLoading(false);
        
     }
     allUsers()
 },[])
//  const searchById = sevd.filter((e)=> e.id == search || search == "")
// function virefy(){}
//  useEffect(()=>{
//          if(!errorusername && !errorpassword && virefyusername   && virefypassword  ){
//           setChange(true)
          
//          } 
//  },[errorusername,errorpassword,virefyusername,virefypassword])
const searchById = ()=>{
        const resultusername = sevd.find((e)=> e.username.toLowerCase() === virefyusername.toLowerCase());
        const resultpassword = sevd.find((e)=> e.id.toString()  === virefypassword.toString());
        setSevdiduser(resultusername)
         resultusername?(
           setErrorusername("") 
        ):(setErrorusername("votre identifiant est incorrect"),
           setVirefyusername(""));
        if(resultpassword){
          setErrorpassword("")
        
        }else{
          setErrorpassword("votre mat de password est incorrect");
        
          setVirefypassword("")}
        if(resultusername && resultpassword){
          setChange(true)
        
        }
        setLoading(false);
} 
const onloguot = ()=>{
        setChange(false)
        setVirefypassword("")
        setVirefyusername("")
} 
 
return(
  <>
  {/* <Routes>
    <Route path="/home" element={<Home />}/> */}
    {/* <Route path="/" element={ */}
        {!change?(<Login virefyusername={virefyusername} setVirefyusername={setVirefyusername}
              virefypassword={virefypassword} setVirefypassword={setVirefypassword}
              searchById={searchById} errorusername={errorusername} 
              errorpassword={errorpassword}/>):(<Home sevdiduser={sevdiduser}
              onloguot={onloguot} loading={loading} />)}
              {/* }/> */}
               
       

  {/* </Routes> */}
      {/* <Test name = {donner}
       
      />
      <Testt/>   */}
      {/* <Searchusers search={search} setsearch={setsearch}/>
      <Uesr sevd={searchById} loading={loading} /> */}
       <Delaits sevd={sevd}/>
</>
)}
 
export default App
