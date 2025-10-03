// ui.js
export function renderTransactions(transactions, container) {
  container.innerHTML = transactions.map(t=>`
    <tr>
      <td>${t.amount}</td>
      <td>${t.type}</td>
      <td>${t.category}</td>
      <td>${t.date}</td>
      <td>
        <button class="deleteBtn" data-id="${t.id}">Delete</button>
      </td>
    </tr>
  `).join('');
}

export function renderTotals({income, expense, balance}, incomeEl, expenseEl, balanceEl) {
  incomeEl.textContent = income.toFixed(2);
  expenseEl.textContent = expense.toFixed(2);
  balanceEl.textContent = balance.toFixed(2);
}

export function renderChart(transactions, canvas) {
  const categories = [...new Set(transactions.map(t=>t.category))];
  const amounts = categories.map(cat =>
    transactions.filter(t=>t.category===cat)
      .reduce((sum,t)=>sum+t.amount,0)
  );

  if(canvas.chartInstance) canvas.chartInstance.destroy();

  canvas.chartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: categories,
      datasets: [{
        label: 'Category Totals',
        data: amounts,
        backgroundColor: 'rgba(75, 192, 192, 0.6)'
      }]
    },
    options: { responsive:true }
  });
}
