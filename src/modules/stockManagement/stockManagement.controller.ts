import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TStockMovementQuery,
  TStockOperationQuery,
} from "./stockManagement.interface";
import { StockManagementServices } from "./stockManagement.service";
import type {
  TCreateAdjustment,
  TCreateReservation,
  TCreateStockIn,
  TCreateStockOut,
  TCreateTransfer,
  TTransferStatus,
  TUpdateOperation,
  TUpdateStockOut,
} from "./stockManagement.validations";

const routeId = (req: Request, key = "id") => {
  const value = req.params[key];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${key}.`);
  }
  return value;
};

const sendCreated = (res: Response, message: string, data: unknown) =>
  sendResponse(res, {
    success: true,
    message,
    statusCode: httpStatus.CREATED,
    data,
  });

const sendListed = (
  res: Response,
  message: string,
  result: {
    result: unknown;
    meta: { total: number; page: number; limit: number; totalPages: number };
  },
) =>
  sendResponse(res, {
    success: true,
    message,
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });

const createStockIn = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.createStockInOnDB(
    req.user?.id,
    req.body as TCreateStockIn,
  );
  sendCreated(res, "Stock-in transaction completed.", result);
});
const listStockIn = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock-in records retrieved.",
    await StockManagementServices.listStockIn(
      req.query as unknown as TStockOperationQuery,
    ),
  ),
);
const getStockIn = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getStockIn(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock-in record retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const updateStockIn = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.updateStockIn(
    req.user?.id,
    routeId(req),
    req.body as TUpdateOperation,
  );
  sendResponse(res, {
    success: true,
    message: "Stock-in record updated.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const deleteStockIn = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.deleteStockIn(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock-in transaction reversed and cancelled.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const createStockOut = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.createStockOutOnDB(
    req.user?.id,
    req.body as TCreateStockOut,
  );
  sendCreated(res, "Stock-out transaction completed.", result);
});
const listStockOut = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock-out records retrieved.",
    await StockManagementServices.listStockOut(
      req.query as unknown as TStockOperationQuery,
    ),
  ),
);
const getStockOut = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getStockOut(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock-out record retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const updateStockOut = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.updateStockOut(
    req.user?.id,
    routeId(req),
    req.body as TUpdateStockOut,
  );
  sendResponse(res, {
    success: true,
    message: "Stock-out record updated.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const deleteStockOut = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.deleteStockOut(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock-out transaction reversed and cancelled.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const createAdjustment = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.createAdjustmentOnDB(
    req.user?.id,
    req.body as TCreateAdjustment,
  );
  sendCreated(res, "Stock adjustment applied.", result);
});
const listAdjustments = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock adjustments retrieved.",
    await StockManagementServices.listAdjustments(
      req.query as unknown as TStockOperationQuery,
    ),
  ),
);
const getAdjustment = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getAdjustment(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock adjustment retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const updateAdjustment = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.updateAdjustment(
    req.user?.id,
    routeId(req),
    req.body as TUpdateOperation,
  );
  sendResponse(res, {
    success: true,
    message: "Stock adjustment metadata updated.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const deleteAdjustment = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.deleteAdjustment(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock adjustment reversed and cancelled.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const createTransfer = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.createTransferOnDB(
    req.user?.id,
    req.body as TCreateTransfer,
  );
  sendCreated(res, "Stock transfer created in pending status.", result);
});
const listTransfers = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock transfers retrieved.",
    await StockManagementServices.listTransfers(
      req.query as unknown as TStockOperationQuery,
    ),
  ),
);
const getTransfer = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getTransfer(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock transfer retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const updateTransfer = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.updateTransfer(
    req.user?.id,
    routeId(req),
    req.body as TUpdateOperation,
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer metadata updated.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const changeTransferStatus = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.changeTransferStatus(
    req.user?.id,
    routeId(req),
    req.body as TTransferStatus,
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer status updated.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const deleteTransfer = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.deleteTransfer(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer cancelled.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const createReservation = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.createReservationOnDB(
    req.user?.id,
    req.body as TCreateReservation,
  );
  sendCreated(res, "Stock reservation processed.", result);
});
const listReservations = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock reservations retrieved.",
    await StockManagementServices.listReservations(
      req.query as unknown as TStockOperationQuery,
    ),
  ),
);
const getReservation = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getReservation(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock reservation retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const releaseReservation = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.releaseReservation(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock reservation released.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const confirmReservation = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.confirmReservation(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Reserved stock deducted for fulfillment.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const deleteReservation = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.deleteReservation(
    req.user?.id,
    routeId(req),
  );
  sendResponse(res, {
    success: true,
    message: "Stock reservation released.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const listMovements = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Stock movements retrieved.",
    await StockManagementServices.listMovements(
      req.query as unknown as TStockMovementQuery,
    ),
  ),
);
const getMovement = catchAsync(async (req: Request, res: Response) => {
  const result = await StockManagementServices.getMovementById(routeId(req));
  sendResponse(res, {
    success: true,
    message: "Stock movement retrieved.",
    statusCode: httpStatus.OK,
    data: result,
  });
});
const listProductMovements = catchAsync(async (req: Request, res: Response) =>
  sendListed(
    res,
    "Product stock movements retrieved.",
    await StockManagementServices.listMovements(
      req.query as unknown as TStockMovementQuery,
      routeId(req, "productId"),
    ),
  ),
);

export const StockManagementController = {
  createStockIn,
  listStockIn,
  getStockIn,
  updateStockIn,
  deleteStockIn,
  createStockOut,
  listStockOut,
  getStockOut,
  updateStockOut,
  deleteStockOut,
  createAdjustment,
  listAdjustments,
  getAdjustment,
  updateAdjustment,
  deleteAdjustment,
  createTransfer,
  listTransfers,
  getTransfer,
  updateTransfer,
  changeTransferStatus,
  deleteTransfer,
  createReservation,
  listReservations,
  getReservation,
  releaseReservation,
  confirmReservation,
  deleteReservation,
  listMovements,
  getMovement,
  listProductMovements,
};
