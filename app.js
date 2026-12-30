const pages = {
  library: {eyebrow:"معرفة وتوعية",title:"المطالعة والمكتبة",lead:"مساحة للقراءة والتعلّم، تضم محتوى توعويًا حول الاضطرابات التنكسية العصبية والرعاية اليومية للمسنين.",heading:"ماذا ستجد في المكتبة؟",items:["مقالات علمية مبسطة حول الذاكرة والإدراك والتغيرات المرتبطة بالتقدم في العمر.","موارد إرشادية للأسرة ومقدمي الرعاية.","قائمة كتب ومراجع للقراءة والتثقيف."],note:"سيتم تنظيم المقالات والكتب وإضافة مصادرها وروابطها تباعًا."},
  senior: {eyebrow:"رعاية ومرافقة",title:"فضاء المسن",lead:"فضاء يضع احتياجات المسن وكرامته واستقلاليته في قلب الاهتمام، مع مراعاة قدراته وخصوصيته.",heading:"محاور المرافقة",items:["التقييم النفسي والمعرفي والوظيفي من طرف مختصين مؤهلين.","أنشطة التأهيل النفسي والمعرفي والوظيفي وفق احتياجات الشخص.","إمكانية المرافقة المنزلية حسب طبيعة الخدمة والتوفر."],note:"الخدمات الفعلية ومواعيدها تُفعّل بعد استكمال الفريق والإجراءات التنظيمية."},
  family: {eyebrow:"دعم وإرشاد",title:"فضاء الأسرة",lead:"لأن الأسرة شريك أساسي في رحلة الرعاية، نوفر مساحة للتوجيه والتوعية ومساندة مقدمي الرعاية.",heading:"كيف نساند الأسرة؟",items:["التوعية بطبيعة الاضطرابات التنكسية العصبية واحتياجات المسن.","إرشادات عملية للتواصل والتعامل اليومي الآمن والداعم.","التوجيه نحو طلب المساعدة المناسبة عند الحاجة."],note:"لا تُرسلوا معلومات طبية أو وثائق شخصية عبر هذه النسخة التجريبية."},
  specialists: {eyebrow:"خبرة وتعاون",title:"فضاء المختصين",lead:"نؤمن بأهمية العمل متعدد التخصصات والتنسيق بين المهنيين لضمان مرافقة متكاملة.",heading:"مجالات التعاون المستهدفة",items:["علم النفس العيادي وعلم النفس العصبي.","العلاج الوظيفي وإعادة التأهيل الحركي.","الطب وطب الأعصاب ومهن الصحة ذات الصلة."],note:"هذا عرض لمجالات التعاون المستهدفة، وليس قائمة بمختصين متاحين حاليًا."},
  booking: {eyebrow:"خطوة نحو المساعدة",title:"طلب موعد",lead:"نعمل على إعداد نظام حجز يتيح اختيار الخدمة والمختص والوقت المتاح بصورة واضحة وآمنة.",heading:"الحجز الإلكتروني",items:["سيُتاح اختيار نوع الخدمة بعد تفعيل نظام المواعيد.","ستظهر الأوقات المتاحة فقط بعد ربط جداول المختصين.","لن يتم تأكيد أي موعد عبر هذه النسخة التجريبية."],note:"الحجز الإلكتروني غير مفعّل حاليًا. يمكنك التواصل معنا للاستفسار العام."},
  contactspace: {eyebrow:"نحن هنا للاستماع",title:"التواصل معنا",lead:"يسعدنا استقبال استفساراتكم العامة حول SENOVA والخدمات التي نعمل على تطويرها.",heading:"قنوات التواصل",items:["الهاتف الأول: 0671 64 81 28","الهاتف الثاني: 0780 78 74 31","البريد الإلكتروني: chaimaabrinis34@gmail.com","الموقع: عنابة، الجزائر"],note:"يرجى عدم إرسال ملفات طبية أو معلومات صحية حساسة عبر الهاتف أو البريد العادي."}
};
const home = document.querySelector("main");
const pageView = document.getElementById("pageView");
const pageContent = document.getElementById("pageContent");
function showPage(key){
 const p=pages[key]; if(!p)return;
 home.hidden=true; pageView.hidden=false; window.scrollTo({top:0,behavior:"smooth"});
 pageContent.innerHTML=`<article class="page-inner"><span class="section-kicker">${p.eyebrow}</span><h1>${p.title}</h1><p class="lead">${p.lead}</p><div class="info-panel"><h3>${p.heading}</h3><ul>${p.items.map(x=>`<li>${x}</li>`).join("")}</ul><p>${p.note}</p>${key==="contactspace"?'<a class="simple-link" href="mailto:chaimaabrinis34@gmail.com">مراسلتنا عبر البريد</a>':""}</div></article>`;
}
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));
document.getElementById("backHome").addEventListener("click",()=>{pageView.hidden=true;home.hidden=false;document.getElementById("spaces").scrollIntoView({behavior:"smooth"});});
document.getElementById("menuToggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("show-mobile");});
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("show-mobile")));
