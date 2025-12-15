import { Request, Response } from "express";
import {
  createSweet,
  getAllSweets,
  updateSweet,
  deleteSweet,
  searchSweets
} from "../services/sweet.service";

/**
 * ADD SWEET (Admin)
 */
export const addSweet = async (req: Request, res: Response) => {
  try {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price == null || quantity == null) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const sweet = await createSweet({
      name,
      category,
      price: Number(price),
      quantity: Number(quantity)
    });

    return res.status(201).json(sweet);
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};

/**
 * LIST SWEETS (Logged-in users)
 */
export const listSweets = async (_req: Request, res: Response) => {
  try {
    const sweets = await getAllSweets();
    return res.json(sweets);
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};

/**
 * UPDATE SWEET (Admin)
 */
export const updateSweetById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const updatedSweet = await updateSweet(id, req.body);

    return res.json(updatedSweet);
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};

/**
 * DELETE SWEET (Admin)
 */
export const deleteSweetById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await deleteSweet(id);

    return res.json({
      message: "Sweet deleted successfully"
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};

/**
 * SEARCH SWEETS
 */
export const searchSweetList = async (req: Request, res: Response) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;

    const sweets = await searchSweets({
      name: name as string,
      category: category as string,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined
    });

    return res.json(sweets);
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};
