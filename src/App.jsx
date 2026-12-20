import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Chat from "./pages/Chat";
import Room from "./pages/Room";
import Protected from "./components/Protected";




const App = () => {
  return <BrowserRouter>
  <Routes>
    <Route path="/login" element ={<Login />} />

 <Route element={<Protected />}>
          <Route path="/" element={<Room />} />
          <Route path="/chat/:room" element={<Chat />} />
        </Route>
      </Routes>
    </BrowserRouter>
    
  
}

export default App;
