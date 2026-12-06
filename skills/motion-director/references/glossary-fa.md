# مرجع موشن‌گرافی و ادیت ریلز — اصطلاحات، روش‌ها، ابزارها

> **برای چیست:** زبان مشترک ما برای ادیت‌های بعدی.
> وقتی گفتید «اینجا پوش‌این بخوره»، «متن ماسک‌ریویل بشه» یا «اینجا مچ‌کات بزن»، دقیقاً همان کار انجام می‌شود.
>
> **وضعیت:** به‌روز تا دسامبر ۲۰۲۶.

---

## ۱. اصول پایه‌ی حرکت

این اصول از ۱۲ اصل انیمیشن دیزنی می‌آیند، به زبان موشن‌دیزاین.

| اصطلاح | یعنی | کجا به کار می‌رود |
|---|---|---|
| **Timing** (زمان‌بندی) | هر حرکت چند فریم طول بکشد | ریلز سریع ۶ تا ۱۲ فریم؛ حرکت سنگین ۱۵ تا ۲۵ فریم |
| **Spacing** (فاصله‌بندی) | فاصله‌ی جسم بین فریم‌ها؛ شتاب را می‌سازد | همان چیزی که easing کنترلش می‌کند |
| **Easing** (شتاب‌دهی) | سرعت گرفتن یا کم کردن حرکت | `ease-in` برای خروج، `ease-out` برای ورود، `ease-in-out` برای جابه‌جایی |
| **Expo / Quint / Cubic** | شدت منحنی‌های ease | ویدیوی مرجع تقریباً همه‌جا `expo.out` است: شروع تند، توقف نرم |
| **Back / Overshoot** | کمی از مقصد رد می‌شود و برمی‌گردد | پاپ شدن آیکن، ✓، کارت‌ها |
| **Elastic / Bounce** | نوسان یا جهش در انتها | کم و فقط برای حس بازیگوشی |
| **Spring** (فنر) | حرکت فیزیکی با سختی (stiffness) و میرایی (damping) | طبیعی‌ترین حس برای UI؛ در Motion و Remotion هست |
| **Anticipation** (پیش‌حرکت) | حرکت کوچک برعکس، قبل از حرکت اصلی | دکمه قبل از کلیک کمی کوچک می‌شود |
| **Follow-through / Overlap** | اجزا با کمی تأخیر به حرکت اصلی می‌رسند | زیرعنوان چند فریم بعد از عنوان می‌رسد |
| **Stagger / Offset** | شروع پله‌پله‌ی چند عنصر | ورود ردیف‌ها، حروف، کارت‌ها (۲۰ تا ۸۰ میلی‌ثانیه فاصله) |
| **Arcs** (مسیر قوسی) | حرکت طبیعی روی قوس است، نه خط صاف | پرواز کارت‌ها، Motion Path |
| **Squash & Stretch** | فشرده و کشیده شدن برای حس وزن | قطره، توپ، دکمه |
| **Secondary action** | حرکت فرعی که حرکت اصلی را زنده می‌کند | موج آب، چرخش آرام پس‌زمینه |
| **Hold** (مکث) | ثابت ماندن عمدی | بعد از جمله‌ی کلیدی ۸ تا ۱۵ فریم مکث |
| **Staging** (صحنه‌آرایی) | در هر لحظه فقط یک چیز مهم دیده شود | یک ایده در هر قاب |
| **Contrast of speed** | تند در مقابل آرام | ریتم ویدیوی مرجع همین است: انفجار، بعد سکون |

---

## ۲. اصطلاحات تایم‌لاین و کامپوزیت

این‌ها اصطلاحات After Effects هستند، همراه معادلشان در کد.

