import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::order.order', ({ strapi }) => ({
  async savePayment(ctx) {
    try {
      // Accept both `{data:{...}}` and plain `{...}`
      const payload = ctx.request.body?.data ?? ctx.request.body ?? {};

      const entry = await strapi.entityService.create('api::order.order', {
        data: {
          product_name:        payload.product_name,
          plan:                payload.plan,
          amount:              payload.amount,
          customer_name:       payload.customer_name,
          customer_email:      payload.customer_email,
          customer_phone:      payload.customer_phone,
          customer_address:    payload.customer_address,
          razorpay_payment_id: payload.razorpay_payment_id,
          razorpay_order_id:   payload.razorpay_order_id,
          razorpay_signature:  payload.razorpay_signature,
          payment_status:      payload.payment_status ?? 'paid',
        },
      });

      ctx.body = { ok: true, order: entry };
    } catch (err) {
      strapi.log.error('savePayment error', err);
      ctx.throw(500, 'Failed to save payment');
    }
  },
}));
