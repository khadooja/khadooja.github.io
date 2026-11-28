// Generates the Arabic (default) and English pages from ONE source. Run: npm run build
// Each text is written once as T(english, arabic), side by side, so the two versions can never drift apart.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const PLAY='https://play.google.com/store/apps/details?id=com.wazan.budget';
const APPLE='https://apps.apple.com/ye/app/%D9%88%D8%B2%D8%A7%D9%86-%D9%85%D9%8A%D8%B2%D8%A7%D9%86%D9%8A%D8%AA%D9%83-%D8%A8%D8%A3%D9%83%D8%AB%D8%B1-%D9%85%D9%86-%D8%B9%D9%85%D9%84%D8%A9/id6821608733';
// Set to the final address (e.g. 'https://example.com') when it is known. og:url, og:image and canonical are only written then.
const SITE='';
const MAIL='khadijaalamoudi169@gmail.com';

// where each page lives, how deep it is, and where its twin in the other language is
const PAGES={
  'ar/index':{out:'index.html',p:'',other:'en/index.html',home:'index.html',study:'work/wazan.html'},
  'en/index':{out:'en/index.html',p:'../',other:'../index.html',home:'index.html',study:'work/wazan.html'},
  'ar/study':{out:'work/wazan.html',p:'../',other:'../en/work/wazan.html',home:'../index.html',study:'wazan.html'},
  'en/study':{out:'en/work/wazan.html',p:'../../',other:'../../work/wazan.html',home:'../index.html',study:'wazan.html'},
};

const shots=(app,name,n,P,ar)=>Array.from({length:n},(_,i)=>{
  const t=readFileSync(`assets/screens/${app}-${i+1}.html`,'utf8'),m=t.match(/width:(\d+)px;height:(\d+)px;overflow:hidden/);
  return `<div class="shot" role="img" aria-label="${ar?`شاشة ${i+1} من تطبيق ${name} (تصميم واجهة)`:`${name} app screen ${i+1}, interface mockup`}" data-src="${P}assets/screens/${app}-${i+1}.html" data-ratio="${m[1]}x${m[2]}"></div>`;}).join('');

