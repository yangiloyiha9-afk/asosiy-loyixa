// Yo‘l belgilari to‘liq katalogi (YHQ 1-ilovasi asosida, avtotestbaza.uz manbasidan ko‘chirilgan).
// Barcha 7 guruh va 269 ta belgi rasmlari public/signs/ papkasida lokal saqlangan.

export type SignCategorySlug =
  | "ogohlantiruvchi-belgilar"
  | "imtiyozli-belgilari"
  | "taqiqlovchi-belgilar"
  | "buyuruvchi-belgilar"
  | "axborot-ishora-belgilari"
  | "servis-belgilari"
  | "qoshimcha-axborot-belgilari";

export type SignTone = "red" | "amber" | "blue" | "green" | "gray";
export type SignShape = "triangle" | "diamond" | "ring" | "circle" | "square" | "service" | "plate";

export type CatalogSign = {
  id: string;
  num: string;
  name: string;
  fullText: string;
  image: string;
};

export type SignCategory = {
  slug: SignCategorySlug;
  groupNum: number;
  shortTitle: string;
  title: string;
  range: string;
  tone: SignTone;
  shape: SignShape;
  summary: string;
  heading: string;
  paragraphs: string[];
  tips: string[];
  signs: CatalogSign[];
};

export const SIGN_CATEGORIES: SignCategory[] = [
  {
    "slug": "ogohlantiruvchi-belgilar",
    "groupNum": 1,
    "shortTitle": "Ogohlantiruvchi",
    "title": "Ogohlantiruvchi belgilar",
    "range": "1.1 – 1.32",
    "tone": "red",
    "shape": "triangle",
    "summary": "Yo‘lning xavfli qismiga yaqinlashayotganlik haqida oldindan ogohlantiradi.",
    "heading": "Ogohlantiruvchi belgilar nimani bildiradi",
    "paragraphs": [
      "Qoidalardagi ta’rifga ko‘ra, ogohlantiruvchi belgilar haydovchiga yo‘lning xavfli qismiga yaqinlashayotgani haqida xabar beradi va unda vaziyatga qarab tegishli chora ko‘rishni talab qiladi. O‘zi hech narsani taqiqlamaydi, lekin tezlikni oldindan kamaytirish, masofani oshirish va yo‘lni diqqat bilan kuzatishni talab qiladi: oldinda temir yo‘l kesishmasi, keskin burilish, torayish, qatnov qismida bolalar yoki ta’mirlash ishlari bo‘lishi mumkin.",
      "1.1, 1.2 va 1.5–1.32 belgilari aholi punktlarida xavfli joydan 50–100 m oldin, aholi punktlaridan tashqarida 150–300 m oldin o‘rnatiladi; boshqa masofa 7.1.1 lavhachasida ko‘rsatiladi. «Tik nishablik» va «Tik balandlik» belgilari, agar nishablik va balandliklar ketma-ket kelsa, bevosita ularning boshida turishi mumkin. Aholi punktlaridan tashqarida 1.1, 1.2, 1.9, 1.10, 1.21 va 1.23 belgilari takrorlanadi, ikkinchi belgi xavfli joydan kamida 50 m oldin qo‘yiladi. Qisqa muddatli ishlarda «Ta’mirlash ishlari» belgisi ish joyidan 10–15 m oldin, 1.3.1 va 1.3.2 belgilari esa bevosita kesishma oldida, relsdan kamida 20 m uzoqlikda o‘rnatiladi."
    ],
    "tips": [
      "Ogohlantiruvchi belgini ko‘rganingizda tezlikni kamaytirish kerakligini oldindan hal qiling — xavfli joyning o‘zini kutmang."
    ],
    "signs": [
      {
        "id": "ogohlantiruvchi-belgilar-1",
        "num": "1.1",
        "name": "Shlagbaumli temir yo‘l kesishmasi",
        "fullText": "1.1 Shlagbaumli temir yo‘l kesishmasi",
        "image": "/signs/a8caf81b9eeee75855b0131ead902470.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-2",
        "num": "1.2",
        "name": "Shlagbaumsiz temir yo‘l kesishmasi",
        "fullText": "1.2 Shlagbaumsiz temir yo‘l kesishmasi",
        "image": "/signs/e83b727d9af45b28716a71c93d6074d5.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-3",
        "num": "1.3",
        "name": "Diqqat «UZP»",
        "fullText": "1.3 Diqqat «UZP»",
        "image": "/signs/80b8391df4387c020926f01683b1aab6.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-4",
        "num": "1.3.1",
        "name": "Bir izli temir yo‘l",
        "fullText": "1.3.1 Bir izli temir yo‘l",
        "image": "/signs/ebe823d34b7af01006e43750e938056d.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-5",
        "num": "1.3.2",
        "name": "Ko‘p izli temir yo‘l",
        "fullText": "1.3.2 Ko‘p izli temir yo‘l",
        "image": "/signs/586f5b40660520d788fb029af5b78f84.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-6",
        "num": "1.4.1",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.1 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/546dba3eb922f17c7dedde4c3ad1d9ff.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-7",
        "num": "1.4.2",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.2 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/bc8f8547be20d4544f6593fa8b608bfe.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-8",
        "num": "1.4.3",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.3 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/fa415321a4afbf525686dd5e9383d786.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-9",
        "num": "1.4.4",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.4 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/2b0b7f5fadeff1fa97bd2631773a8c0b.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-10",
        "num": "1.4.5",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.5 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/834198bb4620263bc12326c160e067c2.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-11",
        "num": "1.4.6",
        "name": "Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "fullText": "1.4.6 Temir yo‘l kesishmasining yaqinligi haqida ogohlantirish",
        "image": "/signs/a40d8b3056ec1c41ab3bc8b63659b5ce.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-12",
        "num": "1.5",
        "name": "Tramvay yo‘li bilan kesishuv",
        "fullText": "1.5 Tramvay yo‘li bilan kesishuv",
        "image": "/signs/f99f4262ec68a79fd72fe2d60938ed5e.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-13",
        "num": "1.6",
        "name": "Teng ahamiyatli yo‘llar kesishuvi",
        "fullText": "1.6 Teng ahamiyatli yo‘llar kesishuvi",
        "image": "/signs/f23606dbe3369a1351da77ecbd8b9c01.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-14",
        "num": "1.7",
        "name": "Aylanma harakatlanish bilan kesishuv",
        "fullText": "1.7 Aylanma harakatlanish bilan kesishuv",
        "image": "/signs/c1314181b59e575342e61ed95ff3fcef.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-15",
        "num": "1.8",
        "name": "Svetofor tartibga soladi",
        "fullText": "1.8 Svetofor tartibga soladi",
        "image": "/signs/51f502cbd2f70dfdaa492969bd49e10b.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-16",
        "num": "1.9",
        "name": "Ko‘tarma ko‘prik",
        "fullText": "1.9 Ko‘tarma ko‘prik",
        "image": "/signs/6744e6eefc43a73926d39931a44efb42.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-17",
        "num": "1.10",
        "name": "Sohilga chiqish",
        "fullText": "1.10 Sohilga chiqish",
        "image": "/signs/6fe4a1e22515c6e14dca99afec2b752d.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-18",
        "num": "1.11.1",
        "name": "Xavfli burilish",
        "fullText": "1.11.1 Xavfli burilish",
        "image": "/signs/6a3a8414f98723a65fc87ce1803a7796.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-19",
        "num": "1.11.2",
        "name": "Xavfli burilish",
        "fullText": "1.11.2 Xavfli burilish",
        "image": "/signs/77896ea86da4cc353f60ede6908340cd.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-20",
        "num": "1.12.1",
        "name": "Xavfli burilishlar",
        "fullText": "1.12.1 Xavfli burilishlar",
        "image": "/signs/b3320d03b55fcd62b1d9764df1685339.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-21",
        "num": "1.12.2",
        "name": "Xavfli burilishlar",
        "fullText": "1.12.2 Xavfli burilishlar",
        "image": "/signs/a3e14a14d45d40fe870b9b6079be1c04.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-22",
        "num": "1.13",
        "name": "Tik nishablik",
        "fullText": "1.13 Tik nishablik",
        "image": "/signs/3fa40fa664a273648d765b8264e52b5c.jpg"
      },
      {
        "id": "ogohlantiruvchi-belgilar-23",
        "num": "1.14",
        "name": "Tik balandlik",
        "fullText": "1.14 Tik balandlik",
        "image": "/signs/475ce8fa28942575c1e1404a2d773ff2.jpg"
      },
      {
        "id": "ogohlantiruvchi-belgilar-24",
        "num": "1.15",
        "name": "Sirpanchiq yo‘l",
        "fullText": "1.15 Sirpanchiq yo‘l",
        "image": "/signs/d4f511d4f579c77de8cdacf4cfc152bb.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-25",
        "num": "1.16",
        "name": "Notekis yo‘l",
        "fullText": "1.16 Notekis yo‘l",
        "image": "/signs/8c8cad81a9c5efcbef38ca8afe375275.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-26",
        "num": "1.17",
        "name": "Tosh otilish xavfi",
        "fullText": "1.17 Tosh otilish xavfi",
        "image": "/signs/d477c601327c81ff1cfc0271fe6fbca4.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-27",
        "num": "1.18.1",
        "name": "Yo‘lning torayishi",
        "fullText": "1.18.1 Yo‘lning torayishi",
        "image": "/signs/78cb48b16e831406507b4ec05e432a2f.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-28",
        "num": "1.18.2",
        "name": "Yo‘lning torayishi",
        "fullText": "1.18.2 Yo‘lning torayishi",
        "image": "/signs/c869672cba84d6bcfad97406925e10ea.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-29",
        "num": "1.18.3",
        "name": "Yo‘lning torayishi",
        "fullText": "1.18.3 Yo‘lning torayishi",
        "image": "/signs/984c9999a26162645d2d3fa4566d7e98.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-30",
        "num": "1.19",
        "name": "Ikki tomonlama harakatlanish",
        "fullText": "1.19 Ikki tomonlama harakatlanish",
        "image": "/signs/c32aa75e2f2e33c313afe4feb3f86195.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-31",
        "num": "1.20",
        "name": "Piyodalar o‘tish joyi",
        "fullText": "1.20 Piyodalar o‘tish joyi",
        "image": "/signs/e6fcea8ed20a3f1aebaffa7517c0a1d2.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-32",
        "num": "1.21",
        "name": "Bolalar",
        "fullText": "1.21 Bolalar",
        "image": "/signs/c6335fc95c5da31d0e73feda98987326.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-33",
        "num": "1.22",
        "name": "Velosiped yo‘lkasi bilan kesishuv",
        "fullText": "1.22 Velosiped yo‘lkasi bilan kesishuv",
        "image": "/signs/75db9cf5eb8ecbe1fd0607c2fff944a2.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-34",
        "num": "1.23",
        "name": "Ta’mirlash ishlari",
        "fullText": "1.23 Ta’mirlash ishlari",
        "image": "/signs/6c2d637625e1da0415e9d33a3cd15533.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-35",
        "num": "1.24",
        "name": "Mol haydab o‘tish",
        "fullText": "1.24 Mol haydab o‘tish",
        "image": "/signs/d7f21ef20287bed9d36c7d75e1d5b79f.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-36",
        "num": "1.25",
        "name": "Yovvoyi hayvonlar",
        "fullText": "1.25 Yovvoyi hayvonlar",
        "image": "/signs/63ad8057ae1de8a130ef5ca252add9e4.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-37",
        "num": "1.26",
        "name": "Toshlar tushishi",
        "fullText": "1.26 Toshlar tushishi",
        "image": "/signs/bbb241133dc8470e6648efbaa4b9b8cc.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-38",
        "num": "1.27",
        "name": "Yonlama shamol",
        "fullText": "1.27 Yonlama shamol",
        "image": "/signs/c2d4d10d4a6f44006ee79bfe5c28a549.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-39",
        "num": "1.28",
        "name": "Pastlab uchuvchi samolyotlar",
        "fullText": "1.28 Pastlab uchuvchi samolyotlar",
        "image": "/signs/27004a8f064cd6a9580e8d1b9a9a3e80.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-40",
        "num": "1.29",
        "name": "Tonnel",
        "fullText": "1.29 Tonnel",
        "image": "/signs/b3279666e83799c66f6b8bcf7350a26c.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-41",
        "num": "1.30",
        "name": "Boshqa xavf-xatar",
        "fullText": "1.30 Boshqa xavf-xatar",
        "image": "/signs/6e044eb4c65fd2cc1ac86f1add7e7a10.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-42",
        "num": "1.31",
        "name": "Sun’iy yo‘l notekisliklari",
        "fullText": "1.31 Sun’iy yo‘l notekisliklari",
        "image": "/signs/7f642fdc08febbb9acdabe97010fc33a.png"
      },
      {
        "id": "ogohlantiruvchi-belgilar-43",
        "num": "1.31.1",
        "name": "Burilishning yo‘nalishi",
        "fullText": "1.31.1 Burilishning yo‘nalishi",
        "image": "/signs/16ef147c04b1efca255291fe74ca61b7.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-44",
        "num": "1.31.2",
        "name": "Burilishning yo‘nalishi",
        "fullText": "1.31.2 Burilishning yo‘nalishi",
        "image": "/signs/593cd4c651b191ce9babe56e381a97e0.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-45",
        "num": "1.31.3",
        "name": "Burilishning yo‘nalishi",
        "fullText": "1.31.3 Burilishning yo‘nalishi",
        "image": "/signs/ed52d0c9310caed44750df77497c7413.gif"
      },
      {
        "id": "ogohlantiruvchi-belgilar-46",
        "num": "1.32",
        "name": "Tirbandlik",
        "fullText": "1.32 Tirbandlik",
        "image": "/signs/652fe11a16ae7fd2491b1a7589d28773.gif"
      }
    ]
  },
  {
    "slug": "imtiyozli-belgilari",
    "groupNum": 2,
    "shortTitle": "Imtiyozli",
    "title": "Imtiyozli belgilar",
    "range": "2.1 – 2.7",
    "tone": "amber",
    "shape": "diamond",
    "summary": "Chorraha va yo‘lning tor qismlarida kim birinchi o‘tishini belgilaydi.",
    "heading": "Imtiyoz belgilari qanday ishlaydi",
    "paragraphs": [
      "Imtiyoz belgilari chorrahalarda, qatnov qismlari kesishgan joylarda va yo‘lning tor qismlarida kim birinchi o‘tishini belgilaydi. Guruh kichik, ammo imtihondagi navbatlilik bo‘yicha savollarning aksariyati aynan shu belgilarga bog‘liq.",
      "2.1 «Asosiy yo‘l» belgisi tartibga solinmagan chorrahalardan birinchi o‘tish huquqini beradi; u asosiy yo‘l boshida va bevosita chorrahalar oldida o‘rnatiladi. 2.3.1–2.3.3 belgilari ikkinchi darajali yo‘l kesishishi yoki tutashishi haqida ogohlantiradi va aholi punktida 50–100 m, undan tashqarida 150–300 m oldin qo‘yiladi. 2.4 «Yo‘l bering!» belgisida kesib o‘tilayotgan yo‘ldagi, 7.13 lavhachasi bo‘lsa — asosiy yo‘ldagi transportga yo‘l berish kerak. 2.5 belgisi to‘xtash chizig‘i oldida, u bo‘lmasa — kesib o‘tilayotgan qatnov qismi cheti oldida majburiy to‘xtashni talab qiladi; temir yo‘l kesishmasi yoki karantin posti oldida to‘xtash chizig‘i bo‘lmasa, belgining o‘zi oldida to‘xtaladi. 2.6 va 2.7 juftligi tor qismlardan o‘tishni tartibga soladi: 2.6 da siz qarama-qarshi tomondan kelayotganlarga yo‘l berasiz, 2.7 da ustunlik sizda."
    ],
    "tips": [
      "Svetofor odatiy rejimda ishlayotgan bo‘lsa, uning ishoralari imtiyoz belgilaridan ustun turadi (YHQ 43-band).",
      "horraha faqat navbatni svetofor yoki tartibga soluvchi belgilaganda tartibga solingan hisoblanadi (98-band); sariq miltillovchi yoki o‘chgan svetoforda yana imtiyoz belgilari amal qiladi."
    ],
    "signs": [
      {
        "id": "imtiyozli-belgilari-1",
        "num": "2.1",
        "name": "Asosiy yo‘l",
        "fullText": "2.1. Asosiy yo‘l",
        "image": "/signs/af19556297023cbecc8f964b11c62bf1.gif"
      },
      {
        "id": "imtiyozli-belgilari-2",
        "num": "2.2",
        "name": "Asosiy yo‘lning oxiri",
        "fullText": "2.2. Asosiy yo‘lning oxiri",
        "image": "/signs/3c4a19cf6f5cab3089bcf4cf26cf7b75.gif"
      },
      {
        "id": "imtiyozli-belgilari-3",
        "num": "2.3.1",
        "name": "Ikkinchi darajali yo‘l bilan kesishuv",
        "fullText": "2.3.1. Ikkinchi darajali yo‘l bilan kesishuv",
        "image": "/signs/067ec4c9384f29bf10ce2e57ddae8aaa.png"
      },
      {
        "id": "imtiyozli-belgilari-4",
        "num": "2.3.2",
        "name": "Ikkinchi darajali yo‘l bilan tutashuv (o‘ngdan)",
        "fullText": "2.3.2 Ikkinchi darajali yo‘l bilan tutashuv (o‘ngdan)",
        "image": "/signs/b96402005ae7dda06667166c5361217c.png"
      },
      {
        "id": "imtiyozli-belgilari-5",
        "num": "2.3.3",
        "name": "Ikkinchi darajali yo‘l bilan tutashuv (chapdan)",
        "fullText": "2.3.3 Ikkinchi darajali yo‘l bilan tutashuv (chapdan)",
        "image": "/signs/8150dc2d380518ebe1ec01103b7f75f8.png"
      },
      {
        "id": "imtiyozli-belgilari-6",
        "num": "2.4",
        "name": "Yo‘l bering",
        "fullText": "2.4 Yo‘l bering",
        "image": "/signs/b8f8cfa8ec28abff0208eecf130b1df2.gif"
      },
      {
        "id": "imtiyozli-belgilari-7",
        "num": "2.5",
        "name": "To‘xtamasdan harakatlanish taqiqlangan",
        "fullText": "2.5 To‘xtamasdan harakatlanish taqiqlangan",
        "image": "/signs/0e37af0ce40967f045f243d800743850.gif"
      },
      {
        "id": "imtiyozli-belgilari-8",
        "num": "2.6",
        "name": "Ro‘para harakatlanishning ustunligi",
        "fullText": "2.6 Ro‘para harakatlanishning ustunligi",
        "image": "/signs/d65a3509fbf588adcdb715f98b4ea5ad.gif"
      },
      {
        "id": "imtiyozli-belgilari-9",
        "num": "2.7",
        "name": "Ro‘paradagi harakatlanishga nisbatan imtiyoz",
        "fullText": "2.7 Ro‘paradagi harakatlanishga nisbatan imtiyoz",
        "image": "/signs/63148eca2345abd5eb1c047ac4b0fb51.gif"
      }
    ]
  },
  {
    "slug": "taqiqlovchi-belgilar",
    "groupNum": 3,
    "shortTitle": "Taqiqlovchi",
    "title": "Taqiqlovchi belgilar",
    "range": "3.1 – 3.33",
    "tone": "red",
    "shape": "ring",
    "summary": "Harakatlanishga muayyan cheklovlarni kiritadi yoki bekor qiladi.",
    "heading": "Taqiqlovchi belgilar qanday amal qiladi",
    "paragraphs": [
      "Taqiqlovchi belgilar muayyan cheklovlarni kiritadi yoki bekor qiladi: ayrim transport turlarining kirishi yoki harakatlanishini taqiqlash, massa, o‘lcham va tezlikni cheklash, burilish, quvib o‘tish, to‘xtash va to‘xtab turishni taqiqlash. Ular haqida eng muhimi — ta’siri qayerda tugashini bilish.",
      "3.16, 3.20, 3.22, 3.24 va 3.26–3.30 belgilari o‘rnatilgan joydan eng yaqin chorrahagacha, chorraha bo‘lmasa — aholi punkti oxirigacha amal qiladi. Ta’sir oralig‘ini boshqacha ham belgilash mumkin: 7.2.1 lavhachasi, oraliq oxiri belgisi (3.21, 3.23, 3.25) yoki tezlikning boshqa qiymati ko‘rsatilgan takroriy belgi bilan. Aholi punkti oldida turgan 3.24 belgisi 5.22 belgisigacha amal qiladi. 3.18.1 va 3.18.2 burilish taqiqlari faqat o‘zi oldida turgan kesishmaga tegishli. 3.10 va 3.27–3.30 belgilari faqat o‘zi o‘rnatilgan yo‘l tomonida amal qiladi. 3.31 «Barcha cheklovlarning oxiri» belgisi shu ro‘yxatdagi bir nechta cheklovni birdaniga bekor qiladi."
    ],
    "tips": [
      "Istisnolar bor: masalan, 3.28–3.30 belgilari taksometri yoqilgan taksiga taalluqli emas, «Nogiron» tanib olish belgisi o‘rnatilgan transportni boshqarayotgan nogironligi bo‘lgan haydovchilar esa 3.2, 3.3 va 3.28 belgilari talablaridan chetga chiqishi mumkin."
    ],
    "signs": [
      {
        "id": "taqiqlovchi-belgilar-1",
        "num": "3.1",
        "name": "Kirish taqiqlangan",
        "fullText": "3.1 Kirish taqiqlangan",
        "image": "/signs/bc0128ccfc6b5e65be5f7f7fa4c6652e.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-2",
        "num": "3.2",
        "name": "Harakatlanish taqiqlangan",
        "fullText": "3.2. Harakatlanish taqiqlangan",
        "image": "/signs/14d3662dd3036887c0498a2613ca1893.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-3",
        "num": "3.3",
        "name": "Mexanik transport vositalarining harakatlanishi taqiqlangan",
        "fullText": "3.3. Mexanik transport vositalarining harakatlanishi taqiqlangan",
        "image": "/signs/a53843ab33763616bf96d216933ef0f5.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-4",
        "num": "3.4",
        "name": "Yuk avtomobillarining harakatlanishi taqiqlangan",
        "fullText": "3.4. Yuk avtomobillarining harakatlanishi taqiqlangan",
        "image": "/signs/b3bb92e4d6491abc968b3b882f13800d.png"
      },
      {
        "id": "taqiqlovchi-belgilar-5",
        "num": "3.5",
        "name": "Mototsikllar harakatlanishi taqiqlangan",
        "fullText": "3.5. Mototsikllar harakatlanishi taqiqlangan",
        "image": "/signs/f4e966e243626a53b17af3da9539c633.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-6",
        "num": "3.6",
        "name": "Traktorlar harakatlanishi taqiqlangan",
        "fullText": "3.6 Traktorlar harakatlanishi taqiqlangan",
        "image": "/signs/49bb1b7776d8651d2156bc47c0413eec.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-7",
        "num": "3.7",
        "name": "Tirkama bilan harakatlanish taqiqlangan",
        "fullText": "3.7 Tirkama bilan harakatlanish taqiqlangan",
        "image": "/signs/c5c8eb93719ea2cc1d2d76686dc70089.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-8",
        "num": "3.8",
        "name": "Ot-arava harakatlanishi taqiqlangan",
        "fullText": "3.8 Ot-arava harakatlanishi taqiqlangan",
        "image": "/signs/efd87c0c7edccadae2ffd30b7abbb861.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-9",
        "num": "3.9",
        "name": "Velosipedda harakatlanish taqiqlangan",
        "fullText": "3.9 Velosipedda harakatlanish taqiqlangan",
        "image": "/signs/372acb948e6387606672606f013958d9.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-10",
        "num": "3.10",
        "name": "Piyodalarning harakatlanishi taqiqlangan",
        "fullText": "3.10 Piyodalarning harakatlanishi taqiqlangan",
        "image": "/signs/7294235c1347b3a8e51e02053441cf1d.png"
      },
      {
        "id": "taqiqlovchi-belgilar-11",
        "num": "3.11",
        "name": "Vazn cheklangan",
        "fullText": "3.11 Vazn cheklangan",
        "image": "/signs/8d94749fee94e5e59bb9ac880222ad2a.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-12",
        "num": "3.12",
        "name": "O‘qqa tushadigan og‘irlik cheklangan",
        "fullText": "3.12 O‘qqa tushadigan og‘irlik cheklangan",
        "image": "/signs/ec20ee9025fdcb5763729f70374d36a4.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-13",
        "num": "3.13",
        "name": "Cheklangan balandlik",
        "fullText": "3.13 Cheklangan balandlik",
        "image": "/signs/79a0dad6a45c0f08c9a74da1f091289a.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-14",
        "num": "3.14",
        "name": "Cheklangan kenglik",
        "fullText": "3.14 Cheklangan kenglik",
        "image": "/signs/211fcda3ada02abdc4b7d1addcdbc1a5.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-15",
        "num": "3.15",
        "name": "Cheklangan uzunlik",
        "fullText": "3.15 Cheklangan uzunlik",
        "image": "/signs/2ad5d845bdc33387406a5c5de73ae155.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-16",
        "num": "3.16",
        "name": "Eng kam oraliq",
        "fullText": "3.16 Eng kam oraliq",
        "image": "/signs/1e75cfbabd92864006544047b3d74abb.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-17",
        "num": "3.17.1",
        "name": "Bojxona",
        "fullText": "3.17.1 Bojxona",
        "image": "/signs/d8f277c73ba9efd46f69ba1e6ae01648.png"
      },
      {
        "id": "taqiqlovchi-belgilar-18",
        "num": "3.17.2",
        "name": "Xavf-xatar",
        "fullText": "3.17.2 Xavf-xatar",
        "image": "/signs/145f7caaff1657354092ef6576f3abd0.png"
      },
      {
        "id": "taqiqlovchi-belgilar-19",
        "num": "3.18.1",
        "name": "O‘ngga burilish taqiqlanadi",
        "fullText": "3.18.1 O‘ngga burilish taqiqlanadi",
        "image": "/signs/e31c8892a50fcf4932e646c57b3a7785.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-20",
        "num": "3.18.2",
        "name": "Chapga burilish taqiqlanadi",
        "fullText": "3.18.2 Chapga burilish taqiqlanadi",
        "image": "/signs/0fb97281067cc1ae7a3d76fb22c63fca.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-21",
        "num": "3.19",
        "name": "Qayrilish taqiqlanadi",
        "fullText": "3.19. Qayrilish taqiqlanadi",
        "image": "/signs/94b5b1d4ee812b9370fce53c110b2a7f.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-22",
        "num": "3.20",
        "name": "Quvib o‘tish taqiqlanadi",
        "fullText": "3.20 Quvib o‘tish taqiqlanadi",
        "image": "/signs/fe429857f2fb9e95498f16972158ca73.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-23",
        "num": "3.21",
        "name": "Quvib o‘tish taqiqlangan hududning oxiri",
        "fullText": "3.21 Quvib o‘tish taqiqlangan hududning oxiri",
        "image": "/signs/fe85ee2f4f86f92eb4bdb23651449f69.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-24",
        "num": "3.22",
        "name": "Yuk avtomobillarida quvib o‘tish taqiqlangan",
        "fullText": "3.22 Yuk avtomobillarida quvib o‘tish taqiqlangan",
        "image": "/signs/f83506ea4b598e1bb01243fbedab2f7d.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-25",
        "num": "3.23",
        "name": "Yuk avtomobillarida quvib o‘tish taqiqlangan hududning oxiri",
        "fullText": "3.23 Yuk avtomobillarida quvib o‘tish taqiqlangan hududning oxiri",
        "image": "/signs/36eda1b3b795a005d220abb2d7a1ab95.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-26",
        "num": "3.24",
        "name": "Yuqori tezlik cheklangan",
        "fullText": "3.24 Yuqori tezlik cheklangan",
        "image": "/signs/0bf7b8ee40de51f674a5973145ebc5f7.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-27",
        "num": "3.25",
        "name": "Yuqori tezlik cheklangan hududning oxiri",
        "fullText": "3.25 Yuqori tezlik cheklangan hududning oxiri",
        "image": "/signs/d4d248dfd6e88f3e38d380b99489aa0d.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-28",
        "num": "3.26",
        "name": "Tovush moslamalaridan foydalanish taqiqlangan",
        "fullText": "3.26 Tovush moslamalaridan foydalanish taqiqlangan",
        "image": "/signs/d385e5891dd3be865bbf25e12231b259.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-29",
        "num": "3.27",
        "name": "To‘xtash taqiqlangan",
        "fullText": "3.27 To‘xtash taqiqlangan",
        "image": "/signs/e734905ba1e43ec0bcf024c02adbd25f.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-30",
        "num": "3.28",
        "name": "To‘xtab turish taqiqlangan",
        "fullText": "3.28 To‘xtab turish taqiqlangan",
        "image": "/signs/2ab1449751905e44ff51b6ef77286f40.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-31",
        "num": "3.29",
        "name": "Oyning toq kunlarida to‘xtab turish taqiqlanadi",
        "fullText": "3.29 Oyning toq kunlarida to‘xtab turish taqiqlanadi",
        "image": "/signs/5649c0b024a685830a8f0939f5cad016.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-32",
        "num": "3.30",
        "name": "Oyning juft kunlarida to‘xtab turish taqiqlanadi",
        "fullText": "3.30 Oyning juft kunlarida to‘xtab turish taqiqlanadi",
        "image": "/signs/f453580dada8e416bfd494fce89f3d2c.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-33",
        "num": "3.31",
        "name": "Barcha cheklovlarning oxiri",
        "fullText": "3.31 Barcha cheklovlarning oxiri",
        "image": "/signs/17059de17511ae559596dc96fb9e7675.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-34",
        "num": "3.32",
        "name": "Xavfli yuklarga ega transport vositalarining harakati taqiqlanadi",
        "fullText": "3.32 Xavfli yuklarga ega transport vositalarining harakati taqiqlanadi",
        "image": "/signs/aeffdb44174e2461a75c1cc9223e903c.gif"
      },
      {
        "id": "taqiqlovchi-belgilar-35",
        "num": "3.33",
        "name": "Portlovchi va yonuvchan yuklarga ega transport vositalarining harakatlanishi taqiqlanadi",
        "fullText": "3.33 Portlovchi va yonuvchan yuklarga ega transport vositalarining harakatlanishi taqiqlanadi",
        "image": "/signs/ef269f7aa275c0231e8277cae522664b.gif"
      }
    ]
  },
  {
    "slug": "buyuruvchi-belgilar",
    "groupNum": 4,
    "shortTitle": "Buyuruvchi",
    "title": "Buyuruvchi belgilar",
    "range": "4.1.1 – 4.10",
    "tone": "blue",
    "shape": "circle",
    "summary": "Majburiy harakatlanish yo‘nalishi, tezligi yoki tartibini belgilaydi.",
    "heading": "Buyuruvchi belgilar nimani talab qiladi",
    "paragraphs": [
      "Buyuruvchi belgilar majburiy harakatlanish tartibini kiritadi yoki bekor qiladi: chorrahada qayoqqa yurish mumkinligi, to‘siqni qaysi tomondan aylanib o‘tish, qaysi yo‘lkada kim harakatlanishi va qanday tezlikdan sekin yurmaslik kerakligi. Taqiqlovchi belgilardan farqli ravishda, ular nima mumkin emasligini sanab o‘tmaydi, balki nima qilish kerakligini to‘g‘ridan-to‘g‘ri ko‘rsatadi.",
      "4.1.1–4.1.6 belgilari faqat strelkalar ko‘rsatgan yo‘nalishlarda harakatlanishga ruxsat beradi; chapga burilishga ruxsat beruvchi belgi qayrilib olishga ham ruxsat beradi. Ular o‘zi oldida o‘rnatilgan qatnov qismlari kesishmasiga taalluqli va yo‘nalishli transport vositalariga tatbiq etilmaydi. Yo‘l qismi boshida o‘rnatilgan 4.1.1 «To‘g‘riga harakatlanish» belgisi eng yaqin chorrahagacha amal qiladi va hovlilarga hamda yo‘l yonidagi hududlarga o‘ngga burilishni taqiqlamaydi. 4.2.1–4.2.3 belgilari to‘siqni aylanib o‘tish tomonini, 4.3 — aylanma harakat yo‘nalishini, 4.7 — eng kam tezlikni, 4.5 va 4.6 esa velosipedchilar va piyodalar yo‘lkalarini belgilaydi."
    ],
    "tips": [
      "4.1.x belgisidagi strelkalar aniq chorrahaga mos shaklda bo‘lishi mumkin — faqat belgi raqamiga emas, strelkalarning o‘ziga qarang.",
      ".9.1–4.9.3 belgilari faqat «Xavfli yuk» tanib olish belgisi bo‘lgan transportga taalluqli."
    ],
    "signs": [
      {
        "id": "buyuruvchi-belgilar-1",
        "num": "4.1.1",
        "name": "Harakatlanish to‘g‘riga",
        "fullText": "4.1.1 Harakatlanish to‘g‘riga",
        "image": "/signs/4c8df6d372201036595056fc6710322e.gif"
      },
      {
        "id": "buyuruvchi-belgilar-2",
        "num": "4.1.2",
        "name": "Harakatlanish o‘ngga",
        "fullText": "4.1.2 Harakatlanish o‘ngga",
        "image": "/signs/8a7a931694689f9f61fcca81918ae309.gif"
      },
      {
        "id": "buyuruvchi-belgilar-3",
        "num": "4.1.3",
        "name": "Harakatlanish chapga",
        "fullText": "4.1.3 Harakatlanish chapga",
        "image": "/signs/86c7e024f6c58c1bded86eaf5229d979.gif"
      },
      {
        "id": "buyuruvchi-belgilar-4",
        "num": "4.1.4",
        "name": "Harakatlanish to‘g‘riga yoki o‘ngga",
        "fullText": "4.1.4 Harakatlanish to‘g‘riga yoki o‘ngga",
        "image": "/signs/d0fa9daa28528a3587936c9096223948.gif"
      },
      {
        "id": "buyuruvchi-belgilar-5",
        "num": "4.1.5",
        "name": "Harakatlanish to‘g‘riga yoki chapga",
        "fullText": "4.1.5 Harakatlanish to‘g‘riga yoki chapga",
        "image": "/signs/b424e0cd4b73976316fdf1a8932091d4.gif"
      },
      {
        "id": "buyuruvchi-belgilar-6",
        "num": "4.1.6",
        "name": "Harakatlanish o‘ngga yoki chapga",
        "fullText": "4.1.6 Harakatlanish o‘ngga yoki chapga",
        "image": "/signs/342edc74e298a60894b6579b06c3d3c7.gif"
      },
      {
        "id": "buyuruvchi-belgilar-7",
        "num": "4.2.1",
        "name": "To‘siqni o‘ngdan chetlab o‘tish",
        "fullText": "4.2.1 To‘siqni o‘ngdan chetlab o‘tish",
        "image": "/signs/a3eb9bcd80a7b6aca946787b6a6586ac.gif"
      },
      {
        "id": "buyuruvchi-belgilar-8",
        "num": "4.2.2",
        "name": "To‘siqni chapdan chetlab o‘tish",
        "fullText": "4.2.2 To‘siqni chapdan chetlab o‘tish",
        "image": "/signs/f18205c959d15a8febb7b84c5533e6be.gif"
      },
      {
        "id": "buyuruvchi-belgilar-9",
        "num": "4.2.3",
        "name": "To‘siqni o‘ngdan yoki chapdan chetlab o‘tish",
        "fullText": "4.2.3 To‘siqni o‘ngdan yoki chapdan chetlab o‘tish",
        "image": "/signs/15162f5475521a379326a750b734989f.gif"
      },
      {
        "id": "buyuruvchi-belgilar-10",
        "num": "4.3",
        "name": "Aylanma harakatlanish",
        "fullText": "4.3 Aylanma harakatlanish",
        "image": "/signs/f31384162d4af93b417779aacc008fca.gif"
      },
      {
        "id": "buyuruvchi-belgilar-11",
        "num": "4.4",
        "name": "Yengil avtomobillar harakatlanadi",
        "fullText": "4.4 Yengil avtomobillar harakatlanadi",
        "image": "/signs/e8f631e7d188f9c9f55d8bdfc833f3c1.gif"
      },
      {
        "id": "buyuruvchi-belgilar-12",
        "num": "4.5",
        "name": "Velosiped yo‘lkasi",
        "fullText": "4.5 Velosiped yo‘lkasi",
        "image": "/signs/57a603e46df425bff59a805934643724.gif"
      },
      {
        "id": "buyuruvchi-belgilar-13",
        "num": "4.6",
        "name": "Piyodalar yo‘lkasi",
        "fullText": "4.6 Piyodalar yo‘lkasi",
        "image": "/signs/669265baf1c54d979e7f311f127f1181.gif"
      },
      {
        "id": "buyuruvchi-belgilar-14",
        "num": "4.6.1",
        "name": "Piyoda va velosipedlar birgalikda harakatlanish yo‘li",
        "fullText": "4.6.1 Piyoda va velosipedlar birgalikda harakatlanish yo‘li",
        "image": "/signs/23b76430964595a76f04616feb3d8d88.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-15",
        "num": "4.6.2",
        "name": "Piyoda va velosipedlar birgalikda harakatlanish yo‘li oxiri",
        "fullText": "4.6.2 Piyoda va velosipedlar birgalikda harakatlanish yo‘li oxiri",
        "image": "/signs/a098be5c2c9c5d29197b46844e7b5687.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-16",
        "num": "4.6.3",
        "name": "Ajratilgan piyoda va velosiped harakatlanish yo‘li",
        "fullText": "4.6.3 Ajratilgan piyoda va velosiped harakatlanish yo‘li",
        "image": "/signs/cfae42144c19c0fcac0a2e97f1379e56.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-17",
        "num": "4.6.4",
        "name": "Ajratilgan piyoda va velosiped harakatlanish yo‘li oxiri",
        "fullText": "4.6.4 Ajratilgan piyoda va velosiped harakatlanish yo‘li oxiri",
        "image": "/signs/63329ad861f3847ef2c38d7cc91f3c95.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-18",
        "num": "4.6.5",
        "name": "Ajratilgan piyoda va velosiped harakatlanish yo‘li",
        "fullText": "4.6.5 Ajratilgan piyoda va velosiped harakatlanish yo‘li",
        "image": "/signs/6b98ac33089244a7b9fa50d261b6e0a7.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-19",
        "num": "4.6.6",
        "name": "Ajratilgan piyoda va velosiped harakatlanish yo‘li oxiri",
        "fullText": "4.6.6 Ajratilgan piyoda va velosiped harakatlanish yo‘li oxiri",
        "image": "/signs/9128fc2b567d8b243713d47ee82a2815.jpg"
      },
      {
        "id": "buyuruvchi-belgilar-20",
        "num": "4.7",
        "name": "Eng kam tezlik",
        "fullText": "4.7 Eng kam tezlik",
        "image": "/signs/55ba8f5b2b0ed14037681f93172b9554.gif"
      },
      {
        "id": "buyuruvchi-belgilar-21",
        "num": "4.8",
        "name": "Eng kam tezlik belgilangan yo‘lning oxiri",
        "fullText": "4.8 Eng kam tezlik belgilangan yo‘lning oxiri",
        "image": "/signs/264ca3a611f6f143e792e22839541513.gif"
      },
      {
        "id": "buyuruvchi-belgilar-22",
        "num": "4.9.1",
        "name": "Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "fullText": "4.9.1 Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "image": "/signs/94b523c9c80b8a9079c1f99e7761ee0d.gif"
      },
      {
        "id": "buyuruvchi-belgilar-23",
        "num": "4.9.2",
        "name": "Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "fullText": "4.9.2 Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "image": "/signs/773b2a09a9730ec12f07f0474915b2c3.gif"
      },
      {
        "id": "buyuruvchi-belgilar-24",
        "num": "4.9.3",
        "name": "Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "fullText": "4.9.3 Transport vositalarining xavfli yuklar bilan harakatlanish yo‘nalishi",
        "image": "/signs/d7f97ee5ee1b92d5686ff3a2b4ec8b18.gif"
      },
      {
        "id": "buyuruvchi-belgilar-25",
        "num": "4.10",
        "name": "Otda yurish yo‘li",
        "fullText": "4.10 Otda yurish yo‘li",
        "image": "/signs/6d7bff162f1e5a95482be626f10e2275.gif"
      }
    ]
  },
  {
    "slug": "axborot-ishora-belgilari",
    "groupNum": 5,
    "shortTitle": "Axborot-ishora",
    "title": "Axborot-ishora belgilari",
    "range": "5.1 – 5.45",
    "tone": "blue",
    "shape": "square",
    "summary": "Harakat tartibi va manzillar joylashuvi haqida axborot beradi.",
    "heading": "Axborot-ko‘rsatgich belgilari nima uchun kerak",
    "paragraphs": [
      "Bu eng katta guruh. Qoidalarga ko‘ra, axborot-ko‘rsatgich belgilari muayyan harakat tartiblarini kiritadi yoki bekor qiladi hamda aholi punktlari va boshqa manzillar joylashuvi haqida ma’lumot beradi. Shuning uchun ular orasida faqat ma’lumot beruvchi ko‘rsatgichlar ham, majburiyatlaringizga bevosita ta’sir qiladigan belgilar ham bor.",
      "5.22 va 5.23 belgilari aholi punktlarida harakatlanish qoidalari (jumladan tezlik cheklovi) amal qiladigan aholi punktining boshlanishi va oxirini, 5.24 va 5.25 esa shu yo‘lda bu qoidalar amal qilmaydigan aholi punktini bildiradi. 5.8.1 va 5.8.2 belgilari tasmalar bo‘yicha ruxsat etilgan yo‘nalishlarni ko‘rsatadi: boshqa yo‘nalishlarda harakatlanish taqiqlanadi, eng chap tasmadan chapga burilishga ruxsat esa qayrilib olishga ham ruxsat beradi. 5.38 belgisi alohida qoidalar amal qiladigan turar joy dahasini, 5.16.1 va 5.16.2 piyodalar o‘tish joyini, 5.33 to‘xtash chizig‘ini bildiradi. 5.42 belgisi qizil ishorada o‘ngga burilishga ruxsat beradi, lekin barcha transport vositalari va piyodalarga yo‘l berish sharti bilan. 5.41 va 5.43 belgilari Qoidalarga rioya qilinishi kameralar yoki radarlar bilan nazorat qilinishidan ogohlantiradi."
    ],
    "tips": [
      ".20.1–5.21.2 ko‘rsatgichlari fonining rangi ma’noga ega: yashil yoki ko‘k — manzilga avtomagistral yoki boshqa yo‘l olib borishini, oq — manzil shu aholi punktida joylashganini bildiradi."
    ],
    "signs": [
      {
        "id": "axborot-ishora-belgilari-1",
        "num": "5.1",
        "name": "Avtomagistral",
        "fullText": "5.1 Avtomagistral",
        "image": "/signs/9a5e4e3cdac8fd18165c5276b39b8c60.gif"
      },
      {
        "id": "axborot-ishora-belgilari-2",
        "num": "5.2",
        "name": "Avtomagistralning oxiri",
        "fullText": "5.2 Avtomagistralning oxiri",
        "image": "/signs/0eff947010f76e4b213bf45284603caf.gif"
      },
      {
        "id": "axborot-ishora-belgilari-3",
        "num": "5.3",
        "name": "Avtomobillar uchun mo‘ljallangan yo‘l",
        "fullText": "5.3 Avtomobillar uchun mo‘ljallangan yo‘l",
        "image": "/signs/a1df2e9afb5a993114cb52662514f20e.gif"
      },
      {
        "id": "axborot-ishora-belgilari-4",
        "num": "5.4",
        "name": "Avtomobillar uchun mo‘ljallangan yo‘lning oxiri",
        "fullText": "5.4 Avtomobillar uchun mo‘ljallangan yo‘lning oxiri",
        "image": "/signs/7369d4a0b867ecfff6ea0d762c8626c9.gif"
      },
      {
        "id": "axborot-ishora-belgilari-5",
        "num": "5.5",
        "name": "Bir tomonlama harakatlanish yo‘li",
        "fullText": "5.5 Bir tomonlama harakatlanish yo‘li",
        "image": "/signs/d62ac39d4291ea52df7b56555dd9a4c6.gif"
      },
      {
        "id": "axborot-ishora-belgilari-6",
        "num": "5.6",
        "name": "Bir tomonlama harakatlanish yo‘lining oxiri",
        "fullText": "5.6 Bir tomonlama harakatlanish yo‘lining oxiri",
        "image": "/signs/44cea18fcd17cd1ba5a54a5c281603d2.gif"
      },
      {
        "id": "axborot-ishora-belgilari-7",
        "num": "5.7.1",
        "name": "Bir tomonlama harakatlanish yo‘liga chiqish",
        "fullText": "5.7.1 Bir tomonlama harakatlanish yo‘liga chiqish",
        "image": "/signs/177676e99b0d373785ddadf5e58d201b.gif"
      },
      {
        "id": "axborot-ishora-belgilari-8",
        "num": "5.7.2",
        "name": "Bir tomonlama harakatlanish yo‘liga chiqish",
        "fullText": "5.7.2 Bir tomonlama harakatlanish yo‘liga chiqish",
        "image": "/signs/f284c21f45df0914513545c66c047aed.gif"
      },
      {
        "id": "axborot-ishora-belgilari-9",
        "num": "5.8.1",
        "name": "Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.1 Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/6b7a39e68cb8c40f78228e3101d80a27.gif"
      },
      {
        "id": "axborot-ishora-belgilari-10",
        "num": "5.8.2",
        "name": "Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.2 Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/2d8218dfbda860e860bd7c98151612aa.png"
      },
      {
        "id": "axborot-ishora-belgilari-11",
        "num": "5.8.2",
        "name": "Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.2 Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/a3728611d5a36c96b19f322bc89e912b.png"
      },
      {
        "id": "axborot-ishora-belgilari-12",
        "num": "5.8.2",
        "name": "Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.2 Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/b22f5f5bd7f9129b37b9955e9e1c3d00.png"
      },
      {
        "id": "axborot-ishora-belgilari-13",
        "num": "5.8.2",
        "name": "Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.2 Bo‘lak bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/7c31a445af854f2fd03b23adcea1c24d.png"
      },
      {
        "id": "axborot-ishora-belgilari-14",
        "num": "5.8.3",
        "name": "Bo‘lakning boshlanishi",
        "fullText": "5.8.3 Bo‘lakning boshlanishi",
        "image": "/signs/e68327a4569945ff13a516539211ba90.gif"
      },
      {
        "id": "axborot-ishora-belgilari-15",
        "num": "5.8.3",
        "name": "Bo‘lakning boshlanishi",
        "fullText": "5.8.3 Bo‘lakning boshlanishi",
        "image": "/signs/ef8238f86ab5526f24243bc75f005928.gif"
      },
      {
        "id": "axborot-ishora-belgilari-16",
        "num": "5.8.4",
        "name": "Bo‘lakning boshlanishi",
        "fullText": "5.8.4 Bo‘lakning boshlanishi",
        "image": "/signs/8f08bfc3522d0570911d010a7e992c4c.gif"
      },
      {
        "id": "axborot-ishora-belgilari-17",
        "num": "5.8.5",
        "name": "Bo‘lak oxiri",
        "fullText": "5.8.5 Bo‘lak oxiri",
        "image": "/signs/5293eebac0ba2c8ad33be2abde812e4c.gif"
      },
      {
        "id": "axborot-ishora-belgilari-18",
        "num": "5.8.5",
        "name": "Bo‘lak oxiri",
        "fullText": "5.8.5 Bo‘lak oxiri",
        "image": "/signs/d0ddd89500d569376479d306d822d5dc.gif"
      },
      {
        "id": "axborot-ishora-belgilari-19",
        "num": "5.8.7",
        "name": "Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.7 Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/3e381bec412bc25f13ce6e5520653b46.gif"
      },
      {
        "id": "axborot-ishora-belgilari-20",
        "num": "5.8.7",
        "name": "Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.7 Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/434eb2676fb8771f0897e69004ee67df.gif"
      },
      {
        "id": "axborot-ishora-belgilari-21",
        "num": "5.8.8",
        "name": "Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "fullText": "5.8.8 Bo‘laklar bo‘yicha harakatlanish yo‘nalishi",
        "image": "/signs/c4c89232b8001733598349f7212a1e88.gif"
      },
      {
        "id": "axborot-ishora-belgilari-22",
        "num": "5.8.9",
        "name": "Bo‘laklar soni",
        "fullText": "5.8.9 Bo‘laklar soni",
        "image": "/signs/c087ebfb1c17312719e487402e40f126.png"
      },
      {
        "id": "axborot-ishora-belgilari-23",
        "num": "5.9",
        "name": "Belgilangan yo‘nalishli transport vositalari uchun mo‘ljallangan bo‘lak",
        "fullText": "5.9 Belgilangan yo‘nalishli transport vositalari uchun mo‘ljallangan bo‘lak",
        "image": "/signs/ba5e0777ad13a1e0b45f095ee661223d.gif"
      },
      {
        "id": "axborot-ishora-belgilari-24",
        "num": "5.10.1",
        "name": "Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "fullText": "5.10.1 Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "image": "/signs/248059d8fd463570d55aaf3f335388f7.gif"
      },
      {
        "id": "axborot-ishora-belgilari-25",
        "num": "5.10.2",
        "name": "Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "fullText": "5.10.2 Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "image": "/signs/a513f0cac9b666972ff2d52129b39300.gif"
      },
      {
        "id": "axborot-ishora-belgilari-26",
        "num": "5.10.3",
        "name": "Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "fullText": "5.10.3 Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘l",
        "image": "/signs/301dbaf167b8fb1e208ee6bdb0dbe334.gif"
      },
      {
        "id": "axborot-ishora-belgilari-27",
        "num": "5.10.4",
        "name": "Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘lning oxiri",
        "fullText": "5.10.4 Belgilangan yo‘nalishli transport vositalari uchun bo‘lagi bor yo‘lning oxiri",
        "image": "/signs/700193e46611f84921f94208fe3e61cf.gif"
      },
      {
        "id": "axborot-ishora-belgilari-28",
        "num": "5.11.1",
        "name": "Qayrilish joyi",
        "fullText": "5.11.1 Qayrilish joyi",
        "image": "/signs/e6406929485992a317eb5a51124f2cff.gif"
      },
      {
        "id": "axborot-ishora-belgilari-29",
        "num": "5.11.2",
        "name": "Qayrilish oralig‘i",
        "fullText": "5.11.2 Qayrilish oralig‘i",
        "image": "/signs/af2ae9504be398c94db626473cd8c3ee.gif"
      },
      {
        "id": "axborot-ishora-belgilari-30",
        "num": "5.12",
        "name": "Avtobus va trolleybus to‘xtash joyi",
        "fullText": "5.12 Avtobus va trolleybus to‘xtash joyi",
        "image": "/signs/bd5580194b980c46d86cc77fb201523a.gif"
      },
      {
        "id": "axborot-ishora-belgilari-31",
        "num": "5.13",
        "name": "Tramvay to‘xtash joyi",
        "fullText": "5.13 Tramvay to‘xtash joyi",
        "image": "/signs/1ea45c41590358b2ee628382795d9b13.gif"
      },
      {
        "id": "axborot-ishora-belgilari-32",
        "num": "5.14",
        "name": "Taksi to‘xtab turish joyi",
        "fullText": "5.14 Taksi to‘xtab turish joyi",
        "image": "/signs/385eac73cdbf542c88bc7ff9944621ac.gif"
      },
      {
        "id": "axborot-ishora-belgilari-33",
        "num": "5.15",
        "name": "To‘xtab turish joyi",
        "fullText": "5.15 To‘xtab turish joyi",
        "image": "/signs/05681a3e4b016ae9db26fa64060dca39.gif"
      },
      {
        "id": "axborot-ishora-belgilari-34",
        "num": "5.16.1",
        "name": "Piyodalar o‘tish joyi",
        "fullText": "5.16.1 Piyodalar o‘tish joyi",
        "image": "/signs/78199853c2178564d1e71455dbeff35f.gif"
      },
      {
        "id": "axborot-ishora-belgilari-35",
        "num": "5.16.2",
        "name": "Piyodalar o‘tish joyi",
        "fullText": "5.16.2 Piyodalar o‘tish joyi",
        "image": "/signs/3ea5e2a0400ec3c6d0e1e05b1c9f5943.gif"
      },
      {
        "id": "axborot-ishora-belgilari-36",
        "num": "5.17.1",
        "name": "Piyodalarning yer ostidan o‘tish joyi",
        "fullText": "5.17.1 Piyodalarning yer ostidan o‘tish joyi",
        "image": "/signs/6acac287e17b2ead1af0df48b1c565fc.gif"
      },
      {
        "id": "axborot-ishora-belgilari-37",
        "num": "5.17.2",
        "name": "Piyodalarning yer ostidan o‘tish joyi",
        "fullText": "5.17.2 Piyodalarning yer ostidan o‘tish joyi",
        "image": "/signs/de75a618354d280f46e751d817a40518.gif"
      },
      {
        "id": "axborot-ishora-belgilari-38",
        "num": "5.17.3",
        "name": "Piyodalarning yer ustidan o‘tish joyi",
        "fullText": "5.17.3 Piyodalarning yer ustidan o‘tish joyi",
        "image": "/signs/35591951348d4392c744d94b63c79be4.gif"
      },
      {
        "id": "axborot-ishora-belgilari-39",
        "num": "5.17.4",
        "name": "Piyodalarning yer ustidan o‘tish joyi",
        "fullText": "5.17.4 Piyodalarning yer ustidan o‘tish joyi",
        "image": "/signs/5b8809f8e68f5b4b3bbe6564ea8ce79b.gif"
      },
      {
        "id": "axborot-ishora-belgilari-40",
        "num": "5.18",
        "name": "Tavsiya etilgan tezlik",
        "fullText": "5.18 Tavsiya etilgan tezlik",
        "image": "/signs/592c22fb94c7ff54873550271f7a3cbb.gif"
      },
      {
        "id": "axborot-ishora-belgilari-41",
        "num": "5.19.1",
        "name": "Oxiri berk yo‘l, ko‘cha",
        "fullText": "5.19.1 Oxiri berk yo‘l, ko‘cha",
        "image": "/signs/6dace053dba4ef2598922bc21a273790.gif"
      },
      {
        "id": "axborot-ishora-belgilari-42",
        "num": "5.19.2",
        "name": "Oxiri berk yo‘l, ko‘cha",
        "fullText": "5.19.2 Oxiri berk yo‘l, ko‘cha",
        "image": "/signs/12a0293c773e56640d2c82e20a6a9ac0.gif"
      },
      {
        "id": "axborot-ishora-belgilari-43",
        "num": "5.19.3",
        "name": "Oxiri berk yo‘l, ko‘cha",
        "fullText": "5.19.3 Oxiri berk yo‘l, ko‘cha",
        "image": "/signs/fed7bee750db1fdf3ad450d054727599.gif"
      },
      {
        "id": "axborot-ishora-belgilari-44",
        "num": "5.20.1",
        "name": "Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "fullText": "5.20.1 Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "image": "/signs/34eae283a4aa7151f76cb1e3f63271c7.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-45",
        "num": "5.20.1",
        "name": "Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "fullText": "5.20.1 Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "image": "/signs/d8ed186c7bcfc42de505b24f1b4d314c.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-46",
        "num": "5.20.1",
        "name": "Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "fullText": "5.20.1 Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "image": "/signs/7d95bc0d1510491246fa9aeef1e58965.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-47",
        "num": "5.20.2",
        "name": "Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "fullText": "5.20.2 Yo‘nalishlarning dastlabki ko‘rsatkichi",
        "image": "/signs/345c542e06481ad9ab3bc0d3f2788e46.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-48",
        "num": "5.20.3",
        "name": "Harakatlanish tasviri",
        "fullText": "5.20.3 Harakatlanish tasviri",
        "image": "/signs/6b870d8b11b9d3530bec65b27b616db8.gif"
      },
      {
        "id": "axborot-ishora-belgilari-49",
        "num": "5.21.1",
        "name": "Yo‘nalish ko‘rsatkichi",
        "fullText": "5.21.1 Yo‘nalish ko‘rsatkichi",
        "image": "/signs/bf4262322d556dc9aec891f574ae0b0e.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-50",
        "num": "5.21.2",
        "name": "Yo‘nalishlar ko‘rsatkichi",
        "fullText": "5.21.2 Yo‘nalishlar ko‘rsatkichi",
        "image": "/signs/609aec3c7ee3ccc34f1886cfda522bda.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-51",
        "num": "5.22",
        "name": "Aholi yashaydigan joyning boshlanishi",
        "fullText": "5.22 Aholi yashaydigan joyning boshlanishi",
        "image": "/signs/b4e96c7749f134c8bf6867a2135f7b28.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-52",
        "num": "5.23",
        "name": "Aholi yashaydigan joyning oxiri",
        "fullText": "5.23 Aholi yashaydigan joyning oxiri",
        "image": "/signs/d8755ac25a8e8a437942335bb8a22a15.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-53",
        "num": "5.24",
        "name": "Aholi yashaydigan joyning boshlanishi",
        "fullText": "5.24 Aholi yashaydigan joyning boshlanishi",
        "image": "/signs/d2be36cc779d7387d79f3627cf4b8de3.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-54",
        "num": "5.25",
        "name": "Aholi yashaydigan joyning oxiri",
        "fullText": "5.25 Aholi yashaydigan joyning oxiri",
        "image": "/signs/d6b6653b4bac0c1370e06316e500ebb4.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-55",
        "num": "5.26",
        "name": "Manzil nomi",
        "fullText": "5.26 Manzil nomi",
        "image": "/signs/4970918834e64c6b14646a90844b6930.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-56",
        "num": "5.27",
        "name": "Masofalar ko‘rsatkichi",
        "fullText": "5.27 Masofalar ko‘rsatkichi",
        "image": "/signs/5e4028415a8f78975f54ccde0ac6e13b.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-57",
        "num": "5.28",
        "name": "Kilometr belgisi",
        "fullText": "5.28 Kilometr belgisi",
        "image": "/signs/c77b2cc94c8cbed4783b1824c7ab7fa8.png"
      },
      {
        "id": "axborot-ishora-belgilari-58",
        "num": "5.29.1",
        "name": "Yo‘l raqami",
        "fullText": "5.29.1 Yo‘l raqami",
        "image": "/signs/fcc3a5ee45a2d2f898cd27e3a94f192e.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-59",
        "num": "5.29.2",
        "name": "Yo‘l raqami",
        "fullText": "5.29.2 Yo‘l raqami",
        "image": "/signs/628906778ad136e1b17e5ef55ed010a2.png"
      },
      {
        "id": "axborot-ishora-belgilari-60",
        "num": "5.29.2",
        "name": "Yo‘l raqami",
        "fullText": "5.29.2 Yo‘l raqami",
        "image": "/signs/1cbf763922740cdca15cc059e0395339.png"
      },
      {
        "id": "axborot-ishora-belgilari-61",
        "num": "5.29.2",
        "name": "Yo‘l raqami",
        "fullText": "5.29.2 Yo‘l raqami",
        "image": "/signs/e490f10ff0cd71c1ebc9191f3b2484d6.png"
      },
      {
        "id": "axborot-ishora-belgilari-62",
        "num": "5.30.1",
        "name": "Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "fullText": "5.30.1 Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "image": "/signs/c10d5c518df1056ef9ce9c1381339c50.gif"
      },
      {
        "id": "axborot-ishora-belgilari-63",
        "num": "5.30.2",
        "name": "Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "fullText": "5.30.2 Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "image": "/signs/b46b61c2ebcf04544b5d5df02e292aef.gif"
      },
      {
        "id": "axborot-ishora-belgilari-64",
        "num": "5.30.3",
        "name": "Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "fullText": "5.30.3 Yuk avtomobillari uchun harakatlanish yo‘nalishi",
        "image": "/signs/fb28ea800b8ad68e97af678926c78317.gif"
      },
      {
        "id": "axborot-ishora-belgilari-65",
        "num": "5.31",
        "name": "Aylanib o‘tish tasviri",
        "fullText": "5.31. Aylanib o‘tish tasviri",
        "image": "/signs/af76a4849e02707aa714b0288007939e.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-66",
        "num": "5.32.1",
        "name": "Chetlab o‘tish yo‘nalishi",
        "fullText": "5.32.1 Chetlab o‘tish yo‘nalishi",
        "image": "/signs/6613bf26660aadd66a8bf489f7634101.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-67",
        "num": "5.32.2",
        "name": "Chetlab o‘tish yo‘nalishi",
        "fullText": "5.32.2 Chetlab o‘tish yo‘nalishi",
        "image": "/signs/f2c6b47916c72f4d2356731e065dee56.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-68",
        "num": "5.32.3",
        "name": "Chetlab o‘tish yo‘nalishi",
        "fullText": "5.32.3 Chetlab o‘tish yo‘nalishi",
        "image": "/signs/1e50493db9846fd8c73796f6d64c07c2.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-69",
        "num": "5.33",
        "name": "To‘xtash",
        "fullText": "5.33 To‘xtash",
        "image": "/signs/14df9d860315de5904396cd5410ae1bb.png"
      },
      {
        "id": "axborot-ishora-belgilari-70",
        "num": "5.34.1",
        "name": "Boshqa qatnov qismiga qayta tizilishning boshlang‘ich ko‘rsatkichi",
        "fullText": "5.34.1 Boshqa qatnov qismiga qayta tizilishning boshlang‘ich ko‘rsatkichi",
        "image": "/signs/89c0833c51b462e4392ecf99196acdcb.gif"
      },
      {
        "id": "axborot-ishora-belgilari-71",
        "num": "5.34.2",
        "name": "Boshqa qatnov qismiga qayta tizilishning boshlang‘ich ko‘rsatkichi",
        "fullText": "5.34.2 Boshqa qatnov qismiga qayta tizilishning boshlang‘ich ko‘rsatkichi",
        "image": "/signs/c4b66a4e83a4dbb13868b75778d20a0d.gif"
      },
      {
        "id": "axborot-ishora-belgilari-72",
        "num": "5.35",
        "name": "Reversiv harakatlanish",
        "fullText": "5.35 Reversiv harakatlanish",
        "image": "/signs/df3dfa5caf0ad4a4007c85c7083372a2.gif"
      },
      {
        "id": "axborot-ishora-belgilari-73",
        "num": "5.36",
        "name": "Reversiv harakatlanish oxiri",
        "fullText": "5.36 Reversiv harakatlanish oxiri",
        "image": "/signs/32965405710635193156852c27aaa867.gif"
      },
      {
        "id": "axborot-ishora-belgilari-74",
        "num": "5.37",
        "name": "Reversiv harakatlanish yo‘liga chiqish",
        "fullText": "5.37 Reversiv harakatlanish yo‘liga chiqish",
        "image": "/signs/5a5cca7e21e3917db6da242fcebf6dcf.gif"
      },
      {
        "id": "axborot-ishora-belgilari-75",
        "num": "5.38",
        "name": "Turar-joy dahasi",
        "fullText": "5.38 Turar-joy dahasi",
        "image": "/signs/cf18653baa4d818b745ea491c3e42d83.gif"
      },
      {
        "id": "axborot-ishora-belgilari-76",
        "num": "5.39",
        "name": "Turar-joy dahasining oxiri",
        "fullText": "5.39 Turar-joy dahasining oxiri",
        "image": "/signs/3cab891324d7bfd09d564b49e03a7cd9.gif"
      },
      {
        "id": "axborot-ishora-belgilari-77",
        "num": "5.40",
        "name": "Falokatli holatlar uchun kirish yo‘li",
        "fullText": "5.40 Falokatli holatlar uchun kirish yo‘li",
        "image": "/signs/183e4fd06e6f0c1affff3be2756e1352.gif"
      },
      {
        "id": "axborot-ishora-belgilari-78",
        "num": "5.41",
        "name": "Surat va video",
        "fullText": "5.41 Surat va video",
        "image": "/signs/d31fb8035fcd7924c1f5756c87545294.png"
      },
      {
        "id": "axborot-ishora-belgilari-80",
        "num": "5.42",
        "name": "Qizil rangda o‘ng tomonga burilish",
        "fullText": "5.42 Qizil rangda o‘ng tomonga burilish",
        "image": "/signs/848ed90abf1b93ca15addaad0b78d5d7.png"
      },
      {
        "id": "axborot-ishora-belgilari-79",
        "num": "5.43",
        "name": "Radar",
        "fullText": "5.43 Radar",
        "image": "/signs/184782d00db18598ccebd88e0d8ded14.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-81",
        "num": "5.44",
        "name": "Velosipedlar uchun harakatlanish bo‘lagi",
        "fullText": "5.44 Velosipedlar uchun harakatlanish bo‘lagi",
        "image": "/signs/ac0f10e2ae194873efc05d1c2b9c22a6.jpg"
      },
      {
        "id": "axborot-ishora-belgilari-82",
        "num": "5.45",
        "name": "Velosipedlar uchun harakatlanish bo‘lagining oxiri",
        "fullText": "5.45 Velosipedlar uchun harakatlanish bo‘lagining oxiri",
        "image": "/signs/3475187efed0320b6ee2b6986083839d.jpg"
      }
    ]
  },
  {
    "slug": "servis-belgilari",
    "groupNum": 6,
    "shortTitle": "Servis",
    "title": "Servis belgilari",
    "range": "6.1 – 6.17",
    "tone": "green",
    "shape": "service",
    "summary": "Tibbiy yordam, yoqilg‘i, dam olish va xizmat obyektlarini ko‘rsatadi.",
    "heading": "Servis belgilari",
    "paragraphs": [
      "Qoidalarda aytilganidek, servis belgilari tegishli obyektlar joylashuvi haqida ma’lumot beradi: tibbiy yordam ko‘rsatish joylari va kasalxonalar, yoqilg‘i quyish shoxobchalari va elektromobillarni quvvatlash stansiyalari, texnik xizmat ko‘rsatish shoxobchalari, dam olish joylari, YPX maskanlari, mehmonxonalar, kempinglar va boshqalar. Bu belgilar mustaqil taqiq yoki majburiyat kiritmaydi — ularning vazifasi haydovchiga kerakli xizmatni qayerdan topishni ko‘rsatish."
    ],
    "tips": [],
    "signs": [
      {
        "id": "servis-belgilari-1",
        "num": "6.1",
        "name": "Tibbiy yordam ko‘rsatish joyi",
        "fullText": "6.1 Tibbiy yordam ko‘rsatish joyi",
        "image": "/signs/c16b315e8d7870ba94a999290885b9dc.gif"
      },
      {
        "id": "servis-belgilari-2",
        "num": "6.2",
        "name": "Shifoxona",
        "fullText": "6.2 Shifoxona",
        "image": "/signs/1f7501e761ab4adf572933e93853184d.gif"
      },
      {
        "id": "servis-belgilari-3",
        "num": "6.3",
        "name": "Yonilg‘i shoxobchasi",
        "fullText": "6.3 Yonilg‘i shoxobchasi",
        "image": "/signs/fb6b6282bb710902ccd949286091a12a.gif"
      },
      {
        "id": "servis-belgilari-4",
        "num": "6.4",
        "name": "Texnik xizmat ko‘rsatish joyi",
        "fullText": "6.4 Texnik xizmat ko‘rsatish joyi",
        "image": "/signs/73844391424c494a98c9326ae001fc88.gif"
      },
      {
        "id": "servis-belgilari-5",
        "num": "6.5",
        "name": "Transport vositalarini yuvish joyi",
        "fullText": "6.5 Transport vositalarini yuvish joyi",
        "image": "/signs/f6aa7add832f2954a5512a22bf6d18b4.gif"
      },
      {
        "id": "servis-belgilari-6",
        "num": "6.6",
        "name": "Telefon",
        "fullText": "6.6 Telefon",
        "image": "/signs/93bb0f3e26f9269c4165815b5b3b780f.gif"
      },
      {
        "id": "servis-belgilari-7",
        "num": "6.7",
        "name": "Oshxona",
        "fullText": "6.7 Oshxona",
        "image": "/signs/0f7ae1a174ecbdd1e54b6c06bfd304d8.gif"
      },
      {
        "id": "servis-belgilari-8",
        "num": "6.8",
        "name": "Ichimlik suvi",
        "fullText": "6.8 Ichimlik suvi",
        "image": "/signs/951ea3ba2c277734fad12c032e56f36f.gif"
      },
      {
        "id": "servis-belgilari-9",
        "num": "6.9",
        "name": "Mehmonxona",
        "fullText": "6.9 Mehmonxona",
        "image": "/signs/63af23f80d8589264651c2e6dfcb0fd2.gif"
      },
      {
        "id": "servis-belgilari-10",
        "num": "6.10",
        "name": "Kemping",
        "fullText": "6.10 Kemping",
        "image": "/signs/cb96102187a0b6cdfa49776a3029b7e2.gif"
      },
      {
        "id": "servis-belgilari-11",
        "num": "6.11",
        "name": "Dam olish joyi",
        "fullText": "6.11 Dam olish joyi",
        "image": "/signs/2f522edf1046a131124890c0237a8528.gif"
      },
      {
        "id": "servis-belgilari-12",
        "num": "6.12",
        "name": "Yo‘l patrul xizmati maskani",
        "fullText": "6.12 Yo‘l patrul xizmati maskani",
        "image": "/signs/53ff2b90122f5b8f6ff49cc7be1b0344.jpg"
      },
      {
        "id": "servis-belgilari-13",
        "num": "6.13",
        "name": "Xalqaro avtomobillarni tashish nazorat punkti",
        "fullText": "6.13 Xalqaro avtomobillarni tashish nazorat punkti",
        "image": "/signs/c211b48c034020d8bdbd4002340c74d6.jpg"
      },
      {
        "id": "servis-belgilari-14",
        "num": "6.14",
        "name": "Hojatxona",
        "fullText": "6.14 Hojatxona",
        "image": "/signs/f5e1b422b47b025c23778d6f3119a1b6.gif"
      },
      {
        "id": "servis-belgilari-15",
        "num": "6.15",
        "name": "Axlat quti",
        "fullText": "6.15 Axlat quti",
        "image": "/signs/24fefd4cab75ca2dc7244156eb19c62d.jpg"
      },
      {
        "id": "servis-belgilari-16",
        "num": "6.16",
        "name": "Basseyn yoki sohil bo‘yi",
        "fullText": "6.16 Basseyn yoki sohil bo‘yi",
        "image": "/signs/1011ab35a00d48dd6f518f8681f524ea.gif"
      },
      {
        "id": "servis-belgilari-17",
        "num": "6.17",
        "name": "Politsiya",
        "fullText": "6.17 Politsiya",
        "image": "/signs/48846f41b391baa951db2a4236e27137.png"
      }
    ]
  },
  {
    "slug": "qoshimcha-axborot-belgilari",
    "groupNum": 7,
    "shortTitle": "Qo‘shimcha",
    "title": "Qo‘shimcha axborot belgilari",
    "range": "7.1.1 – 7.21.3",
    "tone": "gray",
    "shape": "plate",
    "summary": "Asosiy belgilarga aniqlik kiritadi yoki ularning ta’sirini cheklaydi.",
    "heading": "Lavhachalar: qo‘shimcha axborot belgilari",
    "paragraphs": [
      "Qo‘shimcha axborot belgilari ular bilan birga qo‘llangan belgilarga aniqlik kiritadi yoki ularning ta’sirini cheklaydi. Ular asosiy belgining bevosita ostiga joylashtiriladi; faqat qatnov qismi, yo‘l yoqasi yoki yo‘lka ustidagi belgilarda 7.2.2–7.2.4 va 7.13 lavhachalari yon tomonga qo‘yiladi. Asosiy belgisiz lavhacha ma’noga ega emas, lavhachani hisobga olmasdan esa asosiy belgini noto‘g‘ri tushunish oson.",
      "Lavhachalar «qayerda», «qachon» va «kim uchun» degan savollarga javob beradi. 7.1.1–7.1.4 obyektgacha masofani, 7.2.1–7.2.6 ta’sir oralig‘ini (jumladan 3.27–3.30 to‘xtash va to‘xtab turish belgilarinikini), 7.3.1–7.3.3 ta’sir yo‘nalishini ko‘rsatadi. 7.4.1–7.4.10 lavhachalari belgi ta’sirini muayyan transport turi bilan, 7.5.1–7.5.7 esa hafta kunlari va sutka vaqti bilan cheklaydi. 7.13 asosiy yo‘l yo‘nalishini, 7.14 belgi yoki svetofor tegishli bo‘lgan harakatlanish tasmasini ko‘rsatadi, 7.18 «Nogironlar mustasno» belgi ta’sirini «Nogiron» tanib olish belgisi bo‘lgan transportdan olib tashlaydi, 7.21 «Evakuator ishlamoqda» esa 3.27–3.30 belgilari oralig‘ida majburiy evakuatsiya haqida ogohlantiradi."
    ],
    "tips": [
      "7.4.1 lavhachasi belgi ta’sirini ruxsat etilgan maksimal massasi 3,5 t dan ortiq yuk avtomobillariga (shu jumladan tirkamali), 7.4.3 esa yengil avtomobillarga tatbiq etadi."
    ],
    "signs": [
      {
        "id": "qoshimcha-axborot-belgilari-1",
        "num": "7.1.1",
        "name": "Manzilgacha bo‘lgan masofa",
        "fullText": "7.1.1 Manzilgacha bo‘lgan masofa",
        "image": "/signs/383d831efb9113b53c84a22cc9e62283.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-2",
        "num": "7.1.2",
        "name": "Manzilgacha bo‘lgan masofa",
        "fullText": "7.1.2 Manzilgacha bo‘lgan masofa",
        "image": "/signs/32b2de729959cd2fddf8ecccf481ad38.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-3",
        "num": "7.1.3",
        "name": "Manzilgacha bo‘lgan masofa",
        "fullText": "7.1.3 Manzilgacha bo‘lgan masofa",
        "image": "/signs/cc2394f8c65a4af5f92ef3e748dc4f95.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-4",
        "num": "7.1.4",
        "name": "Manzilgacha bo‘lgan masofa",
        "fullText": "7.1.4 Manzilgacha bo‘lgan masofa",
        "image": "/signs/4c2f783645180fdd16f8e5f75ab5a7f1.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-5",
        "num": "7.2.1",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.1 Ta’sir oralig‘i",
        "image": "/signs/c242706ccd4e5495f6fdc8d9fa96d466.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-6",
        "num": "7.2.2",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.2 Ta’sir oralig‘i",
        "image": "/signs/8ad77e48fd1ed090f75c601da8b3e4c1.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-7",
        "num": "7.2.3",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.3 Ta’sir oralig‘i",
        "image": "/signs/4db7d9a7151d310a49e4387520fe4ff9.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-8",
        "num": "7.2.4",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.4 Ta’sir oralig‘i",
        "image": "/signs/fd997667cd84f93024b79de447d87966.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-9",
        "num": "7.2.5",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.5 Ta’sir oralig‘i",
        "image": "/signs/d55197ef346c68d64b667e0c133b69f2.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-10",
        "num": "7.2.6",
        "name": "Ta’sir oralig‘i",
        "fullText": "7.2.6 Ta’sir oralig‘i",
        "image": "/signs/08f1cd663b49cdb0434baf025bc81466.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-11",
        "num": "7.3.1",
        "name": "Ta’sir yo‘nalishlari",
        "fullText": "7.3.1 Ta’sir yo‘nalishlari",
        "image": "/signs/d4daaf1626c107d92209d94086b53140.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-12",
        "num": "7.3.2",
        "name": "Ta’sir yo‘nalishlari",
        "fullText": "7.3.2 Ta’sir yo‘nalishlari",
        "image": "/signs/b288170f4af2db866a1b14a888e91701.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-13",
        "num": "7.3.3",
        "name": "Ta’sir yo‘nalishlari",
        "fullText": "7.3.3 Ta’sir yo‘nalishlari",
        "image": "/signs/04a3c505677f566132892d11c608ce38.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-14",
        "num": "7.4.1",
        "name": "Transport vositasining turi",
        "fullText": "7.4.1 Transport vositasining turi",
        "image": "/signs/edecde2a63a9cd838b05f8ce00392b68.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-15",
        "num": "7.4.2",
        "name": "Transport vositasining turi",
        "fullText": "7.4.2 Transport vositasining turi",
        "image": "/signs/20cb471a73137d2b8722888089adda15.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-16",
        "num": "7.4.3",
        "name": "Transport vositasining turi",
        "fullText": "7.4.3 Transport vositasining turi",
        "image": "/signs/df29521fb29b6c3128af017e7f677875.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-17",
        "num": "7.4.4",
        "name": "Transport vositasining turi",
        "fullText": "7.4.4 Transport vositasining turi",
        "image": "/signs/5d674b565cf5043bd3c766b92d8d86ad.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-18",
        "num": "7.4.5",
        "name": "Transport vositasining turi",
        "fullText": "7.4.5 Transport vositasining turi",
        "image": "/signs/1476a1683bd69bdcee50493a9cee4151.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-19",
        "num": "7.4.6",
        "name": "Transport vositasining turi",
        "fullText": "7.4.6 Transport vositasining turi",
        "image": "/signs/9b176580ded7b6a1855a3bad0e685af1.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-20",
        "num": "7.4.7",
        "name": "Transport vositasining turi",
        "fullText": "7.4.7 Transport vositasining turi",
        "image": "/signs/478132a8973d41d987e53b83d6cba96d.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-21",
        "num": "7.4.8",
        "name": "Transport vositasining turi",
        "fullText": "7.4.8 Transport vositasining turi",
        "image": "/signs/9e4b161a2923e929463b9ba611a43422.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-22",
        "num": "7.5.1",
        "name": "Shanba, yakshanba va bayram kunlari",
        "fullText": "7.5.1 Shanba, yakshanba va bayram kunlari",
        "image": "/signs/569b00644357eeb049dfbff9aa43f3f8.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-23",
        "num": "7.5.2",
        "name": "Ish kunlari",
        "fullText": "7.5.2 Ish kunlari",
        "image": "/signs/733cb5c100feb9a47240b7fd42a2a744.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-24",
        "num": "7.5.3",
        "name": "Hafta kunlari",
        "fullText": "7.5.3 Hafta kunlari",
        "image": "/signs/5b222d9da08fe3f47ce216e19a01f6a5.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-25",
        "num": "7.5.4",
        "name": "Amal qilish vaqti",
        "fullText": "7.5.4 Amal qilish vaqti",
        "image": "/signs/54096c43556f89f2260a3c02fe12e0a3.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-26",
        "num": "7.5.5",
        "name": "Amal qilish vaqti",
        "fullText": "7.5.5 Amal qilish vaqti",
        "image": "/signs/c6503ea57232714ecf78b8b80d69cc48.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-27",
        "num": "7.5.6",
        "name": "Amal qilish vaqti",
        "fullText": "7.5.6 Amal qilish vaqti",
        "image": "/signs/ddea8da7a64e0d8eddce14e6e0e9d006.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-28",
        "num": "7.5.7",
        "name": "Amal qilish vaqti",
        "fullText": "7.5.7 Amal qilish vaqti",
        "image": "/signs/1206ed2f8d6db7614c09b9e1f3502186.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-29",
        "num": "7.6.1",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.1 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/d7336a219aba962805c2e9816f21577d.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-30",
        "num": "7.6.2",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.2 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/67e499ed72e4d8ad86b97781036a80b5.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-31",
        "num": "7.6.3",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.3 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/188e322589273aea2fdb4ded13772d98.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-32",
        "num": "7.6.4",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.4 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/c9d89dadc29f4a0c51eca60de9f80888.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-33",
        "num": "7.6.5",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.5 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/caf5ed1995c3cb26f34d5eeeae5b2576.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-34",
        "num": "7.6.6",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.6 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/d518d7fc7c01a6e919e771efdf9061b6.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-35",
        "num": "7.6.7",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.7 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/d9f5443f7aef6c89a34fb947acc472cd.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-36",
        "num": "7.6.8",
        "name": "Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "fullText": "7.6.8 Transport vositasini to‘xtab turish joyiga qo‘yish usuli",
        "image": "/signs/db0318fdfb6effc8481ef0fa397f5f4b.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-37",
        "num": "7.7",
        "name": "Yurgizgichni ishlatmasdan to‘xtab turish joyi",
        "fullText": "7.7 Yurgizgichni ishlatmasdan to‘xtab turish joyi",
        "image": "/signs/8d17349ab3e799360404b62046429464.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-38",
        "num": "7.8",
        "name": "Pullik xizmat ko‘rsatish joyi",
        "fullText": "7.8 Pullik xizmat ko‘rsatish joyi",
        "image": "/signs/1bbd24b01373f5cf52f529fcbde2eacf.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-39",
        "num": "7.9",
        "name": "To‘xtab turish muddati cheklangan",
        "fullText": "7.9 To‘xtab turish muddati cheklangan",
        "image": "/signs/6ba094e07e5657178e9e109e13afed52.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-40",
        "num": "7.10",
        "name": "Avtomobillarni ko‘rikdan o‘tkazish joyi",
        "fullText": "7.10 Avtomobillarni ko‘rikdan o‘tkazish joyi",
        "image": "/signs/5a8c716dc5584713630bc4a9e5e13ebf.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-41",
        "num": "7.11",
        "name": "To‘la vazni cheklangan",
        "fullText": "7.11 To‘la vazni cheklangan",
        "image": "/signs/b4a97a3501c05e92c75465f4de207c65.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-42",
        "num": "7.12",
        "name": "Xavfli yo‘l yoqasi",
        "fullText": "7.12 Xavfli yo‘l yoqasi",
        "image": "/signs/4044fd2273512e7c27da07a02914aac4.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-43",
        "num": "7.13",
        "name": "Asosiy yo‘lning yo‘nalishi",
        "fullText": "7.13 Asosiy yo‘lning yo‘nalishi",
        "image": "/signs/b330d8e34db8aad693696aa690f29ebd.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-44",
        "num": "7.14",
        "name": "Harakatlanish bo‘lagi",
        "fullText": "7.14 Harakatlanish bo‘lagi",
        "image": "/signs/1197d7f9245fe6c9f3a12aa749b807a9.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-45",
        "num": "7.15",
        "name": "Ko‘zi ojiz piyodalar",
        "fullText": "7.15 Ko‘zi ojiz piyodalar",
        "image": "/signs/bc702128f86c8393a8beef9682a50eeb.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-46",
        "num": "7.16",
        "name": "Nam qoplama",
        "fullText": "7.16 Nam qoplama",
        "image": "/signs/ce1c5d80314ff6f323e2fe8e25b57060.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-47",
        "num": "7.17",
        "name": "Nogironlar",
        "fullText": "7.17 Nogironlar",
        "image": "/signs/6cf81ec73b737354cadfb8d57b4c83e3.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-48",
        "num": "7.18",
        "name": "Nogironlar mustasno",
        "fullText": "7.18 Nogironlar mustasno",
        "image": "/signs/09d79920c2ba91a0d950ce696b24213a.gif"
      },
      {
        "id": "qoshimcha-axborot-belgilari-49",
        "num": "7.19",
        "name": "Chorrahadagi kamera",
        "fullText": "7.19 Chorrahadagi kamera",
        "image": "/signs/9ae41ce197b52143debbe37e8356b930.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-50",
        "num": "7.20",
        "name": "Xavfli yuk",
        "fullText": "7.20 Xavfli yuk",
        "image": "/signs/69a44df69aa8f022c9997e531c50de50.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-51",
        "num": "7.21",
        "name": "Evakuator ishlamoqda",
        "fullText": "7.21 Evakuator ishlamoqda",
        "image": "/signs/5c19574552e941eed9e3445ea6ec21ea.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-52",
        "num": "7.21.1",
        "name": "Marshrutli transport vositasi turi",
        "fullText": "7.21.1 Marshrutli transport vositasi turi",
        "image": "/signs/559d4b70415ee432c29a199bcfa43fec.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-53",
        "num": "7.21.2",
        "name": "Marshrutli transport vositasi turi",
        "fullText": "7.21.2 Marshrutli transport vositasi turi",
        "image": "/signs/1dab5d5484b5d86bd213c211381ef629.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-54",
        "num": "7.21.3",
        "name": "Marshrutli transport vositasi turi",
        "fullText": "7.21.3 Marshrutli transport vositasi turi",
        "image": "/signs/e60191974f1ef274c8c200ddb1ba0d85.png"
      },
      {
        "id": "qoshimcha-axborot-belgilari-55",
        "num": "",
        "name": "To‘siq",
        "fullText": "To‘siq",
        "image": "/signs/8139f18ba2dc17b152189f4d4624af31.jpg"
      }
    ]
  }
];

export const TOTAL_ROAD_SIGNS = SIGN_CATEGORIES.reduce((sum, c) => sum + c.signs.length, 0);

export const ALL_ROAD_SIGNS: (CatalogSign & { category: SignCategory })[] = SIGN_CATEGORIES.flatMap(
  (category) => category.signs.map((sign) => ({ ...sign, category })),
);

export function parseCategorySlug(value: unknown): SignCategorySlug | "barchasi" {
  if (typeof value !== "string") return "barchasi";
  return SIGN_CATEGORIES.some((c) => c.slug === value)
    ? (value as SignCategorySlug)
    : "barchasi";
}

export function getCategoryBySlug(slug: SignCategorySlug): SignCategory | undefined {
  return SIGN_CATEGORIES.find((c) => c.slug === slug);
}
