
function Uesr({sevdiduser,loading}){
   return(
    <>
        
        {loading ?(
        <p>loading...</p>
        ):sevdiduser?(
            <div>
            <h3>id: {sevdiduser.id} </h3>
            <h3>name: {sevdiduser.name} </h3>
            <h3>username: {sevdiduser.username} </h3>
            <h3>email:{sevdiduser.email} </h3>
            <h3>address:{sevdiduser.address.city} </h3>
            <h3>geoLng:{sevdiduser.address.geo.lng} </h3>
            <h3>phone: {sevdiduser.phone}</h3>
            <h3>company: {sevdiduser.company.name}</h3>
            </div>
    
        ):(
        <p>not found</p>)}
    
    </>
   )
}
export default Uesr