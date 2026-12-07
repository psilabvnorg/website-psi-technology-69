// All site copy (VI / EN) + product data.
// Products & specs: psilabvnorg/PsiLab src/constants/catalog.ts
// Contact info:     psilabvnorg/PsiLab src/constants/site.ts

export const CONTACT = {
  company: 'Công ty TNHH PSI LAB VN',
  phoneDisplay: '0366 462 069',
  phoneTel: '+84366462069',
  zalo: 'https://zalo.me/0366462069',
  email: 'psi.lab.vn@gmail.com',
  messenger: 'https://m.me/tungxethovn',
  facebook: 'https://www.facebook.com/tungxethovn',
  tiktok: 'https://www.tiktok.com/@xedien6969',
  youtube: 'https://www.youtube.com/@psihubvn',
  warehouseMaps: 'https://maps.app.goo.gl/xSj8SHUmgVqXiWc29',
};

export const LINES = {
  move: { name: 'MOVE', label: { vi: 'Xe điện chở hàng', en: 'Electric vehicles' } },
  charge: { name: 'CHARGE', label: { vi: 'Sạc siêu nhanh', en: 'Fast charging' } },
  drive: { name: 'DRIVE', label: { vi: 'Lưu điện & biến tần', en: 'Storage & inverters' } },
  core: { name: 'CORE', label: { vi: 'Nguồn cho AI', en: 'AI power' } },
};

export const PRODUCTS = [
  {
    id: 'xe-cho-hang-inox-2-banh',
    line: 'move',
    imgs: [{ src: 'img/product-cargo-2-1.webp' }, { src: 'img/product-cargo-2-2.webp' }, { src: 'img/product-cargo-2-3.webp' }, { src: 'img/product-cargo-2-4.webp' }, { src: 'img/product-cargo-2-5.webp' }, { src: 'img/product-cargo-2-6.webp' }],
    name: { vi: 'Xe điện chở hàng Inox 304 · 2 bánh', en: 'Stainless 304 electric cargo bike · 2-wheel' },
    tagline: {
      vi: 'Khung Inox 304 cực bền, gọn gàng luồn lách phố đông.',
      en: 'Ultra-durable 304 stainless frame, nimble in city traffic.',
    },
    alt: { vi: 'Xe điện chở hàng PSI hai bánh', en: 'PSI two-wheel cargo bike' },
    price: 29000000,
    specs: [
      { v: '200', u: 'km', l: { vi: 'Quãng đường / lần sạc', en: 'Range per charge' } },
      { v: '150', u: 'km', l: { vi: 'Sạc nhanh 1 giờ', en: '1-hour fast charge' } },
      { v: '200', u: 'kg', l: { vi: 'Tải trọng', en: 'Payload' } },
    ],
  },
  {
    id: 'xe-cho-hang-inox-3-banh',
    line: 'move',
    imgs: [{ src: 'img/product-cargo-3-1.webp' }],
    name: { vi: 'Xe điện chở hàng Inox 304 · 3 bánh', en: 'Stainless 304 electric cargo trike · 3-wheel' },
    tagline: {
      vi: 'Chở nặng tới 1 tấn, thùng hàng rộng, vững chãi.',
      en: 'Carries up to 1 tonne on a wide, stable cargo bed.',
    },
    alt: { vi: 'Xe điện chở hàng ba bánh PSI chở thùng phuy', en: 'PSI three-wheel cargo trike carrying a drum' },
    price: 34000000,
    specs: [
      { v: '100', u: 'km', l: { vi: 'Quãng đường / lần sạc', en: 'Range per charge' } },
      { v: '80', u: 'km', l: { vi: 'Sạc nhanh 1 giờ', en: '1-hour fast charge' } },
      { v: '1', u: { vi: 'tấn', en: 't' }, l: { vi: 'Tải trọng', en: 'Payload' } },
    ],
  },
  {
    id: 'xe-vision-dien',
    line: 'move',
    imgs: [{ src: 'img/product-vision-1.webp' }, { src: 'img/product-vision-2.webp' }, { src: 'img/product-vision-3.webp' }, { src: 'img/product-vision-4.webp' }, { src: 'img/product-vision-5.webp' }, { src: 'img/product-vision-6.webp' }, { src: 'img/product-vision-7.webp' }, { src: 'img/product-vision-8.webp' }],
    name: { vi: 'Xe Vision điện', en: 'Electric Vision scooter' },
    tagline: {
      vi: 'Tay ga điện thanh lịch, cốp rộng để vừa 3 mũ bảo hiểm.',
      en: 'A sleek electric scooter with room for 3 helmets under the seat.',
    },
    alt: { vi: 'Xe Vision điện', en: 'Electric Vision scooter' },
    price: 34000000,
    specs: [
      { v: '200', u: 'km', l: { vi: 'Quãng đường / lần sạc', en: 'Range per charge' } },
      { v: '150', u: 'km', l: { vi: 'Sạc nhanh 1 giờ', en: '1-hour fast charge' } },
      { v: '3', u: { vi: 'mũ', en: '' }, l: { vi: 'Cốp xe', en: 'Helmets in the trunk' } },
    ],
  },
  {
    id: 'sac-sieu-nhanh-1-8kw',
    line: 'charge',
    imgs: [{ src: 'img/product-charger-1.webp' }, { src: 'img/product-charger-2.webp' }, { src: 'img/product-charger-3.webp' }],
    name: { vi: 'Sạc siêu nhanh 1,8 kW', en: '1.8 kW ultra-fast charger' },
    tagline: {
      vi: 'Một bộ sạc cho nhiều hãng xe: VinFast, Dat Bike, Yadea…',
      en: 'One charger for many brands: VinFast, Dat Bike, Yadea…',
    },
    alt: { vi: 'Bộ sạc siêu nhanh 1,8 kW PSI', en: 'PSI 1.8 kW ultra-fast charger' },
    specs: [
      { v: '1,8', u: 'kW', l: { vi: 'Công suất sạc', en: 'Charging power' } },
      { v: '80', u: '%', l: { vi: 'Pin sau 1 giờ', en: 'Battery after 1 hour' } },
    ],
  },
  {
    id: 'bo-luu-dien-inverter',
    line: 'drive',
    imgs: [{ src: 'img/product-storage-1.webp', contain: true }, { src: 'img/product-storage-2.webp' }, { src: 'img/product-storage-3.webp' }, { src: 'img/product-storage-4.webp' }, { src: 'img/product-storage-5.webp' }, { src: 'img/product-storage-6.webp' }],
    name: { vi: 'Bộ lưu điện Inverter', en: 'Inverter energy storage system' },
    tagline: {
      vi: 'Pin lưu + biến tần 3 kW, bù tải cùng máy nổ. Điện sin chuẩn như điện lưới.',
      en: 'Battery + 3 kW inverter, load-sharing with a generator. Pure sine wave like grid power.',
    },
    alt: { vi: 'Bộ lưu điện Inverter PSI và bộ pin', en: 'PSI inverter storage unit and battery packs' },
    specs: [
      { v: '2–10', u: 'kWh', l: { vi: 'Dung lượng lưu', en: 'Storage capacity' } },
      { v: '3', u: 'kW', l: { vi: 'Biến tần', en: 'Inverter' } },
    ],
  },
  {
    id: 'bo-nguon-gpu',
    line: 'core',
    imgs: [{ src: 'img/product-gpu-1.webp', contain: true }],
    name: { vi: 'Bộ nguồn cho GPU', en: 'GPU power supply' },
    tagline: {
      vi: 'Nguồn chính xác tới từng milivôn cho máy chủ AI, vận hành liên tục.',
      en: 'Millivolt-accurate power for AI servers, built for continuous operation.',
    },
    alt: { vi: 'Bộ nguồn GPU', en: 'GPU power supply unit' },
    specs: [
      { v: '2–10', u: 'kW', l: { vi: 'Công suất', en: 'Power' } },
      { v: 'mV', u: '', l: { vi: 'Chính xác tới từng milivôn', en: 'Millivolt precision' } },
    ],
  },
];

