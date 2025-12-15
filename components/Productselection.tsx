import Image from "next/image";

export default function ProductSelection() {
  const products = [
    {
      id: 1,
      title: "Branded Mug",
      price: "₦3,500",
      description:
        "A sleek ceramic mug designed to make every purchase memorable — durable, stylish and perfect for everyday use.",
      image: "/checkout/product1.svg",
    },
    {
      id: 2,
      title: "Premium Notebook",
      price: "₦3,500",
      description:
        "A premium hardcover notebook made for professionals. Perfect for jotting down ideas, plans and inspirations.",
      image: "/checkout/product2.svg",
      cover: true,
    },
    {
      id: 3,
      title: "Polo Shirt",
      price: "₦3,500",
      description:
        "Comfortable and stylish — our branded polo shirt combines professional appeal with everyday comfort.",
      image: "/checkout/product3.svg",
    },
    {
      id: 4,
      title: "Umbrella",
      price: "₦3,500",
      description:
        "A sturdy, wind-resistant branded umbrella for everyday protection and style — rain or shine.",
      image: "/checkout/product4.svg",
      cover: true,
    },
    {
      id: 5,
      title: "Branded Tote Bag",
      price: "₦3,500",
      description:
        "A reusable branded tote bag that merges style and practicality — ideal for daily errands or events.",
      image: "/checkout/product5.svg",
    },
    {
      id: 6,
      title: "Executive Water Flask",
      price: "₦3,500",
      description:
        "A premium stainless-steel flask designed to keep beverages hot or cold for hours — built for executives on the go.",
      image: "/checkout/product6.svg",
    },
  ];

  return (
    <div className="relative min-h-screen w-full">

      {/* Gradient background (MAIN background) */}
      <div className="absolute inset-0 bg-linear-to-b from-[#001C66] to-[#040B37] z-0"></div>

      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 z-10"
        style={{ backgroundImage: "url('/checkout-bg2.png')" }}
      ></div>

      {/* Page content */}
      <div className="relative z-20  px-4 py-16">
        <h1 className="text-white text-center text-2xl font-semibold tracking-wide mb-10">
          PRODUCT SELECTION & CHECKOUT
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 max-w-full md:max-w-[70%] mx-auto">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between"
            >
              <div>
                <div className="w-full h-40 relative mb-4">
                  <Image
                    src={item.image}
                    alt="product"
                    fill
                    className={item.cover ? "object-contain object-center scale-[1.4]" : "object-contain"}
                    // className="object-cover object-center "
                  />
                </div>

                <h2 className="text-[#000000] font-semibold mb-2">
                 {item.title}
                </h2>

                <p className="text-[#000000]  font-medium text-sm mb-4">
                 {item.description}
                </p>

                <div className="flex justify-between">
                  <p className="text-blue-700 font-bold text-sm mb-2">₦3,500</p>
                  <p className="font-normal text-sm mb-2"> 1 Dozen</p>
                </div>
                
              </div>

              <button className="bg-blue-700 text-white py-2 rounded-lg font-semibold mt-4 hover:bg-blue-800 transition">
                Place Order
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
