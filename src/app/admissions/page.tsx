"use client";

import Link from "next/link";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { ArrowRight, Star } from "lucide-react";

export default function AdmissionsPage() {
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
        { label: "About Us", href: "/" },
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
        { label: "Visit Us", href: "/admissions" },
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
            href: "/admissions",
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Begin Your Admission Journey"
          description="We welcome families who share our commitment to student-centered, progressive education. Let's get to know your child and your family."
          tag="Progressive Education in NYC"
          tagIcon={ArrowRight}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Apply Now",
              href: "/admissions",
            },
            {
              text: "Schedule a Tour",
              href: "/admissions",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg?_wi=4",
              imageAlt: "Modern classroom with students engaged in collaborative learning",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/kids-exploring-together-nature_23-2149002874.jpg?_wi=2",
              imageAlt: "Students exploring nature and outdoor education",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/children-paint-eggs-mother-teaches-children-sitting-white-table_1157-46104.jpg?_wi=2",
              imageAlt: "Children engaged in creative arts and hands-on learning",
            },
          ]}
          background={{
            variant: "radial-gradient",
          }}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          cardTitle="What Parents & Families Say"
          cardTag="Parent Testimonials"
          cardTagIcon={Star}
          cardAnimation="slide-up"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-senior-couple-hugging-with-trees-background_23-2147562100.jpg?_wi=2",
              imageAlt: "Parent headshot professional portrait smiling",
            },
            {
              id: "2",
              name: "Michael Chen",
              imageSrc: "http://img.b2bpic.net/free-photo/young-brunette-woman-wearing-casual-clothes-looking-away-side-with-smile-face-natural-expression-laughing-confident_839833-10725.jpg?_wi=2",
              imageAlt: "Parent headshot professional portrait warm smile",
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              imageSrc: "http://img.b2bpic.net/free-photo/polyamory-people-spending-time-together_23-2149301984.jpg?_wi=2",
              imageAlt: "Diverse parent portrait professional headshot smiling",
            },
            {
              id: "4",
              name: "David Kim",
              imageSrc: "http://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg?_wi=2",
              imageAlt: "Parent professional headshot portrait smiling warmly",
            },
            {
              id: "5",
              name: "Jessica Patel",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-senior-couple-cuddling_23-2148333669.jpg?_wi=2",
              imageAlt: "Parent portrait professional headshot warm smile",
            },
            {
              id: "6",
              name: "James O'Sullivan",
              imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-smiling_1149-601.jpg?_wi=2",
              imageAlt: "Parent professional portrait headshot smiling",
            },
          ]}
        />
      </div>

      <div id="cta-contact" data-section="cta-contact">
        <ContactCTA
          tag="Ready to Learn More?"
          tagIcon={ArrowRight}
          tagAnimation="slide-up"
          title="Schedule Your School Tour Today"
          description="Visit our campus and experience the Bank Street difference firsthand. Speak with our admissions team about how we can support your child's growth and learning journey."
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/admissions",
            },
            {
              text: "Contact Us",
              href: "/admissions",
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