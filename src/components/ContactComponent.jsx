export default function ContactComponent() {
  return (
    <>
    <section id="contact" className="max-w-3xl mx-auto px-4 pt-14 pb-10">
      <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input className="border rounded-lg px-4 py-2" placeholder="Enter your name" />
          <input className="border rounded-lg px-4 py-2" placeholder="Enter your email address" type="email" />
        </div>
        <input className="border rounded-lg px-4 py-2 w-full" placeholder="Subject" />
        <textarea className="border rounded-lg px-4 py-2 w-full" rows="4" placeholder="Type your message here" />
        <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-lg">
          Send Message
        </button>
      </div>

   
    </section>
    </>
    
  );
}