export const T = {
  vi: {
    'meta.title': 'PSI Technology · Điện tử công suất cho năng lượng xanh & tương lai AI',
    'meta.desc': 'PSI Technology (Việt Nam × Singapore): bộ sạc, bộ điều khiển động cơ, BMS và động cơ cho xe máy điện, thiết kế và sản xuất tại Đông Nam Á; tiếp theo là điện tử công suất cho AI.',
    'nav.skip': 'Bỏ qua đến nội dung',
    'nav.about': 'Giới thiệu',
    'nav.lines': 'Hệ sinh thái',
    'nav.products': 'Sản phẩm',
    'nav.network': 'Mạng lưới sạc',
    'nav.contact': 'Liên hệ',
    'nav.call': 'Gọi',
    'nav.menu': 'Mở menu',

    'hero.eyebrow': 'PSI Technology · Việt Nam × Singapore',
    'hero.title': 'Điện tử công suất cho năng lượng xanh & tương lai AI.',
    'hero.lead': 'Bộ sạc, bộ điều khiển động cơ, BMS và động cơ cho xe máy điện, do PSI thiết kế, làm chủ và sản xuất tại Đông Nam Á. Tiếp theo: nguồn cho phần cứng AI.',
    'hero.cta1': 'Khám phá công nghệ',
    'hero.cta2': 'Dành cho nhà đầu tư',
    'usp.1t': 'Singapore × Việt Nam',
    'usp.1d': 'Đội ngũ kỹ thuật và sản xuất tại Hà Nội và Singapore',
    'usp.2t': 'R&D tự chủ',
    'usp.2d': 'Tự thiết kế phần cứng và firmware: bộ sạc, MCU, BMS, động cơ',
    'usp.3t': 'AI-first',
    'usp.3d': 'Kỹ thuật dựa trên AI, vốn đầu tư thấp, ra quyết định nhanh',
    'usp.4t': 'Bộ sạc đã sản xuất hàng loạt',
    'usp.4d': '2–20 kW, giá vốn $60 cho mẫu 2 kW',
    'slide.prev': 'Ảnh trước',
    'slide.next': 'Ảnh tiếp theo',
    'slide.go': 'Xem ảnh',
    'hero.scroll': 'Cuộn để khám phá',

    'about.eyebrow': '09 · Về PSI',
    'about.title': 'Từ xưởng của chúng tôi ra đường phố.',
    'about.body': 'PSI thiết kế phần cứng và firmware tại Việt Nam, kiểm chứng trên xe của chính mình, rồi chuyển giao cho nhà máy đối tác với BOM tối ưu và quy trình tinh gọn do PSI xây dựng và giám sát chất lượng. Dây chuyền lắp ráp của nhà đồng sáng lập Quân đã chứng minh năng lực sản xuất hàng loạt.',
    'about.c1': 'Kỹ thuật điện',
    'about.c2': 'Kỹ thuật cơ khí',
    'about.c3': 'Tự động hoá',
    'about.c4': 'Gia công CNC',
    'about.c5': 'Lắp ráp pin',
    'about.c6': 'Dây chuyền sản xuất',
    'about.loc1': 'Nhà máy',
    'about.loc2': 'Văn phòng',
    'about.loc3': 'Kho Hà Nội',
    'about.wide': 'Nhà xưởng PSI',
    'founders.title': 'Đội ngũ đã từng làm ra và đưa sản phẩm ra thị trường',
    'testi.eyebrow': 'Khách hàng nói gì',
    'testi.title': 'Người chạy PSI 69 mỗi ngày.',

    'lines.eyebrow': '07 · Hệ sinh thái',
    'lines.title': 'Bốn dòng sản phẩm, một dòng năng lượng.',
    'lines.move': 'Xe điện chở hàng khung Inox 304 và xe tay ga điện.',
    'lines.charge': 'Sạc siêu nhanh 1,8 kW cho nhiều hãng xe điện.',
    'lines.drive': 'Bộ lưu điện Inverter 2–10 số điện, bù tải cùng máy nổ.',
    'lines.core': 'Nguồn chính xác tới từng milivôn cho máy chủ AI.',
    'lines.count': 'sản phẩm',
    'lines.count1': 'sản phẩm',

    'products.eyebrow': '04 · Sản phẩm',
    'products.title': 'Danh mục sản phẩm 2026',
    'products.all': 'Tất cả',
    'products.price': 'Giá',
    'products.quote': 'Liên hệ báo giá',
    'products.order': 'Đặt mua',
    'products.getquote': 'Nhận báo giá',

    'street.eyebrow': '05 · Trên đường phố',
    'street.title': 'Chạy mỗi ngày, chở mọi thứ.',

    'network.eyebrow': '06 · Mạng lưới trạm sạc',
    'network.title': 'Mở điểm sạc PSI tại cửa hàng của bạn.',
    'network.body':
      'Nhượng quyền trạm sạc PSI: bộ sạc siêu nhanh dùng chung cho nhiều hãng xe, đội ngũ PSI hỗ trợ chọn thiết bị và lắp đặt.',
    'network.b1': 'Sạc 1 giờ được 80% pin',
    'network.b2': 'Tương thích VinFast, Dat Bike, Yadea…',
    'network.b3': 'PSI hỗ trợ lắp đặt sạc',
    'network.cta': 'Đăng ký hợp tác',

    'contact.eyebrow': '11 · Liên hệ',
    'contact.title': 'Cùng xây dựng điện tử công suất Đông Nam Á.',
    'contact.lead': 'Hãng xe cần bộ sạc, MCU, BMS hay động cơ? Nhà đầu tư muốn tìm hiểu vòng gọi vốn? Khách hàng cần xe hay trạm sạc? Đội ngũ PSI luôn sẵn sàng.',
    'contact.hotline': 'Hotline / Zalo',
    'contact.email': 'Email',
    'contact.messenger': 'Messenger',
    'contact.chat': 'Nhắn tin ngay',
    'contact.hours': 'Giờ làm việc',
    'contact.h1': 'Thứ 2 – Thứ 6 · 8:00–18:00',
    'contact.h2': 'Thứ 7 · 8:00–12:00',
    'contact.h3': 'Chủ Nhật · Nghỉ',
    'contact.maps': 'Mở bản đồ',

    'footer.rights': 'Bảo lưu mọi quyền.',
    'nav.vision': 'Chiến lược',
    'nav.tech': 'Công nghệ',
    'nav.investors': 'Nhà đầu tư',
    'vision.eyebrow': '01 · Tầm nhìn & chiến lược',
    'vision.title': 'Điện tử công suất, làm tại Đông Nam Á.',
    'vision.vk': 'Tầm nhìn',
    'vision.v': 'Mọi xe điện và máy AI ở Đông Nam Á đều chạy bằng điện tử công suất được thiết kế, làm chủ và sản xuất ngay trong khu vực.',
    'vision.mk': 'Sứ mệnh',
    'vision.m': 'Làm ra bộ sạc, bộ điều khiển, BMS và động cơ phát triển nhanh, sản xuất rẻ và dễ cập nhật.',
    'vision.sk': 'Chiến lược hai bước',
    'market.eyebrow': '02 · Cơ hội',
    'market.title': 'Xe hai bánh điện đang bùng nổ ở Đông Nam Á.',
    'market.note': 'Mỗi chiếc xe điện mới đều cần bộ sạc, bộ điều khiển động cơ, BMS và động cơ — và các xe đang lưu hành cần linh kiện thay thế.',
    'market.src': 'Nguồn: IEA qua VnExpress; VinFast qua Lao Động / VnExpress; CEO Segway-Ninebot qua Borneo Post; HĐND TP Hà Nội / Cổng TTĐT Chính phủ.',
    'problem.k': 'Vấn đề',
    'problem.v': '~90%',
    'problem.t': 'linh kiện điện tử công suất cốt lõi trong xe máy điện Đông Nam Á phụ thuộc nhà cung cấp Trung Quốc — từ thiết kế phần cứng, firmware đến sản xuất.',
    'problem.d': 'Ngay cả các hãng lớn nhất khu vực cũng mua bộ sạc, bộ điều khiển, BMS và động cơ BLDC theo cách này.',
    'problem.src': '~90% là đánh giá thị trường của PSI từ trao đổi với nhà cung cấp và hãng xe.',
    'case.k': 'Nghiên cứu điển hình',
    'case.title': 'Làm chủ công nghệ giúp thương hiệu đi trước.',
    'case.punch': 'PSI mang lợi thế kiểu Dat Bike tới mọi hãng xe — mà không cần tự xây đội R&D lớn.',
    'tech.eyebrow': '03 · Giải pháp',
    'tech.title': 'Điện tử công suất trọn gói, từ ý tưởng đến thị trường đại chúng.',
    'tech.lead': 'Đội ngũ kỹ thuật và sản xuất Việt Nam × Singapore: giàu kinh nghiệm, nhanh, linh hoạt, dựa trên AI và xây dựng quanh sản xuất chi phí thấp.',
    'comp.title': 'Bốn linh kiện cốt lõi trong mỗi xe máy điện',
    'comp.price': 'Giá bán mục tiêu',
    'comp.done': 'Đang sản xuất',
    'comp.dev': 'Đang phát triển',
    'comp.note': 'Giá bán mục tiêu mỗi sản phẩm. Bán cho hãng xe (xe mới) và thị trường thay thế. Mỗi linh kiện đều được kiểm chứng trên xe PSI trước.',
    'proof.title': 'Bộ sạc đã sản xuất hàng loạt',
    'road.title': 'Lộ trình R&D: bộ sạc đã sản xuất, tiếp theo là ô tô',
    'road.comp': 'Linh kiện',
    'road.note': '$273k trong vòng gọi vốn này dành cho các dự án R&D.',
    'model.eyebrow': '08 · Mô hình kinh doanh',
    'model.title': 'Hai động cơ tăng trưởng bổ trợ nhau.',
    'model.punch': 'Xe PSI chứng minh chất lượng linh kiện; linh kiện giúp giảm giá thành xe PSI.',
    'adv.title': 'Vì sao PSI thắng',
    'mfg.k': 'Sản xuất',
    'mfg.title': 'Mô hình nhẹ tài sản: PSI thiết kế, đối tác sản xuất',
    'mfg.1': 'Vốn đầu tư nhà xưởng tối thiểu',
    'mfg.2': 'BOM tối ưu chi phí',
    'mfg.3': 'Quy trình tinh gọn do PSI xây dựng',
    'mfg.4': 'Chất lượng do PSI giám sát',
    'founders.eng': 'Trưởng nhóm kỹ thuật',
    'founders.fnd': 'Nhà sáng lập',
    'inv.eyebrow': '10 · Nhà đầu tư',
    'inv.title': 'Thị trường tỷ đô, vẫn đang nhập khẩu.',
    'inv.upside': 'Chưa tính phần tăng thêm: xe nâng, xe golf, xe ba bánh chở hàng, robot và linh kiện ô tô 400/800 V.',
    'fc.title': 'Doanh thu $37,5M vào năm 2031, dẫn dắt bởi linh kiện',
    'fc.sub': 'Doanh thu theo kịch bản cơ sở, nghìn USD',
    'fc.ebitda': 'EBITDA',
    'fc.rev': 'Doanh thu',
    'fc.year': 'Năm',
    'fc.b1': 'EBITDA dương từ năm thứ hai',
    'fc.b2': '500 → 7.000 xe mỗi năm; xe tay ga cao cấp từ 2028',
    'fc.b3': '5k → 300k linh kiện mỗi năm, giá trung bình ~$75',
    'fc.b4': 'Biên lợi nhuận gộp 20% (xe) / 28% (linh kiện)',
    'fc.src': 'Kế hoạch PSI, tháng 12/2026. Kịch bản 2031: lạc quan $58,5M, thận trọng $18,3M.',
    'ask.k': 'Vòng hạt giống',
    'ask.for': 'cho 10% cổ phần',
    'ask.val': 'Định giá sau vốn $6,96M',
    'ask.site': '+ mặt bằng 1.000 m² cho văn phòng, phòng R&D và sản xuất thử',
    'ask.ms': 'Mục tiêu 18 tháng',
    'ask.msd': 'ECU và động cơ từ thông dọc trục cho xe máy điện vào sản xuất · ra mắt xe tay ga cao cấp · mẫu thử 400/800 V · bán 1.700 xe và 30 nghìn linh kiện',
    'ask.uof': 'Sử dụng vốn',
    'ask.split': 'Dự án R&D $273k (39%) · vốn lưu động, phát triển thị trường và hành chính $423k (61%)',
    'ask.cta': 'Nhận hồ sơ gọi vốn',
  },
  en: {
    'meta.title': 'PSI Technology · Power electronics for green energy & the AI future',
    'meta.desc': 'PSI Technology (Vietnam × Singapore): chargers, motor controllers, BMS and motors for electric motorcycles, designed and built in Southeast Asia; power electronics for AI next.',
    'nav.skip': 'Skip to content',
    'nav.about': 'About',
    'nav.lines': 'Ecosystem',
    'nav.products': 'Products',
    'nav.network': 'Charging network',
    'nav.contact': 'Contact',
    'nav.call': 'Call',
    'nav.menu': 'Open menu',

    'hero.eyebrow': 'PSI Technology · Vietnam × Singapore',
    'hero.title': 'Power electronics for green energy & the AI future.',
    'hero.lead': 'Chargers, motor controllers, BMS and motors for electric motorcycles, designed, owned and built in Southeast Asia by PSI. Next: power for AI hardware.',
    'hero.cta1': 'Explore our technology',
    'hero.cta2': 'For investors',
    'usp.1t': 'Singapore × Vietnam',
    'usp.1d': 'An engineering and manufacturing team across Hanoi and Singapore',
    'usp.2t': 'R&D we own',
    'usp.2d': 'Hardware and firmware designed in-house: charger, MCU, BMS, motor',
    'usp.3t': 'AI-first',
    'usp.3d': 'AI-driven engineering, low capex, fast decisions',
    'usp.4t': 'Chargers in mass production',
    'usp.4d': '2–20 kW, $60 COGS for the 2 kW model',
    'slide.prev': 'Previous photo',
    'slide.next': 'Next photo',
    'slide.go': 'Show photo',
    'hero.scroll': 'Scroll to explore',

    'about.eyebrow': '09 · About PSI',
    'about.title': 'From our factory to the street.',
    'about.body': 'PSI designs hardware and firmware in Vietnam, proves it on our own bikes, then hands it to partner factories with a cost-optimised BOM, a lean process we define and quality we supervise. Co-founder Mr Quan’s assembly lines have already proven mass production.',
    'about.c1': 'Electrical engineering',
    'about.c2': 'Mechanical engineering',
    'about.c3': 'Automation',
    'about.c4': 'CNC machining',
    'about.c5': 'Battery assembly',
    'about.c6': 'Production line',
    'about.loc1': 'Factory',
    'about.loc2': 'Office',
    'about.loc3': 'Hanoi warehouse',
    'about.wide': 'The PSI workshop',
    'founders.title': 'A team that has shipped it before',
    'testi.eyebrow': 'What riders say',
    'testi.title': 'People who ride the PSI 69 every day.',

    'lines.eyebrow': '07 · Ecosystem',
    'lines.title': 'Four product lines, one flow of energy.',
    'lines.move': 'Stainless 304 electric cargo vehicles and electric scooters.',
    'lines.charge': '1.8 kW ultra-fast charging for many EV brands.',
    'lines.drive': '2–10 kWh inverter storage, load-sharing with a generator.',
    'lines.core': 'Millivolt-accurate power for AI servers.',
    'lines.count': 'products',
    'lines.count1': 'product',

    'products.eyebrow': '04 · Products',
    'products.title': 'Product catalog 2026',
    'products.all': 'All',
    'products.price': 'Price',
    'products.quote': 'Contact for quote',
    'products.order': 'Order',
    'products.getquote': 'Get a quote',

    'street.eyebrow': '05 · On the street',
    'street.title': 'Riding every day, carrying everything.',

    'network.eyebrow': '06 · Charging network',
    'network.title': 'Open a PSI charging point at your store.',
    'network.body':
      'The PSI charging franchise: one fast charger for many EV brands, with the PSI team helping you choose equipment and install it.',
    'network.b1': '80% battery in 1 hour',
    'network.b2': 'Works with VinFast, Dat Bike, Yadea…',
    'network.b3': 'Installation support from PSI',
    'network.cta': 'Become a partner',

    'contact.eyebrow': '11 · Contact',
    'contact.title': 'Let’s build Southeast Asia’s power electronics, together.',
    'contact.lead': 'A bike maker looking for chargers, MCUs, BMS or motors? An investor interested in our seed round? A rider or shop after a vehicle or charging point? The PSI team is ready.',
    'contact.hotline': 'Hotline / Zalo',
    'contact.email': 'Email',
    'contact.messenger': 'Messenger',
    'contact.chat': 'Chat now',
    'contact.hours': 'Working hours',
    'contact.h1': 'Mon – Fri · 8:00–18:00',
    'contact.h2': 'Saturday · 8:00–12:00',
    'contact.h3': 'Sunday · Closed',
    'contact.maps': 'Open in Maps',

    'footer.rights': 'All rights reserved.',
    'nav.vision': 'Strategy',
    'nav.tech': 'Technology',
    'nav.investors': 'Investors',
    'vision.eyebrow': '01 · Vision & strategy',
    'vision.title': 'Power electronics, made in Southeast Asia.',
    'vision.vk': 'Vision',
    'vision.v': 'Every electric vehicle and AI machine in Southeast Asia runs on power electronics designed, owned and built in the region.',
    'vision.mk': 'Mission',
    'vision.m': 'Build chargers, controllers, BMS and motors that are fast to develop, affordable to make and easy to update.',
    'vision.sk': 'Strategy in two steps',
    'market.eyebrow': '02 · The opportunity',
    'market.title': 'Electric two-wheelers are taking off in Southeast Asia.',
    'market.note': 'Every new e-bike needs a charger, motor controller, BMS and motor — and the installed base needs replacements.',
    'market.src': 'Sources: IEA via VnExpress; VinFast via Lao Dong / VnExpress; Segway-Ninebot CEO via Borneo Post; Hanoi People’s Council / Gov’t portal.',
    'problem.k': 'The problem',
    'problem.v': '~90%',
    'problem.t': 'of the core power electronics in Southeast Asia’s e-motorbikes depend on Chinese suppliers — for hardware design, firmware and manufacturing.',
    'problem.d': 'Even the region’s largest makers source their charger, motor controller, BMS and BLDC motor this way.',
    'problem.src': '~90% is PSI’s market assessment from supplier and OEM conversations.',
    'case.k': 'Case study',
    'case.title': 'Owning the technology lets a brand out-innovate.',
    'case.punch': 'PSI gives every brand the Dat Bike advantage — without building its own large R&D team.',
    'tech.eyebrow': '03 · Our solution',
    'tech.title': 'End-to-end power electronics, from idea to mass market.',
    'tech.lead': 'A Vietnam × Singapore engineering and manufacturing team: experienced, fast, flexible, AI-driven and built around low-cost production.',
    'comp.title': 'Four core components inside every e-motorbike',
    'comp.price': 'Target price',
    'comp.done': 'In production',
    'comp.dev': 'In development',
    'comp.note': 'Target selling prices per unit. Sold to bike makers (new production) and the aftermarket (replacement parts). Each is proven on PSI’s own bikes first.',
    'proof.title': 'Chargers in mass production',
    'road.title': 'R&D roadmap: chargers in mass production, cars next',
    'road.comp': 'Component',
    'road.note': '$273k of this round goes to R&D projects.',
    'model.eyebrow': '08 · Business model',
    'model.title': 'Two engines that feed each other.',
    'model.punch': 'Our bikes prove the parts; the parts cut the cost of our bikes.',
    'adv.title': 'Why PSI wins',
    'mfg.k': 'Manufacturing',
    'mfg.title': 'Asset-light: we design, partners build',
    'mfg.1': 'Minimal factory capex',
    'mfg.2': 'BOM optimised for cost',
    'mfg.3': 'Lean process we define',
    'mfg.4': 'Quality supervised by PSI',
    'founders.eng': 'Engineering leads',
    'founders.fnd': 'Founders',
    'inv.eyebrow': '10 · Investors',
    'inv.title': 'A billion-dollar market, still imported.',
    'inv.upside': 'Not counted, upside: forklifts, golf carts, cargo 3-wheelers, robots and 400/800 V car components.',
    'fc.title': 'Revenue of $37.5M by 2031, led by parts',
    'fc.sub': 'Base-case revenue, US$ thousands',
    'fc.ebitda': 'EBITDA',
    'fc.rev': 'Revenue',
    'fc.year': 'Year',
    'fc.b1': 'EBITDA-positive from year two',
    'fc.b2': '500 → 7,000 bikes a year; premium scooter from 2028',
    'fc.b3': '5k → 300k parts a year at a ~$75 average price',
    'fc.b4': '20% / 28% gross margin on bikes / parts',
    'fc.src': 'PSI plan, December 2026. 2031 scenarios: upside $58.5M, downside $18.3M.',
    'ask.k': 'Seed round',
    'ask.for': 'for 10% equity',
    'ask.val': '$6.96M post-money valuation',
    'ask.site': '+ a 1,000 m² site for our office, R&D lab and pilot manufacturing',
    'ask.ms': '18-month milestones',
    'ask.msd': 'E-bike ECU and axial flux motor in production · premium scooter launched · 400/800 V prototypes · 1,700 bikes and 30k parts sold',
    'ask.uof': 'Use of funds',
    'ask.split': 'R&D projects $273k (39%) · working capital, go-to-market and admin $423k (61%)',
    'ask.cta': 'Request the investor deck',
  },
};

