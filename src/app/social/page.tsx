import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Social - Kindred Canvas',
  description: 'Connect with us on social media and see our latest projects and stories.',
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com", color: "bg-blue-600" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "bg-pink-500" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com", color: "bg-sky-500" },
];

export default function SocialPage() {
  const socialImages = PlaceHolderImages.filter(p => p.id.startsWith('social'));

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
          Connect With Us
        </h1>
        <p className="text-lg text-muted-foreground mb-12">
          Follow our journey, see the latest creations from our workshops, and stay updated on our events. We love sharing our stories with you!
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {socialLinks.map((social) => (
          <Link href={social.href} key={social.name} target="_blank" rel="noopener noreferrer">
            <Card className="group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-0">
              <CardContent className={`p-8 flex flex-col items-center justify-center text-white ${social.color}`}>
                <social.icon className="w-16 h-16 mb-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-xl font-bold font-headline">{social.name}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold mb-8">From Our Feed</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {socialImages.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg aspect-square">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={500}
                height={500}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
