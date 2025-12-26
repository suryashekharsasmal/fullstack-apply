// // const Footer=()=>{

// // }
// // export default Footer;

// import { FOOTER_CONSTANTS } from "../assets/assets";

// const Footer = () => {
//   return (
//     <footer className="flex justify-center gap-6 py-6">
//       {FOOTER_CONSTANTS.map((item, index) => (
//         <a
//           key={index}
//           href={item.url}
//           target="_blank"
//           rel="noreferrer"
//         >
//           <img
//             src={item.logo}
//             alt={item.name}
//             className="w-8 h-8 hover:scale-110 transition"
//           />
//         </a>
//       ))}
//     </footer>
//   );
// };

// export default Footer;


import { FOOTER_CONSTANTS } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="border-t mt-10">
      <div className="flex justify-center gap-6 py-6">
        {FOOTER_CONSTANTS.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={item.logo}
              alt={item.name}
              className="w-8 h-8 hover:scale-110 transition"
            />
          </a>
        ))}
      </div>

      {/* Copyright */}
      <p className="text-center text-sm text-gray-500 pb-4">
        © {new Date().getFullYear()} remove.bg. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
