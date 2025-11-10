
import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import emailjs from 'emailjs-com';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

// Define the form schema with validation rules
const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Veuillez entrer une adresse e-mail valide"),
  phone: z.string().optional(),
  subject: z.string().min(5, "L'objet doit contenir au moins 5 caractères"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères")
});

type FormValues = z.infer<typeof formSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    }
  });

  // Form submission handler
  const onSubmit = async (data: FormValues) => {
    console.log("Form data submitted:", data);
    setIsSubmitting(true);
    
    // Prepare template parameters
    const templateParams = {
      to_email: "mohamed.chaabouni.01@gmail.com",
      from_name: data.name,
      from_email: data.email,
      from_phone: data.phone || "Non spécifié",
      subject: data.subject,
      message: data.message
    };
    
    try {
      // Send email
      // Note: You need to replace these IDs with your own EmailJS account details
      // Sign up at emailjs.com to get your own service_id, template_id and user_id
      await emailjs.send(
        "default_service", // service_id
        "template_contact", // template_id
        templateParams,
        "YOUR_USER_ID" // user_id
      );
      
      toast.success("Votre message a été envoyé!", {
        description: "Nous vous répondrons dans les plus brefs délais."
      });
      
      // Reset form after successful submission
      form.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      toast.error("Échec de l'envoi du message", {
        description: "Veuillez réessayer plus tard ou nous contacter par téléphone."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-ortho-blue-dark">
          Contactez-nous
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white shadow-md rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold mb-6 text-ortho-gray-dark">
              Envoyez-nous un message
            </h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom*</FormLabel>
                      <FormControl>
                        <Input placeholder="Votre nom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email*</FormLabel>
                        <FormControl>
                          <Input placeholder="votre@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Téléphone</FormLabel>
                        <FormControl>
                          <Input placeholder="+33 1 23 45 67 89" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Objet*</FormLabel>
                      <FormControl>
                        <Input placeholder="Sujet de votre message" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message*</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Détaillez votre demande ici..." 
                          className="min-h-[150px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-ortho-blue hover:bg-ortho-blue-dark"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                </Button>
              </form>
            </Form>
          </div>
          
          {/* Contact Information */}
          <div className="flex flex-col">
            <div className="bg-white shadow-md rounded-lg p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-6 text-ortho-gray-dark">
                Nos coordonnées
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="text-ortho-blue mr-4 mt-1" />
                  <div>
                    <h3 className="font-medium">Téléphone</h3>
                    <p className="text-ortho-gray-dark">+216 74 247 747</p>
                    <p className="text-sm text-gray-500">Lun-Ven, 8h-17h</p>
                    <p className="text-sm text-gray-500">Sam, 8h-13h</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="text-ortho-blue mr-4 mt-1" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-ortho-gray-dark">espamed20800400@gmail.com</p>
                    <p className="text-sm text-gray-500">Nous répondons sous 24h</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="text-ortho-blue mr-4 mt-1" />
                  <div>
                    <h3 className="font-medium">Adresse</h3>
                    <p className="text-ortho-gray-dark">
                    1 Rue Taieb Charfi<br />
                    3000 Sfax
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Business Hours */}
            <div className="bg-white shadow-md rounded-lg p-6 md:p-8">
              <h2 className="text-2xl font-semibold mb-6 text-ortho-gray-dark">
                Horaires d'ouverture
              </h2>
              
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="font-medium">8h - 17h</span>
                </li>
                <li className="flex justify-between">
                  <span>Samedi</span>
                  <span className="font-medium">8h - 13h</span>
                </li>
                <li className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="font-medium">Fermé</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
