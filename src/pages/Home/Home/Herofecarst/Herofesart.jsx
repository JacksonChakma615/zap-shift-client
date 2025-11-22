 import React from 'react';
 
 const Herofesart = () => {
    return (
        <section
className="w-full rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10"
style={{
backgroundColor: '#003B44',
backgroundImage: 'url(/background-curve.png)',
backgroundSize: 'cover',
backgroundPosition: 'center',
}}
>
{/* Left Content */}
<div className="max-w-xl space-y-5 text-white">
<h1 className="text-4xl font-bold leading-tight">
Merchant and Customer Satisfaction <br /> is Our First Priority
</h1>


<p className="text-lg text-gray-200 leading-relaxed">
We offer the lowest delivery charge with the highest value along with
100% safety of your product. Pathao courier delivers your parcels in
every corner of Bangladesh right on time.
</p>


<div className="flex flex-wrap gap-4">
<button className="bg-[#B7FF47] text-[#003B44] font-semibold px-6 py-3 rounded-full hover:opacity-90 transition">
Become a Merchant
</button>


<button className="border border-[#B7FF47] text-[#B7FF47] font-semibold px-6 py-3 rounded-full hover:bg-[#B7FF47] hover:text-[#003B44] transition">
Earn with ZapShift Courier
</button>
</div>
</div>


{/* Right Image (Same as Screenshot) */}
<div className="flex justify-center items-center w-full md:w-1/2">
<img
src="/courier-box-illustration.png"
alt="parcel boxes"
className="w-full max-w-md"
/>
</div>
</section>
);
}
  
 
 export default Herofesart;