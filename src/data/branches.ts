// All 5 O'KEREI branches in Aktobe. Addresses + per-branch numbers confirmed by client.
// Each branch has one number used for both calls and WhatsApp.

export type Branch = {
  id: string;
  name: string;
  address: string;
  district: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  hours: string;
  mapHref: string;
  isMain?: boolean;
};

const WA_TEXT = encodeURIComponent(
  "Здравствуйте! Хочу записаться на бесплатный пробный урок в O'KEREI.",
);

/** Build a branch from a human-readable phone + the 2GIS map link. */
function branch(
  data: Omit<Branch, "phoneHref" | "whatsappHref" | "whatsapp"> & { phone: string },
): Branch {
  const digits = data.phone.replace(/\D/g, "");
  return {
    ...data,
    phoneHref: `tel:+${digits}`,
    whatsapp: data.phone,
    whatsappHref: `https://wa.me/${digits}?text=${WA_TEXT}`,
  };
}

export const branches: Branch[] = [
  branch({
    id: "akimzhanova",
    name: "Главный офис",
    address: "ул. Акимжанова, 111, 1 этаж",
    district: "Алматинский район",
    phone: "+7 705 701 5658",
    hours: "По предварительной записи",
    mapHref: "https://2gis.kz/aktobe/firm/70000001032541442",
    isMain: true,
  }),
  branch({
    id: "tauelsizdik",
    name: "Филиал на Тауелсиздик",
    address: "пр. Тауелсиздик, 14 к2, 1 этаж",
    district: "Алтын Орда",
    phone: "+7 705 701 5658",
    hours: "Ежедневно, 08:30–19:00",
    mapHref: "https://2gis.kz/aktobe/firm/70000001055268394",
  }),
  branch({
    id: "eset-batyra",
    name: "Филиал на Есет батыра",
    address: "ул. Есет батыра, 158, 1 этаж",
    district: "Астанинский район",
    phone: "+7 707 933 5607",
    hours: "Ежедневно, 08:30–18:00",
    mapHref: "https://2gis.kz/aktobe/firm/70000001032148747",
  }),
  branch({
    id: "shokaya",
    name: "Филиал на Мустафы Шокая",
    address: "ул. Мустафы Шокая, 28",
    district: "Алтын Орда",
    phone: "+7 771 981 5627",
    hours: "Ежедневно, 08:30–19:00",
    mapHref: "https://2gis.kz/aktobe/firm/70000001104779814",
  }),
  branch({
    id: "kargaly",
    name: "Филиал в Каргалы",
    address: "жилмассив Каргалы, 43, 2 этаж",
    district: "Актобе",
    phone: "+7 747 026 0584",
    hours: "Ежедневно, 08:30–19:00",
    mapHref: "https://2gis.kz/aktobe/firm/70000001077241004",
  }),
];

export const mainBranch = branches.find((b) => b.isMain) ?? branches[0];
