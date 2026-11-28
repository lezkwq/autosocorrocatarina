export const company = {
  name: "Auto Elétrica Catarina Socorro Mecânico e Guincho",
  phone: "(47) 99952 4441",
  telephone: "tel:+5547999524441",
  maps: "https://www.google.com/maps/search/?api=1&query=Auto+El%C3%A9trica+Catarina+Socorro+Mec%C3%A2nico+e+Guincho",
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
  return `https://wa.me/5547999524441?text=${encodeURIComponent(message)}`;
}
