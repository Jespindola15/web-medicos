export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-white rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white">Sobre el profesional</h2>
            <div className="w-20 h-1.5 bg-white mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-6">
              <p className="text-lg text-primary-foreground/90 leading-relaxed">
                Soy el Dr. Juan Pérez, médico especialista en Traumatología y Ortopedia con subespecialidad en Medicina del Deporte. Mi carrera se ha centrado en proporcionar soluciones avanzadas y mínimamente invasivas para lesiones del aparato locomotor.
              </p>
              <p className="text-lg text-primary-foreground/90 leading-relaxed">
                Mi enfoque de trabajo prioriza la comunicación clara con el paciente, asegurando que cada persona comprenda su diagnóstico y las opciones de tratamiento disponibles. Utilizo tecnología de vanguardia y protocolos basados en las últimas investigaciones científicas para garantizar una recuperación segura y eficiente.
              </p>
              <p className="text-lg text-primary-foreground/90 leading-relaxed">
                He tenido el privilegio de trabajar con atletas de alto rendimiento, lo que me ha permitido perfeccionar técnicas de rehabilitación que ahora aplico a todos mis pacientes, independientemente de su nivel de actividad física.
              </p>
            </div>
            
            <div className="md:col-span-2 space-y-8 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 shadow-xl">
              <div>
                <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Áreas de conocimiento</h4>
                <ul className="space-y-3">
                  {["Cirugía Artroscópica", "Traumatología Deportiva", "Ortopedia Regenerativa", "Rehabilitación Kinésica"].map((area) => (
                    <li key={area} className="flex items-center gap-3 text-white font-medium">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-white/20">
                <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">Idiomas</h4>
                <p className="text-sm font-medium text-white/90">Español, Inglés, Portugués</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}