import { Router } from "express";
const router : Router = Router();
router.post("/login", (req, res, next) => {
res.status(200).send({"message": "Login successful!"});
});
export default router;