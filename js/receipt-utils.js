const receiptUtils = (() => {
  function normalizeReceiptAmount(value) {
    if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? String(value) : '';
    const amount = (String(value || '').match(/\d(?:[\d., ]*\d)?/)?.[0] || '').replace(/\s/g, '');
    if (!/\d/.test(amount)) return '';

    const decimalSeparator = Math.max(amount.lastIndexOf('.'), amount.lastIndexOf(','));
    if (decimalSeparator < 0) return amount.replace(/\D/g, '');

    const fractionLength = amount.length - decimalSeparator - 1;
    const repeatedSeparator = (amount.match(/[.,]/g) || []).length > 1;
    const isDecimal = fractionLength > 0 && fractionLength <= 2
      && (repeatedSeparator || fractionLength !== 3);
    if (!isDecimal) return amount.replace(/\D/g, '');

    const whole = amount.slice(0, decimalSeparator).replace(/\D/g, '') || '0';
    const fraction = amount.slice(decimalSeparator + 1).replace(/\D/g, '');
    return `${whole}.${fraction}`;
  }

  function findReceiptAmountCandidates(text) {
    if (!text) return [];
    const candidates = [];
    const regex = /(?:([$€£¥])|\b(USD|EUR|GBP|JPY|HKD|TWD|CNY)\b)?\s*([0-9]{1,3}(?:[,\s][0-9]{3})*(?:\.[0-9]{1,2})|[0-9]+(?:\.[0-9]{1,2})|[0-9]{1,3}(?:\.[0-9]{3})*,[0-9]{2})/gi;
    let match;
    while ((match = regex.exec(text)) !== null) {
      const raw = match[0].trim();
      const valueString = normalizeReceiptAmount(match[3]);
      const value = Number(valueString);
      if (!Number.isFinite(value)) continue;
      const contextStart = Math.max(0, match.index - 20);
      const context = text.slice(contextStart, Math.min(text.length, match.index + raw.length + 20));
      const lineStart = text.lastIndexOf('\n', match.index - 1) + 1;
      candidates.push({
        raw,
        value,
        valueString,
        symbol: match[1] || '',
        code: match[2] || '',
        context,
        isTotal: /\b(?:total|amount\s+due|grand\s+total)\b/i.test(text.slice(lineStart, match.index)),
      });
    }

    const totalMatch = text.match(/(^|\n)\s*(total|amount\s+due|amount)[:\s]*([$€£¥]?\s*[0-9., ]+)/i);
    if (totalMatch) {
      const raw = totalMatch[3].trim();
      const valueString = normalizeReceiptAmount(raw);
      const value = Number(valueString);
      if (Number.isFinite(value)) {
        candidates.push({
          raw,
          value,
          valueString,
          symbol: raw.match(/[$€£¥]/)?.[0] || '',
          code: '',
          context: totalMatch[0],
          isTotal: true,
        });
      }
    }

    const unique = new Map();
    candidates
      .sort((first, second) => Number(second.isTotal) - Number(first.isTotal) || second.value - first.value)
      .forEach((candidate) => {
        const key = `${candidate.valueString}-${candidate.raw}`;
        if (!unique.has(key)) unique.set(key, candidate);
      });
    return [...unique.values()].slice(0, 6);
  }

  return { findReceiptAmountCandidates, normalizeReceiptAmount };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = receiptUtils;
if (typeof window !== 'undefined') window.receiptUtils = receiptUtils;