export const ADDRESSES = [
  { key: 'about.loc1', text: 'Khu CN An Xá, Ninh Bình' },
  { key: 'about.loc2', text: 'Xã Nam Tiến, Huyện Phú Xuyên, Hà Nội' },
  { key: 'about.loc3', text: '107 P. Linh Đường, Hoàng Liệt, Hà Nội' },
];

export const FOUNDERS = [
  {
    name: 'Tung Nguyen',
    img: 'img/founder-tung-nguyen.webp',
    role: { vi: 'Phần mềm & kỹ thuật dựa trên AI', en: 'Software & AI-driven engineering' },
    bio: {
      vi: '10 năm phần mềm, 5 năm kỹ thuật cơ khí và quy trình; đưa AI vào thiết kế và sản xuất phần cứng. Sáng chế và thương mại hoá xe điện chở hàng PSI 69. Từng là trưởng nhóm triển khai tại Rackspace (Mỹ). Tài chính, ĐH Ngoại thương.',
      en: '10 years in software, 5 in mechanical and process engineering; brings AI into hardware design and manufacturing. Invented and commercialized the PSI 69 cargo e-bike. Ex-delivery lead at Rackspace (US). Finance, FTU.',
    },
  },
  {
    name: 'Cuong Phan',
    img: 'img/founder-cuong-phan.webp',
    role: { vi: 'Kỹ thuật phần mềm', en: 'Software engineering' },
    bio: {
      vi: 'Xây dựng web, ứng dụng di động và tự động hoá vận hành của PSI. Nguyên quản lý tư vấn công nghệ tại EY; 7 năm làm việc tại Nhật Bản. CNTT, ĐH Bách khoa Hà Nội.',
      en: 'Builds the PSI web & mobile apps and ops automation. Ex-tech consulting manager at EY; 7 years in Japan. IT, HUST.',
    },
  },
  {
    name: 'Nathan Cheng',
    img: 'img/founder-nathan-cheng.webp',
    role: { vi: 'Tài chính & doanh nghiệp · Singapore', en: 'Finance & corporate · Singapore' },
    bio: {
      vi: 'Quan hệ nhà đầu tư, kế hoạch tài chính, chiến lược. Kiến trúc sư giải pháp đám mây tại Microsoft (trụ sở Seattle); phụ trách quan hệ nhà đầu tư tại startup 90 Seconds. Kế toán, NTU.',
      en: 'Investor relations, financial planning, strategy. Cloud solution architect at Microsoft (Seattle HQ); ran IR at startup 90 Seconds. Accountancy, NTU.',
    },
  },
  {
    name: 'Quan Trinh',
    img: 'img/founder-quan-trinh.webp',
    role: { vi: 'Sản xuất hàng loạt', en: 'Mass production' },
    bio: {
      vi: 'Nhà sáng lập kiêm CEO LED 111 (đèn công suất cao cho đội tàu cá tại Việt Nam, Indonesia, Philippines) và một công ty kho lạnh quy mô 30 triệu USD với hơn 70 nhân sự. Sở hữu nhà máy lắp ráp hàng loạt.',
      en: 'Founder & CEO of LED 111 (high-power lights for fishing fleets in VN, ID, PH) and a US$30M cold-warehouse company with 70+ staff. Owns a mass-assembly factory.',
    },
  },
];

