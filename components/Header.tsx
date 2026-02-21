
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { label: '首页', path: '/' },
    { label: '关于我', path: '/about' },
    { label: '简历', path: '/resume' },
    { label: '作品', path: '/portfolio' },
  ];

  return (
    <header className="fixed top-8 left-0 right-0 z-50 px-4 flex justify-center">
      <nav className="bg-white brutalist-border rounded-full px-8 py-3 flex items-center gap-10 brutalist-shadow max-w-4xl w-full">
        <div className="flex items-center gap-12 flex-grow justify-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-lg font-bold transition-all relative ${
                  isActive ? 'after:content-[""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-black' : 'hover:opacity-70'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <a href="mailto:xw3162@nyu.edu" className="hover:rotate-12 transition-transform">
          <Mail className="w-6 h-6" />
        </a>
      </nav>
    </header>
  );
};

export default Header;
