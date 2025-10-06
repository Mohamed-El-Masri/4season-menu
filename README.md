# ☕ 4 Seasons Cafe - تطبيق ويب احترافي

<div align="center">

![4 Seasons Cafe](https://img.shields.io/badge/4%20Seasons-Cafe%20%26%20PlayStation-8B4513?style=for-the-badge&logo=coffee&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**تطبيق ويب عصري ومتجاوب بالكامل لكافيه الفصول الأربعة**

[المميزات](#-المميزات) • [التقنيات](#️-التقنيات-المستخدمة) • [التشغيل](#-كيفية-التشغيل) • [التجاوب](#-التجاوب)

</div>

---

## 🌟 المميزات

### 🎨 **تصميم احترافي ومودرن**
- واجهة مستخدم عصرية مع انيميشنز سلسة
- نظام ألوان مستوحى من القهوة والدفء
- تدرجات لونية جميلة وتأثيرات بصرية متقدمة
- أيقونات احترافية من Lucide React

### 📱 **تجاوب كامل 100%**
- يعمل بشكل مثالي على جميع الأجهزة
- سلايدر احترافي للتصنيفات في الموبايل
- تحسينات خاصة للمس والتفاعل
- دعم Safe Area للـ iPhone

### 🌐 **دعم اللغة العربية**
- التطبيق مصمم بالكامل باللغة العربية
- دعم RTL كامل
- خط Cairo الاحترافي للعربية
- محاذاة صحيحة وجميلة

### 🚀 **أداء عالي**
- بناء سريع باستخدام Vite
- Lazy Loading للصور
- تحسينات GPU
- أكواد نظيفة ومحسّنة

### ✨ **ميزات متقدمة**
- نظام التوفر لكل منتج
- تصنيفات منظمة مع أيقونات مميزة
- دعم الصور أو الأيقونات لكل منتج
- انيميشنز Framer Motion متقدمة
- تأثيرات Hover وTransition سلسة

---

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 18** - مكتبة JavaScript للواجهات
- **TypeScript** - لغة برمجة مكتوبة
- **Vite** - أداة بناء سريعة جداً
- **Framer Motion** - مكتبة انيميشنز متقدمة
- **Lucide React** - أيقونات احترافية SVG
- **CSS Modules** - تنسيق معزول ومنظم

### التصميم
- **Google Fonts (Cairo)** - خط عربي احترافي
- **CSS Variables** - متغيرات قابلة للتخصيص
- **CSS Grid & Flexbox** - تخطيط متقدم
- **Media Queries** - تجاوب متقدم

### الأدوات
- **ESLint** - فحص جودة الكود
- **npm** - إدارة الحزم

---

## 📋 التصنيفات المتاحة



1. **☕ القهوة** - تشكيلة متنوعة من القهوة العربية والعالمية      // Remove tseslint.configs.recommended and replace with this

2. **🍵 المشروبات الساخنة** - الشاي والأعشاب والمشروبات الدافئة      tseslint.configs.recommendedTypeChecked,

3. **🥤 المشروبات الباردة** - العصائر والمشروبات الغازية والمياه      // Alternatively, use this for stricter rules

4. **🍦 ميلك شيك** - تشكيلة متنوعة من الميلك شيك بنكهات مختلفة      tseslint.configs.strictTypeChecked,

5. **🍇 السموزي** - عصائر طبيعية ومنعشة      // Optionally, add this for stylistic rules

6. **🍹 الكوكتيلات** - مشروبات مخلوطة ومميزة      tseslint.configs.stylisticTypeChecked,

7. **🍰 الحلويات والمأكولات** - كيك وحلويات ووجبات خفيفة

8. **💨 الشيشة** - خدمات الشيشة بنكهات متنوعة      // Other configs...

9. **🎮 البلايستيشن** - ألعاب إلكترونية وترفيه    ],

    languageOptions: {

## 🚀 كيفية التشغيل      parserOptions: {

        project: ['./tsconfig.node.json', './tsconfig.app.json'],

### المتطلبات الأساسية        tsconfigRootDir: import.meta.dirname,

- Node.js (الإصدار 16 أو أحدث)      },

- npm أو yarn      // other options...

    },

