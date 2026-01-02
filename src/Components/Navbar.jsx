import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-[#2b2b3e] shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div>
            <Link
              to="/"
              className="text-white text-2xl font-bold tracking-wide hover:text-blue-400 
              transition-colors duration-300"
            >
              MyToDos
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
