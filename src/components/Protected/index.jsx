
import { onAuthStateChanged } from "firebase/auth";
 import {  Outlet, Navigate } from "react-router-dom";
import { auth } from "../../firebase";
import { useEffect, useState  } from "react";
import Loader from "../Loader";



const Protected = () => {
  
    // kullanıcının oturum statini kur
    const [user, setUser] = useState(undefined);

    // kullanıcın oturum versine abone ol

    useEffect(() =>{
     return onAuthStateChanged(auth,(user)=> setUser(user));
    }, []);

// kullanıcı verisi yükleniyorsa loader bas
    if(user === undefined) return <Loader />;

    //kullanıcı oturumu kapalıysa login sayfasına yönlendir
    // Navigate: sayfa yükleme anında yapılan yönlendirmelerde kullanılır
    if (user === null) return <Navigate to = "/login" replace />;

    //alt routenin elementini ekrana bas
  return <Outlet context={user} />;
    
  
};

export default Protected;
