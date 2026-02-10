const moonImg ='moon.png'
const sunImg ='sun.png'
import { useNavigate } from 'react-router-dom'
function Bnner({divOpen,setdivOpen,setReivow,Reivow,
               setSearch,search,setDarkMode,darkMode 
    
              
              }){
      const naviga1 = useNavigate()
      const Lfilm = () => naviga1("/Login")
     return(
        <>
        <div className='banner'>
            <img className='img' src="/3.ico" alt="Icon"/>
            <h2>la maison jungle</h2>
        </div> 
        <div className='searbtn'>
        <input type="text" name="search" id="search" onChange={(e)=> setSearch(e.target.value)} value={search} placeholder={Reivow?"search by star ⭐":"search🔍"} />
        <button onClick={() => setReivow(!Reivow)}>Reivow</button>
       
        <span className="open"onClick={() => setdivOpen(!divOpen)}>&#9776;</span>
        
        </div>
        <div className="mode" onClick={() => setDarkMode(!darkMode)}
          style={{cursor:"pointer",marginTop:"-24px"}}>
          <img src={darkMode ?moonImg:sunImg}/>
        </div>
        
         
   
       <div style={{ position:"absolute",top:"22px",left:"200px",margin:"0 0 0 40px"}}>
        <img onClick={Lfilm} 
        style={{width:"40px",height:"40px"}}
        src="user.svg" alt=""/>
      
        </div>
        <div>
         
        </div>
        </>
    )
}

export default Bnner
 