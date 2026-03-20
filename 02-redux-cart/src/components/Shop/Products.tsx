import ProductItem from "./ProductItem";
import classes from "./Products.module.css";

const DUMMY_PRODUCTS = [
  { id: "p1", title: "My First Book", price: 20, description: "something" },
  { id: "p2", title: "Learning React", price: 25, description: "React basics" },
  {
    id: "p3",
    title: "Advanced JavaScript",
    price: 30,
    description: "Deep dive JS",
  },
  {
    id: "p4",
    title: "CSS Mastery",
    price: 18,
    description: "Modern CSS tricks",
  },
  {
    id: "p5",
    title: "HTML Guide",
    price: 15,
    description: "HTML fundamentals",
  },
  {
    id: "p6",
    title: "Node.js Essentials",
    price: 28,
    description: "Backend basics",
  },
  {
    id: "p7",
    title: "Fullstack Dev",
    price: 40,
    description: "Frontend + Backend",
  },
  {
    id: "p8",
    title: "TypeScript Handbook",
    price: 27,
    description: "TS from scratch",
  },
  {
    id: "p9",
    title: "Redux Toolkit Guide",
    price: 22,
    description: "State management",
  },
  { id: "p10", title: "Next.js in Action", price: 35, description: "SSR apps" },
  {
    id: "p11",
    title: "UI/UX Design",
    price: 19,
    description: "Design principles",
  },
  {
    id: "p12",
    title: "Web Performance",
    price: 26,
    description: "Optimization tips",
  },
  { id: "p13", title: "GraphQL Basics", price: 24, description: "API design" },
  {
    id: "p14",
    title: "Firebase Guide",
    price: 23,
    description: "Backend services",
  },
  {
    id: "p15",
    title: "Testing React Apps",
    price: 21,
    description: "Jest + RTL",
  },
  {
    id: "p16",
    title: "Docker for Devs",
    price: 32,
    description: "Container basics",
  },
  {
    id: "p17",
    title: "System Design Intro",
    price: 45,
    description: "Scalable systems",
  },
  { id: "p18", title: "Clean Code", price: 29, description: "Best practices" },
  {
    id: "p19",
    title: "DSA Handbook",
    price: 34,
    description: "Interview prep",
  },
  {
    id: "p20",
    title: "AI for Developers",
    price: 50,
    description: "Intro to AI",
  },
];
const Products = () => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        {DUMMY_PRODUCTS.map((product) => (
          <ProductItem
            id={product.id}
            title={product.title}
            price={product.price}
            description={product.description}
            key={product.id}
          />
        ))}
      </ul>
    </section>
  );
};

export default Products;
