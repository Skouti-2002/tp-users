import {useState } from "react"
const sevd = "sevd.svg"
const sevd2 = "sevd2.svg"
function CareScale({onAdd,prix,title,image,setSvd,onsvd}){  
  const savedLike = JSON.parse(localStorage.getItem('like')) || {}
  const inst = savedLike[title] ?? true 
  const [like, setLike] = useState(inst)
  
    const toggelsevd = () => {
    const saved = JSON.parse(localStorage.getItem("ved")) || [];

    let newList;
    
    if (like) {
     
      newList = [...saved, { image, title }];
    } else {
     
      newList = saved.filter((e) => e.title !== title);
    }
    
    setLike(!like);
    
    localStorage.setItem("ved", JSON.stringify(newList));
    setSvd(newList);
  };
  return(
      <> 
        <div className="btnlike"> 
            <img onClick={()=> { toggelsevd(), onsvd({toggelsevd})}} id="like"style={{cursor:"pointer"}} src={like?sevd:sevd2} />
            <button onClick={() => onAdd({image,title,prix})}>ajouter</button>
        </div> 
         
      </>
  )
}
export default CareScale  