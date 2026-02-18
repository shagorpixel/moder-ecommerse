import { errorResponse } from "./response.js";

const checkRequiredFields = (req, res, ...requiredFields) => {
  for (let i = 0; i < requiredFields.length; i++) {
    const value = req.body[requiredFields[i]];
    if (value === undefined || value === null || value === "") {
      return errorResponse(res, 400, `${requiredFields[i]} is Required`);
    }
  }
  
};

export { checkRequiredFields };