export function page(lang,kind){
  const ar=lang==='ar';
  // Arabic text that mixes Latin terms: join Latin names with Arabic commas (a lone و next to Latin letters reads like a "g"), and keep trailing punctuation on the RTL side (U+200F)
  const fx=s=>s.replace(/([A-Za-z0-9)_#\/])\sو(?=[A-Za-z])/g,'$1، ').replace(/([A-Za-z0-9)\/_])([.،؛:])/g,'$1\u200F$2');
  const T=(en,a)=>ar?fx(a):en, pg=PAGES[`${lang}/${kind}`], P=pg.p;
  const A={home:T('Wazan home screen: total across accounts, the exchange rate in use, account cards and a spending-limit alert','شاشة وزان الرئيسية: الإجمالي عبر الحسابات وسعر الصرف المستخدم وبطاقات الحسابات وتنبيه حد الإنفاق'),
    add:T('Wazan new transaction screen with amount, account and category','شاشة معاملة جديدة في وزان: المبلغ والحساب والفئة'),
    tx:T('Wazan transactions list filtered by category','قائمة معاملات وزان مفلترة بحسب الفئة')};
  const img=(f,alt)=>`<img src="${P}assets/shots/${f}" width="690" height="1500" alt="${alt}">`;
  const links=`<a href="https://github.com/khadooja">GitHub</a><a href="https://www.linkedin.com/in/khadija-alamoudi-8226b4387">LinkedIn</a><a href="https://www.behance.net/khadijaalamoudi">Behance</a>`;
  const bar=(home,work,about,contact)=>`<header class="bar"><a href="${home}">${T('Khadija Alamoudi','خديجة العمودي')}</a><nav aria-label="${T('Main','التنقل')}"><a href="${work}">${T('Work','الأعمال')}</a><a href="${about}">${T('About','نبذة عني')}</a><a href="${contact}">${T('Contact','تواصل')}</a><a class="lang" href="${pg.other}" lang="${ar?'en':'ar'}" hreflang="${ar?'en':'ar'}">${ar?'English':'العربية'}</a></nav></header>`;
  const og=SITE?`<meta property="og:url" content="${SITE}/${pg.out.replace(/index\.html$/,'')}"><meta property="og:image" content="${SITE}/assets/og.png"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${SITE}/${pg.out.replace(/index\.html$/,'')}">`:'';
  const head=(title,desc)=>`<!doctype html>\n<html lang="${lang}" dir="${ar?'rtl':'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>${title}</title>\n<meta name="description" content="${desc}"><meta name="theme-color" content="#2F6FA0"><link rel="icon" href="${P}assets/favicon.svg" type="image/svg+xml">\n<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:locale" content="${ar?'ar_AR':'en_US'}">${og}\n<link rel="alternate" hreflang="${ar?'en':'ar'}" href="${pg.other}">\n<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@300..900&family=IBM+Plex+Mono:wght@400;500&display=swap">\n<link rel="stylesheet" href="${P}assets/css/tokens.css"><link rel="stylesheet" href="${P}assets/css/base.css"><link rel="stylesheet" href="${P}assets/css/components.css">\n<script src="${P}assets/js/main.js" defer></script></head><body>`;
  const fan=(w,cx,top,rot,k,delay,inner)=>`<div class="shot fan" style="--w:${w};--cx:${cx};--top:${top};--rot:${rot};--k:${k};--delay:${delay}">${inner}</div>`;
  const NUM={wazan:'1/5',taskmate:'2/5',mindtrack:'3/5',recipe:'4/5',chat:'5/5'};
  const CAT={wazan:T('Budgeting app','تطبيق ميزانية'),taskmate:T('Task management','إدارة المهام'),mindtrack:T('Mood journaling','تدوين المزاج'),recipe:T('Recipe manager','مدير وصفات'),chat:T('Messaging','مراسلة')};
  const STATUS={wazan:T('Live on Google Play and the App Store','منشور على Google Play وApp Store'),taskmate:T('Live on Google Play','منشور على Google Play'),mindtrack:T('Source on GitHub, design on Behance','الشيفرة على GitHub والتصميم على Behance'),recipe:T('Source on GitHub','الشيفرة على GitHub'),chat:T('Source on GitHub','الشيفرة على GitHub')};
  const scene=(id,cls,label,title,alt,claim,facts,lnk,note,shotHtml)=>`<section class="scene ${cls} gallery" id="${id}" data-gallery><div class="stage">
 <div class="copy"><p class="label"><b>${NUM[id]}</b>${CAT[id]}</p><h2 class="proj">${title}${alt?`<span class="alt" dir="${ar?'ltr':'rtl'}" lang="${ar?'en':'ar'}">${alt}</span>`:''}</h2>
  <p class="claim">${claim}</p><dl class="spec"><div><dt>${T('Role','الدور')}</dt><dd>${T('Flutter developer','مطوّرة Flutter')}</dd></div><div><dt>${T('Status','الحالة')}</dt><dd>${STATUS[id]}</dd></div></dl>${facts?`<p class="facts">${facts}</p>`:''}<p class="links">${lnk}</p>${note?`<p class="label" style="margin-top:1rem">${T('Screens are interface mockups.','الشاشات المعروضة تصاميم واجهات (Mockups).')}</p>`:''}</div>
 <div class="window"><div class="track">${shotHtml}</div></div></div></section>`;
  const study=T('Read the study','اقرأ دراسة المشروع');

  if(kind==='index') return head(T('Khadija Alamoudi — Flutter Developer','خديجة العمودي — مطوّرة Flutter'),T('Flutter developer building iOS and Android apps that work offline, in Arabic and English.','مطوّرة Flutter أبني تطبيقات iOS وAndroid تعمل دون إنترنت، بالعربية وبالإنجليزية.'))+`
<a class="skip" href="#work">${T('Skip to work','انتقل إلى الأعمال')}</a>
${bar('#top','#wazan','#about','#contact')}
<main>
<section class="scene s-hero hero" id="top">
 <div class="hero-copy">
  <h1 class="name" aria-label="Khadija Alamoudi, خديجة العمودي">${ar
   ?`<span class="n1 ar wipe" lang="ar" dir="rtl" aria-hidden="true">خديجة العمودي</span><span class="line n2" data-split dir="ltr" lang="en">Khadija Alamoudi</span>`
   :`<span class="n1"><span class="line" data-split>Khadija</span><span class="line" data-split>Alamoudi</span></span><span class="n2 ar wipe" lang="ar" dir="rtl" aria-hidden="true">خديجة العمودي</span>`}</h1>
  <p class="role">${T('Flutter developer','مطوّرة Flutter')}</p>
  <p class="intro">${T('I build iOS and Android apps with clean architecture that keep working offline, in Arabic and English. Two are live on Google Play, one also on the App Store.','أبني تطبيقات iOS وAndroid بمعمارية نظيفة تعمل دون إنترنت، بالعربية وبالإنجليزية. نشرت تطبيقين على Google Play، وأحدهما على App Store أيضًا.')}</p>
  <p class="links"><a href="#wazan">${T('See the work','استعرض الأعمال')}</a></p>
  <p class="links social">${links}</p>
 </div>
 <div class="hero-phones">
  ${fan('clamp(120px,13vw,215px)','20%','24%','-9deg',70,'1s',img('wazan-add.jpg',A.add))}
  ${fan('clamp(120px,13vw,215px)','80%','14%','8deg',55,'1.15s',img('wazan-transactions.jpg',A.tx))}
  ${fan('clamp(150px,17vw,270px)','50%','4%','0deg',40,'.8s',img('wazan-home.jpg',A.home))}
 </div>
</section>

<section class="scene s-wazan sec-head" id="work"><p class="label sec-n">01</p><h2 class="sec">${T('Work','الأعمال')}</h2><p class="sec-sub">${T('Apps I built, with their screens.','تطبيقات بنيتها، مع شاشاتها.')}</p></section>
${scene('wazan','s-wazan',T('Live on Google Play and the App Store','منشور على Google Play وApp Store'),ar?'وزان':'Wazan',ar?'Wazan':'وزان',
 T('A fully Arabic, offline-first budgeting app for people who earn in one currency and spend in another.','تطبيق ميزانية عربي بالكامل، يعمل دون إنترنت، لمن يكسب بعملة وينفق بعملة أخرى.'),
 T('No sign-up, no internet needed. About 170 automated tests.','دون تسجيل حساب ولا حاجة للإنترنت. نحو 170 اختبارًا آليًا.'),
 `<a href="${pg.study}">${study}</a><a href="${PLAY}">Google Play</a><a href="${APPLE}">App Store</a>`,false,
 `<div class="shot">${img('wazan-home.jpg',A.home)}</div><div class="shot">${img('wazan-add.jpg',A.add)}</div><div class="shot">${img('wazan-transactions.jpg',A.tx)}</div>`)}

${scene('taskmate','s-taskmate',T('Live on Google Play','منشور على Google Play'),'TaskMate','',
 T('A local-first task app that keeps tasks, reminders and recurring schedules reliable, fully offline.','تطبيق مهام محلي أولًا، يحافظ على موثوقية المهام والتذكيرات والجداول المتكررة دون اتصال بالإنترنت.'),
 T('Daily, weekly, monthly and yearly recurrence. Scheduled local notifications. Domain, data and presentation layers, with a repository abstraction for testable logic. Unit tests and GitHub Actions CI. SQLite, Riverpod.','تكرار يومي وأسبوعي وشهري وسنوي. إشعارات محلية مجدولة. طبقات المجال والبيانات والعرض، مع طبقة مستودعات (Repository) تجعل المنطق قابلًا للاختبار. اختبارات وحدة وتكامل مستمر (CI) عبر GitHub Actions. SQLite وRiverpod.'),
 `<a href="https://play.google.com/store/apps/details?id=com.khdooja.taskmate">Google Play</a><a href="https://github.com/khadooja/ToDo_App">GitHub</a>`,true,shots('taskmate','TaskMate',4,P,ar))}

${scene('mindtrack','s-mindtrack',T('Mood journaling','تدوين المزاج'),'MindTrack','',
 T('Mood journaling and emotional pattern tracking, built offline-first.','تدوين للمزاج وتتبّع للأنماط العاطفية، مبني للعمل دون اتصال أولًا.'),
 T('Daily mood tracking and journaling, weekly analytics with fl_chart. Hive, Cubit, Clean Architecture, CI/CD with GitHub Actions.','تتبع يومي للمزاج وتدوين، وتحليلات أسبوعية باستخدام fl_chart. Hive وCubit وClean Architecture وCI/CD عبر GitHub Actions.'),
 `<a href="https://www.behance.net/gallery/251583607/MindTrack-AI-Powered-Mood-Journaling-App">${T('Design on Behance','التصميم على Behance')}</a><a href="https://github.com/khadooja/Mood-Journal-App">GitHub</a>`,true,shots('mindtrack','MindTrack',4,P,ar))}

${scene('recipe','s-recipe',T('Also built','مشروع آخر'),'Recipe App','',
 T('A recipe manager built with Clean Architecture.','مدير وصفات مبني بمعمارية Clean Architecture.'),
 T('Riverpod and Material 3. Favorites, empty-state handling, optimized image loading.','Riverpod وMaterial 3. المفضلة، والتعامل مع الحالات الفارغة، وتحميل الصور المحسّن.'),
 `<a href="https://github.com/khadooja/recipe_app">GitHub</a>`,true,shots('recipe','Recipe App',4,P,ar))}

${scene('chat','s-chat',T('Also built','مشروع آخر'),'Chat App','',
 T('Real-time messaging on Firebase.','مراسلة فورية على Firebase.'),
 T('Firebase Authentication and Cloud Firestore. Instant sync and an authentication flow.','Firebase Authentication وCloud Firestore. مزامنة لحظية وتدفق مصادقة.'),
 `<a href="https://github.com/khadooja/AppChat">GitHub</a>`,true,shots('chat','Chat App',4,P,ar))}

<section class="scene s-light block" id="about"><p class="label sec-n">02</p><h2 class="sec">${T('About','نبذة عني')}</h2>
 <p class="statement" data-reveal>${T('I care about writing code that a teammate can read <em>six months later</em> and immediately understand.','أهتم بكتابة كود يستطيع زميل قراءته <em>بعد ستة أشهر</em> وفهمه فورًا.')}</p>
 <div class="prose" data-reveal><p>${T('Architecture is not overhead. It is what separates software that grows from software that breaks.','المعمارية ليست عبئًا إضافيًا. هي ما يفرّق بين برنامج ينمو وبرنامج ينهار.')}</p>
 <p>${T('I’m a Flutter developer with a BSc in Information Technology from Hadhramout University (2025). I’ve shipped two apps to Google Play, TaskMate and Wazan, a multi-currency budgeting app that is also live on the App Store. I built MindTrack with a full CI/CD pipeline, delivered a client e-commerce app as a freelancer, and worked across Bloc/Cubit, Riverpod, GetX and Provider in real projects.','أنا مطوّرة Flutter، حاصلة على بكالوريوس تقنية المعلومات من جامعة حضرموت (2025). نشرت تطبيقين على Google Play هما TaskMate وWazan، وهو تطبيق ميزانية متعدد العملات متوفر أيضًا على App Store. بنيت MindTrack بمسار CI/CD كامل، وسلّمت تطبيق متجر إلكتروني لعميل بصفتي مطوّرة مستقلة، وعملت في مشاريع حقيقية بـ Bloc/Cubit وRiverpod وGetX وProvider.')}</p></div>
 <div class="cols" data-reveal><div><h3>${T('Education','التعليم')}</h3><p>${T('Hadhramout University. BSc Information Technology, 2021 to 2025.','جامعة حضرموت. بكالوريوس تقنية المعلومات، من 2021 إلى 2025.')}</p></div><div><h3>${T('Published','المنشور')}</h3><p>${T('TaskMate and Wazan on Google Play. Wazan is also on the App Store.','TaskMate وWazan على Google Play، ويتوفر Wazan أيضًا على App Store.')}</p></div></div><a class="next-sec" href="#experience">${T('Next: Experience','التالي: الخبرة')}</a></section>

<section class="scene s-light block" id="experience"><p class="label sec-n">03</p><h2 class="sec">${T('Experience','الخبرة')}</h2><div class="xp">
 <article data-reveal><div class="meta"><p>${T('Freelance','عمل حر')}</p><p>${T('E-commerce mobile app, client project','تطبيق متجر إلكتروني، مشروع لعميل')}</p></div><div class="body"><h3>${T('Freelance Flutter developer','مطوّرة Flutter مستقلة')}</h3><ul>
  <li>${T('Built the Flutter front end of an e-commerce app from scratch for a client, working independently from requirements to delivery.','بنيت الواجهة الأمامية بـ Flutter لتطبيق متجر إلكتروني من الصفر لعميل، وعملت باستقلال من جمع المتطلبات حتى التسليم.')}</li>
  <li>${T('Integrated the app with the client’s C# backend, which also powers a web admin portal for managing products and branches.','ربطت التطبيق بالخلفية البرمجية للعميل المكتوبة بـ C#، وهي نفسها تشغّل بوابة إدارة ويب لإدارة المنتجات والفروع.')}</li>
  <li>${T('Delivered the completed app to the client; the Google Play release is pending on the client’s side.','سلّمت التطبيق المكتمل للعميل، ونشره على Google Play بانتظار العميل.')}</li></ul></div></article>
 <article data-reveal><div class="meta"><p>${T('Finalist, October 2026','متأهلة إلى النهائيات، أكتوبر 2026')}</p><p>${T('Top 20 teams, 3-day remote challenge, October 4 to 6, 2026','أفضل 20 فريقًا، تحدٍّ عن بُعد لمدة 3 أيام، من 4 إلى 6 أكتوبر 2026')}</p></div><div class="body"><h3>${T('AI Challenge Serving Islamic Content','تحدي الذكاء الاصطناعي لخدمة المحتوى الإسلامي')}</h3><ul>
  <li>${T('Qualified as one of the top 20 teams to the final stage of a challenge on building AI solutions for digital Islamic content.','تأهلت ضمن أفضل 20 فريقًا إلى المرحلة النهائية من تحدٍّ لبناء حلول ذكاء اصطناعي للمحتوى الإسلامي الرقمي.')}</li>
  <li>${T('Built a Quran recitation-checking app that uses speech recognition to verify recitation verse by verse and flag missing words, after whole-surah comparison produced too many false alerts.','بنيت تطبيقًا لمراجعة تلاوة القرآن يستخدم التعرف على الكلام للتحقق من التلاوة آية بآية والتنبيه إلى الكلمات الناقصة، بعد أن أنتجت مقارنة السورة كاملة تنبيهات خاطئة كثيرة.')}</li>
  <li>${T('Evaluated on 8 real recordings: 2 of 2 deliberately omitted words detected and 5 of 6 correct verses accepted, processing at about 0.6× recording length. Preliminary results, given the small sample.','قُيّم على 8 تسجيلات حقيقية: اكتُشفت كلمتان من كلمتين محذوفتين عمدًا، وقُبلت 5 من 6 آيات صحيحة، وكانت المعالجة بنحو 0.6 من مدة التسجيل. نتائج أولية بسبب صغر العيّنة.')}</li></ul></div></article>
 <article data-reveal><div class="meta"><p>${T('Hackathon','هاكاثون')}</p><p>${T('Mobile app development, participant','تطوير تطبيقات الجوال، مشاركة')}</p></div><div class="body"><h3>NewTech Hackathon 2026</h3><ul>
  <li>${T('Worked with a cross-functional team over 5 days to define a real-world user problem and scope a mobile app solution.','عملت مع فريق متعدد التخصصات على مدى 5 أيام لتحديد مشكلة حقيقية للمستخدم وتحديد نطاق حل على شكل تطبيق جوال.')}</li>
  <li>${T('Delivered a fully interactive Figma prototype of the solution.','سلّمت نموذجًا تفاعليًا كاملًا على Figma للحل.')}</li></ul></div></article></div><a class="next-sec" href="#approach">${T('Next: Approach and tools','التالي: المنهج والأدوات')}</a></section>

<section class="scene s-light block" id="approach"><p class="label sec-n">04</p><h2 class="sec">${T('Approach and tools','المنهج والأدوات')}</h2>
 <ol class="principles" data-reveal>
  <li>${T('Past data should not change when settings do.','البيانات السابقة لا ينبغي أن تتغير حين تتغير الإعدادات.')}<a href="${pg.study}#rate">Wazan</a></li>
  <li>${T('The data model changes through migrations.','يتغيّر نموذج البيانات عبر عمليات ترحيل (Migrations).')}<a href="${pg.study}#data">Wazan</a></li>
  <li>${T('Business logic sits behind repositories so it can be tested.','يوضع منطق العمل خلف مستودعات (Repositories) ليسهل اختباره.')}<a href="#taskmate">TaskMate</a></li>
  <li>${T('Tests run on every pull request.','تُنفَّذ الاختبارات على كل Pull Request.')}<a href="${pg.study}#ships">Wazan</a></li></ol>
 <div class="groups" data-reveal>
  <div><h3>Flutter, Dart</h3><p>${T('Material 3, responsive UI, Arabic RTL and i18n','Material 3، واجهات متجاوبة، دعم العربية (RTL) والترجمة (i18n)')}</p><p class="seen">${T('In: all five projects','في: المشاريع الخمسة')}</p></div>
  <div><h3>${T('State management','إدارة الحالة')}</h3><p>Riverpod, Cubit</p><p class="seen" dir="ltr">Riverpod: Wazan, TaskMate, Recipe App. Cubit: MindTrack.</p></div>
  <div><h3>${T('Local data, offline-first','بيانات محلية، العمل دون اتصال')}</h3><p>Drift, SQLite, Hive</p><p class="seen" dir="ltr">Drift: Wazan. SQLite: TaskMate. Hive: MindTrack.</p></div>
  <div><h3>${T('Backend','الخلفية')}</h3><p>Firebase Auth, Firestore, REST</p><p class="seen" dir="ltr">Firebase: Chat App. REST with a C# backend: client project.</p></div>
  <div><h3>${T('Quality and delivery','الجودة والتسليم')}</h3><p>${T('Automated tests, GitHub Actions, Codemagic','اختبارات آلية، GitHub Actions، Codemagic')}</p><p class="seen" dir="ltr">Tests and CI: Wazan, TaskMate, MindTrack. Codemagic: Wazan iOS builds.</p></div>
  <div><h3>${T('Design','التصميم')}</h3><p>Figma</p><p class="seen">${T('MindTrack design and the hackathon prototype.','تصميم MindTrack ونموذج الهاكاثون.')}</p></div></div>
 <a class="next-sec" href="#contact">${T('Next: Contact','التالي: تواصل')}</a></section>

<section class="scene s-contact contact" id="contact"><p class="label sec-n">05</p><h2 class="sec" data-reveal>${T('Get in touch','تواصلوا معي')}</h2>
 <p class="lead">${T('For projects and collaboration.','للمشاريع والتعاون.')}</p>
 <a class="mail" href="mailto:${MAIL}" dir="ltr">${MAIL}</a><p class="links" style="margin-top:0">${links}</p></section>
</main>
<footer class="scene s-contact foot">${T('Khadija Alamoudi, Flutter developer, 2026.','خديجة العمودي، مطوّرة Flutter، 2026.')}</footer>
</body></html>`;

  const cap=(f,alt,desc,tag)=>`<figure><div class="shot">${img(f,alt)}</div><figcaption>${ar?`<b>${tag}</b><br>${desc}`:`${desc}<br><span lang="ar">${tag}</span>`}</figcaption></figure>`;
  return head(T('Wazan — Khadija Alamoudi','وزان — خديجة العمودي'),T('Wazan: a fully Arabic, offline-first budgeting app. A project study by Khadija Alamoudi.','وزان: تطبيق ميزانية عربي بالكامل يعمل دون إنترنت. دراسة مشروع بقلم خديجة العمودي.'))+`
<a class="skip" href="#problem">${T('Skip to study','انتقل إلى الدراسة')}</a>
${bar(pg.home,pg.home+'#work',pg.home+'#about',pg.home+'#contact')}
<main>
<section class="scene s-wazan study-hero" id="top"><p class="label">${T('Study. Flutter, Dart, Riverpod, Drift, fl_chart, Arabic RTL.','دراسة مشروع. Flutter وDart وRiverpod وDrift وfl_chart ودعم العربية RTL.')}</p>
 <h1>${ar?'وزان':'Wazan'}<span class="alt" dir="${ar?'ltr':'rtl'}" lang="${ar?'en':'ar'}">${ar?'Wazan':'وزان'}</span></h1><p class="links"><a href="${PLAY}">Google Play</a><a href="${APPLE}">App Store</a></p></section>

<section class="scene s-light" id="problem"><div class="beat"><h2>${T('1. The problem','1. المشكلة')}</h2>
 <p class="big">${T('People who earn in one currency and spend in another need one budget that tracks every account, with no sign-up and no internet.','من يكسب بعملة وينفق بعملة أخرى يحتاج ميزانية واحدة تتابع كل حساباته، دون تسجيل حساب ودون إنترنت.')}</p>
 <p>${T('Accounts can be cash, bank or wallet, each in YER, SAR or USD. Transfers and spending across currencies are converted through a base currency using the rates you set.','يمكن أن تكون الحسابات نقدًا أو بنكًا أو محفظة، لكلٍّ منها عملته: YER أو SAR أو USD. وتُحوَّل التحويلات والمصروفات بين العملات عبر عملة أساسية بحسب الأسعار التي تحددها.')}</p></div></section>

<section class="scene s-light gallery" id="use" data-gallery><div class="stage">
 <div class="copy"><p class="label">${T('2. The product in use','2. المنتج أثناء الاستخدام')}</p><h2 class="claim">${T('Home, a new transaction, and the filtered transactions list.','الرئيسية، ومعاملة جديدة، وقائمة المعاملات المفلترة.')}</h2></div>
 <div class="window"><div class="track has-cap">
  ${cap('wazan-home.jpg',A.home,T('The total across accounts, the rate in use, and a spending-limit alert','الإجمالي عبر الحسابات وسعر الصرف المستخدم وتنبيه حد الإنفاق'),'كل أموالك في مكان واحد')}
  ${cap('wazan-add.jpg',A.add,T('Amount, account and category','المبلغ والحساب والفئة'),'سجّل مصروفك بثوانٍ')}
  ${cap('wazan-transactions.jpg',A.tx,T('Transactions, filtered by category and month','المعاملات مفلترة بحسب الفئة والشهر'),'كل عملية بالتفصيل')}
 </div></div></div></section>

<section class="scene s-light"><div class="beat" id="rate"><h2>${T('3. Decision one: the rate stays with the transaction','3. القرار الأول: السعر يبقى مع المعاملة')}</h2>
 <p class="big">${T('Every transaction keeps the rate it was recorded with, so past reports never change.','تحتفظ كل معاملة بالسعر الذي سُجّلت به، فلا تتغير التقارير السابقة أبدًا.')}</p></div>
 <div class="beat" id="data"><h2>${T('4. Decision two: local data with migrations','4. القرار الثاني: بيانات محلية مع ترحيلات')}</h2>
 <p>${T('Data is stored locally in Drift (SQLite) with schema migrations, and can be exported as a backup.','تُخزَّن البيانات محليًا في Drift (SQLite) مع ترحيلات للمخطط (Migrations)، ويمكن تصديرها كنسخة احتياطية.')}</p></div>
 <div class="beat" id="structure"><h2>${T('5. Decision three: structure','5. القرار الثالث: البنية')}</h2>
 <p>${T('Feature-first Clean Architecture with Riverpod for state.','Clean Architecture بتنظيم يعتمد على الميزة (Feature-first)، مع Riverpod لإدارة الحالة.')}</p></div>
 <div class="beat" id="rtl"><h2>${T('6. Reading it right to left','6. القراءة من اليمين إلى اليسار')}</h2>
 <p>${T('The app is fully Arabic and RTL, with onboarding and the Cairo font. The same family sets this whole site, so the product and its portfolio speak in one voice.','التطبيق عربي بالكامل ويدعم RTL، مع شاشة تعريفية وخط Cairo. والعائلة نفسها تكتب هذا الموقع كله، فيتكلم المنتج ومعرض أعماله بصوت واحد.')}</p></div>
 <div class="beat" id="ships"><h2>${T('7. How it ships','7. كيف يُسلَّم')}</h2>
 <p>${T('About 170 automated tests (widget, unit, database) run on every pull request with GitHub Actions. Released through the Play Console, with iOS builds through Codemagic and TestFlight.','نحو 170 اختبارًا آليًا (Widget وUnit وقاعدة البيانات) تُنفَّذ على كل Pull Request عبر GitHub Actions. يُنشر عبر Play Console، وتُبنى نسخ iOS عبر Codemagic وTestFlight.')}</p></div>
 <a class="next" href="${pg.home}#taskmate">${T('Next: TaskMate','التالي: TaskMate')}</a><div style="height:6rem"></div></section>
</main>
<footer class="scene s-light foot">${T('Khadija Alamoudi, Flutter developer, 2026.','خديجة العمودي، مطوّرة Flutter، 2026.')}</footer>
</body></html>`;
}

for(const k of Object.keys(PAGES)){const [lang,kind]=k.split('/');const o=PAGES[k].out;
  mkdirSync(o.includes('/')?o.slice(0,o.lastIndexOf('/')):'.',{recursive:true});writeFileSync(o,page(lang,kind));console.log('wrote',o);}
