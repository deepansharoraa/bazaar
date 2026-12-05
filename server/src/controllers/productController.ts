
import { Request, Response } from "express";
import products from "../data/products.json";

export const getAllProducts = (req: Request, res: Response) => {
    res.status(200).json(products);
};

export const getProductById = (req: Request, res: Response) => {
    const { id } = req.params;

    const product = products.find((p) => p.id === id);

    if (!product) {
        res.status(404).json({
            message: "Product not found!"
        });
        return;
    }

    res.status(200).json(product);
};

export const filterProducts = (req: Request, res: Response) => {
    const { category, minPrice, maxPrice, search } = req.query;

    let filteredProducts = [...products];

    if (category) {
        filteredProducts = filteredProducts.filter(
            (p) => p.category.toLowerCase() === String(category).toLowerCase()
        );
    }

    if (minPrice) {
        filteredProducts = filteredProducts.filter(
            (p) => p.price >= Number(minPrice)
        );
    }

    if (maxPrice) {
        filteredProducts = filteredProducts.filter(
            (p) => p.price <= Number(maxPrice)
        );
    }

    if (search) {
        filteredProducts = filteredProducts.filter(
            (p) => p.name.toLowerCase().includes(String(search).toLowerCase())
        );
    }

    res.status(200).json(filteredProducts);
};
