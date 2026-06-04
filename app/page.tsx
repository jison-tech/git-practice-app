import Image from "next/image";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: "₹120000",
    },
    {
      id: 2,
      name: "MacBook Pro",
      price: "₹200000",
    },
    {
      id: 3,
      name: "AirPods Pro",
      price: "₹25000",
    },
  ];

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-8">
        Git Practice Store
      </h1>

      <div className="grid grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-5"
          >
            <h2 className="text-xl font-bold">
              {product.name}
            </h2>

            <p>{product.price}</p>

            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
  Buy Now
</button>
<nav className="bg-black text-white p-4 mb-4 rounded">
  Git Practice Navbar
</nav>

<<<<<<< HEAD
<select className="border p-2 rounded">
  <option>All</option>
  <option>Mobiles</option>
  <option>Laptops</option>
</select>
=======
<input
  type="text"
  placeholder="Search products..."
  className="border p-2 rounded w-full mb-5"
/>
<p className="mb-4">
  Total Products: {products.length}
</p>
>>>>>>> origin/feature-search
          </div>
        ))}
      </div>
    </main>
  );
}