export const TESTIMONIALS = [
  {
    img: 'img/testimonial-flower-shop.webp',
    quote: {
      vi: 'Có xe PSI 69 mới, tôi giao hoa, cây cảnh, thức ăn thuỷ sản và hàng nặng ngay trong ngày.',
      en: 'With the new PSI 69 bike, I can do same day delivery of flowers and plants, aquatic feed, heavy cargo.',
    },
    who: { vi: 'Chủ cửa hàng nhỏ · Hà Nội', en: 'Small business owner · Hanoi' },
  },
  {
    img: 'img/testimonial-bulky-cargo.webp',
    quote: {
      vi: 'Xe chở hàng PSI 69 đủ chắc để tôi buộc hàng cồng kềnh mà vẫn đi vững suốt cả cung đường.',
      en: 'The PSI 69’s cargo bike is sturdy enough that I can strap down bulky cargo and stay steady the whole route.',
    },
    who: { vi: 'Giao hàng điện máy cồng kềnh · Hà Nội', en: 'Bulky appliance delivery · Hanoi' },
  },
  {
    img: 'img/testimonial-spx.webp',
    quote: {
      vi: 'Từ ngày chuyển sang PSI 69, tôi giao hàng nhanh hơn hẳn… một chuyến chở được nhiều đơn hơn.',
      en: 'Since switching to the PSI 69, my deliveries go a lot faster … I fit more orders on a single trip now.',
    },
    who: { vi: 'Tài xế SPX Express · Hà Nội', en: 'SPX Express driver · Hanoi' },
  },
  {
    img: 'img/testimonial-chemical.webp',
    quote: {
      vi: 'Khung inox không bị ăn mòn kể cả khi hàng rò rỉ ra một chút.',
      en: 'The stainless steel frame doesn’t corrode even when the cargo leaks a little.',
    },
    who: { vi: 'Giao hoá chất · Bắc Giang', en: 'Chemical delivery · Bac Giang' },
  },
  {
    img: 'img/testimonial-seafood.webp',
    quote: {
      vi: 'Xe không gỉ sét, rất hợp vì tôi giao hải sản và sống gần biển.',
      en: 'It doesn’t rust, which is especially great as I deliver seafood and live near the coast.',
    },
    who: { vi: 'Giao hải sản · Quảng Ninh', en: 'Seafood shipper · Quang Ninh' },
  },
  {
    img: 'img/testimonial-ahamove.webp',
    quote: {
      vi: 'Xe cân bằng, vững vàng giữa phố đông và những con ngõ hẹp ở Hà Nội.',
      en: 'It stays balanced and steady through busy Hanoi traffic and narrow alleyways.',
    },
    who: { vi: 'Tài xế Ahamove · Hà Nội', en: 'Ahamove driver · Hanoi' },
  },
];

