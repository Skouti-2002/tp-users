// import {useLocation} from "react-router-dom"
import Uesr from "./user"
function Home({sevdiduser,onloguot,loading}){
    // const {state} = useLocation()
    // const {virefyusername} = state ||{}
    console.log(sevdiduser)
    return(
        <>
        <h3>home</h3>
        <h4>bonjour user {sevdiduser.username}</h4>
       <Uesr sevdiduser={sevdiduser} loading={loading}/>
        <button onClick={onloguot} >log out</button>
        </>
    )
}
export default Home