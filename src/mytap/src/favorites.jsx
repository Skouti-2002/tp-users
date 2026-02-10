// import './favorites.css'
import './watchlog.css'
function Favorites(){
    const favor = JSON.parse(localStorage.getItem("favori")) || []

    return(
        <>
        <div className="watch">
            {favor?.map((e,i)=>
            <div className="onewatch" key={i}> 
            <img src={e.image} />
            <p>{e.title}</p>
            </div>
           )}
        </div>
        </>
    )
}
export default Favorites