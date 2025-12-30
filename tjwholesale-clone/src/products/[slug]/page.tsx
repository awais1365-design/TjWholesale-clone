// // src/app/product/[slug]/page.tsx
// import { products } from "@/data/products";
// import AddToCart from "@/components/AddToCart";

// export default function ProductPage({ params }: any) {
//   const product = products.find((p) => p.slug === params.slug);

//   if (!product) return <p>Product not found</p>;

//   return (
//     <div className="p-6 grid md:grid-cols-2 gap-6">
//       <img src={product.image} className="w-full rounded" />
//       <div>
//         <h1 className="text-2xl font-bold">{product.title}</h1>
//         <p className="my-4">{product.description}</p>
//         <p className="text-xl font-semibold">Rs {product.price}</p>
//         <AddToCart product={product} />
//       </div>
//     </div>
//   );
// }
