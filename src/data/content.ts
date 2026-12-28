// O‘quv mazmuni: belgilar, kalit so‘zlar, tik chiziqlar va muhim ko‘rsatkichlar.
const pointers = import.meta.glob<{ url: string }>("../assets/signs/*.asset.json", {
  eager: true,
  import: "default",
});

export function img(name: string): string {
  return pointers[`../assets/signs/${name}.webp.asset.json`]?.url ?? "";
}

export const ALL_IMAGE_URLS: string[] = Object.values(pointers).map((p) => p.url);

export type Cat = "O" | "I" | "T" | "B" | "A" | "Q";

export const CATS: Record<Cat, { label: string; tone: "red" | "amber" | "blue" | "gray" }> = {
  O: { label: "Ogohlantiruvchi", tone: "red" },
  I: { label: "Imtiyoz", tone: "amber" },
  T: { label: "Taqiqlovchi", tone: "red" },
  B: { label: "Buyuruvchi", tone: "blue" },
  A: { label: "Axborot-ko‘rsatkich", tone: "blue" },
  Q: { label: "Qo‘shimcha axborot", tone: "gray" },
};

export type Sign = {
  img: string;
  num: string;
  cat: Cat;
  name: string;
  desc: string;
  keyword?: string;
  keywordNote?: string;
};

export type SignGroup = { title: string; tip: string; signs: Sign[] };

const s = (
  image: string,
  num: string,
  cat: Cat,
  name: string,
  desc: string,
  keyword?: string,
  keywordNote?: string,
): Sign => ({
  img: image,
  num,
  cat,
  name,
  desc,
  ...(keyword ? { keyword } : {}),
  ...(keywordNote ? { keywordNote } : {}),
});

