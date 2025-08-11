'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { productQueryChatbot } from '@/ai/flows/product-query-chatbot';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';

const formSchema = z.object({
  query: z.string().min(1, 'Message cannot be empty'),
});

type Message = {
  text: string;
  isUser: boolean;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: '',
    },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const userMessage: Message = { text: values.query, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();
    setIsThinking(true);

    try {
      const result = await productQueryChatbot({ query: values.query });
      const botMessage: Message = { text: result.response, isUser: false };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        text: 'Sorry, I am having trouble connecting. Please try again later.',
        isUser: false,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="rounded-full h-16 w-16 shadow-lg animate-pulse"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle chatbot"
        >
          {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
        </Button>
      </div>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50">
          <Card className="w-[350px] h-[500px] flex flex-col shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                <CardTitle className="font-headline text-lg">Velaa Assistant</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-0 overflow-hidden">
              <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    <div className="flex gap-3 text-sm">
                        <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full items-center justify-center bg-primary/10">
                            <Bot className="h-5 w-5 text-primary" />
                        </span>
                        <div className="p-3 rounded-lg bg-muted">
                            <p>Hello! How can I help you with Velaa Grinds products today?</p>
                        </div>
                    </div>
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex gap-3 text-sm max-w-[85%] ${msg.isUser ? 'justify-end ml-auto' : 'justify-start'}`}>
                      {!msg.isUser && (
                         <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full items-center justify-center bg-primary/10">
                            <Bot className="h-5 w-5 text-primary" />
                        </span>
                      )}
                      <div className={`p-3 rounded-lg ${msg.isUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p>{msg.text}</p>
                      </div>
                      {msg.isUser && (
                        <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full items-center justify-center bg-accent/10">
                            <User className="h-5 w-5 text-accent" />
                        </span>
                      )}
                    </div>
                  ))}
                  {isThinking && (
                    <div className="flex gap-3 text-sm">
                        <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full items-center justify-center bg-primary/10">
                            <Bot className="h-5 w-5 text-primary" />
                        </span>
                        <div className="p-3 rounded-lg bg-muted flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                           <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:0.2s]"></div>
                           <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:0.4s]"></div>
                        </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center space-x-2">
                  <FormField
                    control={form.control}
                    name="query"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input placeholder="Ask about products..." {...field} disabled={isThinking} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="icon" disabled={isThinking}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}
