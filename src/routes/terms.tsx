import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "شروط الاستخدام | Marvel Tracker" },
      { name: "description", content: "شروط استخدام Marvel Tracker، موقع معجبين غير رسمي لمتابعة الترتيب." },
      { property: "og:title", content: "شروط الاستخدام | Marvel Tracker" },
      { property: "og:description", content: "قواعد استخدام الموقع وحدوده." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="شروط الاستخدام" updated="2 ديسمبر 2026">
      <section><h2>طبيعة الموقع</h2><p>Marvel Tracker قائمة متابعة مجانية وغير رسمية. الموقع مش تابع لمارفل أو ديزني أو أي شركة إنتاج.</p></section>
      <section><h2>المحتوى</h2><p>الموقع مش بيعرض ولا بيوفر أفلام أو حلقات أو روابط تحميل أو مشاهدة. أزرار "عندي" و"شفته" مجرد علامات في قائمتك. كل الأسماء والبوسترات ملك أصحابها.</p></section>
      <section><h2>استخدامك</h2><ul><li>استخدم الموقع لمتابعة تقدمك الشخصي بس.</li><li>ما تحاولش توصل لبيانات مستخدمين تانيين أو تعطل الموقع.</li><li>إنت مسؤول عن أمان حسابك وكلمة السر.</li></ul></section>
      <section><h2>الترتيب والمعلومات</h2><p>الترتيبات والاقتراحات اجتهاد شخصي وممكن تتغير. مش بنضمن إن كل معلومة دقيقة أو إن الموقع هيشتغل طول الوقت.</p></section>
      <section><h2>التعديلات</h2><p>ممكن نحدّث الشروط دي. استمرارك في استخدام الموقع بعد التحديث معناه موافقتك عليها.</p></section>
    </LegalPage>
  );
}
