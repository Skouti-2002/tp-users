function AfichierDlait({oneuser}){
    return(
        <>
        {oneuser?.map((e,i)=>
        <div key={i}>
            <h3>id :{e.id}</h3>
            <h3>email :{e.email}</h3>
            <h3>address :{e.address.city}</h3>
            <h3>phone :{e.phone}</h3>
            <h3>website :{e.website}</h3>
        </div>)}
        </>
    )
}
export default AfichierDlait;