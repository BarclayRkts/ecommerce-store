const ProductPrice = ({ price }: { price: number }) => (
  <p className="shop-product-price">
    {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price)}
  </p>
);

export default ProductPrice;
