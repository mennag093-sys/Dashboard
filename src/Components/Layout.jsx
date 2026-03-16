import { useState } from "react";
import SideBar from "./SideBar";
import NavBar from "./NavBar";
import { Menu } from "lucide-react";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [activePage, setActivePage] = useState("الصفحة الرئيسية");

  return (
    <div className="flex min-h-screen overflow-hidden bg-white">
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-[#3333334D] z-50
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
          lg:static lg:translate-x-0
        `}
      >
        <SideBar
          activePage={activePage}
          setActivePage={(page) => {
            setActivePage(page);
            setOpen(false);
          }}
        />
      </div>
      <div className="flex-1 flex flex-col w-full overflow-x-hidden">
        <div className="flex items-center">
          <button
            className="lg:hidden p-4"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>

          <div className="flex-1">
            <NavBar pageTitle={activePage} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>

      </div>
    </div>
  );
}