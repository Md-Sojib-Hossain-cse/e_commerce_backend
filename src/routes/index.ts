import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/user/user.routes";
import { categoryRoutes } from "../modules/category/category.routes";
import { brandRoutes } from "../modules/brand/brand.routes";
import { addressRoutes } from "../modules/address/address.routes";
import { sizeChartRoutes } from "../modules/sizeChart/sizeChart.routes";
import { sizeChartMeasurementRoutes } from "../modules/sizeChartMeasurement/sizeChartMeasurement.routes";
import { productRoutes } from "../modules/product/product.routes";
import { productImageRoutes } from "../modules/productImage/productImage.routes";
import { productVariantRoutes } from "../modules/productVariant/productVariant.routes";
import { productReviewRoutes } from "../modules/productReview/productReview.routes";
import { cartItemRoutes } from "../modules/cartItems/cartItems.routes";
import { inventoryRoutes } from "../modules/inventory/inventory.routes";
import { stockManagementRoutes } from "../modules/stockManagement/stockManagement.routes";
import { cartRoutes } from "../modules/cart/cart.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/user", userRoutes);

router.use("/address", addressRoutes);

router.use("/category", categoryRoutes);

router.use("/brand", brandRoutes);

router.use("/size-chart", sizeChartRoutes);

router.use("/size-chart-measurement", sizeChartMeasurementRoutes);

router.use("/product", productRoutes);

router.use("/product-image", productImageRoutes);

router.use("/product-variants", productVariantRoutes);

router.use("/product-review", productReviewRoutes);

router.use("/cart", cartRoutes);

router.use("/cart-item", cartItemRoutes);

router.use("/inventory", inventoryRoutes);

router.use("/stock", stockManagementRoutes);

export default router;
