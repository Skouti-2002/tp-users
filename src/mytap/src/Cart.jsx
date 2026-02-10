function Cart({setdivOpen,divOpen,ajouter,setAjouter}){
    return(
        <>
        {divOpen &&(
        <div className='cart1'> 
          <h1>Panier 🛒</h1>
         <div className="cart2">
           
          
           {ajouter.length > 0 ?( 
            <>
            
              {ajouter.map((e, i) => (
              <>
               <div style={{marginLeft:"70px",display:"flex",justifyContent:"space-aroun",gap:"40px",marginTop:"20px"}} >
                  <img style={{width:"100px",height:"100px"}} src={e.image} alt={e.title} />
                  <p key={i} style={{marginTop:"20px",width:"150px"}}>{e.title}</p>
                  <button style={{backgroundColor:"gray",cursor:"pointer",height:"30px",width:"50px",border:"none",marginTop:"10px",borderRadius:"10px"}} 
                  onClick={() =>setAjouter(ajouter.filter((item, index) => index !== i))} >delet</button>
               </div></>
            ))}
            </>
            ):(
            <h2>Panier vide 😕</h2>
            )}  
          </div> 
           <h1>Total:{ajouter.reduce((sum, a)=> sum +parseFloat(a.prix),0).toFixed(2)} €</h1>
          <button style={{marginRight:"20px",width:"60px",cursor:"pointer",height:"30px",border:"none",
            borderRadius:"10px"
          }} onClick={()=> setAjouter([])}>vider</button> 

        <p className='button'onClick={() => setdivOpen(false)}>x</p>
      </div>
      )}
    </>
    )
}
export default Cart