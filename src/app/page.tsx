"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Aura Social"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Elevating Brands in the Digital Age"
      description="We craft sophisticated, high-impact social media strategies designed to position your brand as a market leader. Your growth, our expertise."
      testimonials={[
        {
          name: "Sarah Miller",
          handle: "@smiller_ceo",
          testimonial: "Aura transformed our brand presence completely. Truly a premium experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-boards-mdf-material_23-2149418517.jpg?_wi=1",
          imageAlt: "luxurious dark abstract background",
        },
        {
          name: "James Vance",
          handle: "@jvance_ent",
          testimonial: "The ROI on their strategy was beyond our expectations. Incredible team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-document-restaurant_23-2147876637.jpg",
          imageAlt: "luxurious dark abstract background",
        },
        {
          name: "Elena Rossi",
          handle: "@erossi_creative",
          testimonial: "Sophisticated designs and data-driven insights. Exactly what we needed.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg?_wi=1",
          imageAlt: "luxurious dark abstract background",
        },
        {
          name: "Mark Sterling",
          handle: "@msterling_inc",
          testimonial: "Working with Aura felt like having an extension of our internal team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-standing-with-crossed-arms-isolated-dark-textured-background_613910-18164.jpg?_wi=1",
          imageAlt: "luxurious dark abstract background",
        },
        {
          name: "Chloe Dupont",
          handle: "@cdupont_brand",
          testimonial: "Luxury meets strategy. Their team knows the premium space perfectly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photos-handsome-man_23-2148532556.jpg?_wi=1",
          imageAlt: "luxurious dark abstract background",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-boards-mdf-material_23-2149418517.jpg?_wi=2"
      imageAlt="luxurious dark abstract background"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-dining-table-arrangement_23-2150312216.jpg",
          alt: "High angle dining table arrangement",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-crockery-with-teapot_23-2148798079.jpg",
          alt: "Top view of crockery with teapot",
        },
        {
          src: "http://img.b2bpic.net/free-photo/still-life-device-table_23-2150994346.jpg",
          alt: "Still life of device on table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/light-falling-wooden-abstract-design_53876-95420.jpg",
          alt: "Light falling on a wooden abstract design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-4617.jpg",
          alt: "Close-up portrait of a smiling blonde businesswoman",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Performance Marketing",
        },
        {
          type: "text",
          text: "Brand Strategy",
        },
        {
          type: "text",
          text: "Content Production",
        },
        {
          type: "text",
          text: "Social Growth",
        },
        {
          type: "text",
          text: "Digital Presence",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Future of",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/businesswoman-working-document-restaurant_23-2147876637.jpg",
          alt: "luxury agency boardroom team",
        },
        {
          type: "text",
          content: "Brand Growth",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Generic content creation",
          "One-size-fits-all strategies",
          "Low engagement tactics",
          "Outdated market models",
          "Irrelevant traffic acquisition",
        ],
      }}
      positiveCard={{
        items: [
          "Data-driven brand growth",
          "Custom high-impact visuals",
          "Luxury brand positioning",
          "Predictive audience modeling",
          "Seamless cross-platform scaling",
        ],
      }}
      title="Premium Agency Services"
      description="We specialize in tailored growth strategies, high-conversion content, and authoritative brand management."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "400%",
          title: "Avg. Growth",
          items: [
            "Consistent monthly growth",
            "Measurable community expansion",
          ],
        },
        {
          id: "m2",
          value: "95%",
          title: "Client Retention",
          items: [
            "Long-term partnership focus",
            "High satisfaction rates",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "Brand Presence",
          items: [
            "Global engagement",
            "Always-on strategy",
          ],
        },
      ]}
      title="Driving Real Results"
      description="Evidence-based strategies that turn engagement into measurable brand loyalty."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      members={[
        {
          id: "t1",
          name: "Julian Thorne",
          role: "Creative Director",
          description: "15+ years of digital luxury branding experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-sceptical-buisnessman-with-beard-dark-clothing-is-standing-dark-photo-studio_613910-12652.jpg",
        },
        {
          id: "t2",
          name: "Ava Chen",
          role: "Lead Strategist",
          description: "Expert in high-growth social acquisition.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-sensual-blonde-business-woman-dressed-formal-suit-blue-shirt-isolated-dark-background_613910-19399.jpg",
        },
        {
          id: "t3",
          name: "Liam Scott",
          role: "Data Lead",
          description: "Specialist in predictive engagement models.",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-brown-classic-jacket-with-crossing-arms-isolated-dark-background_613910-6555.jpg",
        },
      ]}
      title="Meet the Strategists"
      description="A collective of industry experts focused on high-end brand transformation."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "CEO",
          company: "LuxBrand",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          company: "Innovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-standing-with-crossed-arms-isolated-dark-textured-background_613910-18164.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Emily Ross",
          role: "Marketing",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photos-handsome-man_23-2148532556.jpg?_wi=2",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Manager",
          company: "Startup",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/professional-young-woman-with-eyeglasses_23-2148452643.jpg",
        },
        {
          id: "5",
          name: "Chloe Dupont",
          role: "Creative",
          company: "Design",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businessman-works-laptop_1163-5473.jpg",
        },
      ]}
      title="Partnering with Leaders"
      description="We define success by the brands we elevate."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do you define premium?",
          content: "We focus on quality, tailored high-impact strategy over high-volume standard approaches.",
        },
        {
          id: "f2",
          title: "What is the onboarding process?",
          content: "Our 30-day deep dive ensures every campaign aligns perfectly with your business goals.",
        },
        {
          id: "f3",
          title: "Do you work globally?",
          content: "Yes, we serve clients in 12+ countries with localized digital strategy expertise.",
        },
      ]}
      title="Agency Insights"
      description="Common questions regarding our premium engagement models."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="Get Started"
      title="Request a Consultation"
      description="Begin your transformation with a custom audit of your digital presence."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-half-face-business-woman_23-2148336844.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Aura Social"
      columns={[
        {
          title: "Agency",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Inquire",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
