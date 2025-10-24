document.addEventListener("DOMContentLoaded", function () {
  const btnRegister = document.getElementById("btnRegister");

  if (btnRegister) {
    btnRegister.addEventListener("click", function () {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (name === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
      }

      const user = {
        name,
        email,
        password,
      };

      localStorage.setItem("user", JSON.stringify(user));

      window.location.href = "index.html";
});
}
});