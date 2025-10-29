import { ContactForm } from './contact-form';
import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact - Kindred Canvas',
  description: 'Get in touch with us. We would love to hear from you!',
};

export default function ContactPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Have a question, a suggestion, or want to volunteer? We're excited to hear from you! Fill out the form, and a member of our team will get back to you as soon as possible.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-full">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Our Location</h3>
                  <p className="text-muted-foreground">123 Artful Avenue, Creativity City, 45678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-full">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Email Us</h3>
                  <p className="text-muted-foreground">hello@kindredcanvas.org</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-full">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Call Us</h3>
                  <p className="text-muted-foreground">(123) 456-7890</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-background p-8 rounded-lg shadow-2xl">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
