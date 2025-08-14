export default function NavComponent({ onHome, onMenu, onPayment, onContact }) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-gray-100 py-1 shadow-md backdrop-blur  ">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="font-extrabold tracking-tight">FlockByAhmed</div>
        <div className="flex gap-2">
          <button onClick={onHome} className="px-3 py-2 rounded hover:bg-gray-100">Home</button>
          <button onClick={onMenu} className="px-3 py-2 rounded hover:bg-gray-100">Menu</button>
          <button onClick={onPayment} className="px-3 py-2 rounded hover:bg-gray-100">Payment</button>
          <button onClick={onContact} className="px-3 py-2 rounded hover:bg-gray-100">Contact</button>
        </div>
      </div>
    </nav>
  );
}
