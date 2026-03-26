"use client";

import { MessageCircle, Mail, Send, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function ContactSection() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensaje enviado",
      description: "Nos pondremos en contacto contigo a la brevedad.",
    });
  };

  return (
    <section id="contact" className="py-16 lg:py-32 bg-slate-50 text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-primary">Contacto</h2>
                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                  Estamos aquí para ayudarte a recuperar tu bienestar. Solicita un turno directamente por WhatsApp para una atención más ágil.
                </p>
              </div>
              
              <div className="space-y-4 lg:space-y-6">
                <Button size="lg" className="w-full h-16 lg:h-20 rounded-2xl lg:rounded-[2rem] bg-[#25D366] hover:bg-[#128C7E] text-xl lg:text-2xl font-bold gap-3 shadow-xl transition-all active:scale-95 border-none group">
                  <MessageCircle className="w-6 h-6 lg:w-8 lg:h-8 fill-white" />
                  Turno por WhatsApp
                </Button>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-4 lg:p-6 bg-white rounded-2xl lg:rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary/10 rounded-xl lg:rounded-2xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
                    </div>
                    <div className="overflow-hidden text-left">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email</p>
                      <p className="text-xs lg:text-sm font-bold text-foreground truncate">contacto@drjuanperez.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 lg:p-6 bg-white rounded-2xl lg:rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary/10 rounded-xl lg:rounded-2xl flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Teléfono</p>
                      <p className="text-xs lg:text-sm font-bold text-foreground">+54 11 1234-5678</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 lg:p-12 rounded-3xl lg:rounded-[3rem] shadow-xl border border-slate-50">
              <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
                <div className="space-y-2">
                  <label className="text-xs lg:text-sm font-bold ml-1 text-slate-700">Nombre completo</label>
                  <Input 
                    placeholder="Ej: Juan García" 
                    className="h-12 lg:h-14 bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-primary rounded-xl lg:rounded-2xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs lg:text-sm font-bold ml-1 text-slate-700">Correo electrónico</label>
                  <Input 
                    type="email" 
                    placeholder="nombre@ejemplo.com" 
                    className="h-12 lg:h-14 bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-primary rounded-xl lg:rounded-2xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs lg:text-sm font-bold ml-1 text-slate-700">Tu consulta</label>
                  <Textarea 
                    placeholder="¿En qué podemos ayudarte?" 
                    className="min-h-[120px] lg:min-h-[150px] bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-primary rounded-xl lg:rounded-2xl resize-none"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full h-14 lg:h-16 rounded-xl lg:rounded-2xl text-base lg:text-lg font-bold gap-3 bg-primary hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20">
                  <Send className="w-4 h-4 lg:w-5 lg:h-5" />
                  Enviar consulta
                </Button>
                <p className="text-center text-[10px] lg:text-sm text-muted-foreground pt-2">
                  Atención profesional en menos de 24hs.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
