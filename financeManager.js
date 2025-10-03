// financeManager.js
import { Transaction } from './transaction.js';

export class FinanceManager {
  constructor(storageKey='transactions') {
    this.storageKey = storageKey;
    this.transactions = this.load();
  }

  addTransaction(data) {
    const id = Date.now();
    const transaction = new Transaction({...data, id});
    this.transactions.push(transaction);
    this.save();
    return transaction;
  }

  deleteTransaction(id) {
    this.transactions = this.transactions.filter(t=>t.id!==id);
    this.save();
  }

  getTotals() {
    const income = this.transactions
      .filter(t=>t.type==='income')
      .reduce((sum,t)=>sum+t.amount,0);
    const expense = this.transactions
      .filter(t=>t.type==='expense')
      .reduce((sum,t)=>sum+t.amount,0);
    const balance = income - expense;
    return { income, expense, balance };
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.transactions));
  }

  load() {
    const raw = localStorage.getItem(this.storageKey);
    if(!raw) return [];
    try{
      return JSON.parse(raw).map(t=>new Transaction(t));
    } catch(e) {
      console.error('Failed to load transactions', e);
      return [];
    }
  }
}

