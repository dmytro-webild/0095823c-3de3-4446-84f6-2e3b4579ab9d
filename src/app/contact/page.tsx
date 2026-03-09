"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { MapPin } from "lucide-react";

export default function ContactPage() {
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

      <div id="cta-contact" data-section="cta-contact">
        <ContactFaq
          ctaTitle="Ready to Escape?"
          ctaDescription="Connect with us to book your unforgettable Barnhaus retreat or ask any questions."
          ctaButton={{
            text: "Get in Touch",
            href: "/contact",
          }}
          ctaIcon={MapPin}
          useInvertedBackground={true}
          animationType="slide-up"
          accordionAnimationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What are the check-in and check-out times?",
              content:
                "Standard check-in is 3:00 PM and check-out is 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability.",
            },
            {
              id: "2",
              title: "Is the retreat suitable for families with children?",
              content:
                "Barnhaus accommodates 2 guests maximum. While not designed for large families, parents with infants or toddlers are welcome. Please discuss your specific needs when booking.",
            },
            {
              id: "3",
              title: "What connectivity and services are available?",
              content:
                "High-speed Wi-Fi is complimentary. Mobile service varies by provider. We're located 25km from Forthside village with general supplies; however, we recommend purchasing essentials in advance.",
            },
            {
              id: "4",
              title: "Are there dining options nearby?",
              content:
                "We provide a fully equipped kitchen for self-catering. Several restaurants and cafes are within 30 minutes' drive. We can recommend local favorites upon request.",
            },
          ]}
          showCard={true}
        />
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