| اصطلاح | توضیح | معادل در کد |
|---|---|---|
| **Keyframe** (کی‌فریم) | مقدار یک ویژگی در یک لحظه | `fromTo` و `to` در GSAP |
| **Interpolation** | پر کردن بین کی‌فریم‌ها: Linear، Bezier یا Hold | `ease` و `steps()` |
| **Graph Editor** | ویرایش منحنی سرعت (Speed Graph) یا مقدار (Value Graph) | `CustomEase` و `cubic-bezier` |
| **Composition / Precomp** | صحنه و صحنه‌ی تودرتو | `Sequence` در Remotion، یا کامپوننت |
| **Null / Parent** | لایه‌ی کنترل‌کننده‌ی چند لایه | یک `div` یا `g` مادر، مثل «دوربین» |
| **Anchor point** | نقطه‌ی مرکز چرخش و مقیاس | `transformOrigin` |
| **Mask** | نمایش بخشی از لایه | `clip-path` یا `clipPath` در SVG |
| **Track Matte** (Alpha / Luma) | لایه‌ای که از شفافیت یا روشنایی لایه‌ی دیگر ماسک می‌گیرد | `mask-image` و `mix-blend-mode` |
| **Blending modes** | Add، Screen، Multiply، Overlay | `mix-blend-mode` |
| **Adjustment layer** | افکت روی همه‌ی لایه‌های زیرین | `filter` روی ظرف بالایی |
| **Motion Path** | حرکت روی مسیر | `MotionPathPlugin` |
| **Expression** | رابطه‌ی ریاضی بین ویژگی‌ها | خود جاوااسکریپت |
| **Motion blur** | تاری جهت‌دار حرکت | `blur` جهت‌دار، یا نمونه‌برداری چندفریمی |
| **In / Out point** | شروع و پایان لایه روی تایم‌لاین | `from` و `durationInFrames` |
| **Frame rate / fps** | فریم در ثانیه | ریلز: ۳۰ (یا ۶۰ برای حرکت خیلی تند) |

---

## ۳. تکنیک‌های موشن‌گرافی (بانک حرکت‌ها)

### ۳.۱ تایپوگرافی متحرک (Kinetic Typography)

- **Small/Big accent:** کلمه‌ی کوچکِ رنگی کنار کلمه‌ی درشتِ سفید. امضای ویدیوی مرجع است.
- **Blur-in / Blur-out:** متن با تاری و شفافیت وارد یا خارج می‌شود.
- **Mask reveal:** متن از پشت یک لبه‌ی نامرئی بالا می‌آید.
- **Split text:** انیمیشن حرف‌به‌حرف، کلمه‌به‌کلمه یا خط‌به‌خط (`SplitText` در GSAP).
- **Typewriter:** تایپ شدن با کرسر چشمک‌زن.
- **Word swap:** فقط یک کلمه عوض می‌شود. مثل «One place to [Imagine / Build]» در ویدیوی مرجع.
- **Scale punch:** کلمه‌ی مهم با ضربه‌ی مقیاس و لرزش. «بزرگ‌ترین اشتباه» همین بود.
- **Caption sync:** هم‌زمانی کلمه‌ها با ویس، با زمان‌بندی جمله‌به‌جمله یا کلمه‌به‌کلمه.

### ۳.۲ خط و شکل

- **Trim Paths / Stroke draw:** کشیده شدن خط، با `strokeDashoffset` یا `DrawSVG`. خطوط بادبزنی ویدیوی مرجع همین است.
- **Shape morph:** تبدیل شکل به شکل، مثل ✗ به ✓ (`MorphSVG`).
- **Shape layers:** دایره، حلقه، خط‌چین چرخان. لودرِ «connected» در ویدیوی مرجع از این‌هاست.
- **Line retract to dot:** جمع شدن خطوط به نقطه، به‌عنوان پل به صحنه‌ی بعد.

### ۳.۳ دوربین (Camera Moves)

