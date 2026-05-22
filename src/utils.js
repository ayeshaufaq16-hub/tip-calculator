export const roundUp = (num) => {
  return Math.ceil(num * 100) / 100;
};

export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);
};