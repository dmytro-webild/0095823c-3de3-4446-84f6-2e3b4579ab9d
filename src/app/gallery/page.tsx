"use client";

import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import { Camera, ChevronRight } from "lucide-react";

export default function GalleryPage() {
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

      <div id="gallery-featured" data-section="gallery-featured">
        <FeatureCardMedia
          title="Visual Gallery"
          description="Explore the beauty of Barnhaus through curated imagery showcasing every aspect of your retreat."
          tag="Photo Gallery"
          tagIcon={Camera}
          tagAnimation="blur-reveal"
          features={[
            {
              id: "ext-1",
              title: "Exterior & Landscape",
              description: "Scandinavian architecture nestled in Tasmania's countryside, surrounded by native gardens and panoramic views.",
              tag: "Exterior",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-colorful-peacock-perched-wooden-hut-zoo_181624-1984.jpg?_wi=3",
              imageAlt: "Barnhaus exterior with garden views",
            },
            {
              id: "int-1",
              title: "Bedroom Sanctuary",
              description: "Minimalist luxury bedroom with natural light, premium bedding, and serene views of the countryside.",
              tag: "Bedroom",
              imageSrc: "http://img.b2bpic.net/free-photo/cup-tea-cookies_23-2148832311.jpg?_wi=4",
              imageAlt: "Minimalist bedroom interior",
            },
            {
              id: "int-2",
              title: "Kitchen Retreat",
              description: "Modern minimalist kitchen fully equipped with contemporary appliances and natural materials throughout.",
              tag: "Kitchen",
              imageSrc: "http://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2150772131.jpg?_wi=4",
              imageAlt: "Modern kitchen interior",
            },
            {
              id: "bath",
              title: "Spa Bathroom",
              description: "Luxury spa-inspired bathroom featuring natural materials, ambient lighting, and premium wellness amenities.",
              tag: "Bathroom",
              imageSrc: "http://img.b2bpic.net/free-photo/minimal-bathroom-authentic-interior-design_53876-126793.jpg?_wi=5",
              imageAlt: "Spa-style bathroom",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="gallery-grid" data-section="gallery-grid">
        <ProductCardFour
          title="Complete Space Gallery"
          description="Immerse yourself in the full visual experience of Barnhaus through our comprehensive gallery collection."
          tag="All Spaces"
          tagIcon={Camera}
          tagAnimation="blur-reveal"
          products={[
            {
              id: "ext-1",
              name: "Exterior & Landscape",
              price: "Scandinavian Design",
              variant: "Countryside Setting",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-colorful-peacock-perched-wooden-hut-zoo_181624-1984.jpg?_wi=4",
              imageAlt: "Barnhaus exterior with garden views",
            },
            {
              id: "int-1",
              name: "Bedroom Sanctuary",
              price: "Luxury Comfort",
              variant: "Natural Light",
              imageSrc: "http://img.b2bpic.net/free-photo/cup-tea-cookies_23-2148832311.jpg?_wi=5",
              imageAlt: "Minimalist bedroom interior",
            },
            {
              id: "int-2",
              name: "Kitchen Retreat",
              price: "Modern Minimalist",
              variant: "Fully Equipped",
              imageSrc: "http://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2150772131.jpg?_wi=5",
              imageAlt: "Modern kitchen interior",
            },
            {
              id: "bath",
              name: "Spa Bathroom",
              price: "Luxury Indulgence",
              variant: "Natural Materials",
              imageSrc: "http://img.b2bpic.net/free-photo/minimal-bathroom-authentic-interior-design_53876-126793.jpg?_wi=6",
              imageAlt: "Spa-style bathroom",
            },
            {
              id: "garden",
              name: "Private Garden",
              price: "Peaceful Outdoor",
              variant: "Native Flora",
              imageSrc: "http://img.b2bpic.net/free-photo/town-park-with-benches-fireplace_114579-13022.jpg?_wi=3",
              imageAlt: "Private garden space",
            },
            {
              id: "nature",
              name: "Surrounding Nature",
              price: "Scenic Landscape",
              variant: "Tasmania Countryside",
              imageSrc: "http://img.b2bpic.net/free-photo/grass-covered-sand-dunes_181624-38727.jpg?_wi=3",
              imageAlt: "Countryside landscape views",
            },
          ]}
          gridVariant="bento-grid"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          carouselMode="buttons"
          buttons={[]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="gallery-cta" data-section="gallery-cta">
        <section className="mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Ready to Experience Barnhaus?
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              These beautiful spaces await you. Book your stay now and discover the magic of sustainable luxury.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-primary-cta text-primary-cta-text rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Book Your Stay
              </Link>
              <Link
                href="/"
                className="px-8 py-3 border border-foreground text-foreground rounded-lg hover:bg-foreground/5 transition-colors font-medium"
              >
                Back to Home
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