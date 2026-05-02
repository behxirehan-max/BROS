import React, { useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const posts = [
  {
    id: 1,
    title: "Viral Restaurant Reels",
    category: "Social Media",
    image: "/src/assets/posts/post1.png",
  },
  {
    id: 2,
    title: "Premium Salon Branding",
    category: "Content Strategy",
    image: "/src/assets/posts/post2.png",
  },
  {
    id: 3,
    title: "Gym Community Growth",
    category: "Paid Ads",
    image: "/src/assets/posts/post3.png",
  },
  {
    id: 4,
    title: "Cafe Aesthetic Shots",
    category: "Photography",
    image: "/src/assets/posts/post1.png",
  },
  {
    id: 5,
    title: "Local Business Ads",
    category: "Performance Marketing",
    image: "/src/assets/posts/post2.png",
  },
];

export function PostSlider() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);

  return (
    <section className="py-24 overflow-hidden bg-background/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeading
          eyebrow="Our Impact"
          title={
            <>
              Recent <span className="text-gradient">Viral Posts</span> we've managed
            </>
          }
        />
      </div>

      <div className="embla px-4 sm:px-0" ref={emblaRef}>
        <div className="embla__container flex gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="embla__slide flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0"
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl group bg-card glass border border-border/50"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                    {post.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
                  <div className="w-12 h-1 bg-gradient-primary rounded-full" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
