const getSumBtn = document.createElement("button");
getSumBtn.textContent = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {
  const prices = document.querySelectorAll("table .price");
  let total = 0;

  prices.forEach((cell) => {
    const num = Number(cell.textContent.trim());
    if (!Number.isNaN(num)) total += num;
  });

  const table = document.querySelector("table");
  if (!table) return;

  let ansCell = document.getElementById("ans");
  if (!ansCell) {
    const row = document.createElement("tr");
    ansCell = document.createElement("td");
    ansCell.id = "ans";
    row.appendChild(ansCell);
    table.appendChild(row);
  }

  ansCell.textContent = String(total);
};

getSumBtn.addEventListener("click", getSum);