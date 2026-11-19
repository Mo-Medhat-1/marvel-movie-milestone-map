# خطة: Doomsday + مراجعة "مهم للقصة" + جدولة الإصدارات (نسخة معدّلة)

## 0. جرد الكتالوج قبل التنفيذ
- كل عناوين جدول Doomsday موجودة بالفعل في الكتالوج (اسم "Fantastic Four First Steps" من غير "The").
- **ناقص من الكتالوج:** Wonder Man (8 حلقات)، Daredevil Born Again Season 2، The Punisher One Last Kill، What If...? Season 3.
- الأعمال الناقصة تتضاف **في آخر الكتالوج بـ IDs جديدة**، وتظهر في المرحلة السادسة عن طريق ربط عرض بس. ممنوع تغيير أي ID قديم أو شكل التقدم أو مفتاح الحفظ على الجهاز.
- VisionQuest: عدد الحلقات الافتراضي يبقى 8 بدل 6. التقدم المحفوظ مش بيتأثر، واللي غيّر العدد بنفسه يفضل رقمه.

## 1. ترتيب تالت: "استعداد لـ Doomsday"
- زر تالت جنب "ترتيب المتابعة" و"حسب سنة الإصدار"، بنفس الأزرار والتقدم.
- 3 مسارات بعدادات منفصلة (الموسم = عمل واحد):
  - **المختصر** (مهم جدًا) = 17 عمل.
  - **الموصى به** = 23.
  - **الكامل** = 32.
- كل عمل معاه سطر عربي قصير من غير حرق "ليه مهم".
- مهم جدًا: Captain America The First Avenger، The Avengers، Infinity War، Endgame، Loki S1، Shang-Chi، No Way Home، Multiverse of Madness، Wakanda Forever، Loki S2، X-Men، X2، Deadpool & Wolverine، Brave New World، Thunderbolts*، Fantastic Four First Steps، VisionQuest.
- موصى به: WandaVision، Falcon and the Winter Soldier، Thor Love and Thunder، The Marvels، Days of Future Past، Spider-Man Brand New Day.
- اختياري: Iron Man، Winter Soldier، Guardians، Age of Ultron، Civil War، Doctor Strange، Ragnarok، Black Panther، Quantumania.
- Brand New Day هيكون "موصى به" لحد ما تقرر غير كده.

## 2. مراجعة نجمة "مهم للقصة"
- المعيار: لو شلت العمل، فيه قصة بعده مش هتتفهم. النجمة مستقلة عن تصنيف Doomsday.
- تتضاف: Thor، Iron Man 3، Ant-Man، Guardians Vol 2، Spider-Man Homecoming، Ant-Man and the Wasp، Far From Home، Falcon and the Winter Soldier، Wakanda Forever، Agatha All Along، Daredevil Born Again S1.
- من غير نجمة: Quantumania، Secret Invasion، Echo، What If...? S1.

## 3. الإصدارات الجاية (في قايمة المهام)
- **1.1 (دلوقتي):** اللي فوق.
- **1.2 الحساب والأمان:** سياسة الخصوصية والشروط، والتقدم يشتغل من غير حساب وينتقل عند أول دخول (موجود بالفعل، هيتراجع). تأكيد الإيميل قبل الحفظ في الحساب. يوزرنيم فريد مش حساس لحالة الحروف، فيه أسماء محجوزة. صفحة `/u/username` خاصة لحد ما المستخدم يفعّلها، وبتعرض اللي خلصه بس. حذف الحساب. والحماية تكون في قواعد Firebase نفسها، مش في الواجهة بس.
- **1.3 صفحات وتجربة:** من نحن، عني، الدعم، الأسئلة الشائعة، شاشة بداية، فلتر العوالم (Marvel Studios / Netflix / Sony / Fox / Legacy)، ملاحظات مشاهدة زي مشاهد ما بعد التترات.
- **1.4 معلومات الأعمال من TMDB:** القصة والكاست والمدة والتقييم والتريلر. المفتاح بيفضل سري على السيرفر مع حفظ مؤقت. نص نسب المصدر الرسمي. بعدها: الساعات المتبقية ومخطط مشاهدة أسبوعي. مواعيد العرض الجاية تتحط بعد ما تتأكد من مصدر رسمي.
- **2.0 المجتمع على مراحل:** تقييمات، بعدها تصويت "يستحق ولا الملخص كفاية؟" لمن شافه بس، بعدها تعليقات تظهر لمن شافه بس، والبلاغات، وأدوات الإشراف، وحد أقصى للنشاط.
- **2.1 الصحاب. 2.2 ترشيحات الملخصات** (يوتيوب رسمي بس). **بعد كده:** رحلات الشخصيات والقوايم الخاصة.
- من marvelwatchlist.com: هناخد أفكار وتجربة استخدام بس، من غير ما ننسخ قوايمهم أو تقييماتهم.

## تفاصيل تقنية
- الباك إند يفضل Firebase (Firestore rules بدل RLS، وTanStack server function بدل Edge Function لـ TMDB).
- `catalog-data.ts`: قايمة `ADDED` بعد `RAW`، وكل عنصر فيها ليه `sectionKey` للعرض. الـ IDs تكمل من بعد آخر ID.
- `catalog.ts`: `DOOMSDAY: {id:number, priority, why}[]` (ترتيب المصفوفة = الترتيب)، و`ESSENTIAL` الموسّعة.
- `index.tsx`: `"story" | "release" | "doomsday"` واختيار المسار.
- اختبارات: كل IDs في Doomsday موجودة ومش مكررة؛ والعداد 17/23/32؛ وكل `why` مش فاضي؛ والـ IDs القديمة ثابتة (أول وآخر عنوان قديم وعدد الأعمال القديمة)؛ وتغيير الترتيب مش بيغيّر التقدم؛ وقايمة النجمة متطابقة مع القايمة المتفق عليها.
- تحديث `roadmap.md`.
