const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	const priceCells = document.querySelectorAll(".prices");
  let total = 0;

  priceCells.forEach((cell) => {
    const value = parseFloat(cell.textContent.trim());
    if (!Number.isNaN(value)) {
      total += value;
    }
  });

  const table = document.querySelector("table");
  if (!table) return;

  let totalRow = document.getElementById("total-row");
  if (!totalRow) {
    totalRow = document.createElement("tr");
    totalRow.id = "total-row";
    const totalCell = document.createElement("td");
    totalCell.id = "ans";
    totalRow.appendChild(totalCell);
    table.appendChild(totalRow);
  }

  totalRow.firstElementChild.textContent = total;
};
getSumBtn.addEventListener("click", getSum);

