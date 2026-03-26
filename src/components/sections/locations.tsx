
import { MapPin, Clock, Map as MapIcon } from 'lucide-react';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';

const locations = [
  {
    name: "Clínica Central",
    address: "Av. Libertador 1234, Consultorio 5B",
    city: "Buenos Aires, Argentina",
    hours: "Lun a Vie: 09:00 - 18:00",
  },
  {
    name: "Centro Deportivo Integral",
    address: "Calle Falsa 456, Piso 2",
    city: "Buenos Aires, Argentina",
    hours: "Sábados: 09:00 - 13:00",
  }
];

export default function LocationsSection() {
  const mapImage = getImageById('map-placeholder');

  return (
    <section id="locations" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Lugares de atención</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {locations.map((loc, index) => (
              <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-6 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-bold">{loc.name}</h4>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">{loc.address}</p>
                    <p className="text-muted-foreground">{loc.city}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary pt-2">
                    <Clock className="w-4 h-4" />
                    {loc.hours}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-2 bg-primary/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative aspect-video rounded-2xl overflow-hidden border-4 border-white shadow-xl">
              {mapImage && (
                <Image 
                  src={mapImage.imageUrl}
                  alt="Ubicación en mapa"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  data-ai-hint="map"
                />
              )}
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                <div className="bg-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
                  <MapIcon className="w-5 h-5 text-primary" />
                  <span className="font-bold">Ver en Google Maps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
