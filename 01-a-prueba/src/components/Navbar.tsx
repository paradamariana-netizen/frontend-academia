import React from "react";

interface NavItem {
  label: string;
  href?: string;
}

interface NavbarProps {
  logo?: string;
  items: NavItem[];
  onProfileClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  logo = "Mi Proyecto",
  items,
  onProfileClick,
}) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#1f2937",
        color: "white",
      }}
    >
      <div
        style={{
          fontSize: "1.25rem",
          fontWeight: "bold",
        }}
      >
        {logo}
      </div>

      <div
        style={{
          display: "flex",
          gap: "1rem",
        }}
      >
        {items.map((item) => (
          <button
            key={item.label}
            onClick={() => {
              if (item.label === "Perfil") {
                onProfileClick();
              }
            }}
            style={{
              backgroundColor: "#374151",
              color: "white",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;