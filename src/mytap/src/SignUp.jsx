import './signup.css'
import './login.css'

function SignUp({show,setShow}){
    
    return(
        <>
          
           
          <div className='signup'>
            <label htmlFor=""> Name</label><br/>
             <input type="text" /><br/>
             <label htmlFor="">Email</label><br/>
             <input type="text" /><br/>
             <label htmlFor="">Password</label><br/>
             <input type="text" /><br/>
             <button className='btnlog'>Sign Up</button>
          </div>

           <div className={show?'sign2':'sign'} style={{transition:"2s"}}>
                <p>Welcome Back!</p>
                <button className='btn'onClick={() =>  setShow(!show)}>{show?"Login":"sign up"}</button>
          </div>
          
        
          
        </>
    )
}
export default SignUp