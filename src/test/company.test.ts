import { describe, expect, it } from "vitest";
import { company, messages, whatsappLink } from "@/lib/company";

describe("Confirmed company contact rules", () => {
  it("identifies the company, the responsible person and the service city", () => {
    expect(company.name).toBe("Auto Elétrica Catarina");
    expect(company.responsible).toBe("Paulo Cunha");
    expect(company.city).toBe("Itajaí");
    expect(company.address).toContain("Itajaí, SC");
  });
  it("uses the confirmed telephone number", () => {
    expect(company.telephone).toBe("tel:+5547999524441");
    expect(company.phone).toBe("(47) 99952 4441");
  });
  it("uses the confirmed WhatsApp number for every contextual message", () => {
    for (const message of Object.values(messages)) {
      const url = new URL(whatsappLink(message));
      expect(url.origin + url.pathname).toBe("https://wa.me/5547999524441");
      expect(url.searchParams.get("text")).toBe(message);
    }
  });
  it("preserves the exact supplied Google Maps address", () => {
    expect(company.maps).toBe("https://www.google.com/maps/search/?api=1&query=R.+Jos%C3%A9+Domingos+Machado,+11,+Cidade+Nova,+Itaja%C3%AD,+SC,+88308-360");
    expect(company.mapsEmbed).toBe("https://www.google.com/maps?q=R.+Jos%C3%A9+Domingos+Machado,+11,+Cidade+Nova,+Itaja%C3%AD,+SC,+88308-360&z=17&output=embed");
  });
  it("shows only the confirmed rating and review count", () => {
    expect(company.rating).toBe(5.0);
    expect(company.reviewCount).toBe(1);
  });
});
