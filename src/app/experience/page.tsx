"use client";

import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import { Heart, Star } from "lucide-react";

export default function ExperiencePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Accommodation", id: "/accommodation" },
    { name: "Gallery", id: "/gallery" },
    { name: "Experience", id: "/experience" },
    { name: "Sustainability", id: "/sustainability" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      items: [
        { label: "Home", href: "/" },
        { label: "Accommodation", href: "/accommodation" },
        { label: "Gallery", href: "/gallery" },
      ],
    },
    {
      items: [
        { label: "Experience", href: "/experience" },
        { label: "Sustainability", href: "/sustainability" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      items: [
        { label: "Phone", href: "tel:+61437994552" },
        { label: "Email", href: "mailto:hello@compasshut.com" },
        { label: "Address", href: "#" },
      ],
    },
    {
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms & Conditions", href: "#" },
        { label: "Accessibility", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="largeSizeMediumTitles"
      background="floatingGradient"
      cardStyle="inset"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="Barnhaus" navItems={navItems} />
      </div>

      <div id="experience-activities" data-section="experience-activities">
        <FeatureCardMedia
          title="Craft Your Perfect Experience"
          description="From sunrise meditations to moonlit stargazing, design a retreat tailored to your desires. Each experience is thoughtfully curated to deepen your connection with nature and yourself."
          tag="Experiences"
          tagIcon={Heart}
          tagAnimation="blur-reveal"
          features={[
            {
              id: "nature-walks",
              title: "Guided Nature Exploration",
              description: "Discover Tasmania's pristine landscapes on curated walking trails surrounding the retreat. Expert guides share insights into local ecosystems and native wildlife.",
              tag: "Adventure",
              imageSrc: "http://img.b2bpic.net/free-photo/grass-covered-sand-dunes_181624-38727.jpg?_wi=4",
              imageAlt: "Nature trail countryside landscape",
            },
            {
              id: "romantic-moments",
              title: "Romantic Getaways",
              description: "Celebrate your love story in an intimate setting designed for connection. Sunset dinners, champagne on the garden terrace, and private moments in nature.",
              tag: "Romance",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-colorful-peacock-perched-wooden-hut-zoo_181624-1984.jpg?_wi=5",
              imageAlt: "Exterior luxury retreat setting",
            },
            {
              id: "wellness",
              title: "Wellness & Relaxation",
              description: "Rejuvenate through guided wellness sessions, spa treatments, meditation spaces, and the natural healing power of Tasmania's countryside.",
              tag: "Well-being",
              imageSrc: "http://img.b2bpic.net/free-photo/minimal-bathroom-authentic-interior-design_53876-126793.jpg?_wi=7",
              imageAlt: "Spa bathroom interior",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="experience-testimonials" data-section="experience-testimonials">
        <TestimonialCardTen
          title="Guest Experiences at Barnhaus"
          description="Real stories from travelers who discovered magic at our retreat."
          tag="Guest Stories"
          tagIcon={Star}
          tagAnimation="blur-reveal"
          testimonials={[
            {
              id: "1",
              title: "An Unforgettable Romantic Escape",
              quote: "We celebrated our 10th anniversary at Barnhaus, and it was absolutely magical. The intimate setting, stunning views, and thoughtful touches made it the most special retreat we've ever experienced. We can't wait to return.",
              name: "Sarah & James Mitchell",
              role: "Anniversary Travelers",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-romantic-couple-autumn-park-having-fun_482257-34153.jpg?_wi=2",
              imageAlt: "Happy couple guests",
            },
            {
              id: "2",
              title: "Nature Connection Like Never Before",
              quote: "As someone living in the city, staying at Barnhaus reconnected me with nature in a profound way. The guided walks were enlightening, and simply being in this serene space healed parts of my soul I didn't know needed healing.",
              name: "David Chen",
              role: "Urban Visitor",
              imageSrc: "http://img.b2bpic.net/free-photo/mature-grey-beard-businessman-wearing-casual-grey-jacket-looking-thru-tree-trunks-leaning-one-life-after-40-years-concept-problems-depression-middle-age-crisis_549566-1022.jpg?_wi=2",
              imageAlt: "David Chen portrait",
            },
            {
              id: "3",
              title: "Sustainability That Actually Feels Luxurious",
              quote: "I was skeptical about eco-friendly accommodations, but Barnhaus proved that sustainable living doesn't mean compromising on comfort. Every detail reflects genuine care for both guests and the planet. Truly exceptional.",
              name: "Emma Rodriguez",
              role: "Conscious Traveler",
              imageSrc: "http://img.b2bpic.net/free-photo/shocked-young-woman-getting-good-news_1262-20415.jpg?_wi=2",
              imageAlt: "Emma Rodriguez portrait",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="experience-cta" data-section="experience-cta">
        <section className="mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Begin Your Journey
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Experience the perfect blend of nature, luxury, and wellness. Your unforgettable Barnhaus retreat awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-primary-cta text-primary-cta-text rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Book Your Experience
              </Link>
              <Link
                href="/gallery"
                className="px-8 py-3 border border-foreground text-foreground rounded-lg hover:bg-foreground/5 transition-colors font-medium"
              >
                Explore Gallery
              </Link>
            </div>
          </div>
        </section>
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Barnhaus"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}