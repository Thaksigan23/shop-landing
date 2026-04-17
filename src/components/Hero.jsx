export default function Hero() {
  return (
    <section className="text-center py-16 bg-green-50">
      <h1 className="text-3xl sm:text-5xl font-bold">
        Fresh Farm Products 🌿
      </h1>

      <p className="mt-4 text-gray-600">
        Direct from our farm to your home
      </p>

      <a
        href="#products"
        className="mt-6 inline-block bg-green-600 text-white px-6 py-3 rounded"
      >
        Explore Products
      </a>
    </section>
  )
}