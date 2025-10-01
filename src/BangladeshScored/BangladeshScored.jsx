import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const BangladeshScored = () => {
  const scored = [
    { match: "vs Afghanistan", runs: 154 },
    { match: "vs Sri Lanka", runs: 169 },
    { match: "vs India", runs: 127 },
    { match: "vs Pakistan", runs: 124 },
  ];

  const players = [
    { player: "Saif Hassan", runs: 178 },
    { player: "Towhid Hridoy", runs: 139 },
    { player: "Litton Das", runs: 119 },
    { player: "Shamim Hossain", runs: 97 },
    { player: "Tanzid Hasan", runs: 67 },
  ];

  return (
    <>
      <div className="h-[200px]">
        <ResponsiveContainer>
          <LineChart data={scored}>
            <Line
              dataKey={"runs"}
              stroke="green"
              type={"monotone"}
              strokeWidth={2}
            ></Line>
            <XAxis dataKey={"match"} stroke="white"></XAxis>
            <YAxis stroke="white" strokeWidth={""}></YAxis>
            <Tooltip></Tooltip>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="h-[200px] mt-5">
        <ResponsiveContainer>
          <LineChart data={players}>
            <Line
              dataKey={"runs"}
              stroke="green"
              type={"monotone"}
              strokeWidth={2}
            ></Line>
            <XAxis dataKey={"player"} stroke="white"></XAxis>
            <YAxis stroke="white" strokeWidth={""}></YAxis>
            <Tooltip></Tooltip>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default BangladeshScored;
