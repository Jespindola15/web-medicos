"use client";

import { MessageCircle, Mail, Send } from 'lucide-react';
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
    <section id="contact" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight text-white">Contacto</h2>
                <p className="text-xl text-primary-foreground/90">
                  Estamos aquí para ayudarte. No dudes en enviarnos tu consulta o solicitar un turno.
                </p>
              </div>
              
              <div className="space-y-6">
                <Button size="lg" className="w-full h-16 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-lg font-bold gap-3 shadow-lg hover:shadow-[#25D366]/20 transition-all border-none">
                  <MessageCircle className="w-6 h-6 fill-white" />
                  Escribir por WhatsApp
                </Button>
                
                <div className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-white/70">Email de contacto</p>
                    <p className="text-lg font-medium text-white">contacto@drjuanperez.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Nombre completo</label>
                  <Input 
                    placeholder="Ej: Juan García" 
                    className="h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-xl text-slate-900"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Correo electrónico</label>
                  <Input 
                    type="email" 
                    placeholder="nombre@ejemplo.com" 
                    className="h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-xl text-slate-900"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1 text-slate-700">Tu consulta</label>
                  <Textarea 
                    placeholder="¿En qué podemos ayudarte?" 
                    className="min-h-[120px] bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-xl resize-none text-slate-900"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full h-14 rounded-xl text-base font-bold gap-2 bg-primary hover:bg-primary/90">
                  <Send className="w-4 h-4" />
                  Enviar consulta
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}