- **Push-in / Pull-out:** نزدیک شدن یا دور شدن آرام.
- **Dive / Zoom-through:** شیرجه داخل یک عنصر، مثلاً زوم روی دکمه‌ی Send.
- **Punch-in:** پرش ناگهانی مقیاس روی یک ضرب.
- **Pan / Truck / Dolly:** حرکت افقی، جانبی یا عمقی.
- **Camera shake:** لرزش کوتاه روی ضربه.
- **Parallax / 2.5D:** لایه‌ها با سرعت‌های متفاوت حرکت می‌کنند و حس عمق می‌سازند.

### ۳.۴ ترنزیشن‌ها (Transitions)

| نام | توضیح |
|---|---|
| **Hard cut** | برش مستقیم؛ روی ضرب موزیک یا مکث ویس |
| **Match cut** | دو نمای متفاوت با شکل، حرکت یا موضوع مشترک به هم وصل می‌شوند |
| **Shape carry / Morph transition** | یک شکل از صحنه‌ی قبل به صحنه‌ی بعد منتقل می‌شود. مثل حلقه‌ای که باز می‌شود و دنیای سفید را نشان می‌دهد |
| **Whip pan / Smear** | جابه‌جایی خیلی سریع با تاری حرکت؛ ورق خوردن کارت |
| **Iris / Circle reveal** | دایره‌ای که باز می‌شود |
| **Wipe** | پرده‌ای که رد می‌شود (خطی، مورب، شکلی) |
| **Pixel dissolve** | محو شدن پیکسلی؛ در ویدیوی مرجع ورود عکس دریاچه |
| **Whiteout / Flash frame** | سفید شدن کامل برای تأکید، مثل «Seconds.» یا «اصولی.» |
| **Color flood** | پر شدن قاب از یک رنگ؛ قرمزی ارور |
| **Zoom transition** | زوم داخل یک جزء و رسیدن به صحنه‌ی بعد |
| **Glitch** | پرش دیجیتال یا RGB split برای «خطا» |
| **Speed ramp** | تغییر سرعت در وسط حرکت: تند، کند، تند |
| **J-cut / L-cut** | صدای نمای بعد زودتر شروع شود، یا صدای نمای قبل ادامه پیدا کند |
| **Jump cut** | برش داخل یک نما برای حذف مکث؛ در تاکینگ‌هد |
| **Cut on action** | برش در لحظه‌ی حرکت تا برش دیده نشود |

### ۳.۵ نور، بافت، افکت

- **Glow / Bloom:** هاله‌ی نور، مثل حلقه‌ی آبی.
- **Light leaks:** لک‌های نور گرم؛ صحنه‌ی کاغذی ویدیوی مرجع.
- **Grain / Noise:** دانه‌ی فیلم برای کم کردن حس «دیجیتالِ تخت».
- **Chromatic aberration / RGB split:** جدا شدن رنگ‌ها در لبه‌ها.
- **Depth of field / Bokeh:** تاری پس‌زمینه و دایره‌های نور.
- **Vignette:** تیره شدن لبه‌های قاب.
- **Fog / Smoke / Mist:** مه و دود با نویز fbm در شیدر.
- **Caustics:** نقش نور روی کف آب.
- **Color grading / LUT:** رنگ‌بندی نهایی.

### ۳.۶ ذرات، فیزیک، جنریتیو

- **Particles / Emitters:** گلیف‌های پرنده، برف، جریان فشار.
- **Rigid body physics:** ریختن کاشی‌ها، شناور روی آب (cannon-es).
- **Soft body / Cloth / Fluid:** پارچه، مایع. سنگین است و برایش Blender یا شیدر لازم است.
- **Generative growth:** رشد درخت، شاخه و گل (p5.js).
- **Flow field / Noise field:** میدان حرکتی برای ذرات.
- **Voxel / Isometric:** مکعب‌های سه‌بعدی ساده.

### ۳.۷ موک‌آپ UI (ستون ویدیوی مرجع)

