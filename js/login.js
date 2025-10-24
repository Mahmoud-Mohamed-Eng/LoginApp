document.addEventListener("DOMContentLoaded", function () {
  const btnLogin = document.getElementById("btnLogin");

  if (btnLogin) {
    btnLogin.addEventListener("click", function () {
      const emailInput = document.getElementById("email").value.trim();
      const passwordInput = document.getElementById("password").value.trim();

      if (emailInput === "" || passwordInput === "") {
        alert("Please enter both email and password.");
        return;
      }

      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser) {
        alert("No user found. Please register first.");
        return;
      }

      if (
        storedUser.email === emailInput &&
        storedUser.password === passwordInput
      ) {
        localStorage.setItem("userName", storedUser.name);

        window.location.href = "home.html";
      } else {
        alert("Invalid email or password.");
      }
});
}
});