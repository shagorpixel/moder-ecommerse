import { errorResponse } from "../utlis/response.js";
import jwt from "jsonwebtoken";

const verifyUserMiddleware = (req, res, next) => {
  //const token = req.cookies.token; get token when request Brouser
  const token = req.headers.authorization?.split(" ")[1];
  try {
    if (!token) {
      return errorResponse(res, 401, "Unauthorized Access");
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.userId) {
      return errorResponse(res, 401, "Unauthorized Access");
    }
    req.userId = decoded.userId;
    req.userRole = decoded.userRole;
    next();
  } catch (error) {
    return errorResponse(res, 401, "Unauthorized Access");
  }
};
const verifyAdminMiddleware = (req, res, next) => {
  try {
    if (req.userRole !== "admin") {
      return errorResponse(res, 403, "Forbidden Access");
    }
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
  next();
};

export { verifyUserMiddleware, verifyAdminMiddleware };
