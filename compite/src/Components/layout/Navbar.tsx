import { useState } from "react";
import { Menu, X, BookOpen, User, LogIn } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { name: "Courses", href: "/about" },
    { name: "Mock Tests", href: "/" },
    { name: "Study Materials", href: "#materials" },
    { name: "Results", href: "#results" },
    { name: "About", href: "#about" },
  ];

  return (

    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-500"/>
            <span>Exam Prep</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item)=>(
              <a key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-blue-600 transition font-medium">
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center px-4 py-2 text-white bg=blue-600">
              <LogIn className="mr-2 h-4 w-4">
                Login
              </LogIn>
            </button>
             <button className="flex items-center px-4 py-2 text-white bg=blue-600">
              <User className="mr-2 h-4 w-4">
                Login
              </User>
            </button>
            
          </div>
           <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-800" />
            ) : (
              <Menu className="h-6 w-6 text-gray-800" />
            )}
          </button>
        </div>
         {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-2 py-1 text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <button className="flex items-center px-4 py-2 text-gray-700 hover:text-blue-600 text-sm border border-transparent rounded-md hover:bg-gray-100 transition">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </button>
                <button className="flex items-center px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 text-sm rounded-md transition">
                  <User className="mr-2 h-4 w-4" />
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    
  );
};

export default Navbar;
