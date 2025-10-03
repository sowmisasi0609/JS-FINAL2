// app.js
import { FinanceManager } from './financeManager.js';
import { renderTransactions, renderTotals, renderChart } from './ui.js';

const fm = new FinanceManager();

const form = document.getElementById('transactionForm');
const list = document.getElementById('transactionList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');
const chartCanvas = document.getElementById('financeChart');

function updateUI() {
  renderTransactions(fm.transactions, list);
  renderTotals(fm.getTotals(), totalIncomeEl, totalExpenseEl, balanceEl);
  renderChart(fm.transactions, chartCanvas);
}

// handle form submit
form.addEventListener('submit', e=>{
  e.preventDefault();
  const amount = Number(document.getElementById('amount').value);
  const type = document.getElementById('type').value;
  const category = document.getElementById('category').value.trim();
  const date = document.getElementById('date').value;

  if(amount<=0 || category==='' || !date) return alert('Invalid input');

  fm.addTransaction({amount,type,category,date});
  updateUI();
  form.reset();
});

// handle delete
list.addEventListener('click', e=>{
  if(e.target.classList.contains('deleteBtn')){
    const id = Number(e.target.dataset.id);
    fm.deleteTransaction(id);
    updateUI();
  }
});

// async fetch live currency rates (example)
async function fetchCurrencyRate(to='USD'){
  try{
    const res = await fetch('https://api.exchangerate.host/latest?base=USD');
    if(!res.ok) throw new Error('Failed to fetch rates');
    const data = await res.json();
    console.log('Currency rates:', data.rates[to]);
  } catch(err){
    console.warn('Currency API failed', err);
  }
}

fetchCurrencyRate();
updateUI();
