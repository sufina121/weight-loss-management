export const signupUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const loginUser = (email, password) => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (
    storedUser &&
    storedUser.email === email &&
    storedUser.password === password
  ) {
    localStorage.setItem("loggedIn", "true");
    return true;
  }
  return false;
};

export const logoutUser = () => {
  localStorage.removeItem("loggedIn");
};

export const isLoggedIn = () => {
  return localStorage.getItem("loggedIn") === "true";
};