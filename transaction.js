// transaction.js
export class Transaction {
  constructor({id, amount, type, category, date}) {
    this.id = id;
    this.amount = Number(amount);
    this.type = type;        // 'income' or 'expense'
    this.category = category;
    this.date = date;
  }
}

