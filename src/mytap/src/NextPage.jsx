import './nextpage.css'
function NextPage({prev,next,cont,nextPage,prevPage}){
    return(
        <>
         <div className="next">
            <img onClick={prevPage} src={prev}/>
             <h3>  {cont} </h3>
            <img  onClick={nextPage} src={next}/>
         </div>
        </>
    )
}
export default NextPage