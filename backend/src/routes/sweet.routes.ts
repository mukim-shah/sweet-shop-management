import { Router } from "express";
import * as c from "../controllers/sweet.controller";
import { authGuard, adminGuard } from "../middleware/auth.middleware";

const r = Router();
r.get("/", authGuard, c.listSweets);
r.get("/search", authGuard, c.searchSweetList);
r.post("/", authGuard, adminGuard, c.addSweet);
r.put("/:id", authGuard, adminGuard, c.updateSweetById);
r.delete("/:id", authGuard, adminGuard, c.deleteSweetById);
export default r;
