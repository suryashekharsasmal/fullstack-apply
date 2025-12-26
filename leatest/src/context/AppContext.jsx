// // import { createContext } from "react";

// //  export const AppContext = createContext();

// //  const AppContextProvider =(props)=>{
// //     const backendUrl =import.meta.env.VITE_BACKEND_URL;
 

// //  const contextValue ={
// //      backendUrl
// //  }

// //  return(
// //     <AppContext.Provider value={contextValue}>
// //         {props.children}
// //     </AppContext.Provider>
// //  )

// //  }
// //  export default AppContextProvider;

// import { createContext, useState } from "react";
// import axios from "axios";
// import { useAuth } from "@clerk/clerk-react";
// import toast from "react-hot-toast";

// export const AppContext = createContext();

// const AppContextProvider = (props) => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   const [credit, setCredit] = useState(0);
//   const { getToken } = useAuth();

//   // ===============================
//   // LOAD USER CREDITS
//   // ===============================
//   const loadUserCredits = async () => {
//     try {
//       const token = await getToken();

//       const response = await axios.get(
//         `${backendUrl}/users/credits`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (response.data.success) {
//         setCredit(response.data.data.credits);
//       } else {
//         toast.error(response.data.data);
//       }
//     } catch (error) {
//       toast.error("Error loading credits.");
//     }
//   };

//   const contextValue = {
//     backendUrl,
//     credit,
//     setCredit,
//     loadUserCredits,
//   };

//   return (
//     <AppContext.Provider value={contextValue}>
//       {props.children}
//     </AppContext.Provider>
//   );
// };

// // export default AppContextProvider;

// import { createContext, useState } from "react";
// import axios from "axios";
// import { useAuth, useClerk, useUser } from "@clerk/clerk-react";
// import { toast } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";


// export const AppContext = createContext();


// const AppContextProvider = ({ children }) => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const { getToken } = useAuth();

//   const [credit, setCredit] = useState(0);
//   const[image, setImage]=useState(false);
//   const[resultImage, setResultImage]=useState(false);
//   const{isSignedIn}=useUser();
//   const {openSignIn}=useClerk();
//   const navigate = useNavigate();
//   const loadUserCredits = async () => {
//     try {
//       const token = await getToken();
//       const res = await axios.get(
//         `${backendUrl}/api/users/credits`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (res.data.success) {
//         setCredit(res.data.data.credits);
//       } else {
//         toast.error(res.data.data);
//       }
//     } catch (err) {
//       toast.error("Error loading credits.");
//     }
//   };
//     const removeBg=async(selectedImage)=>{
//       try{
//         if(!isSignedIn){
//           return openSignIn();
//         }
//         setImage(selectedImage);
//         setResultImage(false);
//         navigate("/result");
       



//         const token=await getToken();
        
//         const formData=new FormData();
//         selectedImage && formData.append("file", selectedImage);

//         const {data:base64Image}= await axios.post(backendUrl+"/api/images/remove-background", formData,{headers:{Authorization:`Bearer ${token}`}});
//         setResultImage(`data:image/png;base64,${base64Image}`);

//         setCredit(credit-1);
//         // setCredit(prev => prev - 1);
// //         const res = await axios.post(
// //   `${backendUrl}/api/images/remove-background`,
// //   formData,
// //   {
// //     headers: {
// //       Authorization: `Bearer ${token}`,
// //       "Content-Type": "multipart/form-data",
// //     },
// //   }
// // );

// // const base64Image = res.data.data.image;

// // setResultImage(`data:image/png;base64,${base64Image}`);
// // setCredit(res.data.data.creditBalance);




//       }
//       catch(error){
//          toast.error("erroe removing backgroud");
//       }
//     }

//   return (
//     <AppContext.Provider
//       value={{
//         backendUrl,
//         credit,
//         setCredit,
//         image,
//         setImage,
//         resultImage,
//         setResultImage,
//         loadUserCredits,
//         removeBg,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };

// export default AppContextProvider;

// import { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth, useUser } from "@clerk/clerk-react";

// export const AppContext = createContext();

// const backendUrl = "http://localhost:8080";

// export const AppContextProvider = ({ children }) => {
//   const { getToken, isSignedIn } = useAuth();
//   const { user } = useUser();

//   const [credits, setCredits] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // ===============================
//   // FETCH USER CREDITS
//   // ===============================
//   const fetchCredits = async () => {
//     try {
//       if (!isSignedIn) return;

//       const token = await getToken();

//       const res = await axios.get(
//         `${backendUrl}/api/users/credits`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (res.data.success) {
//         setCredits(res.data.data.credits);
//       }
//     } catch (error) {
//       console.error("Credits fetch error:", error);
//     }
//   };

//   // ===============================
//   // REMOVE BACKGROUND
//   // ===============================
//   const removeBackground = async (file) => {
//     try {
//       setLoading(true);

//       const token = await getToken();

//       const formData = new FormData();
//       formData.append("file", file);

//       const res = await axios.post(
//         `${backendUrl}/api/images/remove-background`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (res.data.success) {
//         setCredits(res.data.data.creditBalance);
//         return res.data.data.image;
//       }
//     } catch (error) {
//       console.error("Remove BG error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ===============================
//   // AUTO FETCH ON LOGIN
//   // ===============================
//   useEffect(() => {
//     if (isSignedIn) {
//       fetchCredits();
//     }
//   }, [isSignedIn]);

//   return (
//     <AppContext.Provider
//       value={{
//         credits,
//         loading,
//         fetchCredits,
//         removeBackground,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };
// export default AppContextProvider;


// import { createContext, useState } from "react";
// import axios from "axios";
// import { useAuth } from "@clerk/clerk-react";

// export const AppContext = createContext();

// const AppContextProvider = ({ children }) => {
//   const { getToken } = useAuth();

//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const [credits, setCredits] = useState(0);

//   const loadUserCredits = async () => {
//     try {
//       const token = await getToken();

//       const res = await axios.get(
//         `${backendUrl}/api/users/credits`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setCredits(res.data.credits);
//     } catch (err) {
//       console.error("Credits fetch error:", err);
//     }
//   };

//   return (
//     <AppContext.Provider
//       value={{
//         backendUrl,
//         credits,
//         loadUserCredits,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };

// export default AppContextProvider;
import { createContext, useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

// 1. Create context
export const AppContext = createContext();

// 2. Provider component
const AppContextProvider = ({ children }) => {
  const { getToken } = useAuth(); // Clerk auth
  const backendUrl = import.meta.env.VITE_BACKEND_URL; // backend base URL
  const [credits, setCredits] = useState(0); // store user credits

  // 3. Function to fetch user credits
  const loadUserCredits = async () => {
    try {
      const token = await getToken(); // get JWT token from Clerk

      const res = await axios.get(`${backendUrl}/api/users/credits`, {
        headers: {
          Authorization: `Bearer ${token}`, // send token in Authorization header
        },
      });

      setCredits(res.data.credits); // update state
      console.log("User credits:", res.data.credits);
    } catch (err) {
      console.error("Credits fetch error:", err);
    }
  };

  // 4. Provide context values
  return (
    <AppContext.Provider value={{ backendUrl, credits, loadUserCredits }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
