import React from "react";
import { Link } from "react-router";

const ModuleBtn = ({ name, icon, url }) => {
  return (
    <Link to={url}>
      <div className="flex flex-col h-60 items-center justify-center gap-2 rounded-lg p-3 text-sm font-medium text-gray-50 bg-indigo-500 shadow-sm">
        {icon}
        <p className=" text-lg">{name}</p>
      </div>
    </Link>
  );
};

export default ModuleBtn;
