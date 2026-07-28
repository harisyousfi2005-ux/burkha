export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <nav className="flex justify-between items-center p-6 shadow-md">
        <h1 className="text-2xl font-bold">Burkha Website</h1>
        <div className="space-x-6">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <section className="text-center py-24">
        <h1 className="text-6xl font-bold">
          Elegant & Premium Burkhas
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Discover modern Islamic fashion with comfort and elegance.
        </p>

        <button className="mt-8 px-6 py-3 bg-black text-white rounded-lg">
          Shop Now
        </button>
      </section>
    </main>
  );
}