 import logoimg from "../../../../assets/brands//amazon.png"
 
 const HowItWorks = () => {
  const data = [
    {
      title: "Booking Pick & Drop",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Cash On Delivery",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Delivery Hub",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Booking SME & Corporate",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
  ];

  return (
    <div className="w-11/12 mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8">How it Works</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#F4F7F8] rounded-xl p-7 shadow-sm border text-center"
          >
            <div className="text-4xl mb-4"><img src={logoimg} /></div>
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
