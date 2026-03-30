function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  fetch("http://localhost:8080/expenses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      amount: amount,
      category: category,
      date: date,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Saved:", data);
      alert("Expense added!");
      loadExpenses();
    });
}
function getCategoryBadge(category) {
  if (category === "Food") {
    return "bg-success";
  } else if (category === "Transport") {
    return "bg-primary";
  } else if (category === "Shopping") {
    return "bg-warning text-dark";
  } else if (category === "Bills") {
    return "bg-danger";
  } else {
    return "bg-secondary";
  }
}

function loadExpenses() {
  fetch("http://localhost:8080/expenses")
    .then((response) => response.json())
    .then((data) => {
      const list = document.getElementById("expenseList");
      list.innerHTML = "";

      data.forEach((expense) => {
        const row = document.createElement("tr");

        row.innerHTML = `
    <td>${expense.title}</td>
    <td>${expense.amount}</td>
    <td>
        <span class="badge ${getCategoryBadge(expense.category)}">
            ${expense.category}
        </span>
    </td>
    <td>${expense.date}</td>
    <td>
        <button class="btn btn-danger btn-sm" onclick="deleteExpense(${expense.id})">
            Delete
        </button>
    </td>
`;

        list.appendChild(row);
      });
    });
}
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("date").value = "";
}

function deleteExpense(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this expense?",
  );

  if (!confirmDelete) {
    return; // stop if user clicks Cancel
  }

  fetch("http://localhost:8080/expenses/" + id, {
    method: "DELETE",
  }).then(() => loadExpenses());
}

window.onload = loadExpenses;
