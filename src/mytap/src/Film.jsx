import './Film.css'
import { useLocation } from "react-router-dom";
import { useEffect } from 'react';
import Watchlog from './watchlog';
function Film(){
    const url = "https://www.w3schools.com/html/mov_bbb.mp4"

   
    const { state } = useLocation();
    const { image,title,original_language,
                overview ,
                release_date,
                backdrop_path,casts} = state || {};
  
                  
    const downloadVideo = () => {
        if(!url) return alert("لا يوجد فيديو للتحميل");

        const a = document.createElement('a');
        a.href = url;          // رابط الفيديو
        a.download = `${title || 'video'}.mp4`; // اسم الملف
        a.click();
    }
      useEffect(() => {
    document.body.style.setProperty("--bg-image", `url(${backdrop_path})`);
     return () => {
      document.body.style.setProperty("--bg-image","")
    };
  }, [image]); 
  const onwatchlog = ()=>{
    const listwatch  = JSON.parse(localStorage.getItem('imti')) ||[]
    const newlist = listwatch.some((e)=> e.title === title)
       if(!newlist){
        const updatelistwatch = [...listwatch,{image,title}]
        localStorage.setItem("imti", JSON.stringify(updatelistwatch))
     }
   
  }  
    return(
        <>
        <div className='imfilm'>
         <div className="film">
            <img src={image} />
            <div className='formation'>
                <h1>{title}</h1>
                <h4>{overview}</h4>
                <h3>date: {release_date}</h3>
                <h3>language: {original_language}</h3>
            <div id="button">
                <button onClick={() => {downloadVideo();onwatchlog()}}>show and dawnlod</button>
            </div>
            </div>
          
             
         </div>
         <div className="format">
          {casts?.map((c,i) =>(
            <div key={i} className='oneform' data-name={c.name} onClick={() => {
                if(!title) return (<><h3>404 | Not Found</h3></>);
                window.open(`https://search.google.com/search?q=${encodeURIComponent(title + " " + c.name)}`, "_blank");}}>
              <img  
               src={c.profile_path} />
              <h3><p style={{color:"rgba(6, 33, 34, 1)"}}>character:</p>{c.character}</h3> 
            </div>
           ))} 
         </div>
         </div>
         </>
    )
}
export default Film