### خطوات التثبيت والتشغيل  },

])

1. **استنساخ المشروع**```

   ```bash

   git clone [repository-url]You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

   cd 4seasons-cafe

   ``````js

// eslint.config.js

2. **تثبيت الحزم المطلوبة**import reactX from 'eslint-plugin-react-x'

   ```bashimport reactDom from 'eslint-plugin-react-dom'

   npm install

   ```export default defineConfig([

  globalIgnores(['dist']),

3. **تشغيل الخادم التطويري**  {

   ```bash    files: ['**/*.{ts,tsx}'],

   npm run dev    extends: [

   ```      // Other configs...

      // Enable lint rules for React

4. **فتح التطبيق في المتصفح**      reactX.configs['recommended-typescript'],

   ```      // Enable lint rules for React DOM

   http://localhost:5173      reactDom.configs.recommended,

   ```    ],

    languageOptions: {

## 📁 هيكل المشروع      parserOptions: {

        project: ['./tsconfig.node.json', './tsconfig.app.json'],

```        tsconfigRootDir: import.meta.dirname,

src/      },

├── components/          # المكونات الرئيسية      // other options...

│   ├── Header/         # رأس الصفحة    },

│   ├── Menu/           # قائمة الطعام الرئيسية  },

│   ├── CategoryCard/   # بطاقات التصنيفات])

│   ├── MenuItem/       # عناصر القائمة```

│   ├── Footer/         # تذييل الصفحة
│   ├── LoadingSpinner/ # أيقونة التحميل
│   └── Icon.tsx        # مكون الأيقونات
├── data/               # البيانات
│   └── menu.json       # قائمة المنتجات والأسعار
├── types/              # تعريف الأنواع
│   └── menu.ts         # أنواع TypeScript
└── index.css           # الأنماط العامة
```

## 🎨 التصميم والألوان

### لوحة الألوان
- **اللون الأساسي**: `#8B4513` (بني القهوة)
- **اللون الثانوي**: `#D2691E` (برتقالي دافئ)
- **لون التمييز**: `#F4A460` (بيج فاتح)
- **الخلفية**: `#FFF8F0` (كريمي فاتح)
- **النصوص**: `#2C1810` (بني داكن)

### الخطوط
- **الخط الأساسي**: Cairo (خط عربي حديث)
- **دعم RTL**: كامل مع توجيه من اليمين إلى اليسار

## 📱 التجاوب

التطبيق مصمم ليكون متجاوباً بالكامل:
- **موبايل**: أقل من 768px
- **تابلت**: 768px - 1024px  
- **ديسكتوب**: أكبر من 1024px

## 🔧 الأوامر المتاحة

- `npm run dev` - تشغيل الخادم التطويري
- `npm run build` - بناء التطبيق للإنتاج
- `npm run preview` - معاينة الإصدار النهائي
- `npm run lint` - فحص الكود

## 📝 ملاحظات التطوير

### إضافة منتج جديد
لإضافة منتج جديد، قم بتعديل ملف `src/data/menu.json` وأضف العنصر الجديد في التصنيف المناسب:

```json
{
  "id": "new-item",
  "name": "اسم المنتج",
  "price": 50,
  "available": true,
  "description": "وصف المنتج"
}
```

### إضافة تصنيف جديد
لإضافة تصنيف جديد، أضفه في `menu.json` وتأكد من إضافة الأيقونة المناسبة في `Icon.tsx`.

## 🚀 نشر التطبيق

لبناء التطبيق للإنتاج:

```bash
npm run build
```

سيتم إنشاء ملفات الإنتاج في مجلد `dist/`.

## 🎯 الميزات المستقبلية

- [ ] نظام طلبات
- [ ] تتبع المخزون
- [ ] واجهة إدارية
- [ ] نظام دفع
- [ ] تطبيق موبايل
- [ ] نظام ولاء العملاء

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT.

---

**تم تطوير هذا التطبيق خصيصاً لكافيه الفصول الأربعة** ☕✨