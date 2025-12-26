


// import { useContext, useState } from "react";
// import { Menu, X } from "lucide-react";
// import { Link } from "react-router-dom";
// import { assets } from "../assets/assets";
// import {
//   SignedOut,
//   SignedIn,
//   UserButton,
//   useClerk,
//   useUser,
 
// } from "@clerk/clerk-react";
// import { AppContext } from "../context/AppContext";

// const Manubar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { openSignIn, openSignUp } = useClerk();
//   const { user } = useUser();
//   // const {getToken}=useAuth();
//   const{ credit}=useContext(AppContext);

//   const openRegister = () => {
//     setMenuOpen(false);
//     openSignUp({});
//   };

//   const openLogin = () => {
//     setMenuOpen(false);
//     openSignIn({});
//   };


//   return (
//     <nav className="sticky top-0 z-50 bg-white border-b">
//       <div className="flex justify-between items-center px-5 py-3 max-w-7xl mx-auto">
        
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-2">
//           <img src={assets.logo} alt="logo" className="h-8 w-8" />
//           <span className="font-semibold text-lg">remove.bg</span>
//         </Link>

//         {/* Desktop */}
//         <div className="hidden md:flex items-center gap-4">
//           <SignedOut>
//             <button
//               onClick={openLogin}
//               className="text-gray-600 hover:text-indigo-600 font-medium"
//             >
//               Login
//             </button>
//             <button
//               onClick={openRegister}
//               className="px-4 py-2 text-sm font-medium rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
//             >
//               Sign up
//             </button>
//           </SignedOut>

//           <SignedIn>
//             <div className="flex items-center gap-3">
              
//               {/* Credits */}
//               <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-full hover:bg-indigo-100 transition">
//                 <img src={assets.dollar} alt="credits" className="h-4 w-4" />
//                 <span>0</span>
//               </button>
             
//               {/* Greeting */}
//               <p className="text-sm text-gray-600 hidden sm:block">
//                 Hi, <span className="font-medium">{user?.firstName}</span>
//               </p>


//               <UserButton />
//             </div>
//           </SignedIn>
//         </div>

//         {/* Mobile toggle */}
//         <button
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="md:hidden text-gray-700"
//         >
//           {menuOpen ? <X size={26} /> : <Menu size={26} />}
//         </button>
//       </div>

//       {/* Mobile menu */}
//       {menuOpen && (
//         <div className="md:hidden border-t bg-white px-5 py-4 space-y-3">
//           <SignedOut>
//             <button
//               onClick={openLogin}
//               className="block w-full text-left text-gray-700 font-medium"
//             >
//               Login
//             </button>
//             <button
//               onClick={openRegister}
//               className="block w-full px-4 py-2 rounded-full bg-indigo-600 text-white font-medium"
//             >
//               Sign up
//             </button>
//           </SignedOut>

//           <SignedIn>
//             <div className="flex items-center justify-between">
//               <span className="text-sm text-gray-600">
//                 Credits: <span className="font-medium">0</span>
//               </span>
//               <UserButton />
//             </div>
//           </SignedIn>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Manubar;

import { useContext, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import {
  SignedOut,
  SignedIn,
  UserButton,
  useClerk,
  useUser,
} from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext";

const Manubar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openSignIn, openSignUp } = useClerk();
  const { user, isSignedIn } = useUser();

  const { credit, loadUserCredits } = useContext(AppContext);

  // ==========================
  // LOAD CREDITS AFTER LOGIN
  // ==========================
  useEffect(() => {
    if (isSignedIn) {
      loadUserCredits();
    }
  }, [isSignedIn]);

  const openRegister = () => {
    setMenuOpen(false);
    openSignUp({});
  };

  const openLogin = () => {
    setMenuOpen(false);
    openSignIn({});
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="flex justify-between items-center px-5 py-3 max-w-7xl mx-auto">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.logo} alt="logo" className="h-8 w-8" />
          <span className="font-semibold text-lg">remove.bg</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <SignedOut>
            <button
              onClick={openLogin}
              className="text-gray-600 hover:text-indigo-600 font-medium"
            >
              Login
            </button>
            <button
              onClick={openRegister}
              className="px-4 py-2 text-sm font-medium rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Sign up
            </button>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center gap-3">

              {/* Credits */}
              <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-full hover:bg-indigo-100 transition">
                <img src={assets.dollar} alt="credits" className="h-4 w-4" />
                <span>{credit}</span>
              </button>

              {/* Greeting */}
              <p className="text-sm text-gray-600 hidden sm:block">
                Hi, <span className="font-medium">{user?.firstName}</span>
              </p>

              <UserButton />
            </div>
          </SignedIn>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t bg-white px-5 py-4 space-y-3">
          <SignedOut>
            <button
              onClick={openLogin}
              className="block w-full text-left text-gray-700 font-medium"
            >
              Login
            </button>
            <button
              onClick={openRegister}
              className="block w-full px-4 py-2 rounded-full bg-indigo-600 text-white font-medium"
            >
              Sign up
            </button>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Credits: <span className="font-medium">{credit}</span>
              </span>
              <UserButton />
            </div>
          </SignedIn>
        </div>
      )}
    </nav>
  );
};

export default Manubar;
