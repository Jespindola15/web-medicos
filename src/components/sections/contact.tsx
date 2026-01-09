"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { submitContactForm, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const initialState: FormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full lg:w-auto">
      {pending ? "Enviando..." : "Enviar Mensaje"}
    </Button>
  );
}

export default function ContactSection() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "¡Éxito!",
          description: state.message,
        });
        formRef.current?.reset();
      } else if (!state.errors) {
         toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Ponte en Contacto
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            ¿Tienes preguntas o estás listo para aplicar? Rellena el formulario a continuación y nuestro equipo se pondrá en contacto contigo en breve.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl">
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Tu Nombre"
                aria-describedby="name-error"
                required
                className="h-12"
              />
              {state.errors?.name && (
                <p id="name-error" className="text-sm text-destructive">
                  {state.errors.name[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Tu Correo Electrónico"
                aria-describedby="email-error"
                required
                 className="h-12"
              />
              {state.errors?.email && (
                <p id="email-error" className="text-sm text-destructive">
                  {state.errors.email[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Textarea
                id="message"
                name="message"
                placeholder="Tu Mensaje"
                rows={6}
                aria-describedby="message-error"
                required
              />
              {state.errors?.message && (
                <p id="message-error" className="text-sm text-destructive">
                  {state.errors.message[0]}
                </p>
              )}
            </div>
            <div className="text-center">
              <SubmitButton />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
