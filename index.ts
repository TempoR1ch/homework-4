type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyCost = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;

  return {
    subtotal,
    deliveryCost,
    urgencyCost,
    total,
  };
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim().length === 0) {
    return "название товара не должно быть пустым";
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const validationError = validateOrder(order);

  if (validationError !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${validationError}`);
    return;
  }

  const calculation = calculateOrder(order);

  console.log(
    `${order.productName} | подытог: ${calculation.subtotal} | ` +
      `доставка: ${calculation.deliveryCost} | ` +
      `срочность: ${calculation.urgencyCost} | итого: ${calculation.total}`,
  );
}

const orders: Order[] = [
  {
    productName: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    productName: "Значок",
    unitPrice: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Плакат",
    unitPrice: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
