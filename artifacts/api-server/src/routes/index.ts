import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import quoteRouter from "./quote";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(contactRouter);
router.use(quoteRouter);

export default router;
