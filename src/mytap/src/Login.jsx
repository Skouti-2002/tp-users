import './login.css'
// import {motion} from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import SignUp from './SignUp'
function Login({show,setShow}){
      const navig = useNavigate()
      const lprofile =()=> navig("/profile")
    return(
        <>
        <div className='nbody'>
         <div className='login'>
            <div>
            <label htmlFor="">User Name</label><br/>
            <input type="text" /><br/>
            <label htmlFor="">Password</label><br/>
            <input type="text" /><br/>
            <button onClick={lprofile} className='btnlog'>login</button>
            </div>
        
         </div>         
          
         <SignUp  show={show} setShow={setShow}/>
        </div></>
    )
}
export default Login

