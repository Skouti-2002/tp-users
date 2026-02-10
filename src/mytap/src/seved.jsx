import "./seved.css"
function Seved({svd,cliksev,setSvd,setDlike,dlike}){
       
      const hlmdelete =(title)=>{
        const saved = JSON.parse(localStorage.getItem("ved")) || [];
        const newList = saved.filter((e) => e.title !== title);
        localStorage.setItem("ved", JSON.stringify(newList));
        setSvd(newList);}
        console.log(svd)
    return(
    <>
    {cliksev && <div className="cartsevd"> 
        {svd?.map((e,i)=>
        <><div className="one" key={i}>
            <img src={e.image}/>
            <p>{e.title}</p>
            <button className="del" onClick={()=> {hlmdelete(e.title);setDlike(dlike)}}>delet</button> 
          </div>
        </>
        )}
    </div>}
    </>
    )
}
export default Seved