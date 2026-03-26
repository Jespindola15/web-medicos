import { MapPin, Clock } from 'lucide-react';

const locations = [
  {
    name: "Clínica Central",
    address: "Av. Libertador 1234, Consultorio 5B",
    city: "Buenos Aires, Argentina",
    hours: "Lun a Vie: 09:00 - 18:00",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.218841531834!2d-58.4261466!3d-34.5745912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59c771eb933%3A0x6b31480c5d7a45!2sAv.%20del%20Libertador%201234%2C%20C1425%20CABA!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
  },
  {
    name: "Centro Deportivo Integral",
    address: "Calle Falsa 456, Piso 2",
    city: "Buenos Aires, Argentina",
    hours: "Sábados: 09:00 - 13:00",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016887868367!2d-58.3815571!3d-34.6037389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9ad497743ad45%3A0x413c745299f8a2!2sObelisco!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
  }
];

export default function LocationsSection() {
  return (
    <section id="locations" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary">Lugares de atención</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {locations.map((loc, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-6 items-start hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-foreground">{loc.name}</h4>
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
          
          <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
            <iframe 
              src={locations[0].mapUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de la clínica"
              className="grayscale contrast-110 opacity-90 hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}