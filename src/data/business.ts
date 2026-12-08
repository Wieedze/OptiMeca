// Source unique des infos de l'entreprise (NAP : Name, Address, Phone).
// Toute modification ici se répercute sur le site, les données structurées et les pages villes.

export const SITE_URL = "https://optimeca.org";

export const BUSINESS = {
  name: "Optimeca",
  phoneDisplay: "06 89 40 79 88",
  phoneE164: "+33689407988",
  email: "Optimeca31@hotmail.com",
  street: "4 place de la Matte",
  postalCode: "81800",
  city: "Rabastens",
  region: "Occitanie",
  department: "Tarn (81)",
  lat: 43.8195868,
  lng: 1.7202391,
  hoursDisplay: "Lun-Sam : 9h-12h / 13h-18h",
} as const;

export const ADDRESS_DISPLAY = `${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city}`;
export const PHONE_HREF = `tel:${BUSINESS.phoneE164}`;
