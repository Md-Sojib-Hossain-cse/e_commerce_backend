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
import { orderRoutes } from "../modules/order/order.routes";
import { orderItemRoutes } from "../modules/orderItem/orderItem.routes";
import { orderAddressRoutes } from "../modules/orderAddress/orderAddress.routes";
import { shippingRoutes } from "../modules/shipping/shipping.routes";
import { paymentRoutes } from "../modules/payment/payment.routes";
import { refundRoutes } from "../modules/refund/refund.routes";
import { couponRoutes } from "../modules/coupon/coupon.routes";
import { couponUsageRoutes } from "../modules/couponUsage/couponUsage.routes";
import { contactMessageRoutes } from "../modules/contactMessage/contactMessage.routes";
import { categoryProductRoutes } from "../modules/categoryProduct/categoryProduct.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/user", userRoutes);

router.use("/address", addressRoutes);

router.use("/category", categoryRoutes);

router.use("/category-product", categoryProductRoutes);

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

router.use("/order", orderRoutes);

router.use("/orders", orderRoutes);

router.use("/order-item", orderItemRoutes);

router.use("/order-address", orderAddressRoutes);

router.use("/shipping", shippingRoutes);

router.use("/payment", paymentRoutes);

router.use("/refunds", refundRoutes);

router.use("/coupons", couponRoutes);

router.use("/coupon-usages", couponUsageRoutes);

router.use("/contact-message", contactMessageRoutes);

export default router;