// ---------- Investor pitch deck (December 2026) ----------

export const STRATEGY = [
  {
    k: { vi: 'Bước 1 · Xe máy điện — hiện tại', en: 'Step 1 · Electric motorcycles — now' },
    d: {
      vi: 'Linh kiện điện tử công suất cho xe máy điện khắp khu vực: bộ sạc, BMS, bộ điều khiển động cơ (MCU) và động cơ từ thông dọc trục.',
      en: 'Power electronics parts for e-motorbikes across the region: charger, BMS, motor controller (MCU) and axial flux motor.',
    },
  },
  {
    k: { vi: 'Bước 2 · Phần cứng AI — tiếp theo', en: 'Step 2 · AI hardware — next' },
    d: {
      vi: 'Điện tử công suất cho AI: nguồn cho GPU, bộ sạc cho robot hình người, sạc không dây cho xe tự lái và động cơ servo cho robot.',
      en: 'Power electronics for AI: power supplies for GPUs, chargers for humanoid robots, wireless chargers for autonomous cars and servo motors for robots.',
    },
  },
];

export const MARKET_STATS = [
  {
    v: '735k',
    d: {
      vi: 'xe máy điện bán ra tại Việt Nam năm 2025, gấp hơn 2 lần 2024 — thị trường lớn nhất khu vực',
      en: 'e-motorbikes sold in Vietnam in 2025 — more than double 2024, the region’s largest market',
    },
  },
  {
    v: '406k',
    d: {
      vi: 'xe do riêng VinFast bán ra năm 2025, gần gấp 5 lần năm 2024',
      en: 'sold by VinFast alone in 2025, nearly 5× its 2024 volume',
    },
  },
  {
    v: '~5%',
    d: {
      vi: 'tỷ lệ xe điện trong doanh số xe hai bánh Đông Nam Á — phần lớn quá trình chuyển đổi còn ở phía trước',
      en: 'electric share of two-wheeler sales across Southeast Asia — most of the switch is still ahead',
    },
  },
  {
    v: { vi: '07/2026', en: 'Jul 2026' },
    d: {
      vi: 'Hà Nội bắt đầu hạn chế xe máy xăng trong Vành đai 1, mở rộng tới Vành đai 3 vào năm 2030',
      en: 'Hanoi began restricting petrol motorbikes inside Ring Road 1, widening to Ring Road 3 by 2030',
    },
  },
];

