export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-sm bg-white">
      
      <h1 className="text-lg font-bold text-green-600">
        Thooddakkaaran 🌿
      </h1>

      <a
        href="#products"
        className="bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        Shop Now
      </a>
    </nav>
  )
}