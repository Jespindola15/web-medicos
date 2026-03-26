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
      description: "Nos pondremos en contacto contigo a la brevedad para confirmar tu consulta.",
    });
  };

  return (
    <section id="contact" className="py-32 bg-slate-50 text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-5xl font-bold tracking-tight text-primary">Contacto</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Estamos aquí para ayudarte a recuperar tu bienestar. No dudes en enviar tu consulta o solicitar un turno directamente por WhatsApp para una atención más ágil.
                </p>
              </div>
              
              <div className="space-y-6">
                <Button size="lg" className="w-full h-20 rounded-[2rem] bg-[#25D366] hover:bg-[#128C7E] text-2xl font-bold gap-4 shadow-2xl shadow-[#25D366]/30 transition-all hover:scale-[1.02] border-none group">
                  <MessageCircle className="w-8 h-8 fill-white group-hover:scale-110 transition-transform" />
                  Solicitar Turno por WhatsApp
                </Button>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</p>
                      <p className="text-sm font-bold text-foreground truncate">contacto@drjuanperez.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                      <PhoneCall className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Teléfono</p>
                      <p className="text-sm font-bold text-foreground">+54 11 1234-5678</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Nombre completo</label>
                  <Input 
                    placeholder="Ej: Juan García" 
                    className="h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-2xl text-slate-900 border-none ring-1 ring-slate-200"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Correo electrónico</label>
                  <Input 
                    type="email" 
                    placeholder="nombre@ejemplo.com" 
                    className="h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-2xl text-slate-900 border-none ring-1 ring-slate-200"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Tu consulta</label>
                  <Textarea 
                    placeholder="¿En qué podemos ayudarte?" 
                    className="min-h-[150px] bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-2xl resize-none text-slate-900 border-none ring-1 ring-slate-200"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full h-16 rounded-2xl text-lg font-bold gap-3 bg-primary hover:bg-primary/90 transition-all hover:scale-[1.01] shadow-lg shadow-primary/20">
                  <Send className="w-5 h-5" />
                  Enviar consulta profesional
                </Button>
                <p className="text-center text-sm text-muted-foreground pt-2">
                  Atención personalizada y profesional en menos de 24hs.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
