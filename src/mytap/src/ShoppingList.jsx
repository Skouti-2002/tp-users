import { useState } from 'react'
import CareScale from './CareScale'
import { useNavigate } from 'react-router-dom'
 
function Shopp({ image, title, prix,vote_count,
  original_language,overview,release_date,backdrop_path,casts, onAdd,dlike,
              setSvd,onsvd}) {
   


   const naviga = useNavigate()
      const Pfilm = () =>
          naviga("/Film",{state:{image,title,original_language,
                overview ,
                release_date, 
                backdrop_path,
                casts}})
               
  const savedStars = JSON.parse(localStorage.getItem('stars')) || {} 
  const initialStars = savedStars[title] || Array(5).fill(false)
  const [vat, setVat] = useState(initialStars)
  const toggleItem = (index) => {
  const newItems = [...vat];
    newItems[index] = !newItems[index];
    setVat(newItems);
  const updatedStars = { ...savedStars, [title]: newItems }
  localStorage.setItem('stars', JSON.stringify(updatedStars))
  
  const favofites = vat.slice(0,2).some(e => e === true );
  if(favofites){
    const listfavorites = JSON.parse(localStorage.getItem("favori")) || []
    const newlist = listfavorites.some((e)=> e.title === title)
    if(!newlist){
    const updatelist = [...listfavorites,{image,title}]
    localStorage.setItem("favori",JSON.stringify(updatelist))
}
  }
  } 
  
  return (
    <div className='oneplan'>
      <div>
        <img onClick={Pfilm} src={image} alt={title} />
        <div style={{ margin: "5px",height:"55px",textAlign:"center" }}>
          <p>{title} </p>
        </div>
         
        <div className='starPR'>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <img style={{width:"20px",height:"20px"}} src="show.svg"/>
              <p>{vote_count}</p>  
          </div>
        
          <div style={{ display: "flex", gap: "5px" }}>
            {vat.map((e, i) => (
              <p
                key={i}
                onClick={() => toggleItem(i)}
                style={{ cursor: "pointer", color:e? "gold" : "white" }}>★</p>
            ))}
          </div>
        </div>

        <CareScale
          onAdd={onAdd}
          title={title}
          prix={prix}
          image={image}
          setSvd={setSvd}
          onsvd={onsvd}
         dlike={dlike}
          
           
          

        />
      </div>
    </div>
  )
}

export default Shopp
