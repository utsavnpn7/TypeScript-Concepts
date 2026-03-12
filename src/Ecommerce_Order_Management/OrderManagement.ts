interface Discountable {
  applyDiscount(percentage: number): void;
  getDiscountedPrice(): number;
}

interface Trackable {
  trackOrder(): string;
  updateStatus(status: string): void;
}

interface Notifiable {
  sendNotification(message: string): void;
}

class Product {
  //Properties
  public productId: string;
  public productName: string;
  private price: number;
  private stock: number;
  //constructor
  constructor(
    productId: string,
    productName: string,
    price: number,
    stock: number,
  ) {
    this.productName = productName;
    this.productId = productId;
    this.price = price;
    this.stock = stock;
  }
  //Methods
  reStock(quantity: number) {
    this.stock += quantity;
  }
  reduceStock(quantity: number) {
    this.stock -= quantity;
  }
  getProductInfo() {
    return {
      productId: this.productId,
      productName: this.productName,
      price: this.price,
      stock: this.stock,
    };
  }
  public getprice() {
    return this.price;
  }
  protected setPrice(price: number) {
    this.price = price;
  }
}
abstract class Order implements Trackable {
  public readonly orderID: string;
  public readonly orderDate: Date;
  private status: string;
  public items: Product[];
  //constructor
  constructor(
    orderID: string,
    orderDate: Date,
    status: string,
    items: Product[],
  ) {
    this.orderID = orderID;
    this.orderDate = orderDate;
    this.status = status;
    this.items = items;
  }

  addItem(product: Product) {
    this.items.push(product);
  }
  getTotal(): number {
    return this.items.reduce((total, product) => total + product.getprice(), 0);
  }
  getOrderInfo() {
    return {
      orderID: this.orderID,
      orderDate: this.orderDate,
      status: this.status,
      items: this.items,
    };
  }
  abstract getOrderType(): string;
  trackOrder(): string {
    return `Your order Status is ${this.status}`;
  }
  updateStatus(status: string): void {
    this.status = status;
  }
}

class StandardOrder extends Order implements Notifiable {
  constructor(orderID: string, orderDate: Date) {
    super(orderID, orderDate, "Pending", []);
  }
  sendNotification(message: string): void {}
  getOrderType(): string {
    return `Standard`;
  }
}
enum Membership {
  Gold = "gold",
  Platinum = "platinum",
}
class PremiumOrder extends Order implements Notifiable, Discountable {
  public readonly membershipLevel: Membership;
  constructor(orderID: string, orderDate: Date, membershipLevel: Membership) {
    super(orderID, orderDate, "Pending", []);
    this.membershipLevel = membershipLevel;
  }
  getDiscountedPrice(): number {
    if (this.membershipLevel === Membership.Gold) {
      return this.getTotal() * 0.9; // 10% off
    } else {
      return this.getTotal() * 0.8; // 20% off
    }
  }
  applyDiscount(percentage: number): void {}
  sendNotification(message: string): void {
    console.log(`[${this.getOrderType()} Order ${this.orderID}]: ${message}`);
  }
  getOrderType(): string {
    return `Premium`;
  }
}

const laptop = new Product("P001", "Laptop", 1500, 10);
const phone = new Product("P002", "Phone", 800, 25);

const standardOrder = new StandardOrder("O001", new Date());
standardOrder.addItem(laptop);
standardOrder.addItem(phone);
standardOrder.updateStatus("Shipped");
standardOrder.sendNotification("Your order has been shipped!");
console.log(standardOrder.getTotal()); // 2300
console.log(standardOrder.trackOrder());
console.log(standardOrder.getOrderInfo());

const premiumOrder = new PremiumOrder("O002", new Date(), Membership.Platinum);
premiumOrder.addItem(laptop);
premiumOrder.applyDiscount(20);
console.log(premiumOrder.getDiscountedPrice()); // 1200
console.log(premiumOrder.getOrderInfo());
