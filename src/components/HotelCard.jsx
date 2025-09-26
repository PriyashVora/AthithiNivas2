import axios from "axios";
import { useEffect, useState } from "react";

export default function HotelCard() {
  const [hotels, setHotels] = useState([]);
  const fetchHotels = async () => {
    const response = await axios.get("http://localhost:3000/api/v1/hotels");
    setHotels(response.data);
  };
  useEffect(() => {
    fetchHotels();
  }, []);
  console.log("heije",hotels)
  return (
    <>
    {hotels.map((hotel) => (
      <div
      key={hotel.hotel_id}
      className="border rounded-lg shadow hover:shadow-lg transition w-full"
      >
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-48 object-cover rounded-t-lg"
          />
        <div className="p-4">
          <h3 className="font-bold text-lg">{hotel.name}</h3>
          <p className="text-gray-600">{hotel.location}</p>
          <p className="text-amber-600 font-bold mt-2">₹{hotel.price}/night</p>
          <p className="text-sm text-gray-500">⭐ {hotel.rating}</p>
        </div>
      </div>
    ))}
    </>
  );
}
