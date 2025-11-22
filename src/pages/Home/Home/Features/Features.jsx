import bannerimg1 from "../../../../assets/banner/banner1.png";
import bannerimg2 from "../../../../assets/banner/banner2.png";
import bannerimg3 from "../../../../assets/banner/banner3.png";

const Features = () => {
  const features = [
    {
      title: "Live Parcel Tracking",
      desc: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
      img: bannerimg1,  // fixed
    },
    {
      title: "100% Safe Delivery",
      desc: "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
      img: bannerimg2,  // fixed
    },
    {
      title: "24/7 Call Center Support",
      desc: "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
      img: bannerimg3,  // fixed
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-6">
      {features.map((feature, index) => (
        <div key={index} className="flex flex-col md:flex-row items-center gap-6 bg-gray-50 p-6 rounded-lg shadow-sm">
          <div className="flex-shrink-0 w-24 h-24">
            <img src={feature.img} alt={feature.title} className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Features;
