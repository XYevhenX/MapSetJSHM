const orders = [
  { id: 101, customer: "Elena", category: "Electronics", amount: 1200 },
  { id: 102, customer: "Ihor", category: "Clothing", amount: 300 },
  { id: 103, customer: "Elena", category: "Books", amount: 150 },
  { id: 104, customer: "Ihor", category: "Electronics", amount: 800 },
  { id: 105, customer: "Elena", category: "Clothing", amount: 450 },
  { id: 106, customer: "Maria", category: "Books", amount: 200 },
];

const names = [...new Set(orders.map((elem) => elem.customer))];

const userOrders = new Map(
  names.map((name) => {
    let temp = orders.filter((elem) => {
      return elem.customer === name;
    });
    return [
      name,
      {
        totalAmount: temp.reduce((accum, elem) => accum + elem.amount, 0),
        ordersCount: temp.length,
        categories: new Set(temp.map((elem) => elem.category)),
      },
    ];
  }),
);
