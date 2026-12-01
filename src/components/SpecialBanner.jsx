import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

function formatRemaining(specialEndsAt) {
  if (!specialEndsAt?.toMillis) return "Offer ended";
  const diff = specialEndsAt.toMillis() - Date.now();
  if (diff <= 0) return "Offer ended";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return `${hours}h ${minutes}m ${seconds}s remaining`;
}

function SpecialBanner({ specialItem, vendorId }) {
  const { user } = useAuth();
  const [timeLeft, setTimeLeft] = useState(() =>
    formatRemaining(specialItem?.specialEndsAt),
  );

  useEffect(() => {
    setTimeLeft(formatRemaining(specialItem?.specialEndsAt));
    const timerId = setInterval(() => {
      setTimeLeft(formatRemaining(specialItem?.specialEndsAt));
    }, 1000);
    return () => clearInterval(timerId);
  }, [specialItem?.specialEndsAt]);

  if (!specialItem || !vendorId) return null;

  if (!user) {
    return (
      <div className="card special-banner" style={{ marginBottom: "1rem" }}>
        <p style={{ margin: 0 }}>
          ⭐ <Link to="/login">Log in to see today's special</Link>
        </p>
      </div>
    );
  }

  const displayName = user.displayName || user.email;

  return (
    <Link
      to={`/vendor/${vendorId}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
    >
      <div
        className="card special-banner"
        style={{
          background: "#e6f4ea",
          border: "1px solid #34a853",
          padding: "1rem",
          marginBottom: "1rem",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        <h3 style={{ margin: 0, color: "#137333" }}>
          ⭐ Today's special for {displayName}
        </h3>
        <p style={{ margin: "0.5rem 0" }}>
          <strong>{specialItem.name}</strong> - RM{" "}
          {specialItem.price.toFixed(2)}
        </p>
        <p style={{ margin: 0, fontWeight: "bold", color: "#b3261e" }}>
          ⏰ Deal ends in: {timeLeft}
        </p>
      </div>
    </Link>
  );
}

export default SpecialBanner;
