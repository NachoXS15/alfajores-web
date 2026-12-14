// La Magia de los Helados: links de la landing (/magia-helados/).

// 💳 Link de pago (Hotmart, Mercado Pago, etc.). Se aplica a TODOS los botones "Quiero emprender HOY!".
// Mientras esté vacío, los botones de compra abren WhatsApp.
export const PAGO_URL = 'https://pay.hotmart.com/S108949887S';

// 💬 WhatsApp de consultas (pie de página y botón flotante).
export const WHATSAPP_URL = 'https://wa.link/h8t1oy';

/** Adónde llevan los botones de compra */
export const LINK_COMPRA = PAGO_URL || WHATSAPP_URL;
