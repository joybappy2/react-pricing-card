import React from "react";

const Navlink = ({ route }) => {
  return (
    <li className=" hover:bg-gray-800 hover:text-green-700">
      <a href={route.path}>{route.name}</a>
    </li>
  );
};

export default Navlink;
