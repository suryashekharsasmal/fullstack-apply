import { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Header = () => {
   const {removeBg}=useContext(AppContext);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">

            <div className="order-2 md:order-1 flex justify-center">
                <div className="shadow-[]  rounded-3xl overflow-hidden">

                    {/* <video src={assets.video_bg}> autoplay loop muted className="w-full max-w-[400px] h-auto object-cover"/> */}

                  <video
  src={assets.video_bg}
  autoPlay
  loop
  muted
  className="w-full max-w-[400px] h-auto object-cover"
/>

                </div>
            </div>
            <div className="oder-1 md:order-2">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                    The fastest background remover tool powered by AI <span className="text-indigo-700">
                        background eraser.
                    </span>
                </h1>
                  <p className="text-gray-600 mb-8 text-lg leading-relaxed">
          Transform your photos with our background remover app!
          Highlight your subject and create a transparent background,
          so you can place it in a variety of new designs and destinations.
          Try it now and immerse your subject in a completely different environment!
        </p>

        {/* Upload button */}
        <div>
          <input
            type="file"
            accept="image/*"
            id="upload1"
            hidden onChange={e=>removeBg(e.target.files[0])}
          />

          <label
            htmlFor="upload1"
            className="bg-black text-white font-medium px-8 py-4 rounded-full cursor-pointer hover:opacity-90 inline-block"
          >
            Upload your image
          </label>
          </div>
            </div>
        </div>
    )
}
export default Header;