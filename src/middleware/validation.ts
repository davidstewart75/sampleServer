// src/middleware/validationMiddleware.ts
import { Request, Response, NextFunction } from "express";
import { AnyZodObject, z } from "zod";

export const validateRequest = (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate the request body, query, or params based on your schema
      // For a body validation, use req.body
      // For query params, use req.query
      // For route params, use req.params
      await schema.parseAsync(req.body); 
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.errors.map((err) => ({
            path: err.path.join("."),
            message: err.message,
          })),
        });
      }
      next(error); // Pass other errors to the next error handler
    }
  };