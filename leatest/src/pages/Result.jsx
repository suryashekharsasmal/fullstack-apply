// // import { useContext } from "react";
// // import { AppContext } from "../context/AppContext";

import { useContext } from "react"
import { AppContext } from "../context/AppContext.jsx";
import { assets } from "../assets/assets";

// // const Result=()=>{
// //  const{image, resultImage}=useContext(AppContext)
// // }
// // export default Result;

// // src/components/Result.jsx
// import React, { useContext } from "react";
// import { AppContext } from "../context/AppContext.jsx";
// import { assets } from "../assets/assets.js";

// const Result = () => {
//   const {
//     image,
//     resultImage,
//     isProcessing,
//     resetImages,
//   } = useContext(AppContext);

//   return (
//     <div className="mx-4 my-3 lg:mx-44 mt-14 min-h-[75vh]">
//       {/* image container */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Left side */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Original</p>
//           <div className="rounded-md border border-gray-300 overflow-hidden">
//             <img
//               src={image || assets.people_org}
//               alt="Original"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//         {/* Right side */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Background Removed</p>
//           <div className="rounded-md border border-gray-300 bg-layer relative overflow-hidden min-h-[300px]">
//             {/* Processed image or placeholder */}
//             <img
//               src={resultImage || assets.people}
//               alt="Processed"
//               className="w-full h-full object-cover"
//             />

//             {/* Centered loader overlay while processing */}
//             {isProcessing && (
//               <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
//                 <div className="flex flex-col items-center gap-3">
//                   <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin" />
//                   <span className="text-indigo-700 font-medium">Processing…</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Buttons */}
//       {resultImage && (
//         <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
//           <button
//             onClick={resetImages}
//             className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition"
//           >
//             Try another image
//           </button>

//           <a
//             href={resultImage}
//             download
//             className="cursor-pointer py-3 px-6 text-center text-white bg-indigo-600 hover:bg-indigo-700 rounded-full font-semibold transition"
//           >
//             Download image
//           </a>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Result;
// src/pages/Result.jsx
// import React, { useContext } from "react";
// import { AppContext } from "../context/AppContext.jsx";
// import { assets } from "../assets/assets.js";

// const Result = () => {
//   const {
//     image,
//     resultImage,
//     isProcessing,
//     resetImages,
//   } = useContext(AppContext);

//   return (
//     <div className="mx-4 my-3 lg:mx-44 mt-14 min-h-[75vh]">
//       {/* Image comparison grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Original image */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Original</p>
//           <div className="rounded-md border border-gray-300 overflow-hidden">
//             <img
//               src={image || assets.people_org}
//               alt="Original"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//         {/* Background Removed image */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Background Removed</p>
//           <div className="rounded-md border border-gray-300 bg-layer relative overflow-hidden min-h-[300px]">
//             <img
//               src={resultImage || assets.people}
//               alt="Processed"
//               className="w-full h-full object-cover"
//             />

//             {/* Loader overlay */}
//             {isProcessing && (
//               <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
//                 <div className="flex flex-col items-center gap-3">
//                   <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin" />
//                   <span className="text-indigo-700 font-medium">Processing…</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Action buttons */}
//       {resultImage && (
//         <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
//           <button
//             onClick={resetImages}
//             className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition"
//           >
//             Try another image
//           </button>

//           <a
//             href={resultImage}
//             download
//             className="cursor-pointer py-3 px-6 text-center text-white bg-indigo-600 hover:bg-indigo-700 rounded-full font-semibold transition"
//           >
//             Download image
//           </a>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Result;

// // src/pages/Result.jsx
// import React, { useContext } from "react";
// import { AppContext } from "../context/AppContext.jsx";
// import { assets } from "../assets/assets.js";

// const Result = () => {
//   const {
//     image,
//     resultImage,
//     isProcessing,
//     resetImages,
//   } = useContext(AppContext);

//   return (
//     <div className="mx-4 my-3 lg:mx-44 mt-14 min-h-[75vh]">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Original */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Original</p>
//           <div className="rounded-md border border-gray-300 overflow-hidden">
//             <img
//               src={image || assets.people_org}
//               alt="Original"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//         {/* Background Removed */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Background Removed</p>
//           <div className="rounded-md border border-gray-300 bg-layer relative overflow-hidden min-h-[300px]">
//             <img
//               src={resultImage || assets.people}
//               alt="Processed"
//               className="w-full h-full object-cover"
//             />
//             {isProcessing && (
//               <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
//                 <div className="flex flex-col items-center gap-3">
//                   <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin" />
//                   <span className="text-indigo-700 font-medium">Processing…</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Buttons */}
//       {resultImage && (
//         <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
//           <button
//             onClick={resetImages}
//             className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition"
//           >
//             Try another image
//           </button>
//           <a
//             href={resultImage}
//             download
//             className="cursor-pointer py-3 px-6 text-center text-white bg-indigo-600 hover:bg-indigo-700 rounded-full font-semibold transition"
//           >
//             Download image
//           </a>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Result;

