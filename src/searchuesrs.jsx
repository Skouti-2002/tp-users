 function Searchusers({search,setsearch}){
       return(
        <>
          user id:
          <input type="number"  onChange={(e)=> setsearch(e.target.value)} value={search}/>
        </>
       )
}
export default Searchusers