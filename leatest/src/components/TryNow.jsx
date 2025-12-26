// const TryNow =()=>{

import { useContext } from "react";
import { AppContext } from "../context/AppContext";

// }
// export default TryNow;

const TryNow = () => {
  const {removeBg}=useContext(AppContext);
  return (
    <div className="flex flex-col items-center justify-center bg-white px-4 py-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
        Try it now
      </h2>

      <p className="text-gray-500 mt-4 mb-10 text-center max-w-xl">
        Get a transparent background for any image.
      </p>

      {/* Upload Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center space-y-5">
        <input
          type="file"
          id="upload"
          hidden
          accept="image/*" onChange={(e)=>removeBg(e.target.files[0])}
        />

        <label
          htmlFor="upload"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full cursor-pointer transition"
        >
          Upload Image
        </label>

        <p className="text-gray-500 text-sm text-center">
          or drop a file, paste image or{" "}
          <a
            href="#"
            className="text-blue-600 underline hover:text-blue-700"
          >
            URL
          </a>
        </p>
      </div>
    </div>
  );
};

export default TryNow;
