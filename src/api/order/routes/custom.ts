// src/api/order/routes/custom.ts
export default {
    routes: [
      {
        method: 'POST',
        path: '/order/save-payment',
        handler: 'order.savePayment',
        config: { auth: false }, // 👈 makes it public
      },
    ],
  };
  