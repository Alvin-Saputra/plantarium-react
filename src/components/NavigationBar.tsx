import { Button } from "@mui/material";
import React from "react";
import { Link, useLocation } from "react-router-dom"; // Import hook dan komponen dari react-router-dom

const menus = [
  { title: "Home", id: "home", href: "/" },
  { title: "Explore", id: "explore", href: "/explore" },
];

export default function NavigationBar() {
  // Gunakan hook useLocation untuk mendapatkan path URL saat ini
  const location = useLocation(); 

  return (
    <div className="flex justify-center gap-5 mt-4">
      {menus.map((menu) => {
        // Tentukan apakah menu ini aktif berdasarkan path browser saat ini
        const isActive = location.pathname === menu.href;

        return (
          <Button
            component={Link} // Mengganti tag HTML <a> dengan <Link> bawaan react-router
            to={menu.href} // <Link> menggunakan 'to' alih-alih 'href'
            key={menu.id}
            variant={isActive ? "contained" : "text"}
            sx={{
               boxShadow: "none",
              borderRadius: "24px",
              backgroundColor: isActive ? "#2f9156" : "transparent",
              color: isActive ? "#FFFFFF" : "#374151",
              "&:hover": {
                backgroundColor: isActive ? "#2f9156" : "#F3F4F6",
              },
            }}
          >
            {menu.title}
          </Button>
        );
      })}
    </div>
  );
}
