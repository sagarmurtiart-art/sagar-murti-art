export const site = {
  name: "Sagar Murti Art",

  tagline: "Premium Handcrafted Marble Statues",

  owner: "Gourav Sharma",

  phone: "+919876543210",
  phoneDisplay: "+91 98765 43210",

  whatsapp: "919876543210",

  email: "hello@sagarmurtiart.com",

  address: {
    line1: "Pahari Road, Sikri",
    city: "Gopalgarh",
    state: "Rajasthan",
    pincode: "321204",
    country: "India",
  },

  businessHours: {
    weekdays: "Monday – Saturday: 9:00 AM – 7:00 PM",
    sunday: "Sunday: 10:00 AM – 5:00 PM",
  },

  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },

  seo: {
    title: "Sagar Murti Art | Premium Handcrafted Marble Statues",
    description:
      "Handcrafted marble murtis and statues made with traditional craftsmanship. Custom orders available.",
  },
};

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};

export const callLink = `tel:${site.phone}`;
export const emailLink = `mailto:${site.email}`;