export type ProductCategory = "all" | "kitchen" | "play" | "study";

export interface ProductItem {
  id: string;
  slug?: string;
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
    slug: "/products/zc-tower",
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
  },
  {
    id: "zc-desk",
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
  },
  {
    id: "zc-shelf",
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
  },
];