export const PROBLEMS = [
  {
    t: { vi: 'Chậm tuỳ biến', en: 'Slow to customise' },
    d: {
      vi: 'Mỗi thay đổi thông số theo yêu cầu khách hàng đều phải chờ lộ trình của nhà cung cấp nước ngoài.',
      en: 'Every spec change for a customer request waits on an overseas supplier’s roadmap.',
    },
  },
  {
    t: { vi: 'Tụt hậu công nghệ', en: 'Behind on technology' },
    d: {
      vi: 'Các hãng nhận những gì nhà cung cấp giao, không phải công nghệ mới nhất — sức cạnh tranh bị ảnh hưởng.',
      en: 'Brands get what suppliers ship, not the latest — competitiveness suffers.',
    },
  },
  {
    t: { vi: 'Khó cập nhật firmware', en: 'Hard to update firmware' },
    d: {
      vi: 'Tính năng mới và sửa lỗi đều phụ thuộc nhà cung cấp; các hãng không tự cải tiến được.',
      en: 'New features and bug fixes need the supplier; brands can’t iterate themselves.',
    },
  },
  {
    t: { vi: 'Giá trị chảy ra nước ngoài', en: 'Value leaves the country' },
    d: {
      vi: 'Chuỗi cung ứng phụ thuộc nhập khẩu đưa ngoại tệ ra nước ngoài, ngược với mục tiêu nội địa hoá.',
      en: 'Import-heavy supply chains send dollars abroad, against national localisation goals.',
    },
  },
];

export const CASE_STUDY = {
  a: {
    k: { vi: 'Mô hình phụ thuộc nhà cung cấp', en: 'Supplier-dependent model' },
    t: { vi: 'Phần lớn các hãng xe máy điện trong khu vực', en: 'Most e-motorbike brands in the region' },
    items: [
      { vi: 'Mua bộ sạc, bộ điều khiển, BMS và động cơ dưới dạng “hộp đen”', en: 'Charger, controller, BMS and motor bought as black boxes' },
      { vi: 'Cập nhật firmware và tính năng mới phải qua nhà cung cấp', en: 'Firmware updates and new features go through the supplier' },
      { vi: 'Chỉ khác biệt được ở kiểu dáng, giá và phân phối', en: 'Differentiation limited to design, price and distribution' },
    ],
  },
  b: {
    k: { vi: 'Mô hình làm chủ công nghệ', en: 'Own-technology model' },
    t: { vi: 'Dat Bike (Việt Nam)', en: 'Dat Bike (Vietnam)' },
    items: [
      { vi: 'Tự phát triển động cơ, bộ pin, BMS, bộ điều khiển và phần mềm', en: 'Develops motors, battery packs, BMS, controllers and software in-house' },
      { vi: 'Quãng đường tới 285 km trên mẫu Quantum nhờ công nghệ pin tự phát triển', en: 'Up to 285 km range on its Quantum model from in-house battery tech' },
      { vi: 'Gọi vốn Series B 22 triệu USD để mở rộng sản xuất và R&D', en: 'Raised a US$22M Series B to scale manufacturing and R&D' },
    ],
  },
};

