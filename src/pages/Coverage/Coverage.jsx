import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css"
import { useLoaderData } from "react-router";
const Coverage = () => {

    // { google map}
  const position = [23.6850, 90.3563];
  const serviesCenters =useLoaderData()
  const mapRef=useRef(null)
//   console.log(serviesCenters);

   {/* serch */}

const handelserch = e=>{
    e.preventDefault();
    const location= e.target.location.value
    const district = serviesCenters.find(c=>c.district.toLowerCase().includes(location.toLowerCase()));
    if(district){
        const coord =[district.latitude, district.longitude]

        // go to the location
        mapRef.current.flyTo(coord, 14)
        // console.log( district ,coord);
    }
}
  return (
    <div>
      <h2 className="text-5xl">We are available in 64 districts J</h2>


      {/* serch */}
      <div>
     <form onSubmit={handelserch}>
        <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" className="grow" name= "location" placeholder="Search" />
   
</label>
     </form>
      </div>


      {/* google  map */}
      <div className="border w-full h-[800px]">
        <MapContainer 

        center={position}
         zoom={7}
          scrollWheelZoom={false}
          ref={mapRef}
          className="h-[800px]"
          >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
            {/* lopp salate hobe */}
        {
            serviesCenters.map((center,index) => <Marker
             key={index}         
            position={[center.latitude, center.
           longitude]
            }>
            <Popup>
            <strong>{center.district}</strong> <br /> Service Area:{ center.covered_area.join( ", ")}
            </Popup>
          </Marker>)
        }
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
