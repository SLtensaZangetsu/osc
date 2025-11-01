import "./App.css";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Stats from "./pages/stats";
import Register from "./pages/Register"
import Login from "./pages/Login";
import SetupPlayer from "./pages/SetupPlayer";
import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import MainLayout from "./layouts/Mainlayout";
import SocialLinks from "./components/SocialLinks";
import Teams from "./pages/Teams";

function App(){
  return(
<BrowserRouter>
<div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{
          flex: 1,
          padding: '2rem',
          width: '100%',
          marginLeft: '60px', // only initial sidebar width
        }}>
<Routes>
  {/*public routes*/}
     {/* <Route path="/" element={<h2 style={{ textAlign: 'center', marginTop: '100px' }}>🎮 Welcome to OCS Platform</h2>} />*/}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

{/*Layout routes (sidebar+nested pages) */}
      <Route path="/" element={<MainLayout/>}/>
      <Route index element={<h2 style={{ textAlign: 'center', marginTop: '100px' }}>🎮 Welcome to OCS Platform</h2>} />
      <Route path="stats" element={<Stats/>} /> {/**stats */}
      <Route path="setup-player" element={<SetupPlayer/>}/>
      <Route path="profile" element={<Profile/>}/>
      <Route path="social-links" element={<SocialLinks/>}/>
      <Route path="teams" element={<Teams/>}/>
</Routes>
</div>
</div>
 </BrowserRouter> 
  )
}

export default App;