// Bank Account kata: open, deposit, withdraw, close. Rules are in test/bank-account.test.ts.
export class BankAccount {
  private isOpen = false;
  private funds = 0;

  open(): void {
    if (this.isOpen) throw new Error("Account is already open");
    this.isOpen = true;
    this.funds = 0;
  }

  close(): void {
    this.assertOpen();
    this.isOpen = false;
    this.funds = 0;
  }

  deposit(amount: number): void {
    this.assertOpen();
    if (amount < 0) throw new Error("Cannot deposit a negative amount");
    this.funds += amount;
  }

  withdraw(amount: number): void {
    this.assertOpen();
    if (amount < 0) throw new Error("Cannot withdraw a negative amount");
    if (amount > this.funds) throw new Error("Insufficient funds");
    this.funds -= amount;
  }

  get balance(): number {
    this.assertOpen();
    return this.funds;
  }

  private assertOpen(): void {
    if (!this.isOpen) throw new Error("Account is not open");
  }
}
