/*
 * تنظیمات اختصاصی هر دیتاست.
 * هنگام استفاده از این قالب، فقط همین فایل را برای نام، توضیحات،
 * مخزن، مسیر API و ظاهر پروژه تنظیم کنید.
 */
window.DATASET_CONFIG = {
  id: "solar-hijri-calendar",
  title: "تقویم هجری شمسی",
  description: "یک API عمومی و رایگان برای نام ماه‌ها، روزهای هفته و فصل‌های تقویم هجری شمسی به دری، پشتو و انگلیسی، همراه با تعداد روزها و تطبیق تقریبی با تقویم میلادی",
  repository: "https://github.com/Dari-Community/dataset-solar-hijri-calendar",
  publicBaseUrl: "https://dari-community.github.io",
  manifestUrl: "./api/manifest.json",
  dataUrl: "./api/solar-hijri-calendar",
  recordsKey: "entries",
  pageSize: 12,
  locale: "fa",
  direction: "rtl",
  theme: {
    background: "#eef4ee",
    surface: "#ffffff",
    ink: "#17241c",
    muted: "#5f7366",
    accent: "#1f7a4d",
    accentSoft: "#dff0e5",
    line: "#d3e0d6",
    code: "#17241c"
  },
  fields: {
    id: { label: "شناسه", visible: true },
    type: { label: "نوع", visible: true },
    order: { label: "ترتیب", visible: true },
    name: { label: "نام", visible: true },
    iranName: { label: "معادل در ایران", visible: true },
    days: { label: "تعداد روز", visible: true },
    leapYearDays: { label: "روز در سال کبیسه", visible: true },
    gregorianStart: { label: "آغاز میلادی (تقریبی)", visible: true },
    season: { label: "فصل", visible: true }
  }
};