- **Prompt box + typing + cursor click:** باکس پرسش، تایپ و کلیک.
- **Code editor:** خط‌ها، هایلایت، ارور، Fixing، ✓.
- **Cards fan-out / Spiral / Carousel:** بیرون ریختن کارت‌ها.
- **Notification / Inbox / Tabs:** آیکن، عنوان و زیرعنوان روی خطوط.
- **Progress bar / Checklist:** نوار پیشرفت و چک‌لیست.
- **Data viz:** نمودار رشدکننده، شمارنده‌ی عدد (count-up).

---

## ۴. صدا (Sound Design)

| اصطلاح | توضیح |
|---|---|
| **Whoosh / Swoosh** | حرکت سریع و ترنزیشن |
| **Riser** | صدای اوج‌گیرنده قبل از لحظه‌ی مهم |
| **Impact / Hit / Boom** | ضربه روی ورود عنوان یا لوگو |
| **Pop / Pluck / Click / Tick** | ورود آیکن، ✓، کلیک UI |
| **Glitch** | ارور |
| **Ambience / Room tone** | صدای محیط |
| **Ducking** | کم شدن خودکار موزیک یا افکت زیر ویس |
| **Beat grid / Beat sync** | برش‌ها روی ضرب موزیک |
| **LUFS** | بلندی ادراکی صدا؛ برای ریلز حدود ‎−14 تا ‎−16 |
| **True peak** | بیشینه‌ی واقعی سیگنال؛ زیر ‎−1 dBTP |
| **Stem** | ترک جدای ویس، موزیک و افکت |

**قاعده:** یک افکت برای هر اتفاق دیدنی، نه بیشتر. ویس همیشه بالاتر از همه است.

---

## ۵. فرمت و تحویل ریلز

- **ابعاد:** ۱۰۸۰×۱۹۲۰ (۹:۱۶)، ۳۰fps، کدک H.264 با CRF بین ۱۶ و ۱۸، صدای AAC با ۱۹۲kbps، و `+faststart`.
- **Safe zone:** اینستاگرام عدد رسمی برای ریلز ارگانیک منتشر نکرده است. جمع‌بندی منابع:
  - حدود ۲۵۰ تا ۲۷۰ پیکسل بالا را خالی بگذارید.
  - حدود ۳۴۰ تا ۴۲۰ پیکسل پایین را خالی بگذارید (کپشن و نام پیج).
  - حدود ۱۲۰ پیکسل سمت راست را خالی بگذارید (دکمه‌ها).
  - متن مهم را در محدوده‌ی تقریبی y بین ۲۷۰ و ۱۴۰۰ نگه دارید.
- **کاور:** یک فریم خوانا با متن کلیدی، که در کراپ ۴:۵ گرید پروفایل هم خوب دیده شود.
- **هوک ۰ تا ۲ ثانیه:** حرکت و متن از فریم اول. فریم اول هیچ‌وقت سیاه یا خالی نباشد.

---

## ۶. ابزارها: چه هستند، کی به کار می‌آیند، وضعیت ۲۰۲۶

### ۶.۱ موتور ساخت و رندر ویدیو

| ابزار | چیست | کی | نکته‌ی ۲۰۲۶ |
|---|---|---|---|
| **Remotion** | ویدیو با React؛ هر فریم تابعی از `useCurrentFrame` است | پروژه‌های پیچیده، چندلایه، داده‌محور، رندر سروری | برای افراد و شرکت‌های تا ۳ نفر رایگان است. شرکت‌های بزرگ‌تر لایسنس شرکتی لازم دارند |
| **Motion Canvas** | انیمیشن رویه‌ای (generator) روی canvas، با ادیتور زنده | ویدیوهای آموزشی، دیاگرام، کد، فرمول (MIT) | Revideo نسخه‌ی فورک‌شده با API رندر است |
| **HyperFrames** | HTML به ویدیو با تایم‌لاین seek‌شونده و استودیوی ویرایش | وقتی بخواهید خودتان در استودیو تغییر بدهید | نسخه‌ی اول ریلز با همین روش ساخته شد |
| **Theatre.js** | ادیتور بصری کی‌فریم برای وب | تنظیم دستی منحنی‌ها روی صحنه‌ی کدی | رندرکننده‌ی ویدیو نیست و ضبط جدا می‌خواهد |

