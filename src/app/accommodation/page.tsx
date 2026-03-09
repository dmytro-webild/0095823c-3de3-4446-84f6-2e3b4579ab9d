"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Home, MapPin, Wifi } from "lucide-react";

export default function AccommodationPage() {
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

      <div id="accommodation-features" data-section="accommodation-features">
        <FeatureCardMedia
          title="Luxury Accommodation Details"
          description="Explore every thoughtfully curated feature designed for your comfort, relaxation, and connection with nature at Barnhaus."
          tag="Your Space"
          tagIcon={Home}
          tagAnimation="blur-reveal"
          features={[
            {
              id: "bedroom",
              title: "Scandinavian Bedroom",
              description:
                "Serene sleeping quarters with premium bedding, natural light, and minimalist design for ultimate relaxation.",
              tag: "Rest",
              imageSrc:
                "http://img.b2bpic.net/free-photo/cup-tea-cookies_23-2148832311.jpg?_wi=2",
              imageAlt: "Luxury bedroom interior",
            },
            {
              id: "kitchen",
              title: "Fully Equipped Kitchen",
              description:
                "Modern amenities for self-catering, including quality appliances and sustainable cookware.",
              tag: "Culinary",
              imageSrc:
                "http://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2150772131.jpg?_wi=2",
              imageAlt: "Modern kitchen design",
            },
            {
              id: "bathroom",
              title: "Spa Bathroom",
              description:
                "Luxurious spa-style bathroom with natural materials, eco-friendly toiletries, and rainfall shower.",
              tag: "Wellness",
              imageSrc:
                "http://img.b2bpic.net/free-photo/minimal-bathroom-authentic-interior-design_53876-126793.jpg?_wi=4",
              imageAlt: "Spa bathroom interior",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            {
              text: "View Gallery",
              href: "/gallery",
            },
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="accommodation-gallery" data-section="accommodation-gallery">
        <ProductCardFour
          title="Room Features & Amenities"
          description="Discover the spaces and amenities that make Barnhaus your ultimate eco-luxury destination."
          tag="What's Inside"
          tagIcon={Wifi}
          tagAnimation="blur-reveal"
          products={[
            {
              id: "bed",
              name: "Premium Bedding",
              price: "100% Organic",
              variant: "Egyptian Cotton",
              imageSrc:
                "http://img.b2bpic.net/free-photo/cup-tea-cookies_23-2148832311.jpg?_wi=3",
              imageAlt: "Premium bedding setup",
            },
            {
              id: "wifi",
              name: "High-Speed Wi-Fi",
              price: "Complimentary",
              variant: "Unlimited Access",
              imageSrc:
                "http://img.b2bpic.net/free-photo/woman-speaking-phone-sofa_23-2147778855.jpg?_wi=2",
              imageAlt: "Connected living space",
            },
            {
              id: "heating",
              name: "Climate Control",
              price: "Solar Powered",
              variant: "Efficient Heating",
              imageSrc:
                "http://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2150772131.jpg?_wi=3",
              imageAlt: "Climate control system",
            },
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="booking-cta" data-section="booking-cta">
        <ContactFaq
          ctaTitle="Book Your Stay Today"
          ctaDescription="Contact us to reserve your dates and begin your eco-luxury experience at Barnhaus."
          ctaButton={{ text: "Reserve Now", href: "/contact" }}
          ctaIcon={MapPin}
          useInvertedBackground={true}
          animationType="slide-up"
          accordionAnimationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What makes Barnhaus different from other retreats?",
              content:
                "Barnhaus uniquely combines Scandinavian minimalism with genuine eco-commitment. We're 100% solar-powered, use sustainable materials, and prioritize intimate experiences for 2 guests maximum.",
            },
            {
              id: "2",
              title: "What should I bring for my stay?",
              content:
                "We provide linens, eco-friendly toiletries, and all essentials. Bring personal items, comfortable clothing, and any medications. The area can be cool; we recommend layers.",
            },
            {
              id: "3",
              title: "Can I modify my reservation?",
              content:
                "Yes, we accommodate modifications based on availability. Contact us as soon as possible to adjust dates or add services. Standard policies apply.",
            },
          ]}
          showCard={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis logoText="Barnhaus" columns={footerColumns} />
      </div>
    </ThemeProvider>
  );
}