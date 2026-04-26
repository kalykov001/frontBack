import "./products.css";
interface IProductsProps {
  product: Products;
}
interface Products {
  name: string;
  age: number;
}
const Products = ({ product }: IProductsProps) => {
  return (
    <div className="card">
      <h3>
        <span>Name:</span> {product?.name}
      </h3>
      <p>
        <span>Age:</span> {product?.age}
      </p>
    </div>
  );
};

export default Products;
