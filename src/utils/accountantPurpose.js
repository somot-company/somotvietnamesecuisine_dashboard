// Customer names from the accountant import are stored as expense purposes.
export function normalizeAccountantPurpose(value) {
  const purpose = String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (/\bbarista equipment\s*\/\s*utensils\b/.test(purpose)) return 'beverages';
  if (/\bprocess products?\b/.test(purpose)) return 'process products';
  if (/\bbeverages?\b/.test(purpose)) return 'beverages';
  return purpose;
}
