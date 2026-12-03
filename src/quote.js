const CONTACT_EMAIL = 'info@vitalize.co.bw';
const MAX = { name: 80, email: 150, subject: 120, message: 1500, product: 120 };

export const SUBJECT_OPTIONS = [
  'General enquiry',
  'Product enquiry',
  'Custom label enquiry',
  'Bulk water enquiry',
  'Corporate supply',
  'Events',
  'Wholesale distribution',
  'Retail distribution',
  'Hotel supply',
  'Delivery',
  'Equipment enquiry',
];

function mailto(subject, body) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function sanitizeText(value, max = 500) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, max);
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= MAX.email;
}

export function isValidQuantity(quantity) {
  return Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 1_000_000;
}

export function normalizeSubject(value) {
  const cleaned = sanitizeText(value, MAX.subject);
  if (!cleaned) return 'General enquiry';
  if (cleaned === 'custom') return 'Custom label enquiry';
  const match = SUBJECT_OPTIONS.find(option => option.toLowerCase() === cleaned.toLowerCase());
  if (match) return match;
  if (/product/i.test(cleaned)) return 'Product enquiry';
  return SUBJECT_OPTIONS.includes(cleaned) ? cleaned : 'General enquiry';
}

export function readEnquiryParams(search = window.location.search) {
  const params = new URLSearchParams(search);
  const product = sanitizeText(params.get('product'), MAX.product);
  const quantityRaw = Number(params.get('quantity'));
  const quantity = isValidQuantity(quantityRaw) ? quantityRaw : '';
  const subject = normalizeSubject(params.get('subject') || (product ? 'Product enquiry' : 'General enquiry'));
  const preset = sanitizeText(params.get('message'), MAX.message);
  let message = preset;
  if (!message && product) {
    message = [
      `Hello Vitalize,`,
      ``,
      `I'd like to enquire about this product.`,
      ``,
      `Product: ${product}`,
      quantity ? `Quantity: ${quantity}` : null,
      ``,
      `Please let me know the price, availability, and delivery or collection options.`,
      ``,
      `Thank you.`,
    ].filter(Boolean).join('\n');
  } else if (!message && subject !== 'General enquiry') {
    message = `Hello Vitalize,\n\nI'd like to enquire about ${subject.toLowerCase()}.\n\nPlease share pricing, availability and next steps.\n\nThank you.`;
  }
  return { subject, product, quantity, message };
}

export function contactEnquiryHref({ subject, product, quantity, message } = {}) {
  const params = new URLSearchParams();
  const safeSubject = normalizeSubject(subject);
  params.set('subject', safeSubject);
  if (product) params.set('product', sanitizeText(product, MAX.product));
  if (isValidQuantity(Number(quantity))) params.set('quantity', String(quantity));
  if (message) params.set('message', sanitizeText(message, MAX.message));
  return `./contact.html?${params.toString()}#contact-form`;
}

export function productEnquiryHref(product, quantity) {
  if (!isValidQuantity(quantity)) return null;
  return contactEnquiryHref({
    subject: 'Product enquiry',
    product: sanitizeText(product, MAX.product),
    quantity,
  });
}

export function validateContactForm({ first, last, email, subject, message, company }) {
  const errors = {};
  // Honeypot: bots fill hidden "company"
  if (sanitizeText(company, 120)) {
    errors.bot = 'Rejected';
    return { ok: false, errors, values: null };
  }

  const values = {
    first: sanitizeText(first, MAX.name),
    last: sanitizeText(last, MAX.name),
    email: sanitizeText(email, MAX.email).toLowerCase(),
    subject: normalizeSubject(subject),
    message: sanitizeText(message, MAX.message),
  };

  if (values.first.length < 2) errors.first = 'Enter your first name.';
  if (values.last.length < 2) errors.last = 'Enter your last name.';
  if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (!SUBJECT_OPTIONS.includes(values.subject)) errors.subject = 'Choose a valid subject.';
  if (values.message.length < 12) errors.message = 'Please add a bit more detail (at least 12 characters).';
  if (values.message.length > MAX.message) errors.message = `Message must be under ${MAX.message} characters.`;

  return { ok: Object.keys(errors).length === 0, errors, values };
}

export function emailDraft(subject, body) {
  window.location.href = mailto(sanitizeText(subject, MAX.subject), sanitizeText(body, 4000));
}

export function openContactEmail(values) {
  const subject = values.subject;
  const body = [
    `Hello Vitalize,`,
    ``,
    values.message,
    ``,
    `${values.first} ${values.last}`,
    values.email,
  ].join('\n');
  emailDraft(subject, body);
}
