export default function MenuComponent() {
  const items = [
    { id: 1, name: "Margherita Pizza", price: 1200, oldPrice: 1500, desc: "Classic cheese & basil" },
    { id: 2, name: "Chicken Biryani", price: 950, oldPrice: 1100, desc: "Aromatic & spicy" },
    { id: 3, name: "Beef Burger", price: 850, oldPrice: 1000, desc: "Juicy patty, fresh bun" },
  ];

  return (
    <section id="menu" className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-2xl font-bold mb-6">Our Menu</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it) => (
          <div key={it.id} className="bg-white rounded-xl shadow p-5">
            <div className="font-semibold">{it.name}</div>
            <div className="text-sm text-gray-500">{it.desc}</div>
            
            {/* Price section */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="font-bold text-green-600">Rs {it.price}</span>
              <span className="text-gray-500 line-through">Rs {it.oldPrice}</span>
            </div>

            <button className="mt-4 w-full rounded-lg bg-gray-900 text-white py-2 hover:bg-gray-800">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