export const SIGN_GROUPS: SignGroup[] = [
  {
    title: "Temir yo‘l kesishmasi",
    tip: "Panjara = shlagbaum BOR. Parovoz = shlagbaum YO‘Q. Bitta «X» = bitta iz. Ko‘tarilgan tayoq = boshqariladigan to‘siq.",
    signs: [
      s("b1-1", "1.1", "O", "Shlagbaumli temir yo‘l kesishmasi", "Oldinda shlagbaum bilan jihozlangan kesishma."),
      s("b1-2", "1.2", "O", "Shlagbaumsiz temir yo‘l kesishmasi", "Oldinda shlagbaum bilan jihozlanmagan kesishma."),
      s("b1-3-1", "1.3.1", "O", "Bir izli temir yo‘l", "Shlagbaumsiz bir izli kesishmaning bevosita oldida turadi."),
      s("b1-34", "1.34", "O", "Diqqat, boshqariladigan to‘siq", "Oldinda ko‘tarilib-tushadigan to‘suvchi qurilma bor."),
    ],
  },
  {
    title: "Tor yo‘lda kim birinchi o‘tadi",
    tip: "Yuqoriga qaragan strelka — sizniki. U QIZIL bo‘lsa (2.6) — yo‘l berasiz, OQ va katta bo‘lsa (2.7) — siz birinchi o‘tasiz.",
    signs: [
      s("b2-6", "2.6", "I", "Ro‘para harakatlanishning ustunligi", "Ro‘paradan kelayotganga yo‘l berasiz."),
      s("b2-7", "2.7", "I", "Ro‘paradagi harakatlanishga nisbatan imtiyoz", "Tor qismda imtiyoz sizda."),
      s("b1-19", "1.19", "O", "Ikki tomonlama harakatlanish", "Qarama-qarshi harakatlanish qismi boshlanadi."),
      s("b2-1", "2.1", "I", "Asosiy yo‘l", "Tartibga solinmagan chorrahada oldin o‘tish huquqi."),
    ],
  },
  {
    title: "Chorraha va kesishuvlar",
    tip: "Yo‘g‘on chiziq — asosiy yo‘l, ingichkasi — ikkinchi darajali. To‘rt tomonga chiqsa — «kesishuv», bir tomonga — «tutashuv». «X» = teng yo‘llar.",
    signs: [
      s("b2-3-1", "2.3.1", "I", "Ikkinchi darajali yo‘l bilan kesishuv", "Siz asosiy yo‘ldasiz (yo‘g‘on chiziq)."),
      s("b2-3-2", "2.3.2", "I", "Ikkinchi darajali yo‘l bilan tutashuv", "Tutashuv o‘ngdan (2.3.3 — chapdan)."),
      s("b1-6", "1.6", "O", "Teng ahamiyatli yo‘llar kesishuvi", "O‘ngdan kelayotganga yo‘l beriladi."),
    ],
  },
  {
    title: "Aylanma harakat, taqiq va tunnel",
    tip: "Uchburchakdagi aylana — oldinda aylanma chorraha borligidan ogohlantiradi (1.7), ko‘k doiradagisi — shu yo‘nalishda yurishni buyuradi (4.3). Bo‘sh qizil doira — hech kim kirmaydi.",
    signs: [
      s("b1-7", "1.7", "O", "Aylanma harakatlanish bilan kesishuv", "Oldinda aylanma chorraha."),
      s("b4-3", "4.3", "B", "Aylanma harakatlanish", "Strelkalar yo‘nalishida harakatlanasiz."),
      s("b3-2", "3.2", "T", "Harakatlanish taqiqlangan", "Barcha transport vositalariga taqiq.", "korxona"),
      s("b1-29", "1.29", "O", "Tunnel", "Yoritilmagan yoki kirishi yaxshi ko‘rinmaydigan tunnel."),
    ],
  },
  {
    title: "Yo‘lning torayishi",
    tip: "Uchala belgining nomi bir xil. Qaysi chiziq egilgan bo‘lsa — yo‘l o‘sha tomondan torayadi.",
    signs: [
      s("b1-18-1", "1.18.1", "O", "Yo‘lning torayishi", "Ikki tomonlama torayish."),
      s("b1-18-2", "1.18.2", "O", "Yo‘lning torayishi", "O‘ngdan torayish."),
      s("b1-18-3", "1.18.3", "O", "Yo‘lning torayishi", "Chapdan torayish."),
    ],
  },
  {
    title: "Nishablik, burilish va yo‘l qoplamasi",
    tip: "Rasmni chapdan o‘ngga «o‘qing»: qora qism pasaysa — NISHABLIK, ko‘tarilsa — BALANDLIK. Bitta egilish — «burilish», ikkita — «burilishlar».",
    signs: [
      s("b1-13", "1.13", "O", "Tik nishablik", "Pastga tushish."),
      s("b1-14", "1.14", "O", "Tik balandlik", "Yuqoriga ko‘tarilish."),
      s("b1-11-2", "1.11.2", "O", "Xavfli burilish", "Chapga (1.11.1 — o‘ngga)."),
      s("b1-12-2", "1.12.2", "O", "Xavfli burilishlar", "Birinchisi chapga (1.12.1 — o‘ngga)."),
      s("b1-15", "1.15", "O", "Sirpanchiq yo‘l", "Qatnov qismi o‘ta sirpanchiq."),
      s("b1-17", "1.17", "O", "Tosh otilishi xavfi", "G‘ildirak ostidan shag‘al, tosh otilishi mumkin."),
    ],
  },
  {
    title: "Piyodalar",
    tip: "Ikkalasining nomi bir xil: uchburchak — oldindan ogohlantiradi, ko‘k kvadrat — o‘tish joyining aynan o‘zini ko‘rsatadi.",
    signs: [
      s("b1-20", "1.20", "O", "Piyodalar o‘tish joyi", "Oldinda o‘tish joyi — yaqinlashyapsiz."),
      s("b5-16-1", "5.16.1, 5.16.2", "A", "Piyodalar o‘tish joyi", "O‘tish joyining o‘zida o‘rnatiladi."),
      s("b1-35", "1.35", "O", "Piyodalarning yo‘l yoqasidan yurishi mumkin bo‘lgan hudud", "Yo‘l yoqasida piyodalar bo‘lishi mumkin."),
      s("b4-6", "4.6", "B", "Piyodalar yo‘lkasi", "Faqat piyodalar yuradi."),
    ],
  },
  {
    title: "Quvib o‘tish va tirbandlik",
    tip: "Ikkita yengil mashina — hammaga taqiq. Qizil YUK mashinasi — faqat yuk avtomobillariga taqiq. Uchta mashina ketma-ket — tirbandlik.",
    signs: [
      s("b3-20", "3.20", "T", "Quvib o‘tish taqiqlangan", "Barcha transport vositalariga taalluqli."),
      s("b3-22", "3.22", "T", "Yuk avtomobillarida quvib o‘tish taqiqlangan", "To‘liq vazni 3,5 t dan ortiq yuk avtomobillariga."),
      s("b1-32", "1.32", "O", "Tirbandlik", "Oldinda tirbandlik hosil bo‘lgan."),
      s("b7-23", "7.23", "Q", "Navbat bilan o‘tish", "Tasmalar qo‘shilganda navbatma-navbat o‘tiladi."),
    ],
  },
  {
    title: "Velosiped",
    tip: "Rasm bir xil — shakl har xil: uchburchak = ogohlantiradi, ko‘k doira = ruxsat, qizil doira = taqiq, oq tablichka = «faqat shularga».",
    signs: [
      s("b1-22", "1.22", "O", "Velosiped yo‘lkasi bilan kesishuv", "Oldinda yo‘lni velosiped yo‘lkasi kesib o‘tadi."),
      s("b4-5", "4.5", "B", "Velosiped yo‘lkasi", "Faqat velosiped va individual harakatlanish vositalari uchun."),
      s("b3-9", "3.9", "T", "Velosipedda harakatlanish taqiqlangan", "Velosiped va mopedda harakatlanish taqiqlanadi."),
      s("b7-4", "7.4", "Q", "Transport vositasining turi", "Ustidagi belgi faqat velosipedlarga taalluqli."),
    ],
  },
  {
    title: "Avtomobillar",
    tip: "Ko‘k doira (yon tomondan mashina) = «Harakati». Ko‘k to‘rtburchak = «Yo‘l». Qizil doira = «Taqiqlangan».",
    signs: [
      s("b4-4", "4.4", "B", "Yengil avtomobillar harakati", "Yengil avtomobil, avtobus, mototsikl va 3,5 t gacha yuk avtomobillari yuradi."),
      s("b5-3", "5.3", "A", "Avtomobillar uchun mo‘ljallangan yo‘l", "Faqat avtomobil, avtobus va mototsikllar uchun yo‘l."),
      s("b3-3", "3.3", "T", "Mexanik transport vositalarining harakatlanishi taqiqlangan", "Barcha mexanik transport vositalariga taqiq.", "mexanik"),
    ],
  },
  {
    title: "Vazn, o‘lcham va maxsus taqiqlar",
    tip: "Bu belgilarning har biriga test savolida bitta kalit so‘z to‘g‘ri keladi — «Kalit so‘zlar» bo‘limida yodlang.",
    signs: [
      s("b3-11", "3.11", "T", "Vazn cheklangan", "Haqiqiy vazni ko‘rsatilganidan ortiq transport vositalariga taqiq.", "haqiqiy vazn"),
      s("b3-12", "3.12", "T", "O‘qqa tushadigan og‘irlik cheklangan", "Biror o‘qiga tushadigan og‘irlik ko‘rsatilganidan ortiq bo‘lsa — taqiq.", "uch o‘qli"),
      s("b3-13", "3.13", "T", "Cheklangan balandlik", "Balandligi ko‘rsatilganidan ortiq transport vositalariga taqiq.", "aylanib o‘tish"),
      s("b3-7", "3.7", "T", "Tirkama bilan harakatlanish taqiqlangan", "Tirkamali transport vositalariga taqiq.", "taqiqlanadi", "Bu so‘z videoda to‘liq aniq eshitilmagan («taqiqlanadi» yoki «tasdiqlanadi»). 1-videoning 0:04 soniyasini o‘zingiz tinglab tasdiqlang."),
      s("b3-6", "3.6", "T", "Traktorlar harakatlanishi taqiqlangan", "Traktor va o‘zi yurar mashinalarga taqiq.", "o‘zi yurar"),
      s("b3-34", "3.34", "T", "Individual harakatlanish vositalarini boshqarish taqiqlangan", "Samokat va shunga o‘xshash vositalarga taqiq.", "individual"),
      s("b3-35", "3.35", "T", "Ekologik zona hududida «o‘rta» va «zararli» ekologik toifalarga ega avtotransport vositalari harakatlanishi taqiqlangan", "Ekologik zonaga kirish cheklangan.", "toza"),
      s("b3-32", "3.32", "T", "Xavfli yuk tashiyotgan transport vositasining harakati taqiqlangan", "Xavfli yuk belgisi bor transport vositalariga taqiq.", "xavfli yuk"),
      s("b3-18-2", "3.18.2", "T", "Chapga burilish taqiqlanadi", "Sariq fonda — vaqtincha yo‘l belgisi.", "vaqtinchalik belgi"),
    ],
  },
];