export const PROCESS = [
  { t: 'R&D', d: { vi: 'Công nghệ mới', en: 'New technology' } },
  { t: { vi: 'Thiết kế', en: 'Design' }, d: { vi: 'Phù hợp sản phẩm & mẫu thử', en: 'Product fit & prototype' } },
  { t: { vi: 'Thử nghiệm', en: 'Pilot' }, d: { vi: 'Trên xe thật, xe PSI trước', en: 'On real bikes, ours first' } },
  { t: 'BOM', d: { vi: 'Tối ưu chi phí', en: 'Optimised for cost' } },
  { t: { vi: 'Quy trình tinh gọn', en: 'Lean process' }, d: { vi: 'Chuẩn hoá cho nhà máy', en: 'Defined for factories' } },
  { t: { vi: 'Sản xuất', en: 'Make' }, d: { vi: 'Thuê ngoài & PSI giám sát', en: 'Outsourced & supervised' } },
  { t: { vi: 'Ra thị trường', en: 'Launch' }, d: { vi: 'Bán ở quy mô lớn', en: 'Sell at mass scale' } },
];

export const COMPONENTS = [
  {
    name: { vi: 'Bộ sạc siêu nhanh', en: 'Super-fast charger' },
    price: '$100',
    d: {
      vi: 'Sạc nhanh, an toàn cho bộ pin xe máy điện; dải 2–20 kW, đang sản xuất hàng loạt.',
      en: 'Fast, safe charging for e-motorbike battery packs; 2–20 kW range, now in mass production.',
    },
    status: 'done',
  },
  {
    name: { vi: 'Bộ điều khiển động cơ (MCU)', en: 'Motor control unit (MCU)' },
    price: '$50',
    d: {
      vi: 'Bộ điều khiển chạy firmware của PSI, nên tính năng mới và bản sửa lỗi được phát hành qua cập nhật.',
      en: 'Controller with our own firmware, so features and fixes ship as updates.',
    },
    status: 'dev',
  },
  {
    name: { vi: 'Hệ thống quản lý pin (BMS)', en: 'Battery management system (BMS)' },
    price: '$30',
    d: {
      vi: 'Bảo vệ và cân bằng bộ pin; tinh chỉnh cùng bộ sạc PSI để kéo dài tuổi thọ pin.',
      en: 'Protects and balances the pack; tuned with our chargers for longer battery life.',
    },
    status: 'dev',
  },
  {
    name: { vi: 'Động cơ BLDC & từ thông dọc trục', en: 'BLDC & axial flux motor' },
    price: '$150',
    d: {
      vi: 'Động cơ BLDC gắn bánh hiện có; động cơ từ thông dọc trục đang phát triển. Dựa trên kinh nghiệm các dự án động cơ 2–200 kW.',
      en: 'BLDC hub motors now; axial flux in development. Built on 2–200 kW motor projects.',
    },
    status: 'dev',
  },
];

export const PROOF = [
  {
    v: '2–20 kW',
    d: {
      vi: 'Dải 48–96 V cho xe máy điện, xe nâng, xe ba bánh chở hàng, xe golf và robot',
      en: '48–96 V range for e-bikes, forklifts, cargo 3-wheelers, golf carts and robots',
    },
  },
  {
    v: { vi: '$60 COGS', en: '$60 COGS' },
    d: {
      vi: 'giá vốn cho mẫu 2 kW, rẻ hơn sản phẩm tương đương của Trung Quốc',
      en: 'for the 2 kW model, cheaper than Chinese equivalents',
    },
  },
  {
    v: { vi: 'Made in VN', en: 'Made in VN' },
    d: {
      vi: 'Thiết kế mạch và firmware của riêng PSI; đã bắt đầu sản xuất hàng loạt',
      en: 'Our own board design and firmware; mass manufacturing has started',
    },
  },
];

// state: done | doing | todo | none
export const ROADMAP = {
  cols: [
    { t: { vi: 'Trung áp 48–96 V', en: 'Medium voltage 48–96 V' }, s: { vi: 'Xe máy điện, robot hình người, xe nâng, xe ba bánh, xe golf', en: 'E-bike, humanoid robot, forklift, 3-wheel cargo, golf cart' } },
    { t: { vi: 'Cao áp 400 / 800 V', en: 'High voltage 400 / 800 V' }, s: { vi: 'Ô tô', en: 'Cars' } },
  ],
  rows: [
    {
      name: { vi: 'Bộ sạc', en: 'Charger' },
      cells: [
        { state: 'done', t: { vi: 'Hoàn thành · đang sản xuất hàng loạt', en: 'Done · in mass production' }, d: { vi: '2 kW giá vốn $60; các bản 4, 7, 10 và 20 kW · tự đầu tư', en: '2 kW at $60 COGS; 4, 7, 10 and 20 kW versions · self-funded' } },
        { state: 'todo', t: { vi: 'Kế hoạch · 12 tháng', en: 'To do · 12 months' }, d: { vi: 'Mục tiêu 12/2027 · $55k', en: 'Target Dec 2027 · $55k' } },
      ],
    },
    {
      name: { vi: 'ECU / bộ điều khiển động cơ', en: 'ECU / motor controller' },
      cells: [
        { state: 'doing', t: { vi: 'Đang làm · 3 tháng', en: 'In progress · 3 months' }, d: { vi: 'Mục tiêu 03/2027 · $30k', en: 'Target Mar 2027 · $30k' } },
        { state: 'todo', t: { vi: 'Kế hoạch · 12 tháng', en: 'To do · 12 months' }, d: { vi: 'Mục tiêu 12/2027 · $45k', en: 'Target Dec 2027 · $45k' } },
      ],
    },
    {
      name: { vi: 'Động cơ từ thông dọc trục', en: 'Axial flux motor' },
      cells: [
        { state: 'doing', t: { vi: 'Đang làm · 3 tháng', en: 'In progress · 3 months' }, d: { vi: 'Mục tiêu 03/2027 · $35k', en: 'Target Mar 2027 · $35k' } },
        { state: 'todo', t: { vi: 'Kế hoạch · 12 tháng', en: 'To do · 12 months' }, d: { vi: 'Mục tiêu 12/2027 · $48k', en: 'Target Dec 2027 · $48k' } },
      ],
    },
    {
      name: { vi: 'Xe', en: 'Vehicles' },
      cells: [
        { state: 'done', t: { vi: 'Hoàn thành · xe chở hàng Inox', en: 'Done · stainless-steel cargo e-bike' }, d: { vi: 'Kế hoạch 6 tháng: xe tay ga cao cấp · 06/2027 · $60k', en: 'Next, 6 months: premium e-scooter · Jun 2027 · $60k' } },
        { state: 'none', t: { vi: 'Ngoài phạm vi', en: 'Not in scope' }, d: '' },
      ],
    },
  ],
};

