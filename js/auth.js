const API = "http://localhost:3000";

$("#loginBtn").click(function () {
  $.ajax({
    url: API + "/auth/login",
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify({
      username: $("#username").val(),
      password: $("#password").val(),
    }),
    success: function (res) {
      localStorage.setItem("token", res.token);
      window.location.href = "dashboard.html";
    },
    error: function () {
      $("#error").text("Login gagal").removeClass("hidden");
    },
  });
});
