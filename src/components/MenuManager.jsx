import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
  setMenuItemSpecial,
} from "../services/vendors.js";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], []);
  const [values, setValues] = useState(EMPTY);
  const [specialTimes, setSpecialTimes] = useState({});
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0)) {
      return setError("Name and a price above 0 are required.");
    }
    setError("");
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      });
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSetSpecial(itemId) {
    const endsAt = specialTimes[itemId];
    if (!endsAt) {
      return setError("Pick an end date and time before setting a special.");
    }
    setError("");
    try {
      await setMenuItemSpecial(vendorId, itemId, true, endsAt);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemoveSpecial(itemId) {
    setError("");
    try {
      await setMenuItemSpecial(vendorId, itemId, false, null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li
            key={item.id}
            className="cart-line"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                alignItems: "center",
              }}
            >
              <p className="cart-name" style={{ margin: 0 }}>
                {item.name} · RM {Number(item.price).toFixed(2)}{" "}
                {item.special && (
                  <span className="tag">⭐ Today's Special</span>
                )}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "center",
                }}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={item.available}
                    onChange={(e) =>
                      setItemAvailable(vendorId, item.id, e.target.checked)
                    }
                  />{" "}
                  Available
                </label>
                <button
                  type="button"
                  className="link danger"
                  onClick={() => deleteMenuItem(vendorId, item.id)}
                >
                  Delete
                </button>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <input
                type="datetime-local"
                aria-label={`Special end time for ${item.name}`}
                value={specialTimes[item.id] ?? ""}
                onChange={(e) =>
                  setSpecialTimes((prev) => ({
                    ...prev,
                    [item.id]: e.target.value,
                  }))
                }
                style={{ width: "auto" }}
              />
              <button
                type="button"
                className="btn btn-small"
                onClick={() => handleSetSpecial(item.id)}
              >
                Set Special
              </button>
              {item.special && (
                <button
                  type="button"
                  className="link danger"
                  onClick={() => handleRemoveSpecial(item.id)}
                >
                  Remove Special
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {["name", "description", "price", "category", "photoUrl"].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
            type={f === "price" ? "number" : "text"}
            value={values[f]}
            onChange={handleChange}
          />
        ))}
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
