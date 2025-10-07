import Image from 'next/image';
import Link from 'next/link';
import {
  Car,
  HeartHandshake,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  {
    icon: HeartHandshake,
    title: 'Health Insurance',
    description: 'Comprehensive plans to protect your health and well-being.',
    href: '/products/health',
  },
  {
    icon: Car,
    title: 'Vehicle Insurance',
    description: 'Cover for your car against accidents, theft, and damages.',
    href: '/products/vehicle',
  },
  {
    icon: ShieldCheck,
    title: 'Life Insurance',
    description: 'Secure your family’s future with our term life policies.',
    href: '/products/life',
  },
  {
    icon: Plane,
    title: 'Travel Insurance',
    description: 'Travel with peace of mind, knowing you are covered globally.',
    href: '/products/travel',
  },
];

const whyChooseUs = [
  {
    icon: Users,
    title: 'Customer-Centric',
    description: 'We prioritize your needs with dedicated support and personalized advice.',
  },
  {
    icon: ThumbsUp,
    title: 'Easy Claims',
    description: 'Our streamlined process ensures your claims are handled quickly and fairly.',
  },
  {
    icon: Sparkles,
    title: 'Innovative Products',
    description: 'We constantly innovate to bring you the best and most relevant coverage.',
  },
];

const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Happy Customer',
    quote:
      'Ideal Insure made the process of getting health insurance so simple. Their agent was knowledgeable and helped me find the perfect plan for my family.',
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-avatar-1'),
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Business Owner',
    quote:
      'The claim process was surprisingly fast and hassle-free. I was back on the road in no time after my accident. Highly recommended!',
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-avatar-2'),
  },
  {
    id: '3',
    name: 'Emily Davis',
    title: 'World Traveler',
    quote:
      'Their travel insurance is a must-have. I had a medical emergency abroad, and Ideal Insure handled everything flawlessly. I couldn’t be more grateful.',
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-avatar-3'),
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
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
        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Secure Your Future, Today.
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Find peace of mind with our trusted insurance plans. We provide the
            protection you need for what matters most.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/quote">Get a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/products">Our Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Insurance Tailored for You
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Explore our range of products designed to fit your unique lifestyle
              and needs.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card key={product.title} className="text-center group hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit group-hover:scale-110 transition-transform duration-300">
                    <product.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="pt-4">{product.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{product.description}</p>
                  <Button asChild variant="link" className="mt-4 text-primary">
                    <Link href={product.href}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose Ideal Insure?
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              We are committed to providing you with an exceptional experience.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="mx-auto bg-accent/10 rounded-full p-4 w-fit mb-4">
                  <item.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              What Our Customers Say
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Real stories from people we are proud to protect.
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto mt-12"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col h-full">
                      <CardContent className="p-6 flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                            ))}
                          </div>
                          <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                        </div>
                        <div className="flex items-center mt-6">
                          {testimonial.avatar && (
                            <Avatar className="h-12 w-12 mr-4">
                              <AvatarImage src={testimonial.avatar.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.avatar.imageHint} />
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex"/>
            <CarouselNext className="hidden md:flex"/>
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-12 text-center shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-primary-foreground/80">
              Get a free, no-obligation quote today and see how Ideal Insure can protect you.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/quote">Request a Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
