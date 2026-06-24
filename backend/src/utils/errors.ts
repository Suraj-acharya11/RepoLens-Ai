export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(message = "Validation Error") {
    super(400, message);
    this.name = "ValidationError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(401, message);
    this.name = "UnauthorizedError";
  }
}

export class InvalidCredentialsError extends AppError {
  constructor(message = "Invalid Credentials") {
    super(401, message);
    this.name = "InvalidCredentialsError";
  }
}

export class NotFoundError extends AppError {
  constructor(message = "User Not Found") {
    super(404, message);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends AppError {
  constructor(message = "Email Already Exists") {
    super(409, message);
    this.name = "ConflictError";
  }
}
