import { Check } from "lucide-react";
import React from "react";

const Card = ({ batData }) => {
  return (
    <>
      {batData.map((bat,idx) => {
          return <div className="border border-gray-500 rounded-sm p-5 flex flex-col" key={idx} id="card">
              
              <div className="flex justify-between">
              <h2 className="text-3xl font-semibold w-[300px]">{ bat.title }</h2>
              <p className="text-lg font-semibold">{ bat.price } <span>$</span></p>
              </div>

              <div className="my-4 space-y-2 flex-1">
                  {
                      bat.features.map( (feature,idx) => {
                          return <div key={idx} className="flex gap-2">
                              <span className="text-green-700"><Check /></span>
                              <p>{ feature }</p>
                          </div>
                      })
                  }
              </div>
              <button className="btn w-full rounded-sm bg-green-700 text-lg">Buy Now</button>
        </div>
      })}
    </>
  );
};

export default Card;
