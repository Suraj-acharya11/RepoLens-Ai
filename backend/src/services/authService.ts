import { IUser, User } from "../models/User";
import { AuthTokenResponse, SafeUser } from "../types";
import { ConflictError, InvalidCredentialsError, NotFoundError } from "../utils/errors";
import { generateAccessToken } from "../utils/jwt";
import { comparePassword, hashPassword } from "../utils/password";
import { LoginInput, RegisterInput } from "../validators/authValidators";

function toSafeUser(user: IUser): SafeUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function registerUser(input: RegisterInput): Promise<SafeUser> {
  const email = input.email.toLowerCase();

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ConflictError();
  }

  const passwordHash = await hashPassword(input.password);

  const user = await User.create({
    name: input.name,
    email,
    passwordHash,
  });

  return toSafeUser(user);
}

export async function loginUser(input: LoginInput): Promise<AuthTokenResponse> {
  const email = input.email.toLowerCase();

  const user = await User.findOne({ email });
  if (!user) {
    throw new InvalidCredentialsError();
  }

  const isValid = await comparePassword(input.password, user.passwordHash);
  if (!isValid) {
    throw new InvalidCredentialsError();
  }

  const token = generateAccessToken(user._id.toString());

  return {
    token,
    user: toSafeUser(user),
  };
}

export async function getCurrentUser(userId: string): Promise<SafeUser> {
  const user = await User.findById(userId);

  if (!user) {
    throw new NotFoundError();
  }

  return toSafeUser(user);
}
