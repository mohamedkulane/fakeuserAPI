import { Link } from "react-router-dom";
import back from "./back2.jpg"

function Hero() {
  return (
    <>
      <div style={{backgroundImage: `url(${back})`}} className="text-center    bg-cover bg-center h-[87vh] w-full relative text-gray-600">
        <div className="w-full inset-0 bg-gradient-to-b from-black/5 to-black/5 z-10 absolute top-0 left-0"></div>
        <div className="sm:pt-32 pt-16 sm:w-[50%] w-full sm:ml-[20rem] ml-0 space-y-3">
        <h1 className="text-4xl  font-semibold">
          Welcome in Our Users Portfolio,  
          have registered in our system
        </h1>
        <p className="text-[18px] mt-6 font-serif text-black">
          users portfolio . It highlights a range of projects developed using
          modern technologies such as React.js, Tailwind CSS, and APIs,
          demonstrating.
        </p>
        </div>
        <button className="bg-gray-400 text-black px-11 py-3 rounded-full mt-6 font-semibold ">Explore Users</button>
      </div>
    </>
  );
}
export default Hero;
