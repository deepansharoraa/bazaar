import { Request, Response } from "express";
import { readFile } from "fs/promises";
import path from "path";
import { Product } from "../types/product";

const productsFilePath = path.join(__dirname, "../data/products.json");

const readProducts = async (): Promise<Product[]> => {
    const data = await readFile(productsFilePath, "utf-8");
    return JSON.parse(data) as Product[];
};

export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await readProducts();
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch products!"
        });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const products = await readProducts();
        const { id } = req.params;

        const product = products.find((p) => p.id === id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found!"
            });
        }

        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch product!"
        });
    }
};

export const filterProducts = async (req: Request, res: Response) => {
    try {
        const products = await readProducts();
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

        return res.status(200).json(filteredProducts);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch products!"
        });
    }
};
