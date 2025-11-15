import React from "react";

const Header: React.FC = () => {
  return (
    <header className="cc-header">
      <div className="cc-header-inner">
        <h1 className="cc-title">CallCenter Dashboard</h1>
        <div className="cc-actions">
          <input className="cc-search" placeholder="Search calls or agents..." />
        </div>
      </div>
    </header>
  );
};

export default Header;
