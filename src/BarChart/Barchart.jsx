import React, { use } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const Barchart = ({ studentPromise }) => {
  const studentRes = use(studentPromise);
  const studentData = studentRes.data;

  const studentD = studentData.map((std, id) => {
    const student = {
      id: id,
      name: std.name,
      chemistry: std.subjects.chemistry,
      math: std.subjects.math,
      physics: std.subjects.physics,
    };

    return student;
  });

  return (
    <div className="min-h-[300px]">
      <h2 className="font-bold text-4xl text-center mt-5 underline">
        Bar Chart
      </h2>

      <ResponsiveContainer>
        <BarChart data={studentD}>
          <XAxis dataKey={"name"}></XAxis>
          <YAxis dataKey={"id"}></YAxis>
          <Bar dataKey={"math"} fill="yellow" barSize={"20"}></Bar>
          <Bar dataKey={"physics"} fill="green" barSize={"20"}></Bar>
          <Bar dataKey={"chemistry"} fill="orange" barSize={"20"}></Bar>
          <Tooltip></Tooltip>
        </BarChart>
        
      </ResponsiveContainer>
    </div>
  );
};

export default Barchart;
