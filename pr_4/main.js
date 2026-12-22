const entityPrototype = {
  getSummary() {
    return JSON.stringify(this);
  },
  logInfo() {
    console.log(this.getSummary());
  }
};

function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}

Product.prototype = Object.create(entityPrototype);
Product.prototype.constructor = Product;

Product.prototype.getSummary = function () {
  return 'Товар "${this.name}" | Категорія: ${this.category} | Ціна: ${this.price} грн';
};

function Order(id) {
  this.id = id;
  this.items = [];
  this.totalAmount = 0;
}

Order.prototype = Object.create(entityPrototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product, quantity = 1) {
  if (!(product instanceof Product)) {
    console.warn("Можна додавати лише екземпляри Product");
    return;
  }

  this.items.push({ product, quantity });
  this.totalAmount += product.price * quantity;
};

Order.prototype.getSummary = function () {
  const itemsList = this.items
    .map(({ product, quantity }) => '${product.name} x${quantity}')
    .join(", ");
  return 'Замовлення #${this.id}: [${itemsList || "порожньо"}] | Сума: ${this.totalAmount} грн';
};

function Customer(name) {
  this.name = name;
  this.orders = [];
}

Customer.prototype = Object.create(entityPrototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
  if (!(order instanceof Order)) {
    console.warn("Можна додавати лише екземпляри Order");
    return;
  }
  this.orders.push(order);
};

Customer.prototype.viewOrders = function () {
  console.log('=== Замовлення клієнта: ${this.name} ===');
  if (this.orders.length === 0) {
    console.log("Замовлень ще немає.");
    return;
  }
  this.orders.forEach((order) => order.logInfo());
};

Customer.prototype.getSummary = function () {
  return 'Клієнт: ${this.name} | Кількість замовлень: ${this.orders.length}';
};

const laptop = new Product("Ноутбук Lenovo", 32000, "Ноутбуки");
const mouse = new Product("Миша Logitech", 1200, "Аксесуари");
const coffee = new Product("Кава зернова 1 кг", 650, "Продукти");

const order1 = new Order(101);
order1.addProduct(laptop, 1);
order1.addProduct(mouse, 2);

const order2 = new Order(102);
order2.addProduct(coffee, 3);

const customer = new Customer("Олена Коваль");
customer.addOrder(order1);
customer.addOrder(order2);

laptop.logInfo();
order1.logInfo();
customer.logInfo();
customer.viewOrders();

console.log("order1 наслідує entityPrototype:", entityPrototype.isPrototypeOf(order1));