export const ENGINES = [
  {
    k: { vi: 'Động cơ 1 · Xe', en: 'Engine 1 · Vehicles' },
    t: { vi: 'Xe máy điện ở những phân khúc PSI dẫn đầu', en: 'Electric motorcycles where we lead' },
    d: { vi: 'Chỉ làm xe ở những phân khúc ngách PSI có thể làm chủ.', en: 'We only build in niches we can own.' },
    stats: [
      { v: '$1,500', l: { vi: 'Xe chở hàng Inox · đang bán', en: 'Stainless cargo e-bike · on sale' } },
      { v: '$3,000', l: { vi: 'Xe tay ga cao cấp 400 km · sắp ra mắt', en: 'Premium scooter, 400 km · next' } },
    ],
  },
  {
    k: { vi: 'Động cơ 2 · Linh kiện', en: 'Engine 2 · Components' },
    t: { vi: 'Linh kiện điện tử công suất cho hãng xe và thị trường thay thế', en: 'Power-electronics parts for makers and the aftermarket' },
    d: {
      vi: 'Bộ sạc, MCU, BMS và động cơ BLDC — được kiểm chứng trên xe PSI trước.',
      en: 'Charger, MCU, BMS and BLDC motor — proven on our bikes first.',
    },
    stats: [
      { v: '~$330', l: { vi: 'Giá trị trọn bộ mỗi xe', en: 'Full kit value per bike' } },
      { v: '2', l: { vi: 'Kênh: xe mới và thay thế', en: 'Channels: new bikes and replacements' } },
    ],
  },
];

export const ADVANTAGES = [
  {
    k: { vi: 'R&D tự chủ', en: 'R&D we own' },
    t: { vi: 'Phần cứng và firmware thiết kế nội bộ', en: 'Hardware and firmware designed in-house' },
    d: {
      vi: 'Tuỳ biến cho mọi hãng xe, tự phát hành cập nhật và sửa lỗi, luôn bắt kịp công nghệ mới nhất.',
      en: 'Customise for any maker, ship updates and fixes ourselves, keep pace with the latest technology.',
    },
  },
  {
    k: { vi: 'Đội ngũ đã chứng minh', en: 'Proven team' },
    t: { vi: '20 năm đưa điện tử công suất ra thị trường', en: '20 years of shipped power electronics' },
    d: {
      vi: 'Bộ sạc 2–20 kW, động cơ và ECU 2–200 kW, cùng kinh nghiệm thực chiến sản xuất hàng loạt.',
      en: 'Chargers 2–20 kW, motors and ECUs 2–200 kW, plus hands-on mass-production experience.',
    },
  },
  {
    k: { vi: 'Gọn nhẹ & linh hoạt', en: 'Light & nimble' },
    t: { vi: 'Đội ngũ nhỏ, sản xuất thuê ngoài', en: 'Small team, outsourced production' },
    d: {
      vi: 'Kỹ thuật dựa trên AI và nhà máy đối tác giúp chi phí vận hành, vốn đầu tư thấp và ra quyết định nhanh.',
      en: 'AI-driven engineering and partner factories keep burn and capex low and decisions fast.',
    },
  },
  {
    k: { vi: 'Nội địa & chi phí thấp', en: 'Local & low-cost' },
    t: { vi: 'Sản xuất tại Đông Nam Á, giá cạnh tranh', en: 'Made in Southeast Asia, priced to compete' },
    d: {
      vi: 'Chi phí khu vực, phục vụ nhanh hơn nhà cung cấp nước ngoài, phù hợp chủ trương nội địa hoá của Việt Nam.',
      en: 'Regional cost base, faster service than overseas suppliers, aligned with Vietnam’s localisation push.',
    },
  },
];

export const MARKET_SIZE = [
  {
    k: 'TAM',
    v: { vi: '~$4,6B', en: '~$4.6B' },
    d: {
      vi: '~14 triệu xe hai bánh bán ra mỗi năm ở Đông Nam Á × bộ linh kiện ~$330, khi thị trường điện hoá hoàn toàn',
      en: '~14M two-wheelers sold a year in Southeast Asia × ~$330 power-electronics kit, once the market is fully electric',
    },
  },
  {
    k: 'SAM',
    v: '~$330M',
    d: {
      vi: '~1 triệu xe hai bánh điện bán ra mỗi năm hiện nay × bộ $330, cộng linh kiện thay thế cho xe đang lưu hành',
      en: '~1M electric two-wheelers sold a year today × $330 kit, plus replacement parts for bikes already on the road',
    },
  },
  {
    k: { vi: 'SOM 2031', en: 'SOM 2031' },
    v: { vi: '$37,5M', en: '$37.5M' },
    d: {
      vi: 'Kịch bản cơ sở: 300 nghìn linh kiện ($22,5M) + 7.000 xe PSI ($15M); riêng linh kiện ~7% SAM hiện nay',
      en: 'Base case: 300k parts ($22.5M) + 7,000 PSI bikes ($15M); parts alone are ~7% of today’s SAM',
    },
  },
];

// US$ thousands, base case (PSI plan, December 2026)
export const FORECAST = [
  { y: 2027, rev: 1125, ebitda: -113 },
  { y: 2028, rev: 4575, ebitda: 406 },
  { y: 2029, rev: 12000, ebitda: 1550 },
  { y: 2030, rev: 24000, ebitda: 3560 },
  { y: 2031, rev: 37500, ebitda: 5905 },
];

export const USE_OF_FUNDS = [
  { l: { vi: 'Vốn lưu động: xe & linh kiện', en: 'Working capital: bikes & parts' }, v: 300 },
  { l: { vi: 'Doanh nghiệp & hành chính', en: 'Corporate & admin' }, v: 103 },
  { l: { vi: 'Xe tay ga cao cấp 400 km', en: 'Premium e-scooter, 400 km' }, v: 60 },
  { l: { vi: 'Bộ sạc 400/800 V', en: '400/800 V charger' }, v: 55 },
  { l: { vi: 'Động cơ từ thông dọc trục 400/800 V', en: '400/800 V axial flux motor' }, v: 48 },
  { l: { vi: 'ECU 400/800 V', en: '400/800 V ECU' }, v: 45 },
  { l: { vi: 'Động cơ từ thông dọc trục 48–96 V', en: '48–96 V axial flux motor' }, v: 35 },
  { l: { vi: 'ECU 48–96 V', en: '48–96 V ECU' }, v: 30 },
  { l: { vi: 'Phát triển thị trường', en: 'Go-to-market' }, v: 20 },
];

export const ENGINEERS = [
  {
    name: 'Mr Thuan',
    role: { vi: 'Bộ sạc & biến áp', en: 'Chargers & transformers' },
    bio: {
      vi: '20 năm trong lĩnh vực biến đổi điện năng; dẫn dắt nhóm 4 kỹ sư; đã thực hiện các dự án bộ sạc từ 2 kW đến 20 kW.',
      en: '20 years in power conversion; leads a team of 4 engineers; delivered charger projects from 2 kW to 20 kW.',
    },
  },
  {
    name: 'Mr K, PhD',
    role: { vi: 'Động cơ & ECU', en: 'Motors & ECU' },
    bio: {
      vi: '20 năm về động cơ và bộ điều khiển; dẫn dắt nhóm 4 tiến sĩ và 5 kỹ sư; đã thực hiện các dự án động cơ và ECU từ 2 kW đến 200 kW.',
      en: '20 years in motors and control units; leads a team of 4 PhDs and 5 engineers; delivered motor and ECU projects from 2 kW to 200 kW.',
    },
  },
];
