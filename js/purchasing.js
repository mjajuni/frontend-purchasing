let cart = [];

$("#addItemBtn").click(function () {
  const itemId = parseInt($("#item_id").val());
  const qty = parseInt($("#qty").val());

  if (!itemId || !qty || qty <= 0) {
    Swal.fire("Invalid input", "Item dan qty wajib diisi", "warning");
    return;
  }

  cart.push({ item_id: itemId, qty });
  renderCart();

  $("#item_id").val("");
  $("#qty").val("");
});

function renderCart() {
  $("#cart").empty();
  cart.forEach((item, index) => {
    $("#cart").append(`
      <tr class="border-t">
        <td class="p-2 text-center">${item.item_id}</td>
        <td class="p-2 text-center">${item.qty}</td>
        <td class="p-2 text-center">
          <button data-index="${index}"
            class="deleteBtn text-red-500">
            Hapus
          </button>
        </td>
      </tr>
    `);
  });
}

$("#cart").on("click", ".deleteBtn", function () {
  const index = $(this).data("index");
  cart.splice(index, 1);
  renderCart();
});

// Submit order
$("#submitOrderBtn").click(function () {
  if (cart.length === 0) {
    Swal.fire("Cart kosong", "Tambahkan item terlebih dahulu", "warning");
    return;
  }

  const supplierId = parseInt($("#supplier_id").val());
  if (!supplierId) {
    Swal.fire("Supplier required", "Supplier ID wajib diisi", "warning");
    return;
  }

  apiRequest({
    url: "/api/purchasings",
    method: "POST",
    data: {
      supplier_id: supplierId,
      details: cart,
    },
    success: function (res) {
      Swal.fire("Success", "Grand Total: " + res.grand_total, "success");
      cart = [];
      renderCart();
    },
  });
});
