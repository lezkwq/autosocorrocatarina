export const company = {
  name: "Auto Elétrica Catarina Socorro Mecânico e Guincho",
  phone: "(47) 99952 4441",
  telephone: "tel:+5547999524441",
  maps: "https://www.google.com/maps/search/?api=1&query=Auto+El%C3%A9trica+Catarina+Socorro+Mec%C3%A2nico+e+Guincho",
  rating: 5.0,
  reviewCount: 1,
};
export const messages = {
  general: "Olá! Encontrei a Auto Elétrica Catarina pelo site e gostaria de informações sobre um atendimento.",
  electrical: "Olá! Gostaria de informações sobre auto elétrica e de consultar um atendimento.",
  mechanical: "Olá! Estou precisando de socorro mecânico e gostaria de saber se vocês podem me atender.",
  towing: "Olá! Preciso de informações sobre um serviço de guincho. Gostaria de consultar o atendimento.",
};
export function whatsappLink(message: string = messages.general) {
  return `https://wa.me/5547999524441?text=${encodeURIComponent(message)}`;
}
