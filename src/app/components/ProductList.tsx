import { ProductsType } from "@/types";
import React from "react";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";

// TEMPORARY
const products: ProductsType = [
    {
        id: 1,
        name: "Adidas CoreFit T–Shirt",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 39.9,
        sizes: ["s", "m", "l", "xl", "xxl"],
        colors: ["gray", "purple", "green"],
        images: {
            gray: "/products/1g.png",
            purple: "/products/1p.png",
            green: "/products/1gr.png",
        },
    },
    {
        id: 2,
        name: "Puma Ultra Warm Zip",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 59.9,
        sizes: ["s", "m", "l", "xl"],
        colors: ["gray", "green"],
        images: {
            gray: "/products/2g.png",
            green: "/products/2gr.png",
        },
    },
    {
        id: 3,
        name: "Nike AirFlex Hoodie",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit lorem ipsum dolor sit amet.",
        price: 79.9,
        sizes: ["m", "l", "xl"],
        colors: ["green", "black", "blue"],
        images: {
            green: "/products/3gr.png",
            black: "/products/3b.png",
            blue: "/products/3bl.png",
        },
    },
    {
        id: 4,
        name: "Under Armour DryFit Tee",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 29.9,
        sizes: ["s", "m", "l"],
        colors: ["red", "white"],
        images: {
            red: "/products/4p.png",
            white: "/products/4w.png",
        },
    },
    {
        id: 5,
        name: "HRX Running Jacket",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 69.5,
        sizes: ["m", "l", "xl", "xxl"],
        colors: ["gray", "yellow", "red"],
        images: {
            gray: "/products/5bl.png",
            yellow: "/products/5o.png",
            red: "/products/5r.png",
        },
    },
    {
        id: 6,
        name: "Adidas ClimaCool Shorts",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor.",
        price: 24.5,
        sizes: ["s", "m", "l", "xl"],
        colors: ["black", "white"],
        images: {
            black: "/products/6g.png",
            white: "/products/6w.png",
        },
    },
    {
        id: 7,
        name: "Puma Comfort Sweatpants",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 44.9,
        sizes: ["m", "l", "xl"],
        colors: ["gray", "navy"],
        images: {
            gray: "/products/7g.png",
            navy: "/products/7p.png",
        },
    },
    {
        id: 8,
        name: "Nike Pro Training Tank",
        shortDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
        price: 34.9,
        sizes: ["s", "m", "l"],
        colors: ["blue", "white"],
        images: {
            blue: "/products/8b.png",
            white: "/products/8gr.png",
        },
    },
];

const ProductList = ({ category, params }: { category: string, params: "homepage" | "products" }) => {
    return (
        <div className="w-full">
            <Categories />
            {params === "products" && <Filter />}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-12">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            <Link
                className="flex justify-end mt-4 underline text-sm text-gray-600"
                href={category ? `/products/?category=${category}` : "/products"}
            >
                View All Products
            </Link>
        </div >
    );
};

export default ProductList;