export const ALL_SIGNS: Sign[] = SIGN_GROUPS.flatMap((g) => g.signs);

// Kalit so‘zlar — videodagi ketma-ketlikda.
const KEYWORD_ORDER = ["3.11", "3.7", "3.2", "3.6", "3.12", "3.34", "3.35", "3.13", "3.3", "3.32", "3.18.2"];
export const KEYWORD_SIGNS: Sign[] = KEYWORD_ORDER.flatMap((n) => ALL_SIGNS.filter((x) => x.num === n));

export type LineQ = { img: string; question: string; keyword: "TIK" | "BOSHQA" };
export const LINES: LineQ[] = [
  { img: "tik1", question: "Bu yo‘l chizig‘i nimani bildiradi?", keyword: "TIK" },
  { img: "tik2", question: "Bu tik yo‘l chizig‘i nimani bildiradi?", keyword: "BOSHQA" },
  { img: "tik3", question: "Mazkur tik chiziqlar nimani anglatadi?", keyword: "BOSHQA" },
  { img: "tik4", question: "Ushbu tik chiziq nimani bildiradi?", keyword: "BOSHQA" },
  { img: "tik5", question: "Yo‘l to‘sig‘iga chizilgan tik chiziq nimani bildiradi?", keyword: "BOSHQA" },
];

