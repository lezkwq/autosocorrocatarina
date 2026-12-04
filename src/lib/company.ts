const location = {
  street: "R. José Domingos Machado, 11",
  neighborhood: "Cidade Nova",
  city: "Itajaí",
  region: "SC",
  postalCode: "88308-360",
};

const phoneNumber = "5547999524441";

export const company = {
  name: "Auto Elétrica Catarina",
  responsible: "Paulo Cunha",
  ...location,
  phone: "(47) 99952 4441",
  telephone: `tel:+${phoneNumber}`,
  address: `${location.street}, ${location.neighborhood}, ${location.city}, ${location.region}, ${location.postalCode}`,
  maps: "https://www.google.com/maps/search/?api=1&query=R.+Jos%C3%A9+Domingos+Machado,+11,+Cidade+Nova,+Itaja%C3%AD,+SC,+88308-360",
  mapsEmbed: "https://www.google.com/maps?q=R.+Jos%C3%A9+Domingos+Machado,+11,+Cidade+Nova,+Itaja%C3%AD,+SC,+88308-360&z=17&output=embed",
  rating: 5.0,
  reviewCount: 1,
};
export const messages = {
  general: "Oi! Encontrei a Auto Elétrica Catarina pelo site e preciso de ajuda com meu carro.",
  electrical: "Oi! Estou com um problema elétrico no carro. Posso explicar o que aconteceu?",
  mechanical: "Oi! Estou com um problema no carro e preciso de socorro mecânico. Posso passar minha localização?",
  towing: "Oi! Preciso de um guincho. Posso informar onde o carro está e para onde preciso levar?",
};
export function whatsappLink(message: string = messages.general) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
