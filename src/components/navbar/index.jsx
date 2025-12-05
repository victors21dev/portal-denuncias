import {
  LogOut,
  House,
  FileStack,
  FileSliders,
  ArrowBigDownDash,
} from "lucide-react";
import "./style.css";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <div className="w-fit grid grid-rows-[auto_1fr_auto] bg-[#111617] h-screen px-8 py-6 border-r-2 border-gray-600 shadow-2xs">
      <div className="flex items-center py-4 gap-2 text-2xl">
        <ArrowBigDownDash />
        REPORTING
      </div>
      <div className="h-full py-2">
        <hr className="w-full border-b-2 border-gray-600" />
        <div className="flex items-start h-full py-6">
          <ul className="w-full grid justify-center gap-8 whitespace-nowrap">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link li_item active_item" : "nav-link li_item"
                }
              >
                <House />
                <span className="ml-2">Inicial</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/my-reports"
                className={({ isActive }) =>
                  isActive ? "nav-link li_item active_item" : "nav-link li_item"
                }
              >
                <FileStack />
                <span className="ml-2">Minhas denúncias</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/management"
                className={({ isActive }) =>
                  isActive ? "nav-link li_item active_item" : "nav-link li_item"
                }
              >
                <FileSliders />
                <span className="ml-2">Gerenciamento</span>
              </NavLink>
            </li>
          </ul>
        </div>
        <hr className="w-full border-b-2 border-gray-600" />
      </div>
      <div className="flex items-end py-4 gap-2 justify-center">
        <button className="cursor-pointer flex gap-2 bg-[#111617] text-red-500">
          <LogOut />
          Sair
        </button>
      </div>
    </div>
  );
};
