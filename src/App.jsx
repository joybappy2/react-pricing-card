import { Suspense } from "react";
import "./App.css";
import Cards from "./Cards/Cards";
import Navbar from "./Navbar/Navbar";
import DaisyCards from "./DaisyCards/DaisyCards";
import BangladeshScored from "./BangladeshScored/BangladeshScored";
import Barchart from "./BarChart/Barchart";
import axios from "axios";
import { BallTriangle, DNA, Triangle } from "react-loader-spinner";

function App() {
  const studentPromise = axios.get("/students.json");

  const batPromise = fetch("/Bat.json").then((res) => res.json());
  return (
    <div className="container mx-auto px-2">
      <Navbar></Navbar>
      <h1 className="text-4xl font-bold text-center my-5">
        Find Your Favourite Bat
      </h1>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen">
            <Triangle></Triangle>
          </div>
        }
      >
        <Cards batPromise={batPromise}></Cards>
      </Suspense>

      <h1 className="text-4xl font-bold text-center my-5">
        Bangladesh Scored IN Asia Cup 2025
      </h1>

      <BangladeshScored></BangladeshScored>

      <Suspense
        fallback={
          <div>
            <Triangle></Triangle>
          </div>
        }
      >
        <Barchart studentPromise={studentPromise}></Barchart>
      </Suspense>

      {/* <Suspense fallback={
          <span className="loading loading-ring w-52 mx-auto flex justify-center items-center "></span>
        }>
        <DaisyCards ></DaisyCards>
        </Suspense> */}
    </div>
  );
}

export default App;
