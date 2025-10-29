import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartHandshake, Paintbrush, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
const missionImage = PlaceHolderImages.find(p => p.id === 'mission');
const storyImage = PlaceHolderImages.find(p => p.id === 'story');

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg mb-4">
            Kindred Canvas
          </h1>
          <p className="text-lg md:text-2xl mb-8 drop-shadow-md">
            Nurturing creativity and community in every child.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">Get Involved</Link>
          </Button>
        </div>
      </section>

      {/* Our Mission Section */}
      <section id="mission" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 flex items-center gap-3">
                <HeartHandshake className="w-10 h-10 text-primary" />
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Kindred Canvas, we believe that every child deserves a space to express themselves freely and creatively. Our mission is to provide a safe, inclusive, and inspiring environment where children can explore their artistic talents, build self-confidence, and form lasting friendships.
              </p>
              <p className="text-lg text-muted-foreground">
                Through art, we aim to empower the next generation, fostering a sense of community and shared purpose.
              </p>
            </div>
            <div className="order-1 md:order-2">
              {missionImage && (
                <Image
                  src={missionImage.imageUrl}
                  alt={missionImage.description}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl object-cover w-full h-auto"
                  data-ai-hint={missionImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Story Section */}
      <section id="story" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {storyImage && (
                <Image
                  src={storyImage.imageUrl}
                  alt={storyImage.description}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl object-cover w-full h-auto"
                  data-ai-hint={storyImage.imageHint}
                />
              )}
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 flex items-center gap-3">
                <Users className="w-10 h-10 text-primary" />
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 2015 by a group of passionate artists and educators, Kindred Canvas started as a small weekend workshop in a local community center. Witnessing the profound impact of art on children's development, we expanded our programs to reach more communities.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, we are a thriving non-profit organization, proud to have touched the lives of thousands of children through our workshops, mentorship programs, and public art projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <Paintbrush className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Join Us in Making a Difference
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Whether you are a parent, a volunteer, or a supporter, your contribution can help us bring the joy of art to more children. Explore our social media to see our latest projects or get in touch to find out how you can be a part of our story.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/social">Follow Our Journey</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
