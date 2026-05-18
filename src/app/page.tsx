"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Menu",
          id: "#products",
        },
        {
          name: "Our Story",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Otlob Bakery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Artisanal Goodness, Baked Fresh Daily."
      description="Experience the warmth of traditional baking combined with modern flavor profiles. From crusty sourdough to buttery pastries, Otlob Bakery brings the heart of the kitchen to your table."
      buttons={[
        {
          text: "Browse Menu",
          href: "#products",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/serious-young-redhead-curly-lady-sitting-cafe_171337-16952.jpg",
          imageAlt: "fresh artisan bread bakery background",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-sugar-cookies-with-orange-slices-dark-surface-cookie-biscuit-sweet-tea-cake_140725-118524.jpg",
          imageAlt: "pastries display case bakery",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-cooking-with-flour_23-2149517197.jpg",
          imageAlt: "flour dusting bakery kitchen table",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/painting-inspiration-supplies-placed-ready-be-painted-canvas_482257-127568.jpg",
          imageAlt: "bakery shop storefront morning light",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-shopping-food_23-2149187367.jpg",
          imageAlt: "fresh baguette stack wooden background",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-delicious-round-white-bread-cloth_23-2148438644.jpg",
          imageAlt: "pastry master preparing delicate cakes",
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
          content: "Our Passion for Perfection",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/bread-bakers-hands-ai-generated_268835-11301.jpg",
          alt: "baker at work bakery shop interior",
        },
        {
          type: "text",
          content: "At Otlob Bakery, every loaf is a testament to quality. We use organic ingredients and time-honored techniques to create authentic flavors that nourish and delight our community.",
        },
      ]}
      buttons={[
        {
          text: "Read Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Fresh Ingredients",
          subtitle: "Locally sourced",
          category: "Quality",
          value: "100%",
        },
        {
          id: "2",
          title: "No Preservatives",
          subtitle: "Clean eating",
          category: "Health",
          value: "Natural",
        },
        {
          id: "3",
          title: "Small Batches",
          subtitle: "Always fresh",
          category: "Care",
          value: "Artisan",
        },
        {
          id: "4",
          title: "Traditional Methods",
          subtitle: "Hand-kneaded",
          category: "Craft",
          value: "Authentic",
        },
        {
          id: "5",
          title: "Daily Baking",
          subtitle: "Fresh from oven",
          category: "Availability",
          value: "Daily",
        },
      ]}
      title="Why Choose Otlob?"
      description="We take pride in every detail of our process."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Sourdough Boule",
          price: "$8.50",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-bread-cutting-board_23-2148544801.jpg",
        },
        {
          id: "2",
          name: "Butter Croissant",
          price: "$3.75",
          variant: "Pastry",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-traditional-dessert-composition_23-2149143353.jpg",
        },
        {
          id: "3",
          name: "Rustic Baguette",
          price: "$4.50",
          variant: "Baguette",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-croissant-with-coffee_23-2148337182.jpg",
        },
        {
          id: "4",
          name: "Cinnamon Swirl",
          price: "$4.25",
          variant: "Sweet",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-cinnamon-rolls_23-2148904668.jpg",
        },
        {
          id: "5",
          name: "Rye Bread",
          price: "$7.00",
          variant: "Healthy",
          imageSrc: "http://img.b2bpic.net/free-photo/loaf-homemade-bread-wooden-cutting-board_53876-98267.jpg",
        },
        {
          id: "6",
          name: "Berry Tart",
          price: "$5.50",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-delicious-rustic-summer-berry-tartles_114579-20600.jpg",
        },
      ]}
      title="Daily Favorites"
      description="Freshly baked goodness available every single morning."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Amina S.",
          role: "Local",
          company: "Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/good-day-only-with-good-coffee_329181-2927.jpg",
        },
        {
          id: "2",
          name: "Omar F.",
          role: "Foodie",
          company: "Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-baker-talking-with-client_23-2149039005.jpg",
        },
        {
          id: "3",
          name: "Sarah H.",
          role: "Regular",
          company: "Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-kitchen-apron-with-coffee-croissant-enjoys-her-morning_343596-6650.jpg",
        },
        {
          id: "4",
          name: "Karim M.",
          role: "Fan",
          company: "Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mid-aged-couple-love-home_23-2147986285.jpg",
        },
        {
          id: "5",
          name: "Layla K.",
          role: "Local",
          company: "Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/satisfied-female-baker-looking-freshly-baked-croissant_23-2148189112.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "500+",
          label: "Daily Loaves",
        },
        {
          value: "4.9/5",
          label: "Customer Rating",
        },
        {
          value: "10 Years",
          label: "Baking Tradition",
        },
      ]}
      title="Community Voices"
      description="Hear what our loyal customers have to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you deliver?",
          content: "Yes, we offer local delivery via our app.",
        },
        {
          id: "2",
          title: "Are items fresh?",
          content: "Absolutely, everything is baked fresh at 4 AM every morning.",
        },
        {
          id: "3",
          title: "Do you cater events?",
          content: "We offer bulk catering for weddings and offices.",
        },
        {
          id: "4",
          title: "Do you have vegan options?",
          content: "We have a selection of vegan-friendly pastries baked daily.",
        },
        {
          id: "5",
          title: "Where are you located?",
          content: "We are situated in the heart of the downtown culinary district.",
        },
      ]}
      title="Common Questions"
      description="Find answers to our most popular inquiries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Visit or Reach Us"
      description="Have questions or want to place a custom order? Drop us a note."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Order/Inquiry",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/spring-marketing-sales_23-2151949780.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/still-life-colorful-overloaded-bullet-journal_23-2150168614.jpg"
      logoText="Otlob Bakery"
      columns={[
        {
          title: "Links",
          items: [
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Story",
              href: "#about",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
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
