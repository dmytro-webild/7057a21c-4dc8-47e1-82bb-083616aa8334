"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Sparkles, Heart, CheckCircle, BookOpen, Star, ArrowRight } from "lucide-react";

export default function HomePage() {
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
          title="Where Children Learn to Think, Create, and Grow"
          description="Discover Bank Street School's progressive, student-centered approach to education. We empower young minds through critical thinking, creativity, and community."
          tag="Progressive Education in NYC"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Schedule a Tour",
              href: "/contact",
            },
            {
              text: "Apply Now",
              href: "/admissions",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg?_wi=1",
              imageAlt: "Modern classroom with students engaged in collaborative learning",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/kids-exploring-together-nature_23-2149002874.jpg?_wi=1",
              imageAlt: "Students exploring nature and outdoor education",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/children-paint-eggs-mother-teaches-children-sitting-white-table_1157-46104.jpg?_wi=1",
              imageAlt: "Children engaged in creative arts and hands-on learning",
            },
          ]}
          background={{
            variant: "radial-gradient",
          }}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Philosophy"
          tagIcon={Heart}
          tagAnimation="slide-up"
          title="Progressive Education for the Modern Child"
          useInvertedBackground={false}
          buttons={[
            {
              text: "Learn Our Approach",
              href: "/about",
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Why Parents Choose Bank Street"
          description="We combine rigorous academics with a deep commitment to child-centered learning. Our students develop strong critical thinking skills and a genuine love of learning."
          tag="Key Benefits"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: 1,
              title: "Student-Centered Learning",
              description: "We prioritize each child's individual growth, learning style, and interests. Students are active participants in their education, not passive recipients.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-adults-with-social-media-addiction_23-2149324635.jpg?_wi=1",
              imageAlt: "Teachers engaging students in discussion-based learning",
            },
            {
              id: 2,
              title: "Strong Community",
              description: "Our vibrant school community brings together families, educators, and staff who share a commitment to excellence and belonging for every child.",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-enjoying-park-with-her-sisters_23-2147840654.jpg?_wi=1",
              imageAlt: "School community event with families gathering together",
            },
            {
              id: 3,
              title: "Experienced Educators",
              description: "Our faculty are passionate, dedicated professionals with deep expertise in progressive education and child development.",
              imageSrc: "http://img.b2bpic.net/free-photo/teacher-with-students-doing-homework_1098-850.jpg?_wi=1",
              imageAlt: "Dedicated teachers providing personalized instruction",
            },
            {
              id: 4,
              title: "Holistic Development",
              description: "We nurture intellectual, social, emotional, and physical growth through integrated academics, arts, and hands-on experiences.",
              imageSrc: "http://img.b2bpic.net/free-photo/sports-family-training-summer-forest_1157-35258.jpg",
              imageAlt: "Students engaged in arts, athletics, and enrichment activities",
            },
          ]}
        />
      </div>

      <div id="programs" data-section="programs">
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
              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-teacher-watching-kids-learn_23-2149389940.jpg?_wi=1",
              imageAlt: "Preschool classroom with age-appropriate learning centers",
            },
            {
              id: "lower-school",
              name: "Lower School (K–2)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/girls-explaining-exercise-boy_23-2147848796.jpg?_wi=1",
              imageAlt: "Lower school students engaged in collaborative projects",
            },
            {
              id: "upper-lower",
              name: "Upper Lower School (3–5)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/girl-sitting-classroom_23-2147658990.jpg?_wi=1",
              imageAlt: "Upper lower school students in advanced learning activities",
            },
            {
              id: "middle-school",
              name: "Middle School (6–8)",
              price: "Inquiry",
              imageSrc: "http://img.b2bpic.net/free-photo/college-mates-studying-together_23-2149038407.jpg?_wi=1",
              imageAlt: "Middle school students conducting hands-on experiments",
            },
          ]}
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
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-senior-couple-hugging-with-trees-background_23-2147562100.jpg?_wi=1",
              imageAlt: "Sarah Johnson testimonial",
            },
            {
              id: "2",
              name: "Michael Chen",
              imageSrc: "http://img.b2bpic.net/free-photo/young-brunette-woman-wearing-casual-clothes-looking-away-side-with-smile-face-natural-expression-laughing-confident_839833-10725.jpg?_wi=1",
              imageAlt: "Michael Chen testimonial",
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              imageSrc: "http://img.b2bpic.net/free-photo/polyamory-people-spending-time-together_23-2149301984.jpg?_wi=1",
              imageAlt: "Emily Rodriguez testimonial",
            },
            {
              id: "4",
              name: "David Kim",
              imageSrc: "http://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg?_wi=1",
              imageAlt: "David Kim testimonial",
            },
            {
              id: "5",
              name: "Jessica Patel",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-senior-couple-cuddling_23-2148333669.jpg?_wi=1",
              imageAlt: "Jessica Patel testimonial",
            },
            {
              id: "6",
              name: "James O'Sullivan",
              imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-smiling_1149-601.jpg?_wi=1",
              imageAlt: "James O'Sullivan testimonial",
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
              href: "/contact",
            },
            {
              text: "Contact Us",
              href: "/contact",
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