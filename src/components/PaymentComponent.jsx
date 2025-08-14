import { useState } from "react";

export default function PaymentComponent() {
  const [form, setForm] = useState({
    name: "",
    card: "",
    expiry: "",
    cvv: "",
    address: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.card || !form.expiry || !form.cvv) {
      setMessage("Please fill all required fields.");
      return;
    }
    setMessage("✅ Payment initiated successfully (demo).");
  };

  return (
    <section id="payment" className="max-w-3xl mx-auto px-4 py-14">
      <h2 className="text-2xl font-bold mb-6">Payment Process</h2>

      <form onSubmit={onSubmit} className="bg-white rounded-xl shadow p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Cardholder Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Enter your name "
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-orange-300"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Card Number</label>
          <input
            name="card"
            value={form.card}
            onChange={onChange}
            placeholder="Enter your card number"
            maxLength={19}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-orange-300"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Expiry (MM/YY)</label>
            <input
              name="expiry"
              value={form.expiry}
              onChange={onChange}
              placeholder="08/27"
              maxLength={5}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-orange-300"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">CVV</label>
            <input
              name="cvv"
              value={form.cvv}
              onChange={onChange}
              type="password"
              placeholder="123"
              maxLength={4}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-orange-300"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Billing Address</label>
          <input
            name="address"
            value={form.address}
            onChange={onChange}
            placeholder="Enter your current address"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-orange-300"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg"
        >
          Pay Now
        </button>

        {message && (
          <p className="text-sm mt-2 {message.includes('✅') ? 'text-green-600' : 'text-red-600'}">
            {message}
          </p>
        )}
      </form>

      <p className="text-xs text-gray-500 mt-3">
        *Demo only — integrate Stripe/PayPal/Razorpay in production.
      </p>
    </section>
  );
}
