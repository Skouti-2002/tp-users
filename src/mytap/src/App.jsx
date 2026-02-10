
import { useEffect,useState } from 'react' 
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Bnner from './Bnner.jsx'
import Cart from './Cart.jsx'
import Categories from './Categories.jsx'
import PlanItem from './PlanItem.jsx'
// import Shopp from './ShoppingList.jsx'
// import CareScale from './CareScale.jsx'
// import Footer from './Footer.jsx'
import Login from './Login.jsx'
import Film from './Film.jsx'
import SignUp from './SignUp.jsx'
import Profile from './profile.jsx'
// const api = 'api.json'
import NextPage from './NextPage.jsx'
import Footer from './Footer.jsx'
const next = 'next.svg'
const prev = 'prev.svg'
        // const getMovies = async () => {
      // const respons = await fetch(`https://jsonfakery.com/movies/paginated?page=${cont}`)

    //  const respons = await fetch(api)
    //   const data = await respons.json()
    //   console.log(data.data.map((e) => e.casts.map((a)=>a.name)))
function List({setMoves,cont,setLoading}){
  //  const getMovies = async () => {
  //     const respons = await fetch("api.json")
  //     const data = await respons.json()
  //     const formation =data.data.map((e) =>
  //        e.casts.map((a)=>({name:a.original_name,profile_path:a.profile_path,character:a.character}

  //        )))
  //       setCaract(formation)
         
  //  }
  // getMovies()
useEffect(() =>{
   const cached = localStorage.getItem("page_" + cont);

   if (cached) {
      setMoves(JSON.parse(cached));
      setLoading(false)   
      return;
    }
    // const getMovies = async () => {
      // const respons = await fetch(`https://jsonfakery.com/movies/paginated?page=${cont}`)

     
    fetch(`https://jsonfakery.com/movies/paginated?page=${cont}`)
      .then(res => res.json())
      .then(data => {
      const liste = data.data.map((e)=>
      ({image:e.poster_path,title:e.original_title,original_language:e.original_language,
        vote_count:e.vote_count,overview:e.overview,release_date:e.release_date,
        backdrop_path:e.backdrop_path,categorie: "fleur",
        casts:e.casts.map((a) => ({name: a.original_name,profile_path: a.profile_path,
        character: a.character}))
       })
       )
      
      
      
      setMoves(liste)  
     
      localStorage.setItem("page_" + cont, JSON.stringify(liste));
    
      }) 
   
},[cont,])
}
 

export default  function App() {
  const [cont, setCont] = useState(1);

  function nextPage() {
    setCont((c) => c + 1);
 }

 function prevPage() {
  setCont((c) => (c > 1 ? c - 1 : 1));
 }
  const [moves, setMoves] = useState([]);  
  //  const [lis, setList] = useState([]);
   
  const [show,setShow] = useState(false)
  const [hed,setHed] =useState(true)
  const [divOpen,setdivOpen ]= useState(false)
  const [ajouter,setAjouter]= useState([])
  const [cat,setCat] = useState("")
  const [cat2,set2Cat] = useState("")
  const [darkMode, setDarkMode] = useState(false);
  const [Reivow, setReivow] = useState(false)
  const [search,setSearch ]= useState("")
  const htladd = (ie) => {setAjouter((e) => [...e,ie])}
// const [allMovies, setAllMovies] = useState([]); // كل الأفلام من 500 صفحة
const [loading, setLoading] = useState(true);
const [svd,setSvd] = useState([])
const [cliksev,setCliksev] = useState(false)
const onsvd = () => {
  const saved = JSON.parse(localStorage.getItem("ved")) || []
  setSvd(saved)
}


// useEffect(() => {
//   async function loadAllMovies() {
//     let all = [];

//     // جلب 500 صفحة
//     for (let i = 1; i <= 10; i++) {
//       const res = await fetch(`https://jsonfakery.com/movies/paginated?page=${i}`);
//       const json = await res.json();
      
//       // تحويل الداتا
//       const listPage = json.data.map(e => ({
//         image: e.poster_path,
//         title: e.original_title,
//         original_language: e.original_language,
//         vote_count: e.vote_count,
//         overview: e.overview,
//         release_date: e.release_date,
//         backdrop_path: e.backdrop_path,
//         categorie: "fleur",
//         casts: e.casts.map(a => ({
//           name: a.original_name,
//           profile_path: a.profile_path,
//           character: a.character
//         }))
//       }));

//       all = [...all, ...listPage];
    
//     }

//     // تخزين الجميع فـ state
//    setAllMovies(all)

//      setLoading(false)
//   }

//   loadAllMovies();
// }, []);

// const [globlsearch, setGlobSearch] = useState([]);

// useEffect(() => {
//   if(!loading){
//   const result = allMovies.filter(e =>
//     e.title.toLowerCase().includes(search.toLowerCase()) &&
//     (cat === "" || e.categorie.toLowerCase() === cat.toLowerCase())
//   );
//   setGlobSearch(result);
 
// }
// }, [search,loading, cat,allMovies]);
  
  // const globlsearch = lis.filter((e) =>e.title.toLowerCase().includes(search.toLowerCase())&&
  // (cat ==="" || e.categorie.toLowerCase() === cat.toLowerCase()))
  

  const htmsearch = moves.filter((e) =>e.title.toLowerCase().includes(search.toLowerCase())&&
  (cat ==="" || e.categorie.toLowerCase() === cat.toLowerCase()))
  useEffect(() => {
    document.body.style.background = darkMode ? "#555454ff" : "#d6d2d2ff";
    document.body.style.transition = "0.5s";
  }, [darkMode]); 
  //  const displayList = loading 
  //   ? [] 
  //   : (search ? globlsearch : allMovies );

return(
    <div className='imapp'>
  <Routes>
    <Route path='/profile' element={<Profile  svd={svd} cliksev={cliksev}
             setCliksev={setCliksev} 
             onsvd={onsvd}
             setSvd={setSvd}
              />}/>
    <Route path='/SuignUp' element ={<SignUp/>}/>
    <Route path='/Film' element ={<Film/>}/>
    <Route path="/Login" element={<Login hed={hed}  setHed={setHed}
                                            show={show} setShow={setShow}
       /> }/> 
    <Route path="/" element={
          <>
            <Bnner search={search}
             Reivow={Reivow} 
             setReivow={setReivow}
             setSearch={setSearch}
             divOpen={divOpen}
             setdivOpen={setdivOpen}
             darkMode={darkMode}
             setDarkMode={setDarkMode}
             show={show}
             setShow={setShow}
            //  svd={svd}
            //  setSvd={setSvd}
            // cliksev={cliksev}
            // setCliksev={setCliksev}
            // onsvd={onsvd}
                 
      />
      <Cart ajouter={ajouter}
            setAjouter={setAjouter}
            divOpen={divOpen}
            setdivOpen={setdivOpen}
      />
      <Categories set2Cat={set2Cat}
              cat2={cat2}
              setCat={setCat}
              
      />
      <PlanItem Reivow={Reivow}
              // htmsearch={displayList}
              htmsearch={htmsearch}
              htladd={htladd} 
              loading={loading}
              setSvd={setSvd}
              onsvd={onsvd}
              
            
              
              
      />
      
      <NextPage  next={next} prev={prev} 
                 nextPage={nextPage}
                 prevPage={prevPage} cont={cont}/>
      <List setMoves={setMoves} 
            setLoading={setLoading}
          cont={cont}/>
           <Footer/>
      </>
     
    } />

 </Routes>
</div>
)}
 
App