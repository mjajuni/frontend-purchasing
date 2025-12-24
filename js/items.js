apiRequest({
  url: "/api/items",
  success: function (items) {
    items.forEach((item) => {
      $("#items").append(`
        <tr class="border-t">
          <td class="p-2 text-center">${item.id}</td>
          <td class="p-2">${item.name}</td>
          <td class="p-2 text-center">${item.stock}</td>
          <td class="p-2 text-right">${item.price}</td>
        </tr>
      `);
    });
  },
});
