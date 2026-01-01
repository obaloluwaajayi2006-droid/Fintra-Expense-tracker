let fintraExpense = JSON.parse(localStorage.getItem("fintraExpense")) || [];

let editIndex;

displayProduct();
calculateTotal();
calculateTotalPerCategory();
// deleteButton()

function addForm() {
  // alert('hello');
  if (title.value.trim() === '' || amount.value.trim() === '' || type.value === 'select') {
    alert('please input all the values')
  } else {
    const expense = {
      expenseTitle: title.value,
      expenseAmount: amount.value,
      expenseType: type.value
    }
    fintraExpense.push(expense);
    localStorage.setItem("fintraExpense", JSON.stringify(fintraExpense));
    console.log(fintraExpense);
    displayProduct();
    calculateTotal();
    calculateTotalPerCategory();
    title.value = '';
    amount.value = '';
    type.value === 'Select Category'
  }
}

function deleteButton(index) {
  const confirmMessage = confirm('Are you sure you want to delete this product?');
  if (confirmMessage) {
    fintraExpense.splice(index, 1);
    localStorage.setItem("fintraExpense", JSON.stringify(fintraExpense));
    displayProduct();
    calculateTotal();
  } else {
    displayProduct()
    calculateTotal();
  };

  displayProduct();
}



function editButton(index) {
  // alert('hello');
  console.log(index)
  editIndex = index;
}

function realEdit() {
  if (editIndex === null) {
    alert('No item selected for editing');
    return;
  }

  if (editTitle.value.trim() === '' || editAmount.value.trim() === '' || editType.value === 'select') {
    alert('please input all the values');
    return;
  } else {
    const newExpense = {
      newTitle: editTitle.value,
      newAmount: editAmount.value,
      newType: editType.value
    };
    console.log("Before splice:", window.editIndex);
    fintraExpense.splice(editIndex, 1, newExpense);
    localStorage.setItem("fintraExpense", JSON.stringify(fintraExpense));
    displayProduct();
    console.log("Updated expense:", newExpense);
  }
}


function displayProduct() {
  let expenseHTML = ''
  fintraExpense.forEach((fintraExpense, index) => {
    expenseHTML += `
      <tr>
        <td>${index + 1}.</td>
        <td>${fintraExpense.expenseTitle}</td>
        <td>₦${fintraExpense.expenseAmount}</td>
        <td>${fintraExpense.expenseType}</td>
        <td><button onclick="editButton(${index})"  data-bs-toggle="modal" data-bs-target="#exampleModal" class="btn btn-sm btn-warning">Edit</button></td>
        <td><button onclick="deleteButton(${index})" class="btn btn-sm btn-danger">Delete</button></td>
    </tr>
    `
  });

  document.getElementById("show").innerHTML = expenseHTML;
}

function calculateTotal() {
  const totalExpense = fintraExpense.reduce((total, expense) => {
    return Number(total) + Number(expense.expenseAmount);
  }, 0);
  console.log(totalExpense);
  jsTotal.innerHTML = totalExpense;
}

function calculateTotalPerCategory() {
  const categoryTotals = fintraExpense.reduce((result, expense) => {
    result[expense.expenseType] = (result[expense.expenseType] || 0) + Number(expense.expenseAmount);

    return result;
  }, {});

  console.log(categoryTotals)
}