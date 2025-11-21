import { Link } from "react-router-dom";

export default function Navbar(){
    return(

        <>
        <div style={{width:"100%", background:"blue", display:"flex", justifyContent:"center",alignItems:"center",height:"70px"}}>
            <Link to="/students" style={{textDecoration:"none", color:"white"}} >
            students
            </Link>

        </div>
        </>
    )
}