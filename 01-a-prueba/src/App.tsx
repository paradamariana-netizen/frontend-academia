import Navbar from "./components/Navbar";
import { useState } from "react";
import ProfileModal from "./components/ProfileModal";

function App() {
  const menuItems = [
    { label: "Inicio", href: "/" },
    { label: "Perfil", href: "/perfil" },
    { label: "Servicios", href: "/servicios" },
    { label: "Contacto", href: "/contacto" },
  ];
const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = {
    name: "Juan Pérez",
    email: "juan@example.com",
    role: "Administrador",
    avatar: "https://i.pravatar.cc/300",
  };
  return (
    <>
      <Navbar   logo="Mi Empresa"
  items={menuItems}
  onProfileClick={() => setIsProfileOpen(true)}
  />
      

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
      />
   
    </>
  );
}

export default App;