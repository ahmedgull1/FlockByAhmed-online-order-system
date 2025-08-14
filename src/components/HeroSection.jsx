export default function HeroSection() {
  return (
    <section className="min-h-[60vh] grid mt-10 place-items-center bg-gradient-to-br from-orange-50 to-rose-50">
      <div className="max-w-3xl mx-auto text-center px-4 py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Fresh • Fast • Tasty
        </h1>
        <p className="mt-3 text-gray-600">
          Order your favorite meals and enjoy seamless checkout.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <a href="#menu" className="px-5 py-2 rounded-lg bg-orange-600 text-white hover:bg-orange-700">
            Explore Menu
          </a>
          <a href="#payment" className="px-5 py-2 rounded-lg border hover:bg-gray-100">
            Go to Payment
          </a>
        </div>
      </div>
    </section>
  );
}
