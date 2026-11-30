import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/user/user.routes";
import { categoryRoutes } from "../modules/category/category.routes";
import { brandRoutes } from "../modules/brand/brand.routes";
import { addressRoutes } from "../modules/address/address.routes";
import { sizeChartRoutes } from "../modules/sizeChart/sizeChart.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/user", userRoutes);

router.use("/address", addressRoutes);

router.use("/category", categoryRoutes);

router.use("/brand", brandRoutes);

router.use("/size-chart", sizeChartRoutes);

export default router;
