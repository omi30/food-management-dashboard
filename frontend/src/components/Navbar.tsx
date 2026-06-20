import { NavLink } from "react-router-dom";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../components/ui/navigation-menu";

export default function Navbar() {
  return (
    <div className="border-b bg-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-3">

        <h1 className="text-lg text-orange-500 md:text-xl font-bold">
          FMdash
        </h1>

        <NavigationMenu>
          <NavigationMenuList className="flex flex-wrap justify-center gap-2">

            <NavigationMenuItem>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-slate-700 font-semibold"
                      : "text-black hover:text-slate-700"
                  }`
                }
              >
                Dashboard
              </NavLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavLink
                to="/foods"
                className={({ isActive }) =>
                  `px-4 py-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-slate-700 font-semibold"
                      : "text-black hover:text-slate-700"
                  }`
                }
              >
                Foods
              </NavLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavLink
                to="/add-food"
                className={({ isActive }) =>
                  `px-4 py-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-slate-700 font-semibold"
                      : "text-black hover:text-slate-700"
                  }`
                }
              >
                Add Food
              </NavLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
}