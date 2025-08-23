import Banner from "@/components/Banner";
import ProductHighlight from "@/components/ProductHighlight";
import PromoSection from "@/components/Promo";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3">
        <ProductHighlight></ProductHighlight>
      </div>
      <PromoSection></PromoSection>
    </div>
  );
}
