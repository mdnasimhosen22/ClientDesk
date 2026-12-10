// Validator helper। Route এ use করি: validate(validateClient)
// Validator function (req.body) -> error message গুলোর array return করে (খালি = valid)।
// প্রথম error টা 400 সহ পাঠিয়ে দিই।
import { badRequest } from '../utils/response.js';

export function validate(validator) {
  return (req, res, next) => {
    const errors = validator(req.body, req) || [];
    if (errors.length) return next(badRequest(errors[0]));
    next();
  };
}