### ۶.۲ موتورهای انیمیشن

| ابزار | قوت | نکته |
|---|---|---|
| **GSAP** | دقیق‌ترین تایم‌لاین؛ seek فریم‌به‌فریم | از ۲۰۲۵ با همه‌ی پلاگین‌ها کاملاً رایگان است، حتی تجاری: `MorphSVG`، `SplitText`، `DrawSVG`، `MotionPath`، `CustomEase`، `Flip`، `Physics2D`، `ScrollTrigger` |
| **GSAP MorphSVG** | تبدیل هر مسیر SVG به مسیر دیگر | ✗ به ✓، قطره به موج، لوگو به شکل |
| **Motion** (نام جدید Framer Motion) | spring طبیعی؛ نسخه‌ی React و JS خالص | `animate(sequence, {autoplay:false})` ساخت تایم‌لاین قابل seek را ممکن می‌کند، پس در رندر ویدیو هم قابل استفاده است. برای فنرهای UI عالی است |
| **Anime.js** | سبک؛ SVG، stagger، تایم‌لاین | نسخه‌ی ۴ فعلی است: `createTimeline`، ایمپورت‌های جدا، و پارامتر `ease` به جای `easing`. در نسخه‌ی دوم ریلز از نسخه‌ی ۳ استفاده شد |
| **Lottie / dotLottie** | پخش انیمیشن‌های After Effects (با Bodymovin) یا Lottie Creator | فقط اگر فایل JSON یا .lottie داشته باشیم. پلیر dotLottie روی Rust/WASM است، با WebGL2 و WebGPU |
| **Rive** | انیمیشن تعاملی با State Machine | برای اپ و وب. برای ویدیوی خطی معمولاً لازم نیست |
| **Lenis** | اسکرول نرم وب، همراه GSAP ScrollTrigger | فقط برای سایت (مثلاً سایت صفار). در ویدیو کاربردی ندارد |

### ۶.۳ گرافیک، سه‌بعدی، فیزیک

| ابزار | کار |
|---|---|
| **PixiJS** (v8) | گرافیک دوبعدی GPU؛ هزاران ذره و اسپرایت با فیلترهای blur و glow |
| **GLSL Shaders** | هر پیکسل با ریاضی ساخته می‌شود: نویز، fbm، مه، آب، نور، SDF، پست‌پروسس (grain، bloom، RGB split، dissolve) |
| **Three.js / React Three Fiber** | سه‌بعدی واقعی. در Remotion با `@remotion/three` و `ThreeCanvas` استفاده می‌شود؛ انیمیشن باید با `useCurrentFrame` باشد، نه `useFrame`. نسخه‌ی WebGPU هم دارد |
| **p5.js** | هنر جنریتیو: درخت، ذرات، الگو. حالت WEBGL هم دارد |
| **cannon-es** | فیزیک جسم صلب سه‌بعدی؛ برای ویدیو باید پیش‌شبیه‌سازی و ضبط شود |
| **Matter.js / Rapier** | جایگزین‌های فیزیک (دوبعدی، یا سریع‌تر با WASM) |

### ۶.۴ تدوین و خروجی

| ابزار | کار |
|---|---|
| **FFmpeg** | برش، چسباندن، میکس، کدک، صدا و رنگ. فیلترهای مهم: `loudnorm` (LUFS)، `ebur128` (اندازه‌گیری)، `amix`/`adelay` (میکس)، `silencedetect` (پیدا کردن مکث‌های ویس)، `lut3d`/`eq`/`curves` (رنگ)، `xfade` (ترنزیشن)، `minterpolate` (اسلوموشن)، `scale`/`crop`/`pad` |
| **ElevenLabs v3** | ویس با تگ‌های احساسی مثل `[warmly]` و `[pause]` و اعراب‌گذاری برای تلفظ |

