export function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

const BASE_URL = import.meta.env.VITE_API_URL;
export const avatarUrl = `${BASE_URL}/users/get_avatar`;
