export type ProductCategory = "all" | "kitchen" | "play" | "study";

export interface ProductStage {
  badge: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
}

export interface ProductSpecCard {
  label: string;
  value: string;
  unit?: string;
  detail: string;
}

export interface ProductDetailContent {
  heroTagline: string;
  heroBeatTitle: string;
  heroBeatHighlight: string;
  heroBeatSubtitle: string;
  manifesto: string;
  manifestoHighlights: string[];
  stages: ProductStage[];
  specs: ProductSpecCard[];
  finishes: {
    id: string;
    name: string;
    label: string;
    swatch: string;
    glow: string;
    filter: string;
    price: string;
  }[];
}

export interface ProductItem {
  id: string;
  slug: string;
  route: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "all">;
  categoryLabel: string;
  ageRange: string;
  price: string;
  badge?: string;
  image: string;
  description: string;
  highlights: string[];
  dimensions: string;
  material: string;
  detailContent?: ProductDetailContent;
}

export const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "Tất cả sản phẩm" },
  { id: "kitchen", label: "Bếp & Ăn dặm" },
  { id: "play", label: "Vận động thô" },
  { id: "study", label: "Học tập & Lưu trữ" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "zc-tower",
    slug: "zc-tower",
    route: "/products/zc-tower",
    name: "Z&C Tower 4-in-1",
    subtitle: "Tháp phụ bếp · Bàn học · Ghế ăn dặm · Cầu trượt",
    category: "kitchen",
    categoryLabel: "Bếp & Ăn dặm",
    ageRange: "1 – 6 tuổi",
    price: "2.890.000₫",
    badge: "Flagship · Bán chạy nhất",
    image: "/images/tower-hero.jpg",
    description:
      "Thiết kế 4-trong-1 biểu tượng của Z&C Studio. Chuyển đổi không cần dụng cụ chỉ trong 10 giây, chịu tải 70kg với chốt khóa an toàn 2 lớp.",
    highlights: [
      "4 chế độ biến hình linh hoạt",
      "Gỗ Bạch Dương Birch Plywood 18mm chuẩn E0",
      "Chân đế chữ A Anti-Tip chịu tải 70kg",
    ],
    dimensions: "42 × 44 × 90 cm",
    material: "Gỗ Bạch Dương tự nhiên · Sơn gốc nước EN71",
  },
  {
    id: "zc-pikler",
    slug: "zc-pikler",
    route: "/products/zc-pikler",
    name: "Z&C Pikler Triangle",
    subtitle: "Thang leo vận động & ván trượt 2 mặt gấp gọn",
    category: "play",
    categoryLabel: "Vận động thô",
    ageRange: "1 – 5 tuổi",
    price: "2.490.000₫",
    badge: "Mới ra mắt",
    image: "/images/pikler-triangle.jpg",
    description:
      "Bộ thang leo Montessori giúp bé rèn luyện thăng bằng, sức mạnh tay chân và sự tự tin ngay trong phòng khách. Gấp phẳng gọn gàng sau khi chơi.",
    highlights: [
      "Ván 2 mặt: mặt trượt mịn & mặt leo núi",
      "Gấp gọn chỉ dày 18cm dễ cất sau cánh cửa",
      "Thanh gỗ tròn đường kính chuẩn tay cầm trẻ nhỏ",
    ],
    dimensions: "82 × 65 × 72 cm",
    material: "Gỗ Bạch Dương & thanh tròn gỗ Dẻ Gai",
    detailContent: {
      heroTagline: "Chuẩn vận động Emmi Pikler · Bé từ 1 – 5 tuổi",
      heroBeatTitle: "Khu vận động tại nhà.",
      heroBeatHighlight: "Gấp gọn chỉ trong 5 giây.",
      heroBeatSubtitle:
        "Giúp bé giải phóng năng lượng tự nhiên, phát triển vận động thô và khả năng làm chủ cơ thể mỗi ngày mà không cần màn hình.",
      manifesto:
        "Vận động tự do là nền tảng của một tuổi thơ khỏe mạnh và tự tin. Z&C Pikler tôn trọng nhịp phát triển riêng của bé — từ bước bám đứng đầu tiên đến những cú chinh phục đầy tự hào.",
      manifestoHighlights: ["vận", "động", "khỏe", "mạnh", "tự", "tin", "chinh", "phục"],
      stages: [
        {
          badge: "Thiết kế 01 · Thanh leo chuẩn tay cầm",
          title: "Thanh tròn gỗ Dẻ Gai đường kính 28mm",
          description:
            "Khoảng cách giữa các bậc được tính toán chuẩn xác theo sải tay chân trẻ 1–5 tuổi, giúp bé bám chắc tự nhiên và rèn lực cầm nắm vững vàng.",
          metric: "28 mm",
          metricLabel: "Đường kính chuẩn bàn tay bé",
        },
        {
          badge: "Thiết kế 02 · Ván 2 mặt đa năng",
          title: "Một mặt trượt mượt, một mặt leo núi",
          description:
            "Gắn ván ở độ cao thấp cho bé 1 tuổi tập bò dốc, nâng cao dần thành cầu trượt mượt hoặc lật ngược thành đường leo bám thử thách cho bé lớn.",
          metric: "2 trong 1",
          metricLabel: "Trượt mịn & Leo núi",
        },
        {
          badge: "Thiết kế 03 · Gấp phẳng thông minh",
          title: "Thu gọn dày 18cm sau khi chơi",
          description:
            "Núm vặn khóa an toàn cho phép ba mẹ gấp phẳng thang leo chỉ trong 5 giây và cất gọn sau cánh cửa hoặc gầm giường.",
          metric: "18 cm",
          metricLabel: "Độ dày khi gấp gọn",
        },
      ],
      specs: [
        {
          label: "Tải trọng kiểm định",
          value: "65",
          unit: "kg",
          detail: "Kết cấu tam giác cân phân tán lực đều, hai anh em cùng chơi vẫn vững chãi.",
        },
        {
          label: "Chuẩn an toàn",
          value: "EN71",
          detail: "Sơn dầu sáp gốc nước 0% Formaldehyde, không mùi, bo tròn toàn bộ cạnh ván.",
        },
        {
          label: "Góc mở cố định",
          value: "Khóa thép",
          detail: "Khớp xoay có chốt khóa chống kẹp tay, không tự sập khi bé đang leo trèo.",
        },
        {
          label: "Trọng lượng bộ",
          value: "11.2 kg",
          detail: "Đầm chắc trên sàn gỗ lẫn thảm xốp, hạn chế tối đa trượt dịch khi bé nhún.",
        },
      ],
      finishes: [
        {
          id: "natural-birch",
          name: "Natural Birch",
          label: "Gỗ Bạch Dương Tự Nhiên",
          swatch: "#E5CFAF",
          glow: "rgba(229, 207, 175, 0.55)",
          filter: "brightness(1) saturate(1)",
          price: "2.490.000₫",
        },
        {
          id: "warm-white",
          name: "Warm Ivory",
          label: "Trắng Kem Scandinavian",
          swatch: "#F3EFE8",
          glow: "rgba(231, 224, 212, 0.65)",
          filter: "brightness(1.07) saturate(0.45) contrast(0.97)",
          price: "2.690.000₫",
        },
        {
          id: "honey-oak",
          name: "Honey Oak",
          label: "Gỗ Sồi Mật Ong",
          swatch: "#C6945E",
          glow: "rgba(198, 148, 94, 0.35)",
          filter: "brightness(0.95) sepia(0.24) saturate(1.22)",
          price: "2.790.000₫",
        },
      ],
    },
  },
  {
    id: "zc-desk",
    slug: "zc-desk",
    route: "/products/zc-desk",
    name: "Z&C Growing Desk Set",
    subtitle: "Bộ bàn ghế Montessori tăng chỉnh 3 nấc chiều cao",
    category: "study",
    categoryLabel: "Học tập & Lưu trữ",
    ageRange: "1.5 – 7 tuổi",
    price: "1.950.000₫",
    image: "/images/montessori-desk.jpg",
    description:
      "Góc sáng tạo công thái học lớn lên cùng vóc dáng của bé. Mặt bàn bo tròn 360° chống va đập, đi kèm rãnh để bút và hộp cất giấy vẽ gọn gàng.",
    highlights: [
      "3 nấc chiều cao linh hoạt theo từng giai đoạn",
      "Ghế tựa lưng công thái học bảo vệ cột sống",
      "Bề mặt phủ dầu sáp lau sạch dễ dàng vết bút màu",
    ],
    dimensions: "68 × 48 × 52 cm",
    material: "Gỗ Bạch Dương 18mm bo tròn toàn diện",
    detailContent: {
      heroTagline: "Thiết kế công thái học · Bé từ 1.5 – 7 tuổi",
      heroBeatTitle: "Một góc bàn nhỏ.",
      heroBeatHighlight: "Nuôi dưỡng tập trung sâu.",
      heroBeatSubtitle:
        "3 nấc chiều cao thông minh giúp bàn ghế luôn vừa vặn với tư thế ngồi chuẩn của bé từ tuổi tập vẽ đến khi vào lớp Một.",
      manifesto:
        "Khi bé có một góc bàn vừa đúng tầm vóc, sự tập trung sẽ đến thật tự nhiên. Z&C Growing Desk tạo nên không gian yên tĩnh để bé vẽ tranh, đọc sách và nuôi dưỡng trí tò mò mỗi ngày.",
      manifestoHighlights: ["vừa", "tầm", "vóc", "tập", "trung", "tự", "nhiên", "trí", "tò", "mò"],
      stages: [
        {
          badge: "Thiết kế 01 · 3 Nấc chiều cao",
          title: "Lớn lên cùng chiều cao của bé",
          description:
            "Điều chỉnh mặt bàn và mặt ghế theo 3 mốc phát triển (1.5–3 tuổi, 3–5 tuổi, 5–7 tuổi) chỉ bằng vài thao tác tháo lắp ốc âm gọn gàng.",
          metric: "3 nấc",
          metricLabel: "Đồng hành hơn 5 năm",
        },
        {
          badge: "Thiết kế 02 · Tư thế công thái học",
          title: "Ghế tựa cong nâng đỡ cột sống",
          description:
            "Độ nghiêng tựa lưng 98° và chiều sâu mặt ghế chuẩn giúp bàn chân bé chạm phẳng sàn nhà — bí quyết giữ lưng thẳng tự nhiên không gù mỏi.",
          metric: "98°",
          metricLabel: "Góc tựa lưng chuẩn",
        },
        {
          badge: "Thiết kế 03 · Mặt bàn dễ vệ sinh",
          title: "Thoải mái vẽ màu, lau sạch trong một nốt nhạc",
          description:
            "Bề mặt gỗ Bạch Dương phủ lớp dầu sáp hữu cơ chống bám mực và nước màu, chỉ cần khăn ẩm là sạch bóng như mới.",
          metric: "360°",
          metricLabel: "Bo tròn mọi góc cạnh",
        },
      ],
      specs: [
        {
          label: "Tải trọng ghế & bàn",
          value: "60",
          unit: "kg",
          detail: "Ba mẹ có thể ngồi cạnh hướng dẫn bé đọc sách hay tô màu mà không lo cong vênh.",
        },
        {
          label: "Kích thước mặt bàn",
          value: "68×48",
          unit: "cm",
          detail: "Rộng rãi đặt khổ giấy A3, hộp bút màu và sách tranh mà vẫn gọn phòng ngủ.",
        },
        {
          label: "Hoàn thiện an toàn",
          value: "EN71",
          detail: "Ốc vít bắt âm giấu hoàn toàn bên trong gỗ, không lộ đầu nhọn gây trầy xước.",
        },
        {
          label: "Lắp ráp dễ dàng",
          value: "10 phút",
          detail: "Kèm sẵn lục giác và hướng dẫn minh họa trực quan, ai cũng tự lắp được.",
        },
      ],
      finishes: [
        {
          id: "natural-birch",
          name: "Natural Birch",
          label: "Gỗ Bạch Dương Tự Nhiên",
          swatch: "#E5CFAF",
          glow: "rgba(229, 207, 175, 0.55)",
          filter: "brightness(1) saturate(1)",
          price: "1.950.000₫",
        },
        {
          id: "warm-white",
          name: "Warm Ivory",
          label: "Trắng Kem Scandinavian",
          swatch: "#F3EFE8",
          glow: "rgba(231, 224, 212, 0.65)",
          filter: "brightness(1.07) saturate(0.45) contrast(0.97)",
          price: "2.150.000₫",
        },
        {
          id: "honey-oak",
          name: "Honey Oak",
          label: "Gỗ Sồi Mật Ong",
          swatch: "#C6945E",
          glow: "rgba(198, 148, 94, 0.35)",
          filter: "brightness(0.95) sepia(0.24) saturate(1.22)",
          price: "2.250.000₫",
        },
      ],
    },
  },
  {
    id: "zc-shelf",
    slug: "zc-shelf",
    route: "/products/zc-shelf",
    name: "Z&C Montessori Shelf",
    subtitle: "Kệ sách trưng bày mặt bìa & giá đồ chơi tầm mắt bé",
    category: "study",
    categoryLabel: "Học tập & Lưu trữ",
    ageRange: "1 – 8 tuổi",
    price: "1.690.000₫",
    image: "/images/montessori-shelf.jpg",
    description:
      "Thiết kế mở thấp chuẩn Montessori giúp bé nhìn thấy trọn vẹn bìa sách và tự giác cất gọn đồ chơi sau mỗi lần sử dụng mà không cần ba mẹ nhắc.",
    highlights: [
      "Ngăn sách trưng bày mặt bìa kích thích thói quen đọc",
      "Chiều cao 68cm vừa tầm với của bé từ 1 tuổi",
      "Chân đế nặng tâm thấp, bo góc an toàn tuyệt đối",
    ],
    dimensions: "90 × 32 × 68 cm",
    material: "Gỗ Bạch Dương tự nhiên chuẩn E0",
    detailContent: {
      heroTagline: "Rèn thói quen ngăn nắp tự giác · Bé từ 1 – 8 tuổi",
      heroBeatTitle: "Mọi cuốn sách đều mời gọi.",
      heroBeatHighlight: "Mọi món đồ đều có chỗ về.",
      heroBeatSubtitle:
        "Chiều cao 68cm chuẩn tầm mắt giúp bé tự chọn sách, tự cất đồ chơi và xây dựng tư duy ngăn nắp từ những năm đầu đời.",
      manifesto:
        "Một căn phòng gọn gàng nuôi dưỡng tâm trí ngăn nắp. Z&C Montessori Shelf đặt thế giới sách tranh và giáo cụ ngay đúng tầm với để bé yêu việc đọc và tự giác thu dọn mỗi tối.",
      manifestoHighlights: ["gọn", "gàng", "ngăn", "nắp", "tầm", "với", "tự", "giác"],
      stages: [
        {
          badge: "Thiết kế 01 · Kệ trưng bày mặt bìa",
          title: "Nhìn thấy bìa sách là muốn lật xem ngay",
          description:
            "Trẻ nhỏ bị thu hút bởi hình ảnh hơn là gáy sách. Ngăn trên trưng bày 12–18 cuốn sách mặt bìa giúp bé hào hứng tự lấy sách đọc mỗi ngày.",
          metric: "18 cuốn",
          metricLabel: "Trưng bày mặt bìa rõ nét",
        },
        {
          badge: "Thiết kế 02 · 3 Khoang giáo cụ mở",
          title: "Phân vùng trực quan chuẩn Montessori",
          description:
            "Ba khoang dưới rộng rãi vừa vặn các khay gỗ giáo cụ, hộp xếp hình và giỏ mây, giúp bé dễ nhớ vị trí từng món đồ sau khi chơi xong.",
          metric: "68 cm",
          metricLabel: "Chiều cao vừa tầm với bé",
        },
        {
          badge: "Thiết kế 03 · Trọng tâm thấp vững chắc",
          title: "Chống nghiêng đổ khi bé vịn đứng",
          description:
            "Chiều sâu đáy 32cm kết hợp ván gỗ Bạch Dương dày 18mm tạo trọng tâm thấp vững chãi, an toàn cả với các bé 1 tuổi đang tập vịn đi.",
          metric: "18 mm",
          metricLabel: "Ván Bạch Dương nguyên bản",
        },
      ],
      specs: [
        {
          label: "Kích thước tổng thể",
          value: "90×68",
          unit: "cm",
          detail: "Chiều ngang 90cm, sâu 32cm, cao 68cm — gọn gàng sát tường phòng khách hay phòng ngủ.",
        },
        {
          label: "Tải trọng mỗi tầng",
          value: "25",
          unit: "kg",
          detail: "Chịu lực tốt ngay cả khi xếp đầy sách bìa cứng và bộ đồ chơi gỗ tự nhiên.",
        },
        {
          label: "An toàn tuyệt đối",
          value: "Bo R12",
          detail: "Toàn bộ cạnh và góc ngoài bo cong bán kính lớn R12, chà nhám mịn không dằm gỗ.",
        },
        {
          label: "Vật liệu xanh",
          value: "Chuẩn E0",
          detail: "Không phát thải Formaldehyde, giữ trọn mùi hương nhẹ tự nhiên của gỗ Bạch Dương.",
        },
      ],
      finishes: [
        {
          id: "natural-birch",
          name: "Natural Birch",
          label: "Gỗ Bạch Dương Tự Nhiên",
          swatch: "#E5CFAF",
          glow: "rgba(229, 207, 175, 0.55)",
          filter: "brightness(1) saturate(1)",
          price: "1.690.000₫",
        },
        {
          id: "warm-white",
          name: "Warm Ivory",
          label: "Trắng Kem Scandinavian",
          swatch: "#F3EFE8",
          glow: "rgba(231, 224, 212, 0.65)",
          filter: "brightness(1.07) saturate(0.45) contrast(0.97)",
          price: "1.850.000₫",
        },
        {
          id: "honey-oak",
          name: "Honey Oak",
          label: "Gỗ Sồi Mật Ong",
          swatch: "#C6945E",
          glow: "rgba(198, 148, 94, 0.35)",
          filter: "brightness(0.95) sepia(0.24) saturate(1.22)",
          price: "1.950.000₫",
        },
      ],
    },
  },
];
