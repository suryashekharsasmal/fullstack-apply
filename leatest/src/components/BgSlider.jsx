// import { useState } from "react"
// import { categories } from "../assets/assets";
// import { assets } from "../assets/assets";

// const BgSlider = ()=>{
//    const [sliderposition, setSliderposition] = useState(50);
//    const[activeCategory, setActiveCategory]= useState("People");

//    const handleSliderchange = (e) =>{
//     setSliderposition(e.target.value);
//    }
//     return(
//         <div className="mb-16 relative">

//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
//                 Stunning quality background removal
//             </h2>

//             <div className="flex justify-center mb-10 flex-wrap">
//                 <div className="inline-flex gap-4 bg-gray-100 p-2 rounded-full flex-wrap justify-center">
//                     {categories.map((category)=>(
//                         <button key={category} className={`px-6 py-2 rounded-full font-medium ${activeCategory === category ? 'bg-auto text-gray-800 shadow-sm': 'text-gray-600 hover:bg-gray-200'}`}
//                             onClick={()=>setActiveCategory(category)}>
//                                 {category}
//                         </button>
//                     ))}
//                 </div>
//             </div>
//              <div className="relative w-full max-w-4xl overflow-hidden m-auto rounded-xl shadow-lg">

//         {/* Original image */}
//         <img
//           src={assets.people_org}
//           alt="original"
//           className="absolute top-0 left-0 w-full h-full object-cover"
//           style={{
//             clipPath: `inset(0 ${100 - sliderposition}% 0 0)`
//           }}
//         />

//         {/* Removed bg image */}
//         <img
//           src={assets.people}
//           alt="removed bg"
//           className="w-full h-full object-cover"
//           style={{
//             clipPath: `inset(0 0 0 ${sliderPosition}%)`
//           }}
//         />
//         </div>
           
//         </div>
//     )
// }

// export default BgSlider;


import { useState } from "react";
import { categories, assets } from "../assets/assets";

const BgSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCategory, setActiveCategory] = useState("People");

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <div className="mb-16 relative">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
        Stunning quality background removal
      </h2>

      {/* Categories */}
      <div className="flex justify-center mb-10 flex-wrap">
        <div className="inline-flex gap-4 bg-gray-100 p-2 rounded-full flex-wrap justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full font-medium ${
                activeCategory === category
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Image slider */}
      <div className="relative w-full max-w-4xl overflow-hidden m-auto rounded-xl shadow-lg">
        {/* Original */}
        <img
          src={assets.people_org}
          alt="original"
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
          }}
        />

        {/* Removed bg */}
        <img
          src={assets.people}
          alt="removed"
          className="w-full h-full object-cover"
          style={{
            clipPath: `inset(0 0 0 ${sliderPosition}%)`
          }}
        />
      </div>

      {/* Range slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
         className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40 slider"
        // className="absoulute top-0.5 left-0.5 transform -translate-x-0.5 -translate-y-0.5 w-full z-10 slider"
      />
    </div>
  );
};

export default BgSlider;