// const Result =()=>{
//     const {image, resultImage} = useContext(AppContext);
//     return(
//         <div className="mx-4 my-3 lg:mx-44 mt14 min-h-[75vh]">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 <div className="flex flex-col">
//                     <p className="font-semibold text-gray-600 mb-2">Original</p>
//                     <img src={image? URL.createObjectURL(image): ""} alt="" className="rounded-md border-amber-100 w-fit object-cover"/>
//                 </div>
//                 <div className="flex flex-col">
//                     <p className="font-semibold text-gray-600 mb-2">
//                         Background Remove
//                     </p>
//                     <div className="rounded-md border border-gray-300 h-full bg-layer relative overflow-hidden">
//                         <img src={resultImage ? resultImage: ""} alt="" className="w-full object-cover"/>
//                         {!resultImage && image &&(
//                             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//                                 <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin"></div>
//                                 </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//             {resultImage &&(
//                 <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
//                     <button className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition">
//                         Try another image
//                     </button>
//                     <a href={resultImage} download className="cursor-pointer py-3 px-6 text-center front-semibold rounded-full br-gradient-to-r from-purple-500 to-indigo-600 shadow-lg hover:from-purple-500 hover:to-indigo-500 transition duration-300 ease-in-out transform hover:scale-105">
//                         Dowlend image
//                     </a>
//                     </div>
//             )}
//         </div>
//     )
// }
// export default Result;

// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";

// const Result = () => {
//   const { image, resultImage } = useContext(AppContext);

//   return (
//     <div className="mx-4 my-3 lg:mx-44 mt-14 min-h-[75vh]">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

//         {/* Original Image */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">Original</p>

//           {image && (
//             <img
//               src={URL.createObjectURL(image)}
//               alt="Original"
//               className="rounded-md border border-amber-100 w-fit object-cover"
//             />
//           )}
//         </div>

//         {/* Result Image */}
//         <div className="flex flex-col">
//           <p className="font-semibold text-gray-600 mb-2">
//             Background Remove
//           </p>

//           <div className="rounded-md border border-gray-300 h-full bg-layer relative overflow-hidden">

//             {resultImage && (
//               <img
//                 src={resultImage}
//                 alt="Result"
//                 className="w-full object-cover"
//               />
//             )}

//             {!resultImage && image && (
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin"></div>
//               </div>
//             )}

//           </div>
//         </div>
//       </div>

//       {/* Buttons */}
//       {resultImage && (
//         <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
//           <button className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition">
//             Try another image
//           </button>

//           <a
//             href={resultImage}
//             download
//             className="cursor-pointer py-3 px-6 text-center font-semibold rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg hover:scale-105 transition"
//           >
//             Download image
//           </a>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Result;
// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";

const Result = () => {
  const { image, resultImage } = useContext(AppContext);

  return (
    <div className="mx-4 my-3 lg:mx-44 mt-14 min-h-[75vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Original Image */}
        <div className="flex flex-col">
          <p className="font-semibold text-gray-600 mb-2">Original</p>

          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Original"
              className="rounded-md border border-amber-100 w-fit object-cover"
            />
          )}
        </div>

        {/* Result Image */}
        <div className="flex flex-col">
          <p className="font-semibold text-gray-600 mb-2">
            Background Remove
          </p>

          <div className="rounded-md border border-gray-300 h-full bg-layer relative overflow-hidden">

            {resultImage && (
              <img
                src={resultImage}
                alt="Result"
                className="w-full object-cover"
              />
            )}

            {!resultImage && image && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="border-4 border-indigo-600 rounded-full h-12 w-12 border-t-transparent animate-spin"></div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Buttons */}
      {resultImage && (
        <div className="flex justify-center md:justify-end items-center flex-wrap gap-4 mt-6">
          <button className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-full text-lg transition">
            Try another image
          </button>

          <a
            href={resultImage}
            download
            className="cursor-pointer py-3 px-6 text-center font-semibold rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg hover:scale-105 transition"
          >
            Download image
          </a>
        </div>
      )}
    </div>
  );
};

export default Result;
