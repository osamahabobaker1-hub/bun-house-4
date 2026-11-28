

const menu = [
  {
    name: "برجر كلاسيك",
    description: "لحم بقري طازج، جبنة شيدر، خس وصوص المطعم الخاص",
    price: "٢٥ ر.س",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=85",
    tag: "الأكثر طلباً",
  },
  {
    name: "دبل سماش برجر",
    description: "قطعتان من اللحم المشوي مع الجبنة والصوص المميز",
    price: "٣٥ ر.س",
    image:
  "https://stock.adobe.com/images/gourmet-double-smash-burger-with-crispy-beef-patties-and-dripping-savory-sauce-on-dark-slate-board/2160533290",
    tag: "اختيار مميز",
  },
  {
    name: "برجر الدجاج المقرمش",
    description: "دجاج مقرمش مع الخس والجبنة وصوص المايونيز",
    price: "٢٩ ر.س",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700&q=85",
    tag: "جديد",
  },
];

const whatsappNumber = "9660500000000";

export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#11100e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#11100e]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-black">
            BUN<span className="text-orange-500">.</span>HOUSE
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-orange-500">الرئيسية</a>
            <a href="#menu" className="hover:text-orange-500">قائمة الطعام</a>
            <a href="#about" className="hover:text-orange-500">من نحن</a>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
          >
            اطلب الآن ↗
          </a>
        </nav>
      </header>

      <section
        id="home"
        className="relative flex min-h-[650px] items-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-l from-[#11100e] via-[#11100e]/80 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">
          <div className="max-w-2xl">
            <p className="mb-6 font-bold tracking-widest text-orange-500">
              طازج • شهي • لا يُنسى
            </p>

            <h1 className="text-5xl font-black leading-tight sm:text-7xl">
              مذاق مختلف
              <br />
              <span className="text-orange-500">يستحق التجربة</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-9 text-gray-300">
              برجر محضّر بعناية، مكونات طازجة، ونكهات تجمع بين الجودة
              والمتعة في كل قضمة.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-full bg-orange-500 px-8 py-4 font-bold text-black transition hover:bg-orange-400"
              >
                اكتشف قائمتنا ←
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-500"
              >
                اطلب عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold tracking-widest text-orange-500">
            مذاق صُنع لإرضائك
          </p>

          <h2 className="text-4xl font-black sm:text-5xl">
            قائمة <span className="text-orange-500">طعامنا</span>
          </h2>

          <p className="mt-4 text-gray-400">
            اختر وجبتك المفضلة ودع الباقي علينا
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {menu.map((item) => (
            <article
              key={item.name}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1b1a17] transition hover:-translate-y-2 hover:border-orange-500/50"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute right-4 top-4 rounded-full bg-orange-500 px-3 py-2 text-xs font-bold text-black">
                  {item.tag}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-black">{item.name}</h3>
                  <span className="whitespace-nowrap font-black text-orange-500">
                    {item.price}
                  </span>
                </div>

                <p className="mb-6 min-h-14 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `السلام عليكم، أريد طلب ${item.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full border border-orange-500/50 py-3 text-center text-sm font-bold text-orange-500 transition hover:bg-orange-500 hover:text-black"
                >
                  اطلب هذه الوجبة ←
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-orange-500 px-6 py-16 text-center text-black">
        <p className="mb-3 font-bold">
          لأن الوجبات الحلوة تستحق المشاركة
        </p>
        <h2 className="text-3xl font-black sm:text-4xl">
          اجمع أحبابك واستمتع بمذاقنا!
        </h2>
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-full bg-black px-8 py-4 font-bold text-white transition hover:bg-gray-800"
        >
          تواصل معنا الآن
        </a>
      </section>

      <section id="about" className="bg-[#1b1a17] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-bold tracking-widest text-orange-500">
            قصتنا
          </p>
          <h2 className="text-4xl font-black">
            الجودة تبدأ من <span className="text-orange-500">التفاصيل</span>
          </h2>
          <p className="mt-6 leading-9 text-gray-400">
            نؤمن أن الوجبة الرائعة تبدأ بمكونات مختارة وتحضير متقن
            وشغف حقيقي بتقديم مذاق لا يُنسى.
          </p>
        </div>
      </section>

      <footer className="px-6 py-10 text-center">
        <p className="text-2xl font-black">
          BUN<span className="text-orange-500">.</span>HOUSE
        </p>
        <p className="mt-3 text-sm text-gray-500">
          مذاق مختلف يستحق التجربة
        </p>
        <p className="mt-6 text-xs text-gray-600">
          © 2026 BUN HOUSE. جميع الحقوق محفوظة.
        </p>
      </footer>
    </main>
  );
}
