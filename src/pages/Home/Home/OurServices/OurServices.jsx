import React from "react";
import logoimg from "../../../../assets/brands//amazon.png"
const OurServices = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      desc: "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours.",
      color: "white",
    },
    {
      title: "Nationwide Delivery",
      desc: "We deliver parcels nationwide with home delivery in every district; ensuring your products reach customers within 48–72 hours.",
      color: "lime",
    },
    {
      title: "Fulfillment Solution",
      desc: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
      color: "white",
    },
    {
      title: "Cash on Home Delivery",
      desc: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      color: "white",
    },
    {
      title: "Corporate Service / Contract In Logistics",
      desc: "Customized corporate services which include warehouse and inventory management support.",
      color: "white",
    },
    {
      title: "Parcel Return",
      desc: "Through our reverse logistics facility we allow and assist customers to return or exchange their products.",
      color: "white",
    },
  ];

  return (
    <div className="bg-[#003A37] text-white py-20 px-4 rounded-t-3xl mt-10">
      <div className="w-11/12 mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>

        <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
          From personal packages to business shipments — we deliver on time, every time.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, idx) => (
            <div
              key={idx}
              className={`
                p-8 rounded-xl shadow-xl cursor-pointer 
                transition-all duration-300
                ${
                  item.color === "lime"
                    ? "bg-white hover:bg-[#D4F957] text-black"
                    : "bg-white hover:bg-[#D4F957] text-black"
                }
              `}
            >
              <div className="text-4xl mb-3"><img src={logoimg}/></div>

              <h3 className="text-xl font-bold mb-2">{item.title}</h3>

              <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
