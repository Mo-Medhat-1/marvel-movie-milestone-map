# Marvel Tracker

قائمة متابعة لأعمال عالم مارفل السينمائي بالترتيب الصحيح — علّم على اللي شفته أو سمعت ملخصه، وتابع تقدمك على كل أجهزتك.

A fan-made checklist for following the Marvel Cinematic Universe in the right order and tracking your progress across devices.

> **تنبيه / Disclaimer:** مشروع معجبين غير رسمي. الموقع لا يعرض ولا يوفّر أي محتوى للمشاهدة أو التحميل. كل الأسماء والعلامات ملك أصحابها.
> Unofficial fan project. No streaming or download content is provided. All names and trademarks belong to their owners.

## المميزات / Features
- ترتيب القصة وترتيب النزول، مع علامة "مهم للقصة".
- علامات: عندي، شفته، سمعت الملخص (يتحسب كأنه اتشاف).
- تقييم بالنجوم وملاحظات شخصية لكل عمل.
- إحصائيات وشارات إنجاز ورابط مشاركة للقراءة فقط.
- تسجيل دخول بالإيميل أو جوجل ومزامنة التقدم.
- وضع فاتح وداكن، ويشتغل على الموبايل وقابل للتثبيت.

## التقنيات / Stack
React 19 · TanStack Start · Tailwind CSS v4 · Firebase (Auth + Firestore)

## التشغيل محلياً / Local development
```sh
bun install   # or npm install
bun run dev   # or npm run dev
bunx vitest run
```

## إعداد Firebase / Firebase setup
1. **Authentication → Sign-in method:** فعّل Email/Password و Google.
2. **Authentication → Settings → Authorized domains:** أضف دومين الموقع المنشور.
3. **Firestore rules:** انسخ محتوى [`firestore.rules`](./firestore.rules).
4. إعدادات الويب العامة موجودة في `src/lib/firebase.ts` (مفاتيح Firebase للويب عامة بطبيعتها، والحماية من قواعد Firestore).

### مشكلة تسجيل جوجل / Google sign-in issue
لو نافذة جوجل ظهر فيها `ERR_NAME_NOT_RESOLVED` فالمشكلة في اتصال الجهاز أو الشبكة وليست في الموقع: جرّب شبكة تانية أو سجّل بالإيميل.

## هيكل البيانات / Data shape
`users/{uid}.progress = { d, w, r, n, s, m }` — متوافق مع نسخة HTML القديمة.

## المساهمة / Contributing
افتح Issue أو Pull Request. حافظ على أرقام العناصر في `src/lib/catalog.ts` كما هي عشان التقدم المحفوظ ما يضيعش.
