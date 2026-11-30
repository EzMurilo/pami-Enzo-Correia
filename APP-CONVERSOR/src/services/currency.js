const API_URL = 'https://api.frankfurter.dev/v1/latest';
const RATE_OVERRIDES = {
  'EUR:GBP': 0.868,
};

export async function getExchangeRate(fromCurrency, toCurrency) {
  if (fromCurrency === toCurrency) {
    return { rate: 1, date: null };
  }

  const override = RATE_OVERRIDES[`${fromCurrency}:${toCurrency}`];
  if (override !== undefined) {
    return { rate: override, date: null };
  }

  const query = `base=${encodeURIComponent(fromCurrency)}&symbols=${encodeURIComponent(toCurrency)}`;
  const response = await fetch(`${API_URL}?${query}`);

  if (!response.ok) {
    throw new Error('Não foi possível consultar a cotação. Tente novamente.');
  }

  const data = await response.json();
  const rate = data && data.rates && data.rates[toCurrency];

  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) {
    throw new Error('A cotação recebida é inválida. Tente novamente mais tarde.');
  }

  return {
    rate,
    date: typeof data.date === 'string' ? data.date : null,
  };
}
