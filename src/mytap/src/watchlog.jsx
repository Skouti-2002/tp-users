import "./watchlog.css"
function Watchlog(){
    const imagetitle = JSON.parse(localStorage.getItem("imti")) || []
    
    return(
        <>
        <div className="watch">
            {imagetitle?.map((e,i)=>
            <div className="onewatch" key={i}> 
            <img src={e.image} />
            <p>{e.title}</p>
            </div>
           )}
        </div>
        </>
    )
}
export default Watchlog