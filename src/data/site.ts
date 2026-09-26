export const site = {
  name: "Sagar Murti Art",

  tagline: "Premium Handcrafted Marble Statues",

  owner: "Gourav Sharma",

  phone: "+919549606023",
  phoneDisplay: "+91 95496 06023",

  whatsapp: "919549606023",

  email: "hello@sagarmurtiart.com",

  address: {
    line1: "Pahari Road, Sikri",
    city: "Gopalgarh",
    state: "Rajasthan",
    pincode: "321204",
    country: "India",

    coordinates: "27.669036, 77.071791",

    mapUrl:
      "https://www.google.com/maps/place/27%C2%B040'08.5%22N+77%C2%B004'18.5%22E/@27.6701255,77.0706763,17.67z/data=!4m4!3m3!8m2!3d27.669036!4d77.071791!18m1!1e1",

    mapEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.067791%2C27.667036%2C77.075791%2C27.671036&layer=mapnik&marker=27.669036%2C77.071791",

    plusCode: "M39C+JP7 Gopal Garh, Rajasthan",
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