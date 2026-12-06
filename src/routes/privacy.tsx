import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية | Marvel Tracker" },
      { name: "description", content: "إزاي Marvel Tracker بيتعامل مع حسابك وتقدمك وبيانات الزيارة." },
      { property: "og:title", content: "سياسة الخصوصية | Marvel Tracker" },
      { property: "og:description", content: "البيانات اللي بنحفظها وليه، وإزاي تتحكم فيها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage title="سياسة الخصوصية" updated="2 ديسمبر 2026">
      <section><h2>مين إحنا</h2><p>Marvel Tracker موقع معجبين غير رسمي لمتابعة ترتيب أعمال مارفل وتقدمك الشخصي. الموقع مش تابع لمارفل أو ديزني.</p></section>
      <section><h2>البيانات على جهازك</h2><p>لو مش مسجّل دخول، تقدمك وتقييماتك وملاحظاتك بتتحفظ في متصفحك بس. كمان بنحفظ اختيارك للوضع الفاتح أو الداكن. تقدر تمسحهم من إعدادات المتصفح.</p></section>
      <section><h2>الحساب</h2><p>تسجيل الدخول بالإيميل أو جوجل بيتم عن طريق Firebase من Google. بنحفظ الإيميل والاسم اللي بيوصلنا من الحساب، وتقدمك وتقييماتك وملاحظاتك عشان تتزامن على أجهزتك. كل مستخدم يقدر يقرا ويعدّل بياناته هو بس. Firebase بيستخدم تخزين في المتصفح عشان يفضل مسجّل دخولك. <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">خصوصية Firebase</a>.</p></section>
      <section><h2>رابط المشاركة</h2><p>رابط المشاركة فيه بس الأعمال اللي خلصتها. مفيهوش إيميلك ولا ملاحظاتك ولا تقييماتك.</p></section>
      <section><h2>إحصائيات الزيارة</h2>
        <p>Lovable، اللي مستضيف الموقع، بيجمع لنا إحصائيات زيارة من غير كوكيز، ومن غير ما يخزن حاجة على جهازك، ومن غير ما يحتفظ بعنوان IP أو يعرف إنت مين. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
        <p>بيسجّل: الصفحات اللي اتزارت، الزائر جه منين، الدولة، المتصفح، نظام التشغيل، نوع الجهاز، مدة البقاء، سرعة تحميل الصفحات، الأخطاء، والضغطات على الأزرار والروابط. البيانات التفصيلية بتتحفظ 90 يوم، والملخصات اليومية سنة.</p>
        <p>بنسجّل الضغطات والتفاعلات لكل زائر، إلا لو متصفحك بيبعت إشارة Global Privacy Control. وبنعدّ إحصائيات الزيارة الأساسية لكل زائر: الصفحات، الوقت في الصفحة، السرعة، والأخطاء. ده من غير كوكيز ومن غير ما يعرفك.</p>
        <p>لو حصل خطأ تقني، ممكن يتبعت لـ Lovable مسار الصفحة وتفاصيل الخطأ للمساعدة في إصلاحه. التطبيق مش بيبعت أحداث استخدام مخصصة.</p>
      </section>
      <section><h2>كوكي الاستضافة</h2><p>مزوّد الاستضافة بيحط كوكي واحدة ضرورية. بتتأكد إن كل صفحة بتفتحها جاية من نفس نسخة الموقع. مفيهاش أي معلومة عنك، وبتنتهي خلال 7 أيام.</p></section>
      <section><h2>الخطوط والملفات</h2><p>الخطوط بتتحمّل من Google Fonts، والبوسترات ممكن تتحمّل من مصادر صور خارجية. الخدمات دي بتشوف بيانات الاتصال اللازمة لعرض الملفات، زي أي موقع بتفتحه.</p></section>
      <section><h2>حذف بياناتك</h2><p>تقدر تمسح تقدمك من قائمة الحساب. لو عايز تحذف الحساب كله، تواصل مع صاحب الموقع.</p></section>
    </LegalPage>
  );
}
