"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Heart, CheckCircle } from "lucide-react";

export default function AboutPage() {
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
          title="Our Mission & Philosophy"
          description="Bank Street School has been a leader in progressive education for generations, committed to fostering critical thinking, creativity, and a genuine love of learning in every child."
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg?_wi=2",
              imageAlt: "Bank Street School classroom with engaged students",
            },
          ]}
          background={{
            variant: "radial-gradient",
          }}
        />
      </div>

      <div id="about-content" data-section="about-content">
        <TextAbout
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          title="A Legacy of Progressive Education Excellence"
          useInvertedBackground={false}
          buttons={[
            {
              text: "Learn More",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="values" data-section="values">
        <FeatureCardSeven
          title="Our Core Values"
          description="We believe in nurturing whole children through progressive, student-centered education that celebrates individuality, fosters critical thinking, and builds strong communities."
          tag="What We Stand For"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: 1,
              title: "Student-Centered Approach",
              description: "Each child is unique. We design our curriculum and teaching methods to honor individual learning styles, interests, and developmental stages.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-adults-with-social-media-addiction_23-2149324635.jpg?_wi=2",
              imageAlt: "Student-centered learning environment",
            },
            {
              id: 2,
              title: "Community & Belonging",
              description: "We create a warm, inclusive environment where every child, family, and staff member feels valued, heard, and supported in their journey.",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-enjoying-park-with-her-sisters_23-2147840654.jpg?_wi=2",
              imageAlt: "Community gathering and belonging",
            },
            {
              id: 3,
              title: "Critical Thinking & Creativity",
              description: "We encourage children to question, explore, create, and solve problems in ways that develop independent thought and imagination.",
              imageSrc: "http://img.b2bpic.net/free-photo/teacher-with-students-doing-homework_1098-850.jpg?_wi=2",
              imageAlt: "Students engaged in critical thinking",
            },
          ]}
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