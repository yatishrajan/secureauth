import { useLocation } from "react-router-dom";
const Home=()=>{
    const location=useLocation();
    const data=location.state || {}
    return(
        <div style={{
        width: "100%",
        height: "100vh", // use viewport height
        display: "flex",
        justifyContent: "center", // horizontal center
        alignItems: "center",     // vertical center
        backgroundColor: "#f9f9f9" // optional for visibility
      }}>
         <h1 style={{ color: "red" }}>Successful {data.siorsu}</h1>
        </div>
    )

}
export default Home;