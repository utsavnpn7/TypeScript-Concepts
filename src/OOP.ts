//creating Class in TS
class person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

const person1 = new person("Kevin", 20);

//
abstract class BankAccount {
  //Creating Abstract Class to define other Classes based on its properties
  public accountNumber: number; //encapsulation using private public and protected.
  public ownerName: string;
  private balance: number;

  constructor(
    accountNumber: number,
    ownerName: string,
    initialBalance: number,
  ) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = initialBalance;
  }

  public deposit(ammount: number): void {
    this.balance += ammount;
  }
  public withdraw(ammount: number) {
    if (ammount > this.balance) {
      console.log(
        "The ammount withdrawn is higher than the balance in account",
      );
    } else {
      this.balance -= ammount;
    }
  }
  protected setBalance(balance: number) {
    this.balance = balance;
  }
  protected getBalance(): number {
    return this.balance;
  }
  public getAccountInfo(): {
    accountNumber: number;
    ownerName: string;
    balance: number;
  } {
    return {
      accountNumber: this.accountNumber,
      ownerName: this.ownerName,
      balance: this.balance,
    };
  }
}

class SavingsAccount extends BankAccount {
  //inheritated from Bank Account
  public interestRate: number;
  constructor(
    interestRate: number,
    accountNumber: number,
    ownerName: string,
    initialBalance: number,
  ) {
    super(accountNumber, ownerName, initialBalance);
    this.interestRate = interestRate;
  }

  public applyInterest() {
    let interestAmmount: number = this.interestRate * this.getBalance();
    this.deposit(interestAmmount);
  }
  public getAccountInfo(): {
    accountNumber: number;
    ownerName: string;
    interestRate: number;
    balance: number;
  } {
    return {
      accountNumber: this.accountNumber,
      ownerName: this.ownerName,
      interestRate: this.interestRate,
      balance: this.getBalance(),
    };
  }
}
class CheckingAccount extends BankAccount {
  //inherritated from Bank Account
  public overDraftLimit: number;
  constructor(
    ODL: number,
    accountName: number,
    ownerName: string,
    initialBalance: number,
  ) {
    super(accountName, ownerName, initialBalance);
    this.overDraftLimit = ODL;
  }
  public withdraw(ammount: number): void {
    if (this.getBalance() < this.overDraftLimit) {
      this.setBalance(this.getBalance() - ammount);
    } else console.log(`Withdraw ammount is greater than overdraftLlimit`);
  }
  public getAccountInfo(): {
    //polymorphism
    accountNumber: number;
    ownerName: string;
    ODL: number;
    balance: number;
  } {
    return {
      accountNumber: this.accountNumber,
      ownerName: this.ownerName,
      ODL: this.overDraftLimit,
      balance: this.getBalance(),
    };
  }
}

const savings = new SavingsAccount(0.05, 100, "utsav", 500);
savings.deposit(500);
savings.applyInterest();
console.log(savings.getAccountInfo());
const checking = new CheckingAccount(200, 20, "Alex", 500);
checking.withdraw(650); // should succeed due to overdraft
console.log(checking.getAccountInfo());
