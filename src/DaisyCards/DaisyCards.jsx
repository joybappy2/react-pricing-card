import { Check } from "lucide-react";
import React from "react";

const DaisyCards = ({ batData }) => {
  return (
    <>
      {batData.map((bat, idx) => {
        return (
          <div key={idx}>
            <div className="card w-96 bg-base-100 shadow-sm border">
              <div className="card-body">
                <span className="badge badge-xs badge-warning">
                  Most Popular
                </span>
                <div className="flex justify-between">
                  <h2 className="text-3xl font-bold">{bat.title}</h2>
                  <span className="text-xl">${bat.price}/mo</span>
                </div>
                <ul className="mt-6 flex flex-col gap-2 text-xs">
                  {bat.features.map((feature, idx) => (
                      <div key={idx} className="flex gap-2">
                        <span className=""><Check></Check></span>
                          <li key={idx}>{feature}</li>
                    </div>
                  ))}
                </ul>
                <div className="mt-6 relative">
                  <button className="btn btn-primary absolute -bottom-3 btn-block ">
                    Buy Now
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default DaisyCards;
