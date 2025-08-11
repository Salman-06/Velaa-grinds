import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Testimonial } from '@/types';
import { Star } from 'lucide-react';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.name.split(' ').map(n => n[0]).join('');
  return (
    <Card className="h-full bg-card">
      <CardContent className="p-6 flex flex-col items-center text-center h-full">
        <div className="flex text-accent mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
        </div>
        <p className="text-muted-foreground mb-6 flex-grow">"{testimonial.quote}"</p>
        <div className="flex items-center gap-4 mt-auto">
            <Avatar>
                <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} data-ai-hint="person portrait" />
                <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
