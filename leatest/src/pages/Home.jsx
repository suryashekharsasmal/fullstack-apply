import BgRemovalSteps from "../components/BgRemovalSteps";
import BgSlider from "../components/BgSlider";
import Header from "../components/Header";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import TryNow from "../components/TryNow";

const Home = ()=>{

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 font-['Outfit']">
            
            <Header/>
            <BgRemovalSteps/>
            <BgSlider/>
            <Pricing/>
            <Testimonials/>
            <TryNow/>
        </div>
    )
}

export default Home;