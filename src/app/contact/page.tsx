"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Mail, Phone, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Programs", id: "programs" },
    { name: "Admissions", id: "admissions" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Quick Links",
      items: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Programs", href: "/programs" },
        { label: "Admissions", href: "/admissions" },
      ],
    },
    {
      title: "Programs",
      items: [
        { label: "Preschool", href: "/programs" },
        { label: "Lower School", href: "/programs" },
        { label: "Middle School", href: "/programs" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Phone", href: "tel:+12125800089" },
        { label: "Email", href: "mailto:admissions@bankstreetschool.org" },
        { label: "Visit Us", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="compact"
      sizing="medium"
      background="floatingGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Bank Street School"
          navItems={navItems}
          button={{
            text: "Schedule a Tour",
            href: "/contact",
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Get in Touch"
          description="Have questions? We'd love to hear from you. Contact our admissions team or schedule a campus visit today."
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg?_wi=5",
              imageAlt: "Bank Street School classroom environment",
            },
          ]}
          background={{
            variant: "radial-gradient",
          }}
        />
      </div>

      <div id="contact-form" data-section="contact-form">
        <ContactCTA
          tag="We're Here to Help"
          tagIcon={ArrowRight}
          tagAnimation="slide-up"
          title="Contact Bank Street School"
          description="Whether you have questions about admissions, programs, or want to schedule a tour, our team is ready to connect with you and your family."
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/contact",
            },
            {
              text: "Email Us",
              href: "mailto:admissions@bankstreetschool.org",
            },
          ]}
          buttonAnimation="slide-up"
          background={{
            variant: "animated-grid",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Bank Street School for Children"
          copyrightText="© 2025 Bank Street School for Children. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}