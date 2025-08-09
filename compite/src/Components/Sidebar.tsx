import { useState } from "react";
import {
  Home,
  BookOpen,
  LogOut,
  Bell,
  Newspaper,
  Settings,
  ClipboardList,
  ChevronDown,
  ChevronUp,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [showSubjects, setShowSubjects] = useState(false);

  const toggleSubjects = () => {
    setShowSubjects(!showSubjects);
  };

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-4">
      {/* App Title */}
      <h2 className="text-2xl font-bold mb-2">Student Panel</h2>

      {/* User Name */}
      <div className="flex items-center gap-2 text-gray-300 mb-6">
        <User size={18} />
        <span>Akshay P P</span> {/* Replace with dynamic user if needed */}
      </div>

      <ul className="space-y-4">
        {/* Dashboard */}
        <li>
          <Link to="/dashboard" className="flex items-center gap-2 hover:text-yellow-400">
            <Home size={20} />
            Dashboard
          </Link>
        </li>

        {/* Additional Links */}
        
        <li>
          <Link to="/quick-test" className="flex items-center gap-2 hover:text-yellow-400">
            <ClipboardList size={20} />
            Quick Test
          </Link>
        </li>

        {/* Courses */}
        <li>
          <Link to="/courses" className="flex items-center gap-2 hover:text-yellow-400">
            <BookOpen size={20} />
            Courses
          </Link>
        </li>

        {/* Subjects Dropdown */}
        <li>
          <button
            onClick={toggleSubjects}
            className="flex items-center justify-between w-full hover:text-yellow-400"
          >
            <span className="flex items-center gap-2">
              <BookOpen size={20} />
              Subjects
            </span>
            {showSubjects ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showSubjects && (
            <ul className="ml-6 mt-2 space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/subjects/gk" className="hover:text-yellow-300">General Knowledge</Link>
              </li>
              <li>
                <Link to="/subjects/qa" className="hover:text-yellow-300">Quantitative Aptitude</Link>
              </li>
              <li>
                <Link to="/Logical_reasoning" className="hover:text-yellow-300">Logical Reasoning</Link>
              </li>
              <li>
                <Link to="/subjects/english" className="hover:text-yellow-300">English</Link>
              </li>
            </ul>
          )}
        </li>
                {/* Additional Links */}
        <li>
          <Link to="/notifications" className="flex items-center gap-2 hover:text-yellow-400">
            <Bell size={20} />
            Notifications
          </Link>
        </li>
        <li>
          <Link to="/news" className="flex items-center gap-2 hover:text-yellow-400">
            <Newspaper size={20} />
            News
          </Link>
        </li>
        <li>
          <Link to="/settings" className="flex items-center gap-2 hover:text-yellow-400">
            <Settings size={20} />
            Settings
          </Link>
        </li>

        {/* Logout */}
        <li>
          <button className="flex items-center gap-2 hover:text-red-400">
            <LogOut size={20} />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
