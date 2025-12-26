// const Pricing =()=>{
//   return (
//     <div className="py-10 md:px-20 lg:px-20">
//         <div className="container mx-auto px-4">

//             <div className="mb-12 text-center">
//                 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
//                     Choose your perfact plan
//                 </h2>
//                 <p className="mx-auto mt-4 max-w-2xl text-black-400">
//                     simple and affordable Pricing plane for your comunity needs 
//                 </p>
//             </div>
//         </div>
//     </div>
//   )
// }
// export default Pricing;

// import { plans } from "../assets/assets";

// const Pricing = () => {
//   return (
//     <div className="py-16 md:px-20 lg:px-20 bg-gradient-to-b from-white to-gray-50">
//       <div className="container mx-auto px-4">

//         {/* Heading */}
//         <div className="mb-16 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
//             Choose your perfect plan
//           </h2>
//           <p className="mx-auto mt-4 max-w-2xl text-gray-500">
//             Simple and affordable pricing plans for your creative needs
//           </p>
//         </div>

//         {/* Pricing cards */}
//         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//           {plans.map((plan) => (
//             <div
//               key={plan.id}
//               className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2
//                 ${
//                   plan.popular
//                     ? "bg-white border-purple-500 shadow-xl"
//                     : "bg-white border-gray-200 shadow-md"
//                 }`}
//             >
//               {/* Popular badge */}
//               {plan.popular && (
//                 <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-purple-600 px-4 py-1 text-sm font-semibold text-white shadow">
//                   Most Popular
//                 </div>
//               )}

//               {/* Card content */}
//               <div className="text-center">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   {plan.name}
//                 </h3>

//                 <div className="mt-4">
//                   <span className="text-4xl font-bold text-purple-600">
//                     {plan.price}
//                   </span>
//                   <span className="text-gray-500 ml-2">
//                     / {plan.duration}
//                   </span>
//                 </div>

//                 <p className="mt-4 text-gray-500">
//                   {plan.description}
//                 </p>
//               </div>

//               {/* Features */}
//               <ul className="mt-6 space-y-3">
//                 {plan.features.map((feature, index) => (
//                   <li key={index} className="flex items-center text-gray-700">
//                     <span className="mr-3 text-green-500">✔</span>
//                     {feature}
//                   </li>
//                 ))}
//               </ul>

//               {/* Button */}
//               <button
//                 className={`mt-8 w-full rounded-xl py-3 font-semibold transition
//                   ${
//                     plan.popular
//                       ? "bg-purple-600 text-white hover:bg-purple-700"
//                       : "bg-gray-100 text-gray-800 hover:bg-gray-200"
//                   }`}
//               >
//                 {plan.buttonText}
//               </button>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Pricing;

import { plans } from "../assets/assets";

const Pricing = () => {
  return (
    <div className="relative py-24 bg-gradient-to-b from-[#f9f7ff] via-white to-[#f3f4ff]">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Simple & Transparent Pricing
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-gray-500 text-lg">
            Choose a plan that fits your workflow. Upgrade or cancel anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 items-center">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 backdrop-blur-xl transition-all duration-500
                ${
                  plan.popular
                    ? "bg-white/80 border-2 border-purple-500 shadow-[0_25px_80px_rgba(124,58,237,0.35)] scale-105"
                    : "bg-white/60 border border-gray-200 shadow-xl hover:scale-105"
                }`}
            >
              {/* Glow */}
              {plan.popular && (
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-500 to-indigo-500 blur opacity-30"></div>
              )}

              <div className="relative z-10">
                {/* Badge */}
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 text-center">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mt-6 text-center">
                  <span className="text-5xl font-extrabold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 text-lg ml-2">
                    / {plan.duration}
                  </span>
                </div>

                <p className="mt-4 text-center text-gray-500">
                  {plan.description}
                </p>

                {/* Divider */}
                <div className="my-6 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

                {/* Features */}
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <span className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600 text-sm">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button
                  className={`mt-10 w-full rounded-2xl py-4 font-semibold text-lg transition-all duration-300
                    ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-purple-400/50"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Pricing;
