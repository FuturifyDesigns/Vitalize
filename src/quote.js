function mailto(subject, body) {
  return `mailto:info@vitalize.co.bw?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function emailDraft(subject, body) {
  window.location.href = mailto(subject, body);
}

export function productEnquiryUrl(product, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) return null;
  const body = `Hello Vitalize,\n\nI'd like to enquire about this product.\n\nProduct: ${product}\nQuantity: ${quantity}\n\nPlease let me know the price, availability, and delivery or collection options.\n\nThank you.`;
  return mailto(`Product enquiry – ${product}`, body);
}
