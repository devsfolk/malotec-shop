"use client";

import { Bike, HandCoins } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getImage } from "@/lib/mock-data";

export function HeroSlider() {
  const slides = [
    {
      id: "hero-delivery",
      icon: <Bike className="h-12 w-12 text-primary" />,
      text: "Free delivery on all orders",
    },
    {
      id: "hero-payment",
      icon: <HandCoins className="h-12 w-12 text-primary" />,
      text: "First check, then pay",
    },
  ];

  return (
    <section className="w-full py-6 md:py-12">
      <Carousel
        className="w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {slides.map((slide) => {
            const imageData = getImage(slide.id);
            return (
              <CarouselItem key={slide.id}>
                <Card className="overflow-hidden bg-transparent border-0 shadow-none">
                  <CardContent className="relative flex aspect-[2/1] md:aspect-[3/1] items-center justify-center p-0">
                    <Image
                      src={imageData.imageUrl}
                      alt={imageData.description}
                      fill
                      className="object-cover brightness-50"
                      data-ai-hint={imageData.imageHint}
                    />
                    <div className="relative z-10 flex flex-col items-center gap-4 text-center text-primary-foreground p-4">
                      {slide.icon}
                      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        {slide.text}
                      </h2>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4" />
        <CarouselNext className="absolute right-4" />
      </Carousel>
    </section>
  );
}
