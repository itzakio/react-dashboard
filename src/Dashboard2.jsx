import React, { useState } from "react";
import { NavLink, Outlet } from "react-router";

const Dashboard2 = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex  bg-gray-500">
      <aside
        className={`w-72 dashboard-nav fixed md:static z-999 bg-green-500 ,md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"} transition-all duration-100`}
      >
        <div className="flex justify-between">
          <h1 className="h-16">logo</h1>
          <button onClick={() => setOpen(!open)} className="p-2 bg-blue-400">
            menu
          </button>
        </div>
        <NavLink
          to={"/"}
          className="h-12 w-full bg-blue-300 flex justify-center items-center"
        >
          Home
        </NavLink>
        <NavLink
          to={"/users"}
          className="h-12 w-full bg-blue-300 flex justify-center items-center"
        >
          Users
        </NavLink>
      </aside>
      <div className="w-full bg-amber-300">
        <header>
          <nav className="h-16 bg-red-500">
            <button onClick={() => setOpen(!open)} className="p-2 bg-blue-400">
              menu
            </button>
            navbar
          </nav>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard2;
