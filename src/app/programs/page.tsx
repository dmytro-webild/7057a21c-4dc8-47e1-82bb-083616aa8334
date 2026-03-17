"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import FooterBase from "@/components/sections/footer/FooterBase";
import { BookOpen, CheckCircle } from "lucide-react";

export default function ProgramsPage() {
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
          title="Educational Programs"
          description="Explore our comprehensive, developmentally-appropriate programs designed to support each child's unique growth and potential."
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg?_wi=3",
              imageAlt: "Educational programs and classroom instruction",
            },
          ]}
          background={{
            variant: "radial-gradient",
          }}
        />
      </div>

      <div id="programs-overview" data-section="programs-overview">
        <ProductCardThree
          title="Programs by Grade Level"
          description="From Preschool through 8th Grade, we offer comprehensive, progressive education tailored to each developmental stage."
          tag="Age 3 to Grade 8"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "preschool",
              name: "Preschool (Ages 3–4)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-teacher-watching-kids-learn_23-2149389940.jpg?_wi=2",
              imageAlt: "Preschool classroom with age-appropriate learning centers",
            },
            {
              id: "lower-school",
              name: "Lower School (K–2)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/girls-explaining-exercise-boy_23-2147848796.jpg?_wi=2",
              imageAlt: "Lower school students engaged in collaborative projects",
            },
            {
              id: "upper-lower",
              name: "Upper Lower School (3–5)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/girl-sitting-classroom_23-2147658990.jpg?_wi=2",
              imageAlt: "Upper lower school students in advanced learning activities",
            },
            {
              id: "middle-school",
              name: "Middle School (6–8)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/college-mates-studying-together_23-2149038407.jpg?_wi=2",
              imageAlt: "Middle school students conducting hands-on experiments",
            },
          ]}
        />
      </div>

      <div id="program-features" data-section="program-features">
        <FeatureCardSeven
          title="What Makes Our Programs Special"
          description="Each program level is carefully designed to meet children's developmental needs while maintaining our commitment to progressive, student-centered education."
          tag="Program Highlights"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: 1,
              title: "Developmentally Appropriate",
              description: "We align our curriculum and pedagogy with each child's developmental stage, ensuring meaningful learning experiences and appropriate challenges.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-adults-with-social-media-addiction_23-2149324635.jpg?_wi=3",
              imageAlt: "Age-appropriate developmental learning",
            },
            {
              id: 2,
              title: "Integrated Curriculum",
              description: "Our interdisciplinary approach connects academics, arts, and social-emotional learning in meaningful, real-world contexts.",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-enjoying-park-with-her-sisters_23-2147840654.jpg?_wi=3",
              imageAlt: "Integrated and connected learning experiences",
            },
            {
              id: 3,
              title: "Teacher Expertise",
              description: "Our educators are trained in progressive pedagogy and child development, bringing passion, expertise, and personalized attention to each child.",
              imageSrc: "http://img.b2bpic.net/free-photo/teacher-with-students-doing-homework_1098-850.jpg?_wi=3",
              imageAlt: "Experienced educators and professional teachers",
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