import React from 'react';
import { SectionId, MenuItem } from '../types';

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  completedSections: Set<SectionId>;
  isOpenMobile: boolean;
  setIsOpenMobile: (isOpen: boolean) => void;
  menuItems: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeSection, 
  onNavigate, 
  completedSections, 
  isOpenMobile, 
  setIsOpenMobile,
  menuItems 
}) => {
  return (
    <>
      {/* Mobile Toggle Overlay */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      <nav className={`
        fixed lg:sticky top-[88px] left-0 h-[calc(100vh-88px)] w-64 gradient-bg text-white p-4 overflow-y-auto z-40 transition-transform duration-300
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <ul className="space-y-2 pb-20 lg:pb-0">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpenMobile(false);
                }}
                className={`
                  w-full text-left px-4 py-3 rounded-lg hover:bg-white/10 transition flex items-center justify-between gap-3
                  ${activeSection === item.id ? 'bg-white/20 border-l-4 border-green-400' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </div>
                {completedSections.has(item.id) && (
                  <span className="text-green-300 text-sm">✓</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;