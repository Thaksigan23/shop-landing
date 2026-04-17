export default function Products() {
  return (
    <section id="products" className="p-6">
      <h2 className="text-2xl font-bold text-center mb-6">
        Featured Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="border p-3 rounded">
          <img src="/tomato.jpg" alt="" />
          <h3>Fresh Tomatoes</h3>
          <p>Rs. 200/kg</p>
        </div>

        <div className="border p-3 rounded">
          <img src="/onion.jpg" alt="" />
          <h3>Onions</h3>
          <p>Rs. 180/kg</p>
        </div>
      </div>
    </section>
  )
}