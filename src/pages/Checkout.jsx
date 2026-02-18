import React, { useState } from "react";
import "../styles/checkout.css";

const Checkout = ({ cartItems }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit =  () => {
    if (!cartItems.length) {
      alert("Your cart is empty!");
      return;
    }

    const orderMessage = `Order for ${form.name}
Total: ₹${total}
Items:
${cartItems
  .map((i) => `${i.name} x ${i.quantity} = ₹${i.price * i.quantity}`)
  .join("\n")}

Address:
${form.address},
${form.city},
${form.pincode}

Phone: ${form.phone}
`;

    const url = `https://wa.me/?text=${encodeURIComponent(orderMessage)}`;
    window.open(url, "_blank");
  };
   

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      <div className="summary">
        <h3>Order Summary</h3>
        <p>Items: {cartItems.length}</p>
        <p><b>Total: ₹{total}</b></p>
      </div>

      {["name", "phone", "address", "city", "pincode"].map((field) => (
        <input
          key={field}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          value={form[field]}
          onChange={(e) =>
            setForm({ ...form, [field]: e.target.value })
          }
        />
      ))}

      <button onClick={handleSubmit}>
        Confirm & Send via WhatsApp
      </button>
    </div>
    
  


  );
};



export default Checkout;
