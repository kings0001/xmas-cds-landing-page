import Hero from "@/components/Hero";
import Giftsection from "@/components/Giftsection";
import FeaturedCategories from "@/components/FeaturedCategories";
import WhyChoose from "@/components/WhyChoose";
import HowItWorks from "@/components/HowItWorks";
import ProductSelection from "@/components/Productselection";
import PlaceOrderForm from "@/components/PlaceOrderForm";
import Quotesection from "@/components/Quotesection";
import TestimonialCarousel from "@/components/TestimonialCarousel";


export default function Home() {

    return (
      <div>
        <Hero />
        <Giftsection />
        <FeaturedCategories />
        <WhyChoose />
        <HowItWorks />
        <ProductSelection />
        <TestimonialCarousel />
        <PlaceOrderForm />
        <Quotesection />
      </div>
   
  )
}
