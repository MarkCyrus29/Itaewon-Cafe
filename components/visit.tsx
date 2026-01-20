"use client";

import { MapPin, Clock, Phone } from "lucide-react";
import { useState } from "react";

const locations = [
  {
    name: "Gulod, Batangas City",
    hours: "Open Daily from 6 AM to 1 AM",
    address: "Brgy. Gulod, Labac Highway, Batangas City",
    phone: "0945 756 2514",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.288912745765!2d121.07125837490754!3d13.761442886631455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd0504dcf6dbfb%3A0x12ca70b0ed822e61!2sItaewon%20St.%20Cafe%20-%20Gulod%20Batangas%20Branch!5e0!3m2!1sen!2sph!4v1768881654813!5m2!1sen!2sph",
  },
  {
    name: "Mataas na Lupa, Lipa City",
    hours: "Open Daily from 6 AM to 10 PM",
    address:
      "Cera Building, JP Laurel National Highway, Brgy. Mataas na Lupa, Lipa City. (Across De la Salle Lipa Main Entrance Gate)",
    phone: "0945 756 2514",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d484.0357444563056!2d121.14654855088631!3d13.941571660513477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd6d004bcac94f%3A0x12180b428c614cc7!2sItaewon%20St.%20Cafe%20-%20JPL%20Highway%20Lipa%20Branch!5e0!3m2!1sen!2sph!4v1768881593188!5m2!1sen!2sph",
  },
  {
    name: "Sambat, San Pascual Branch",
    hours: "Open Daily from 10 AM to 10 PM",
    address: "Brgy, Makalintal Ave, San Pascual, 4204 Batangas",
    phone: "0945 756 2514",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3874.647343481071!2d121.00882497490818!3d13.800120286596766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd0f8e2c7f27e9%3A0xf0e419f159222930!2sItaewon%20St.%20Cafe%20-%20San%20Pascual%20Branch!5e0!3m2!1sen!2sph!4v1768881778505!5m2!1sen!2sph",
  },
  {
    name: "Access Pier Road, Bolbok, Batangas City Branch",
    hours: "Open Daily from 8 AM to 12 MN",
    address: "Access Pier Road, Brgy. Bolbok, Batangas City",
    phone: "0945 756 2514",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.1725335914416!2d121.04635857490773!3d13.76846678662513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd0f157df1cc7f%3A0x1fe2378eb79355fd!2sItaewon%20St.%20Cafe%20-%20Bolbok%20Batangas%20Branch!5e0!3m2!1sen!2sph!4v1768881738429!5m2!1sen!2sph",
  },
  {
    name: "Bauan, Batangas Branch",
    hours: "Open Daily from 8 AM to 10 PM",
    address: "Q2Q5+X8J, S. Ylagan, Bauan, Batangas",
    phone: "0945 756 2514",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3874.8173352550434!2d121.00567807490808!3d13.789882586605968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd0f000488dfd7%3A0x92da46667e7f0ec7!2sItaewon%20St.%20Cafe%20-%20Bauan%20Batangas%20Branch!5e0!3m2!1sen!2sph!4v1768881692954!5m2!1sen!2sph",
  },
];

export function Visit() {
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  return (
    <section id="visit" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-[#8b7355] mb-4">
            Find Us
          </p>
          <h2 className="font-serif text-5xl font-bold text-gray-900">
            Visit Our Café
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info Column */}
          <div className="space-y-8">
            {/* Dropdown to select location */}
            <div>
              <label
                htmlFor="locations"
                className="block font-bold text-gray-900 mb-2"
              >
                Select Branch
              </label>
              <select
                id="locations"
                value={selectedLocation.name}
                onChange={(e) =>
                  setSelectedLocation(
                    locations.find((loc) => loc.name === e.target.value) ||
                      locations[0],
                  )
                }
                className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
              >
                {locations.map((loc) => (
                  <option key={loc.name} value={loc.name}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#e8dfd6] flex items-center justify-center">
                <MapPin className="text-[#8b7355]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Location</h3>
                <p className="text-gray-600">{selectedLocation.address}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#e8dfd6] flex items-center justify-center">
                <Clock className="text-[#8b7355]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Hours</h3>
                <p className="text-gray-600">{selectedLocation.hours}</p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#e8dfd6] flex items-center justify-center">
                <Phone className="text-[#8b7355]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Contact</h3>
                <p className="text-gray-600">{selectedLocation.phone}</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-4">
              <a
                href={`tel:${selectedLocation.phone}`}
                className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>

          {/* Map Column */}
          <div className="bg-[#f5f3f0] border border-primary/50 rounded-lg p-3 flex items-center justify-center min-h-96">
            <iframe
              title={`Google Maps - ${selectedLocation.name}`}
              src={selectedLocation.mapSrc}
              className="border-0 h-full w-full rounded-lg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
