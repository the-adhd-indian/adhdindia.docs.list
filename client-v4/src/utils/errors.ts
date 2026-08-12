export class AppError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}

export const unauthorized = (msg = "Unauthorized!") => {
  throw new AppError(401, msg);
};

export const badRequest = (msg = "Bad Request!") => {
  throw new AppError(400, msg);
};

export const serverError = (
  msg = "Something went wrong, please try again later!",
) => {
  throw new AppError(500, msg);
};

export const notFound = (msg = "Not found!") => {
  throw new AppError(404, msg);
};

export const forbidden = (
  msg = "You are not allowed to perform this operation!",
) => {
  throw new AppError(403, msg);
};
