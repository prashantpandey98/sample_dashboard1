import { useState } from 'react';
import { SidebarContext } from './useSidebar';

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggle = () => setIsOpen((prev) => !prev);
  const handleHover = (hovered) => setIsHovered(hovered);
  const toggleMobile = () => setIsMobileOpen((prev) => !prev);

  const isExpanded = isOpen || isHovered;

  return (
    <SidebarContext.Provider value={{ isOpen, isExpanded, toggle, handleHover, isMobileOpen, toggleMobile }}>
      {children}
    </SidebarContext.Provider>
  );
};
