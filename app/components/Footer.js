import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="bg-gray-950 text-white text-center p-2.5 mt-auto">
        &copy; {new Date().getFullYear()} Get me a chai. All rights reserved by
        CG.
      </div>
    </footer>
  );
};

export default Footer;
