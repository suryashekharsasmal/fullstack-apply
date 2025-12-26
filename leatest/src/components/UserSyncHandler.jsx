


// import { useAuth, useUser } from "@clerk/clerk-react";
// import { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
//  import  {AppContext}  from "../context/AppContext";



// const UserSyncHandler = () => {
//   const { isLoaded, isSignedIn, getToken } = useAuth();
//   const { user } = useUser();
//   const { backendUrl, loadUserCredits } = useContext(AppContext);

//   const [synced, setSynced] = useState(false);

//   useEffect(() => {
//     const saveUser = async () => {
//       if (!isLoaded || !isSignedIn || !user || synced) return;

//       try {
//         const token = await getToken();

//         const userData = {
//           clerkId: user.id,
//           email: user.primaryEmailAddress?.emailAddress,
//           firstName: user.firstName,
//           lastName: user.lastName,
//           photoUrl: user.imageUrl,
//             credits: 5
//         };
//          console.log("👉 BACKEND:", backendUrl);
//         const response = await axios.post(
//           `${backendUrl}/api/users`,
//           userData,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.data?.success === true) {
//           toast.success("User successfully created!");
//           setSynced(true);
//           await  loadUserCredits();
//         } else {
//           toast.error("Unable to create account. Please try again");
//         }
//       } catch (error) {
//         // console.error("User sync failed", error);
//         toast.error("Unable to create account. Please try again");
//       }
//     };

//     saveUser();
//   }, [isLoaded, isSignedIn, user, getToken, backendUrl, synced]);

//   return null;
// };

// export default UserSyncHandler;


// import { useAuth, useUser } from "@clerk/clerk-react";
// import { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { AppContext } from "../context/AppContext";

// const UserSyncHandler = () => {
//   const { isLoaded, isSignedIn, getToken } = useAuth();
//   const { user } = useUser();
//   const { backendUrl, fetchCredits } = useContext(AppContext);

//   const [synced, setSynced] = useState(false);

//   useEffect(() => {
//     const saveUser = async () => {
//       if (!isLoaded || !isSignedIn || !user || synced) return;

//       try {
//         const token = await getToken();
//         if (!token) return;

//         const userData = {
//           clerkId: user.id,
//           email: user.primaryEmailAddress?.emailAddress,
//           firstName: user.firstName,
//           lastName: user.lastName,
//           photoUrl: user.imageUrl,
//           credits: 5,
//         };

//         console.log("👉 BACKEND:", backendUrl);
//         console.log("👉 TOKEN:", token);

//         const response = await axios.post(
//           `${backendUrl}/api/users`,
//           userData,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.data?.success) {
//           toast.success("User successfully created!");
//           setSynced(true);
//           await fetchCredits();
//         } else {
//           toast.error("Unable to create account");
//         }
//       } catch (error) {
//         console.error("User sync failed:", error);
//         toast.error("Unable to create account");
//       }
//     };

//     saveUser();
//   }, [isLoaded, isSignedIn, user, synced, backendUrl, getToken, fetchCredits]);

//   return null;
// };

// export default UserSyncHandler;


import { useAuth, useUser } from "@clerk/clerk-react";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { AppContext } from "../context/AppContext";

const UserSyncHandler = () => {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const { backendUrl, loadUserCredits } = useContext(AppContext);

  const [synced, setSynced] = useState(false);

  useEffect(() => {
    const saveUser = async () => {
      if (!isLoaded || !isSignedIn || !user || synced) return;

      try {
        const token = await getToken();

        const userData = {
          clerkId: user.id,
          email: user.primaryEmailAddress?.emailAddress,
          firstName: user.firstName,
          lastName: user.lastName,
          photoUrl: user.imageUrl,
          credits: 5,
        };

        console.log("👉 BACKEND:", backendUrl);

        const res = await axios.post(
          `${backendUrl}/api/users`,
          userData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (res.data?.success === true) {
          setSynced(true);
          toast.success("User created");

          setTimeout(() => {
            loadUserCredits();
          }, 500);
        } else {
          toast.error("Unable to create account");
        }
      } catch (err) {
        console.error("User sync failed:", err);
        toast.error("Unable to create account");
      }
    };

    saveUser();
  }, [isLoaded, isSignedIn, user, synced]);

  return null;
};

export default UserSyncHandler;
