"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Leaf } from "lucide-react";

export default function SustainabilityPage() {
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

      <div id="sustainability" data-section="sustainability">
        <FeatureCardMedia
          title="Eco-Conscious Innovation"
          description="Barnhaus demonstrates that luxury and sustainability can coexist beautifully, with every system designed to minimize environmental impact while maximizing guest comfort."
          tag="Sustainability"
          tagIcon={Leaf}
          tagAnimation="blur-reveal"
          features={[
            {
              id: "solar",
              title: "100% Solar Powered",
              description:
                "Advanced solar panels provide all energy needs, with backup systems ensuring uninterrupted comfort.",
              tag: "Renewable Energy",
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-engineer-working-energy-innovations_23-2148820158.jpg?_wi=2",
              imageAlt: "Solar panel renewable energy system",
            },
            {
              id: "water",
              title: "Rainwater Harvesting",
              description:
                "Sophisticated collection and filtration systems capture and purify rainwater for household use.",
              tag: "Water Conservation",
              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-hands-man-beautiful-thai-costumes-splashing-with-water-bowl-temple-songkran-festival-thai-new-year-family-day-april_1150-61779.jpg?_wi=2",
              imageAlt: "Water conservation system",
            },
            {
              id: "materials",
              title: "Organic, Sustainable Materials",
              description:
                "Sourced responsibly, our materials include reclaimed wood, natural textiles, and non-toxic finishes.",
              tag: "Eco-Materials",
              imageSrc:
                "http://img.b2bpic.net/free-photo/top-view-plants-laboratory-glassware_23-2148785032.jpg?_wi=2",
              imageAlt: "Natural sustainable building materials",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            {
              text: "Learn More About Our Practices",
              href: "/sustainability",
            },
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          faqs={[
            {
              id: "1",
              title: "How is Barnhaus powered?",
              content:
                "Barnhaus is powered entirely by advanced solar panel systems with battery backup storage. On rare occasions of extended cloud cover, backup systems ensure continuous power without compromising your comfort.",
            },
            {
              id: "2",
              title: "How does the water system work?",
              content:
                "Sophisticated rainwater harvesting systems capture and filter rainwater for all household use, including washing and toilet flushing. The system includes multiple filtration stages and regular maintenance checks to ensure purity and safety.",
            },
            {
              id: "3",
              title: "What materials were used in construction?",
              content:
                "Barnhaus was built using sustainably sourced materials including reclaimed timber, non-toxic finishes, and recycled or upcycled fixtures. Every material choice prioritizes environmental impact and durability.",
            },
            {
              id: "4",
              title: "What is your waste management approach?",
              content:
                "We operate a zero-waste policy with composting systems for organic matter, recycling programs for all recyclables, and minimal packaging. Guests are encouraged to participate in our sustainable practices.",
            },
            {
              id: "5",
              title: "How are carbon emissions offset?",
              content:
                "Beyond our renewable energy generation, we offset remaining emissions through verified carbon credit programs supporting native forest protection and restoration in Tasmania.",
            },
            {
              id: "6",
              title: "Can guests learn more about sustainability during their stay?",
              content:
                "Absolutely! We provide detailed guides about our systems and offer optional tours with staff to explain our eco-friendly infrastructure. Many guests appreciate understanding the sustainable features during their stay.",
            },
          ]}
          sideTitle="Sustainability Practices"
          sideDescription="Understanding our commitment to environmental excellence and responsible tourism."
          textPosition="left"
          faqsAnimation="slide-up"
          animationType="smooth"
          useInvertedBackground={false}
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