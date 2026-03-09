import { AppError } from "../utils/errorUtils.js";
import * as userService from "./userService.js";
import bcryptjs from "bcryptjs";

export async function signup(email, password, confirmPassword) {
  if (password !== confirmPassword) {
    throw new AppError("Las contraseñas no concuerdan", 400);
  }

  const exisUser = await userService.getUserByEmail(email);

  if (exisUser) {
    //en vez de enviar este error, hacemos una mejora para que la exper. del cliente sea mas buena
    //lo hacemos en el authcontroller
    throw new AppError("El correo ya ha sido registrado con anterioridad", 400);
  }

  const SALT_ROUNDS = 10;
  const hashedPassword = await bcryptjs.hash(password, SALT_ROUNDS);

  const newUser = {
    email,
    password: hashedPassword,
  };

  return await userService.createUser(newUser);
}
