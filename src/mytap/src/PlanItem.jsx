import Shopp from "./ShoppingList.jsx"
// import { useEffect } from "react";
function PlanItem({htmsearch,Reivow,htladd,loading,dlike,
              setSvd,onsvd}){
//      useEffect(() => {
//     const revealElements = () => {
//       const elements = document.querySelectorAll(".reveal");
//       elements.forEach((el) => {
//         const rect = el.getBoundingClientRect();
//         if (rect.top < window.innerHeight - 50) {
//           el.classList.add("active");
//         }
//       });
//     };
//     window.addEventListener("scroll", revealElements);


//     revealElements();

//     return () => window.removeEventListener("scroll", revealElements);
//   }, []);
    return (
        <>
        <div className='plantltem reveal'>
       {loading ?(
        <p className="loading">
            <span>.</span>
            <span>.</span>
            <span>.</span>
        </p>
        ):htmsearch.length >0?(
            !Reivow &&
            htmsearch.map((e,index) =>(
                <Shopp key = {index} 
                image = {e.image }
                title = {e.title}
                vote_count={e.vote_count}
                star ={e.star}
                original_language={e.original_language}
                overview={e.overview}
                release_date={e.release_date}
                backdrop_path={e.backdrop_path}
                onAdd ={htladd}
                htmsearch={htmsearch}
                casts={e.casts}
                 setSvd={setSvd} 
                 onsvd={onsvd}
                 dlike={dlike}
            
                
                 
                />    
        ))):(
            <h3 style={{color:"gray", transform:"translateY(160px)"}} >No results found !</h3> 
        )}
         </div>
        </>
    )
}
export default PlanItem 