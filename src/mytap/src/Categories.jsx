function Categories({cat2,set2Cat,setCat}){
    return (
        <>
        <div className='select'>
            <select name="cat" value={cat2}  onChange={(e) => set2Cat(e.target.value)}>
            <option value="">all</option>
            <option value="fleur">Fleur</option>
            <option value="plante">Plante</option>
            <option value="fruit">Fruit</option>
            </select>
           <button onClick={()=> setCat(cat2)} >Rersult</button>
       </div>
       
        </>
    )
}
export default Categories