export type FigureRow = { label: string; value: string; opts?: string[]; note?: string };
export type FigureSection = { title: string; sub?: string; rows: FigureRow[]; extra?: string[] };

export const FIGURES: FigureSection[] = [
  {
    title: "Ruxsat etilgan tezlik",
    sub: "Aholi punktlaridan tashqarida va boshqa holatlar",
    extra: ["110 km/soat", "40 km/soat"],
    rows: [
      { label: "Yengil avtomobillar", value: "100 km/soat" },
      { label: "Yuk avtomobillari (3,5 t gacha)", value: "100 km/soat" },
      { label: "Shaharlararo avtobuslar va mikroavtobuslar", value: "90 km/soat" },
      { label: "Boshqa avtobuslar", value: "80 km/soat" },
      { label: "Yuk avtomobillari (3,5 t dan ortiq)", value: "80 km/soat" },
      { label: "Tirkamali yengil avtomobillar", value: "80 km/soat" },
      { label: "Mototsikllar", value: "80 km/soat" },
      { label: "Tirkamali yuk avtomobillari", value: "70 km/soat" },
      { label: "Yuk mashinasi kuzovida odam tashish", value: "60 km/soat" },
      { label: "Bolalar guruhlarini tashish", value: "60 km/soat" },
      { label: "Shatakka olishda", value: "50 km/soat" },
      { label: "Maktab va bog‘chalar yaqinida", value: "30 km/soat" },
      { label: "Turar joy dahalarida", value: "20 km/soat" },
    ],
  },
  {
    title: "To‘xtash taqiqlanadi",
    sub: "Masofalar",
    extra: ["5 metr", "20 metr", "50 metr"],
    rows: [
      { label: "Chorrahagacha va undan keyin", value: "30 metr" },
      { label: "Piyodalar o‘tish joyigacha", value: "10 metr" },
      { label: "Velosiped yo‘lkasigacha", value: "10 metr" },
      { label: "Qayrilib olish joyigacha va undan keyin", value: "30 metr" },
      { label: "Bekat maydonchasigacha va undan keyin", value: "15 metr" },
    ],
  },
  {
    title: "Ruxsatnomasiz transport vositalari o‘lchamlari",
    sub: "YHXX ruxsatisiz",
    extra: ["2,6 metr", "3,5 metr", "16 metr", "24 metr"],
    rows: [
      { label: "Uzunligi", value: "12 metr" },
      { label: "Maksimal kengligi", value: "2,55 metr", note: "Refrijerator uchun — 2,6 metr." },
      { label: "Balandligi", value: "4 metr" },
      { label: "Tirkama bilan umumiy uzunlik", value: "20 metr" },
      { label: "Shatakka olishda umumiy uzunlik", value: "20 metr" },
    ],
  },
  {
    title: "Shatakka olishda oraliq masofa",
    extra: ["2 metrgacha", "6-8 metr", "3-5 metr"],
    rows: [
      { label: "Qattiq ulagichda", value: "4 metrgacha" },
      { label: "Moslanuvchan (egiluvchan) ulagichda", value: "4-6 metr" },
    ],
  },
  {
    title: "Yuk va odam tashish",
    extra: ["0,4 m", "2 m", "1,5 m"],
    rows: [
      { label: "Yengil avtomobil: yukning gabaritdan chiqishi", value: "0,5 m" },
      { label: "Yengil avtomobil: tomdagi yuk balandligi", value: "1 m" },
      {
        label: "Yuk oldi/orqaga 1 m dan yoki yonga 0,4 m dan ortiq chiqsa",
        value: "«Katta o‘lchamli yuk» belgisi",
        opts: ["DYHXX bilan kelishiladi", "Avariya signali yoqiladi", "Hech narsa talab etilmaydi"],
      },
      {
        label: "Yuk oldi/orqaga 2 m dan ortiq chiqsa",
        value: "DYHXX bilan kelishiladi",
        opts: ["«Katta o‘lchamli yuk» belgisi", "Avariya signali yoqiladi", "Hech narsa talab etilmaydi"],
      },
      {
        label: "Odam tashiydigan yuk avtomobili: bort balandligi",
        value: "kamida 1,3 m",
        opts: ["kamida 0,5 m", "kamida 1 m", "kamida 2 m"],
      },
      {
        label: "O‘rindiqlar balandligi (kuzov polidan)",
        value: "0,3-0,5 m",
        opts: ["0,1-0,3 m", "0,5-0,8 m", "1-1,3 m"],
      },
    ],
  },
  {
    title: "Avariya sababli to‘xtash belgisi",
    sub: "Kamida shuncha masofada qo‘yiladi",
    extra: ["10 metr", "50 metr"],
    rows: [
      { label: "Aholi punktida", value: "15 metr" },
      { label: "Aholi punktidan tashqarida", value: "30 metr" },
    ],
  },
  {
    title: "Ogohlantiruvchi belgilarni o‘rnatish masofasi",
    extra: ["30-50 metr", "100-150 metr"],
    rows: [
      { label: "Aholi punktida", value: "50-100 metr" },
      { label: "Aholi punktidan tashqarida", value: "150-300 metr" },
    ],
  },
  {
    title: "Temir yo‘l kesishmasi oldida",
    rows: [
      { label: "Quvib o‘tish taqiqlanadi", value: "100 metr qolganda", opts: ["50 metr qolganda", "30 metr qolganda", "150 metr qolganda"] },
      { label: "To‘xtab turish (stoyanka) taqiqlanadi", value: "50 metr qolganda", opts: ["100 metr qolganda", "30 metr qolganda", "15 metr qolganda"] },
      { label: "Shlagbaumgacha to‘xtash", value: "5 metr", opts: ["10 metr", "3 metr", "15 metr"] },
      { label: "Birinchi relsgacha to‘xtash", value: "10 metr", opts: ["5 metr", "15 metr", "30 metr"] },
      {
        label: "Tezligi 8 km/soatdan kam texnika kesishmadan o‘tishi",
        value: "temir yo‘l distansiyasi boshlig‘i ruxsati bilan",
        opts: ["YHXX ruxsati bilan", "ruxsat talab etilmaydi", "butunlay taqiqlanadi"],
      },
      { label: "Umumiy xavf signali", value: "1 uzun va 3 qisqa", opts: ["3 uzun va 1 qisqa", "2 uzun va 2 qisqa", "1 qisqa va 3 uzun"] },
    ],
  },
  {
    title: "To‘xtab turish tormoz tizimi (qiyalik)",
    sub: "To‘liq jihozlangan holatda ushlab turishi kerak",
    extra: ["12%", "20%"],
    rows: [
      { label: "Transport vositalari", value: "kamida 16%" , opts: ["kamida 25%", "kamida 31%", "kamida 12%"] },
      { label: "Yengil avtomobillar va avtobuslar", value: "kamida 25%", opts: ["kamida 16%", "kamida 31%", "kamida 20%"] },
      { label: "Yuk avtomobillari va avtopoyezdlar", value: "kamida 31%", opts: ["kamida 16%", "kamida 25%", "kamida 20%"] },
    ],
  },
  {
    title: "Pnevmatik tormoz (dvigatel o‘chiq)",
    sub: "Bosim 0,05 MPa dan ko‘p pasaymasligi kerak",
    extra: ["10 daqiqada", "60 daqiqada"],
    rows: [
      { label: "Boshqaruv qismlari ulanmaganda", value: "30 daqiqada" },
      { label: "Boshqaruv qismlari ulanganda", value: "15 daqiqada" },
    ],
  },
  {
    title: "1 soniyada bosib o‘tiladigan masofa",
    extra: ["15 metr", "35 metr"],
    rows: [
      { label: "108 km/soat tezlikda", value: "30 metr" },
      { label: "90 km/soat tezlikda", value: "25 metr" },
      { label: "72 km/soat tezlikda", value: "20 metr" },
    ],
  },
  {
    title: "Boshqa muhim ma’lumotlar",
    rows: [
      { label: "Qizil-oq «zebra»", value: "maktab va bog‘chalar yaqinida", opts: ["temir yo‘l kesishmasi oldida", "turar joy dahalarida", "chorrahalarda"] },
      { label: "Haydovchining reaksiya vaqti", value: "1 soniya", opts: ["0,5 soniya", "2 soniya", "3 soniya"] },
      { label: "Yo‘l belgilari guruhlari", value: "7 ta", opts: ["5 ta", "6 ta", "8 ta"] },
    ],
  },
  {
    title: "Shina protektori naqshining qoldiq balandligi",
    sub: "Kamida",
    extra: ["0,5 mm"],
    rows: [
      { label: "Mototsikllar (L)", value: "0,8 mm" },
      { label: "N2, N3, O3, O4", value: "1 mm" },
      { label: "M1, N1, O1, O2", value: "1,6 mm" },
      { label: "M2, M3", value: "2 mm" },
    ],
  },
  {
    title: "Rul boshqaruvi lyufti (erkin burilishi)",
    sub: "Ko‘pi bilan",
    extra: ["15°", "30°"],
    rows: [
      { label: "M1", value: "10°" },
      { label: "M2, M3, N1", value: "20°" },
      { label: "N2, N3", value: "25°" },
    ],
  },
];
