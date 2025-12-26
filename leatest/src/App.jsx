

// // import { Home } from "lucide-react";
// import  Home from "./pages/Home.jsx";  
// import Manubar from "./components/Manubar.jsx";
// import Footer from "./components/Footer.jsx";

// const App = () => {
//   return (
//     <div>
//       {/* <img src="/logo.png" alt="logo" /> */}
//       <Manubar />
//       <Home/>
//       <Footer/>
//     </div>
//   );
// };

// export default App;

// // export default App;


// import Manubar from "./components/Manubar.jsx";
// import Home from "./pages/Home.jsx";
// import Footer from "./components/Footer.jsx";
// import { Routes, Route } from "react-router-dom";
// import {Toaster} from 'react-hot-toast';
// import UserSyncHandler from "./components/UserSyncHandler.jsx";
// import { RedirectToSignIn, SignedIn, SignedOut } from "@clerk/clerk-react";
// import Result  from "./pages/Result.jsx";

// const App = () => {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <UserSyncHandler/>
//       <Manubar />
//         <Toaster/>
      
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/result" element={
//             <>
//             <SignedIn>
//               <Result />
//               </SignedIn>
//               <SignedOut>
//                 <RedirectToSignIn/>
//                 </SignedOut>
//                 </>
          
//           }
//           />
//         </Routes>
      

//       <Footer />
//     </div>
//   );
// };

// export default App;

// src/App.jsx

import Manubar from "./components/Manubar.jsx";
import Home from "./pages/Home.jsx";
import Footer from "./components/Footer.jsx";
import Result from "./pages/Result.jsx";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import UserSyncHandler from "./components/UserSyncHandler.jsx";
import { RedirectToSignIn, SignedIn, SignedOut } from "@clerk/clerk-react";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <UserSyncHandler />
      <Manubar />
      <Toaster />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/result"
          element={
            <>
              <SignedIn>
                <Result />
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
