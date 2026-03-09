import * as authService from "../services/authService.js";

export async function renderSignup(req, res) {
  res.render("signup");
}

export async function handlerSignup(req, res) {
  const { email: emailBody, password, confirmPassword } = req.body;

  const email = emailBody.toLowerCase();

  //aqui atrapamos el error para evitar que se propague
  try {
    await authService.signup(email, password, confirmPassword);
    res.redirect("/");
  } catch (error) {
    //renderizamos lo mismo pero cambiamos propiedadaes
    res.render("signup", {
      error: error.message,
      values: { email },
    });
  }
}
