import { ChevronDown } from "lucide-react";

const ProductAccordion = ({ description }: { description: string }) => {
  const sections = [
    { title: "Product Details", text: description || "No description provided." },
    { title: "Care Instructions", text: "Care instructions will be available when this page is connected." },
    { title: "Shipping & Returns", text: "Shipping and return details will be available when this page is connected." },
  ];

  return (
    <div className="shop-product-accordion">
      {sections.map((section) => (
        <details key={section.title} className="group shop-product-accordion-item">
          <summary className="shop-product-accordion-summary">
            {section.title}
            <ChevronDown aria-hidden="true" size={21} className="shop-product-accordion-chevron-down" />
          </summary>
          <p className="shop-product-accordion-content">{section.text}</p>
        </details>
      ))}
    </div>
  );
};

export default ProductAccordion;