---

## ۷. نقشه‌ی ویدیوی مرجع: هر بیت با چه تکنیکی ساخته می‌شود

| بیت ویدیوی مرجع | تکنیک | ابزار |
|---|---|---|
| خطوط متقاطع و گلیف‌های پرنده | Shape draw، Particles | GSAP، PixiJS |
| نقطه‌ی آبی، موج و خطوط بادبزنی | Glow، Trim paths، Stagger، Push-in | SVG، GSAP |
| دود و حلقه‌ی «connected» | Noise smoke، Shape morph، Iris reveal | GLSL، GSAP |
| ورود عکس | Pixel dissolve | GLSL |
| باکس پرسش و کارت‌ها | UI mockup، Typing، Zoom-to-button، Spiral fan | DOM، GSAP |
| «Seconds.» | Whiteout و بعد مستطیل آبی | GSAP |
| ادیتور و ارور قرمز | Color flood، Highlight، Morph ✗→✓ | GLSL، Anime.js، MorphSVG |
| مکعب وکسل | 3D low-poly | p5 WEBGL یا Three.js |
| کاغذ، برچسب‌ها و درخت | Zoom-out، Generative growth، Light leaks | p5، GLSL |
| آسمان، شعار و لوگو | Word swap، Logo reveal | GLSL، p5، GSAP |

---

## ۸. چک‌لیست کیفیت هر ادیت

1. فریم اول خالی نباشد و هوک در ۲ ثانیه‌ی اول دیده شود.
2. هر جمله‌ی ویس یک تصویر داشته باشد و متن روی صفحه کوتاه‌تر از ویس باشد.
3. هر ورود یک ease مشخص داشته باشد و هیچ حرکتی linear نباشد، مگر عمداً.
4. متن‌ها داخل safe zone باشند.
5. فارسی درست راست‌به‌چپ و با نیم‌فاصله باشد؛ «کُلُر» با اعراب.
6. رنگ‌ها محدود باشند: یک رنگ تأکید (آبی برند) و یک رنگ هشدار (قرمز).
7. برای هر حرکت یک افکت صوتی باشد، ducking زیر ویس انجام شود، و بلندی حدود ‎−15 LUFS باشد.
8. قبل از رندر کامل، از لحظه‌های کلیدی عکس گرفته و بررسی شود.
9. لحن محتوایی باشد، نه تبلیغاتی، و برند فقط در انتها بیاید.

---

## منابع

- [Webflow: GSAP 100% free](https://webflow.com/blog/gsap-becomes-free)
- [Codrops: SplitText to MorphSVG demos](https://tympanus.net/codrops/2025/05/14/from-splittext-to-morphsvg-5-creative-demos-using-free-gsap-plugins/)
- [Anime.js v3 → v4 migration](https://github.com/juliangarnier/anime/wiki/Migrating-from-v3-to-v4)
- [Remotion license & pricing](https://www.remotion.dev/docs/license/pricing)
- [Remotion vs Motion Canvas](https://www.remotion.dev/docs/compare/motion-canvas)
- [Remotion + Three.js](https://remotion.dev/docs/three)
- [Motion timeline sequences](https://motion.dev/docs/timeline-sequences)
- [LottieFiles vs Rive](https://lottiefiles.com/blog/lottie-animations/lottiefiles-or-rive)
- [dotLottie web](https://github.com/lottiefiles/dotlottie-web)
- [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md)
- [Figma: Principles in motion](https://www.figma.com/blog/principles-in-motion/)
- [Motion design glossary](https://www.designshifu.com/blog/motion-design-glossary)
- [StudioBinder: types of transitions](https://www.studiobinder.com/blog/types-of-editing-transitions/)
- [Vimeo: J-cuts and L-cuts](https://vimeo.com/blog/post/guide-to-film-cuts)
- [Reels safe zones (Hopper HQ)](https://www.hopperhq.com/blog/instagram-reel-size/)
- [Remotion social safe zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)
