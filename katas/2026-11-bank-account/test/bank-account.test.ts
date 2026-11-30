import { test, expect } from "@playwright/test";
import { BankAccount } from "../src/bank-account";

test.describe("open and balance", () => {
  test("a new open account has balance 0", () => {
    const account = new BankAccount();
    account.open();
    expect(account.balance).toBe(0);
  });
  test("cannot open twice", () => {
    const account = new BankAccount();
    account.open();
    expect(() => account.open()).toThrow();
  });
  test("balance of an account that was never opened throws", () => {
    expect(() => new BankAccount().balance).toThrow();
  });
});

test.describe("deposit and withdraw", () => {
  test("deposit adds to the balance", () => {
    const account = new BankAccount();
    account.open();
    account.deposit(100);
    account.deposit(50);
    expect(account.balance).toBe(150);
  });
  test("withdraw subtracts from the balance", () => {
    const account = new BankAccount();
    account.open();
    account.deposit(100);
    account.withdraw(30);
    expect(account.balance).toBe(70);
  });
  test("cannot deposit a negative amount", () => {
    const account = new BankAccount();
    account.open();
    expect(() => account.deposit(-1)).toThrow();
  });
  test("cannot withdraw a negative amount", () => {
    const account = new BankAccount();
    account.open();
    expect(() => account.withdraw(-1)).toThrow();
  });
  test("cannot withdraw more than the balance", () => {
    const account = new BankAccount();
    account.open();
    account.deposit(10);
    expect(() => account.withdraw(11)).toThrow();
    expect(account.balance).toBe(10);
  });
});

test.describe("close", () => {
  test("a closed account rejects everything", () => {
    const account = new BankAccount();
    account.open();
    account.deposit(10);
    account.close();
    expect(() => account.deposit(1)).toThrow();
    expect(() => account.withdraw(1)).toThrow();
    expect(() => account.balance).toThrow();
  });
  test("cannot close an account that is not open", () => {
    expect(() => new BankAccount().close()).toThrow();
  });
  test("can reopen and starts again from 0", () => {
    const account = new BankAccount();
    account.open();
    account.deposit(10);
    account.close();
    account.open();
    expect(account.balance).toBe(0);
  });
});
