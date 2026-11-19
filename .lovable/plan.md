# خطة: ترتيب Doomsday + مراجعة "مهم للقصة" + جدولة الإصدارات الجاية

## اللي هنعمله دلوقتي (الإصدار 1.1)

### 1. ترتيب تالت: "استعداد لـ Doomsday"
- زر تالت جنب "ترتيب المتابعة" و"حسب سنة الإصدار".
- قايمة مختصرة (حوالي 22 عمل) بالترتيب، كل عمل معاه سطر قصير بالعربي "ليه مهم قبل Doomsday".
- عداد تقدم خاص بالقايمة دي ("فاضلك X عمل قبل Doomsday").
- نفس أزرار "عندي / شفته / سمعت الملخص" والتقدم نفسه، مفيش بيانات جديدة.

القايمة المقترحة:
Iron Man، Captain America The First Avenger، The Avengers، Captain America The Winter Soldier، Guardians of the Galaxy، Avengers Age of Ultron، Captain America Civil War، Doctor Strange، Thor Ragnarok، Black Panther، Avengers Infinity War، Avengers Endgame، WandaVision، Loki Season 1، Spider-Man No Way Home، Doctor Strange in the Multiverse of Madness، Black Panther Wakanda Forever، Ant-Man and the Wasp Quantumania، Loki Season 2، The Marvels، Deadpool & Wolverine، Captain America Brave New World، Thunderbolts*، Fantastic Four First Steps.

### 2. مراجعة نجمة "مهم للقصة"
هنضيف النجمة على أعمال مهمة كانت ناقصة:
- Thor، Iron Man 3، Captain America Civil War (موجود)، Ant-Man، Guardians of the Galaxy Vol 2 (ممكن تتشال لو عايز تبقى مختصرة)، Spider-Man Homecoming، Ant-Man and the Wasp (مقدمة الكوانتم لـ Endgame)، Spider-Man Far From Home، The Falcon and the Winter Soldier، What If...? Season 1، Black Panther Wakanda Forever، Ant-Man and the Wasp Quantumania، Secret Invasion، Echo (اختياري)، Agatha All Along، Daredevil Born Again Season 1.
- Avengers Doomsday و Secret Wars يفضلوا عليهم النجمة.

### 3. جدولة الأفكار في قايمة المهام
تحديث قايمة المهام بالإصدارات الجاية بالترتيب ده (المهم الأول):

- **الإصدار 1.2 - الحساب والأمان:** مراجعة تسجيل الدخول، تأكيد الإيميل قبل حفظ التقدم في الحساب، بروفايل لكل مستخدم بيوزرنيم فريد، صفحة عامة `/u/username` بدل رابط المشاركة العشوائي (بتعرض اللي خلصه بس، من غير الملاحظات والإيميل)، والمستخدم يقدر يخليها خاصة.
- **الإصدار 1.3 - صفحات الموقع:** من نحن، عني (صاحب الموقع)، الدعم والتواصل، سياسة الخصوصية، شروط الاستخدام.
- **الإصدار 1.4 - معلومات الأعمال:** القصة والكاست والمدة والتقييمات من مصدر مفتوح زي TMDB (محتاج مفتاح منك)، مع ذكر المصدر.
- **الإصدار 2.0 - المجتمع:** رانك لكل عمل من تقييمات الناس، تصويت "يستحق المشاهدة ولا الملخص كفاية؟" من اللي خلصوه بس، التعليقات والآراء مع البلاغ والحذف.
- **الإصدار 2.1 - الصحاب:** متابعة الصحاب ومقارنة التقدم.
- **الإصدار 2.2 - ترشيحات الملخصات:** الناس ترشح فيديوهات ملخصات (روابط يوتيوب رسمية بس) مع تصويت ومراجعة.
- **من marvelwatchlist.com:** نشوف أفكاره ونختار منها بستايلنا (زي قوايم مختصرة لأبطال معينين ووقت المشاهدة الكلي) في الإصدار 1.3.

## تفاصيل تقنية
- `catalog.ts`: إضافة `DOOMSDAY: {id, why}[]` بالـ IDs الحالية، وتوسيع `ESSENTIAL`؛ الـ IDs وشكل التقدم من غير تغيير.
- `index.tsx`: `order` يبقى `"story" | "release" | "doomsday"`.
- اختبارات: كل عنوان في قايمة Doomsday موجود في الكتالوج، وعدد الأعمال المهمة المتوقع.
- تحديث `roadmap.md` بالإصدارات.
