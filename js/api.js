const API = "http://localhost:3000";

function apiRequest({ url, method = "GET", data, success }) {
  $.ajax({
    url: API + url,
    method,
    contentType: "application/json",
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
    data: data ? JSON.stringify(data) : null,
    success,
    error: function (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.responseJSON?.error || "Server error",
      });
    },
  });
}
