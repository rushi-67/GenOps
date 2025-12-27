import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, Target, BrainCircuit } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import Logo from '@/components/logo';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero');

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Smart Calibration',
    description: 'AI-driven assessment crafts a unique learning path that perfectly matches your skill level, keeping you engaged and challenged.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Immersive Gamification',
    description: 'Turn learning into an epic adventure. Conquer "Boss Battles" and explore a fantasy world as you master new concepts.',
  },
  {
    icon: <Target className="h-10 w-10 text-primary" />,
    title: 'Real-Time Tracking',
    description: 'Our AI identifies your weak spots and assigns "Side Quests" (micro-lessons) to ensure you achieve mastery before moving on.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <Button asChild variant="ghost">
          <Link href="/dashboard">Login</Link>
        </Button>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
            Turn Learning into an Epic Adventure
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            CareeBoost replaces the boring classroom with an Adaptive Gamified Learning Ecosystem. We fuse RPG mechanics with AI to transform education from a passive task into an active "Quest."
          </p>
          <Button asChild size="lg" className="font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow">
            <Link href="/assessment">Start Your Quest!</Link>
          </Button>
          {heroImage && (
            <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={800}
                data-ai-hint={heroImage.imageHint}
                className="w-full"
                priority
              />
            </div>
          )}
        </section>

        <section id="features" className="bg-primary/5 py-20 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">The CareeBoost Advantage</h2>
              <p className="mt-4 text-lg text-muted-foreground">How we make learning unforgettable.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Contact Us</h2>
              <p className="mt-4 text-lg text-muted-foreground">Have questions? We'd love to hear from you.</p>
            </div>
            <Card className="max-w-2xl mx-auto">
                <CardContent className="p-6">
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input placeholder="Your Name" />
                            <Input type="email" placeholder="Your Email" />
                        </div>
                        <Input placeholder="Subject" />
                        <Textarea placeholder="Your Message" rows={5} />
                        <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CareeBoost. All rights reserved.</p>
      </footer>
    </div>
  );
}
