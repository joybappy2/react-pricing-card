import { use } from "react";
import Card from "../Card/Card";
import DaisyCards from "../DaisyCards/DaisyCards";

const Cards = ({ batPromise }) => {
  const batData = use(batPromise);
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5">
      <Card batData={batData}></Card>
        <DaisyCards batData={batData}></DaisyCards>
    </div>
  );
};

export default Cards;
