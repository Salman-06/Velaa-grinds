import Image from 'next/image';
import { Award, Target, Users } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="bg-primary/5 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://images.unsplash.com/photo-1632923565835-6582b54f2105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxIb21lJTIwYXBwbGlhbmNlc3xlbnwwfHx8fDE3NTQ5MDM0MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Velaa Grinds Factory"
              width={500}
              height={500}
              className="rounded-lg shadow-lg"
              data-ai-hint="factory interior"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Four Decades of Engineering Excellence
            </h2>
            <p className="text-lg text-muted-foreground">
              Established in 1983, Velaa Grinds has been a pioneer in manufacturing robust and reliable home appliances. Our journey is built on a foundation of quality, innovation, and customer trust.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="p-4 rounded-lg">
                <Award className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-xl font-bold">Experience</h3>
                <p className="mt-1 text-muted-foreground">40+ years of industry leadership.</p>
              </div>
              <div className="p-4 rounded-lg">
                <Target className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-xl font-bold">Quality</h3>
                <p className="mt-1 text-muted-foreground">Uncompromising quality standards.</p>
              </div>
              <div className="p-4 rounded-lg">
                <Users className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-xl font-bold">Trust</h3>
                <p className="mt-1 text-muted-foreground">Trusted by millions of families.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
