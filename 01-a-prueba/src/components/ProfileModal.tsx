import React from "react";

interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  if (!isOpen) return null;

  return (
    <div
      style={styles.overlay}
      onClick={onClose}
    >
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button style={styles.closeButton} onClick={onClose}>
          ✕
        </button>

        <div style={styles.content}>
          <img
            src={
              user.avatar ||
              "https://via.placeholder.com/120"
            }
            alt={user.name}
            style={styles.avatar}
          />

          <h2>{user.name}</h2>

          <div style={styles.info}>
            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Rol:</strong> {user.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    width: "400px",
    maxWidth: "90%",
    padding: "24px",
    position: "relative",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  closeButton: {
    position: "absolute",
    top: "12px",
    right: "12px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },
  content: {
    textAlign: "center",
  },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "16px",
  },
  info: {
    marginTop: "16px",
    textAlign: "left",
  },
};

export default ProfileModal;