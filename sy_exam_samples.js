/* أسئلة تدريبية بأسلوب النماذج الوزارية السورية — محتوى أصلي (ليست نسخاً من أوراق دورات رسمية) */
'use strict';

/**
 * كل نموذج: مصفوفة أسئلة كاملة (type, text, options, answer, mark/weight, …)
 * الهيكل مستوحى من القوالب الوزارية المنشورة (تاسع / بكالوريا) دون نسخ نص الأوراق المحمية.
 */
const SY_OFFICIAL_STYLE_EXAMS = {
  'الرياضيات|التاسع': () => [
    {
      type: 'اختيار من متعدد', weight: 7, mark: 7,
      text: 'أولاً — السؤال الأول: في كل مما يأتي أربع إجابات مقترحة واحدة فقط منها صحيحة؛ دلّ عليها.<br><br><strong>1)</strong> حل المعادلة: <span class="math">2x − 5 = 7</span> هو:',
      options: ['x = 1', 'x = 6', 'x = −6', 'x = 2'],
      correctIndex: 1,
      answer: 'x = 6'
    },
    {
      type: 'اختيار من متعدد', weight: 7, mark: 6,
      text: '<strong>2)</strong> إذا كان <span class="math">f(x) = 2x + 1</span> فإن <span class="math">f(3)</span> يساوي:',
      options: ['5', '6', '7', '8'],
      correctIndex: 2,
      answer: '7'
    },
    {
      type: 'اختيار من متعدد', weight: 6, mark: 7,
      text: '<strong>3)</strong> في مثلث قائم الزاوية، إذا كان طولا ساقيه 3 و 4 فإن طول الوتر يساوي:',
      options: ['5', '6', '7', '12'],
      correctIndex: 0,
      answer: '5'
    },
    {
      type: 'صح أو خطأ', weight: 15, mark: 15,
      text: 'أولاً — السؤال الثاني: ضع كلمة <strong>صح</strong> أو <strong>غلط</strong> أمام كل عبارة:<br>1) مجموع زوايا المثلث يساوي 180°.<br>2) المعادلة <span class="math">x² = −4</span> لها حل في مجموعة الأعداد الحقيقية.<br>3) التابع الخطي بيانُه مستقيم.',
      tfAnswer: 'صح',
      answer: '1) صح — 2) غلط — 3) صح'
    },
    {
      type: 'أكمل الفراغ', weight: 15, mark: 15,
      text: 'أولاً — السؤال الثالث: أكمل العبارات الآتية لتكون صحيحة:<br>1) ميل المستقيم الذي معادلته <span class="math">y = 3x − 2</span> هو .........<br>2) محيط الدائرة التي نصف قطرها r يساوي .........<br>3) احتمال ظهور وجه زوجي عند رمي حجر نرد منتظم مرة واحدة يساوي .........',
      answer: '1) 3 — 2) 2πr — 3) 1/2'
    },
    {
      type: 'مسألة', weight: 12, mark: 12,
      text: 'ثانياً — التمرين الأول (التابع): ليكن التابع <span class="math">f(x) = −x + 4</span>.<br>أ) أوجد <span class="math">f(0)</span> و <span class="math">f(2)</span>.<br>ب) هل التابع متزايد أم متناقص؟ علل.<br>ج) ارسم بيان التابع على المجال <span class="math">[0 ، 4]</span>.',
      answer: 'أ) 4 و 2 — ب) متناقص لأن الميل سالب — ج) مستقيم من (0,4) إلى (4,0)'
    },
    {
      type: 'مسألة', weight: 12, mark: 12,
      text: 'ثانياً — التمرين الثاني (العبارات الجبرية): بسّط العبارة:<br><span class="math">(2x + 3)(x − 1) − (x² − 4)</span>',
      answer: 'x² + x + 1'
    },
    {
      type: 'مسألة', weight: 12, mark: 12,
      text: 'ثانياً — التمرين الثالث (الاحتمال): صندوق فيه 5 كرات حمراء و 3 زرقاء و 2 خضراء. سُحبت كرة عشوائياً.<br>أ) ما احتمال أن تكون حمراء؟<br>ب) ما احتمال ألا تكون زرقاء؟',
      answer: 'أ) 5/10 = 1/2 — ب) 8/10 = 4/5'
    },
    {
      type: 'مسألة', weight: 14, mark: 14, figure: 'right_triangle',
      text: 'ثانياً — التمرين الرابع (هندسة): مثلث ABC قائم في A، فيه <span class="math">AB = 6</span> و <span class="math">AC = 8</span>.<br>أ) احسب طول BC.<br>ب) احسب مساحة المثلث.<br>ج) احسب <span class="math">cos∠B</span>.',
      answer: 'أ) 10 — ب) 24 — ج) 6/10 = 3/5',
      sideCaption: 'الشكل (1) — مثلث قائم ABC'
    },
    {
      type: 'مسألة', weight: 20, mark: 20,
      text: 'ثالثاً — المسألة الأولى: حل جملة المعادلتين الآتيتين بطريقة التعويض أو الجمع:<br><span class="math">\\{ x + y = 7 \\\\ 2x − y = 2 \\}</span>',
      answer: 'x = 3 ، y = 4'
    },
    {
      type: 'مسألة', weight: 20, mark: 20, figure: 'circle_center',
      text: 'ثالثاً — المسألة الثانية (هندسة): دائرة مركزها O ونصف قطرها 5 سم. وتر AB يبعد عن المركز مسافة 3 سم.<br>أ) احسب طول الوتر AB.<br>ب) إذا كانت الزاوية المركزية <span class="math">∠AOB = 90°</span>، احسب طول القوس AB (بدلالة π).',
      answer: 'أ) 8 سم — ب) (5π)/2 سم',
      sideCaption: 'الشكل (3) — دائرة ووتر'
    }
  ],

  'الرياضيات|الثالث الثانوي العلمي': () => [
    {
      type: 'اختيار من متعدد', weight: 5, mark: 25,
      text: 'أولاً — اختر الإجابة الصحيحة (نمط وزاري — سلم تقريبي 600):<br><br><strong>1)</strong> نهاية المتتالية <span class="math">uₙ = 1/n</span> عندما <span class="math">n → ∞</span> هي:',
      options: ['1', '0', '∞', 'غير موجودة'],
      correctIndex: 1,
      answer: '0'
    },
    {
      type: 'اختيار من متعدد', weight: 4, mark: 25,
      text: '<strong>2)</strong> مشتق التابع <span class="math">f(x) = x³</span> هو:',
      options: ['3x', '3x²', 'x²', '3x³'],
      correctIndex: 1,
      answer: '3x²'
    },
    {
      type: 'اختيار من متعدد', weight: 4, mark: 25,
      text: '<strong>3)</strong> إذا كان <span class="math">z = 2 + 3i</span> فإن |z| يساوي:',
      options: ['5', '√13', '√5', '13'],
      correctIndex: 1,
      answer: '√13'
    },
    {
      type: 'اختيار من متعدد', weight: 4, mark: 25,
      text: '<strong>4)</strong> التكامل غير المحدود لـ <span class="math">∫ 2x dx</span> يساوي:',
      options: ['x² + C', '2x² + C', 'x + C', '2 + C'],
      correctIndex: 0,
      answer: 'x² + C'
    },
    {
      type: 'مقالي', weight: 20, mark: 120,
      text: 'ثانياً — أجب عن الأسئلة الآتية:<br><br><strong>س1:</strong> ادرس اطّراد المتتالية المعرفة بـ <span class="math">uₙ = 3n − 1</span> وأوجد حدها إن وُجد.<br><strong>س2:</strong> احسب <span class="math">lim_{x→2} (x² − 4)/(x − 2)</span>.<br><strong>س3:</strong> أوجد معادلة المماس لمنحني <span class="math">y = x²</span> عند النقطة التي فاصلتها x = 1.',
      answer: 'س1: متزايدة وغير محدودة — س2: 4 — س3: y = 2x − 1'
    },
    {
      type: 'مسألة', weight: 30, mark: 180,
      text: 'ثالثاً — حل التمارين الآتية:<br><br><strong>تمرين 1 (عقدية):</strong> ليكن <span class="math">z = 1 + i</span>. اكتب z بالشكل المثلثي ثم احسب z⁴.<br><strong>تمرين 2 (احتمال):</strong> رُمي حجر نرد مرتين. ما احتمال أن يكون مجموع النتيجتين أكبر من أو يساوي 10؟<br><strong>تمرين 3 (فراغ):</strong> في معلم متعامد، النقاط A(1,0,0) و B(0,1,0) و C(0,0,1). احسب مساحة المثلث ABC.',
      answer: 'تمرين1: √2 cis(π/4) ، z⁴ = −4 — تمرين2: 6/36=1/6 — تمرين3: √3/2'
    },
    {
      type: 'مسألة', weight: 33, mark: 200,
      text: 'رابعاً — حل المسألتين الآتيتين:<br><br><strong>المسألة الأولى (تحليل):</strong> ليكن التابع <span class="math">f(x) = x³ − 3x + 2</span> على ℝ.<br>1) احسب f′(x) وادرس إشارتها.<br>2) شكّل جدول تغيرات f.<br>3) ارسم مخططاً بيانياً تقريبياً معيناً بالقيم الحدية.<br>4) احسب مساحة المجال المحصور بين المنحني ومحور الفواصل على [0 ، 1] إن أمكن.<br><br><strong>المسألة الثانية (هندسة فراغية):</strong> المستقيمان (D₁) و (D₂) في الفراغ بمعادلتين وسيطيتين معلومتين لدى المدرّس (ضع إحداثيات مناسبة).<br>1) بيّن إن كانا متوازيين أو متقاطعين أو متخالفين.<br>2) أوجد إن وُجدت نقطة تقاطعهما.<br>3) احسب بعد نقطة معلومة عن أحد المستقيمين.',
      answer: 'المسألة1: f′=3(x²−1)؛ قيم حدية عند ±1؛ تكامل على [0,1] = 1.5 — المسألة2: حسب المعطيات التي يضعها المدرّس'
    }
  ],

  'اللغة العربية|التاسع': () => [
    {
      type: 'تحليل نص', weight: 30, mark: 30,
      text: 'أولاً — النصوص (الفهم والتحليل): اقرأ النص الآتي ثم أجب:<br><br><em>«الوطنُ ظلٌّ يأوي إليه المرءُ، ومدرسةٌ يتعلّم فيها معنى الانتماء. من أحبّ وطنه صان ترابَه، وسعى في رقيّ أهله، ولم يبخل عليه بعلمٍ أو عمل.»</em><br><br>1) ما الفكرة العامة للنص؟<br>2) استخرج من النص مرادف «يحتمي» وضد «بخل».<br>3) ما القيمة التربوية التي يدعو إليها الكاتب؟<br>4) اشرح الصورة في عبارة «الوطنُ ظلٌّ».',
      answer: '1) حب الوطن والعمل لأجله — 2) يأوي / سعى أو لم يبخل — 3) الانتماء والعمل — 4) تشبيه الوطن بالظل للحماية'
    },
    {
      type: 'تحليل نص', weight: 15, mark: 15,
      text: 'ثانياً — التذوق الجمالي:<br>1) استخرج محسناً بديعياً من النص وبيّن نوعه.<br>2) ما نوع الأسلوب في جملة «من أحبّ وطنه صان ترابه»؟ خبر أم إنشاء؟',
      answer: '1) طباق أو مقابلة إن وُجدت / جناس إن لزم — 2) خبر'
    },
    {
      type: 'إعراب', weight: 25, mark: 25,
      text: 'ثالثاً — القواعد والنحو والصرف والإملاء:<br>1) أعرب ما تحته خط: <u>الوطنُ</u> ظلٌّ يأوي إليه <u>المرءُ</u>.<br>2) استخرج من النص اسماً مشتقاً وبيّن نوعه.<br>3) علّل كتابة الهمزة في كلمة «يأوي».<br>4) حوّل الفعل «سعى» إلى اسم فاعل.',
      answer: '1) الوطن: مبتدأ مرفوع — المرء: فاعل مرفوع — 2) حسب الاستخراج — 3) همزة متوسطة على ألف — 4) ساعٍ'
    },
    {
      type: 'مقالي', weight: 30, mark: 30,
      text: 'رابعاً — التعبير الكتابي:<br><strong>أ) تعبير إجباري:</strong> اكتب موضوعاً مترابطاً (لا يقل عن 12 سطراً) في: «العلم سبيل نهضة الأوطان».<br><strong>ب) تعبير اختياري (اختر واحداً):</strong><br>— اكتب رسالة إلى صديق تهنئه بنجاحه.<br>— صف مشهداً من حياة المدرسة.',
      answer: 'يُصحَّح وفق سلامة اللغة والترابط والفكرة'
    }
  ],

  'الفيزياء|التاسع': () => [
    {
      type: 'اختيار من متعدد', weight: 12, mark: 12,
      text: 'أولاً — اختر الإجابة الصحيحة:<br><br><strong>1)</strong> وحدة قياس القوة في الجملة الدولية هي:',
      options: ['جول', 'نيوتن', 'واط', 'باسكال'],
      correctIndex: 1,
      answer: 'نيوتن'
    },
    {
      type: 'اختيار من متعدد', weight: 13, mark: 13,
      text: '<strong>2)</strong> إذا تحركت سيارة بسرعة ثابتة على خط مستقيم فإن محصلة القوى المؤثرة فيها:',
      options: ['أكبر من الصفر', 'تساوي الصفر', 'أقل من وزنها', 'تساوي كتلتها'],
      correctIndex: 1,
      answer: 'تساوي الصفر'
    },
    {
      type: 'علل', weight: 25, mark: 25,
      text: 'ثانياً — أعطِ تفسيراً علمياً دقيقاً:<br>1) يشعر راكب المصعد بثقل ظاهري أكبر عند بدء الصعود.<br>2) يُستخدم الفلين في سترات النجاة.',
      answer: '1) تسارع للأعلى يزيد القوة الناظمية — 2) كثافة أقل من الماء فيطفو'
    },
    {
      type: 'مقالي', weight: 20, mark: 20,
      text: 'ثالثاً — أجب نظرياً:<br>1) اكتب نص قانون نيوتن الثاني.<br>2) عرّف الضغط واكتب قانونه مع الواحدات.',
      answer: '1) ΣF = m a — 2) P = F/A بوحدة باسكال'
    },
    {
      type: 'مسألة', weight: 30, mark: 30, figure: 'forces_vectors',
      text: 'رابعاً — المسألة: جسم كتلته 2 kg يسقط سقوطاً حراً من ارتفاع 5 m (خذ g = 10 m/s²).<br>1) احسب سرعة الجسم لحظة وصوله الأرض.<br>2) احسب طاقته الحركية عندئذٍ.<br>3) احسب زمن السقوط.',
      answer: '1) 10 m/s — 2) 100 J — 3) 1 s',
      sideCaption: 'الشكل (1) — قوى على الجسم'
    }
  ],

  'الكيمياء|التاسع': () => [
    {
      type: 'اختيار من متعدد', weight: 12, mark: 12,
      text: 'أولاً — اختر الإجابة الصحيحة:<br><strong>1)</strong> الرمز الكيميائي للماء هو:',
      options: ['H₂O₂', 'H₂O', 'HO₂', 'H₂'],
      correctIndex: 1,
      answer: 'H₂O'
    },
    {
      type: 'اختيار من متعدد', weight: 13, mark: 13,
      text: '<strong>2)</strong> في الجدول الدوري، تُرتَّب العناصر وفق:',
      options: ['الكتلة الذرية فقط', 'العدد الذري', 'الكثافة', 'اللون'],
      correctIndex: 1,
      answer: 'العدد الذري'
    },
    {
      type: 'علل', weight: 25, mark: 25,
      text: 'ثانياً — علل:<br>1) يُحفظ الصوديوم تحت الكيروسين.<br>2) يُعدّ تفاعل احتراق الميثان تفاعلاً ناشرًا للحرارة.',
      answer: '1) شديد التفاعل مع الماء والهواء — 2) يحرر طاقة حرارية'
    },
    {
      type: 'مقالي', weight: 20, mark: 20,
      text: 'ثالثاً — اكتب المعادلات الموزونة:<br>1) احتراق الكربون في الأكسجين.<br>2) تفاعل حمض كلور الماء مع هيدروكسيد الصوديوم.',
      answer: '1) C + O₂ → CO₂ — 2) HCl + NaOH → NaCl + H₂O'
    },
    {
      type: 'مسألة', weight: 30, mark: 30,
      text: 'رابعاً — مسألة حسابية: كتلة عينة من كربونات الكالسيوم CaCO₃ تساوي 50 g (الكتل الذرية: Ca=40, C=12, O=16).<br>1) احسب الكتلة المولية لـ CaCO₃.<br>2) احسب عدد المولات في العينة.<br>3) ما كتلة الكربون في العينة؟',
      answer: '1) 100 g/mol — 2) 0.5 mol — 3) 6 g'
    }
  ],

  'علم الأحياء|التاسع': () => [
    {
      type: 'اختيار من متعدد', weight: 25, mark: 25,
      text: 'أولاً — اختر الإجابة الصحيحة:<br><strong>1)</strong> الوحدة الأساسية لبنية الكائن الحي هي:',
      options: ['النسيج', 'الخلية', 'العضو', 'الجهاز'],
      correctIndex: 1,
      answer: 'الخلية'
    },
    {
      type: 'علل', weight: 25, mark: 25,
      text: 'ثانياً — فسّر علمياً:<br>1) أهمية الميتوكوندريا في الخلية.<br>2) ضرورة التلقيح ضد بعض الأمراض.',
      answer: '1) إنتاج الطاقة ATP — 2) اكتساب مناعة نوعية'
    },
    {
      type: 'قارن', weight: 25, mark: 25,
      text: 'ثالثاً — قارن في جدول بين: الانقسام المتساوي والانقسام المنصّف من حيث عدد الخلايا الناتجة وعدد الصبغيات.',
      answer: 'متساوٍ: خليتان بنفس العدد — منصّف: أربع خلايا بنصف العدد'
    },
    {
      type: 'مقالي', weight: 25, mark: 25,
      text: 'رابعاً — أجب:<br>1) عرّف الوراثة.<br>2) اذكر مثالاً على صفة وراثية ومثالاً على صفة مكتسبة.',
      answer: '1) انتقال الصفات عبر الأجيال — 2) لون العينين / مهارة رياضية'
    }
  ],

  'الفيزياء|الثالث الثانوي العلمي': () => [
    {
      type: 'اختيار من متعدد', weight: 10, mark: 40,
      text: 'السؤال الأول — أربع أسئلة اختيار من متعدد:<br><strong>1)</strong> وحدة قياس التواتر هي:',
      options: ['هرتز', 'واط', 'جول', 'تسلا'],
      correctIndex: 0,
      answer: 'هرتز'
    },
    {
      type: 'مقالي', weight: 10, mark: 40,
      text: 'السؤال الثاني — أجب عن اثنين مما يأتي:<br>أ) اكتب العلاقة بين الدور والتواتر لنواس ثقلي بسيط.<br>ب) عرّف الحقل المغناطيسي ووحدة قياسه.<br>ج) اذكر نص قانون أوم لجزء من دارة.',
      answer: 'أ) T=1/f — ب) B بوحدة تسلا — ج) U = R I'
    },
    {
      type: 'علل', weight: 12, mark: 50,
      text: 'السؤال الثالث — أجب عن اثنين:<br>أ) لماذا يُفضَّل نقل الطاقة الكهربائية بتوتر عالٍ؟<br>ب) علّل ظهور قوة لورنتز على شحنة متحركة في حقل مغناطيسي.<br>ج) فسّر ظاهرة التحريض الكهرطيسي باختصار.',
      answer: 'أ) لتقليل الضياع I²R — ب) F = q v ∧ B — ج) تغير التدفق يولّد قوة محركة'
    },
    {
      type: 'مقالي', weight: 8, mark: 30,
      text: 'السؤال الرابع (إجباري): اكتب قانون حفظ الطاقة الميكانيكية لحركة نوّاس عند إهمال الاحتكاك.',
      answer: 'E = Ec + Ep = ثابت'
    },
    {
      type: 'مسألة', weight: 60, mark: 240, figure: 'pendulum',
      text: 'السؤال الخامس — أربع مسائل:<br><strong>م1:</strong> نوّاس ثقلي طوله 1 m و g = 10. احسب دوره الصغير الاهتزاز.<br><strong>م2:</strong> مقاومة 10 Ω يمر فيها تيار 2 A. احسب الاستطاعة الحرارية المتحررة خلال 5 s.<br><strong>م3:</strong> وشيعة عدد لفاتها 200 ومساحة مقطعها 20 cm² في حقل 0.5 T عمودي على المقطع. احسب التدفق.<br><strong>م4:</strong> جسم كتلته 0.5 kg مربوط بنابض ثابت مرونته 50 N/m يُزاح 4 cm. احسب الطاقة الكامنة المرنة.',
      answer: 'م1: ≈2 s — م2: 200 J — م3: 0.02 Wb — م4: 0.04 J',
      sideCaption: 'الشكل (1) — نوّاس ثقلي'
    }
  ],

  'اللغة الإنكليزية|التاسع': () => (typeof composeEnglishOfficialExam === 'function'
    ? composeEnglishOfficialExam('التاسع', [])
    : []),

  'الرياضيات|السابع': () => [
    {
      type: 'اختيار من متعدد', weight: 12, mark: 12,
      text: 'أولاً — اختر الإجابة الصحيحة:<br><strong>1)</strong> ناتج <span class="math">(-3) + 8</span> يساوي:',
      options: ['−11', '5', '−5', '11'],
      correctIndex: 1,
      answer: '5'
    },
    {
      type: 'اختيار من متعدد', weight: 13, mark: 13,
      text: '<strong>2)</strong> قيمة العبارة <span class="math">2³</span> تساوي:',
      options: ['6', '8', '9', '5'],
      correctIndex: 1,
      answer: '8'
    },
    {
      type: 'مسألة', weight: 25, mark: 25,
      text: 'ثانياً — الجبر: حل المعادلة <span class="math">3x − 6 = 9</span> ثم تحقق من الحل.',
      answer: 'x = 5'
    },
    {
      type: 'مسألة', weight: 25, mark: 25,
      text: 'ثالثاً — الهندسة: مثلث متساوي الساقين قاعدته 10 cm وساقاه 13 cm لكل منهما. احسب محيطه.',
      answer: '36 cm'
    },
    {
      type: 'مسألة', weight: 25, mark: 25,
      text: 'رابعاً — المسألة: اشترى أحمد 4 دفاتر بـ 200 ل.س للدفتر الواحد، وباعها بربح 25% عن كل دفتر. احسب سعر المبيع للدفتر الواحد ثم مجموع ما قبضه.',
      answer: '250 ل.س للدفتر — المجموع 1000 ل.س'
    }
  ],

  'الرياضيات|الثامن': () => [
    {
      type: 'اختيار من متعدد', weight: 20, mark: 20,
      text: 'أولاً — اختر الصحيح: تحليل <span class="math">x² − 9</span> هو:',
      options: ['(x−3)(x+3)', '(x−9)(x+1)', '(x−3)²', 'x(x−9)'],
      correctIndex: 0,
      answer: '(x−3)(x+3)'
    },
    {
      type: 'مسألة', weight: 25, mark: 25,
      text: 'ثانياً — حل المتراجحة: <span class="math">2x + 1 &lt; 7</span> ومثّل مجموعة الحلول على مستقيم الأعداد.',
      answer: 'x &lt; 3'
    },
    {
      type: 'مسألة', weight: 25, mark: 25,
      text: 'ثالثاً — هندسة: في دائرة نصف قطرها 10 cm، وتر طوله 12 cm. احسب بعد الوتر عن المركز.',
      answer: '8 cm'
    },
    {
      type: 'مسألة', weight: 30, mark: 30,
      text: 'رابعاً — مسألة فيثاغورس: مثلث قائم، ساقيه 5 و 12. احسب الوتر ثم المساحة.',
      answer: 'الوتر 13 — المساحة 30'
    }
  ]
};

/** ربط صفوف قريبة بنفس النموذج */
const SY_EXAM_GRADE_FALLBACK = {
  'الثالث الثانوي الأدبي': 'الثالث الثانوي العلمي',
  'الثاني الثانوي العلمي': 'الثالث الثانوي العلمي',
  'الأول الثانوي': 'التاسع',
  'السادس': 'السابع',
  'الخامس': 'السابع',
  'الرابع': 'السابع'
};

function getOfficialStyleExamKey(grade, subject) {
  const direct = `${subject}|${grade}`;
  if (SY_OFFICIAL_STYLE_EXAMS[direct]) return direct;
  const fb = SY_EXAM_GRADE_FALLBACK[grade];
  if (fb && SY_OFFICIAL_STYLE_EXAMS[`${subject}|${fb}`]) return `${subject}|${fb}`;
  // مواد فيزياء/كيمياء مشتركة أحياناً للتاسع
  if (subject === 'الفيزياء' && SY_OFFICIAL_STYLE_EXAMS[`الفيزياء|${grade}`]) return `الفيزياء|${grade}`;
  return null;
}

function getOfficialStyleExam(grade, subject, lesson) {
  const key = getOfficialStyleExamKey(grade, subject);
  if (!key || !SY_OFFICIAL_STYLE_EXAMS[key]) return null;
  const items = SY_OFFICIAL_STYLE_EXAMS[key]().map((q) => ({
    ...q,
    options: q.options ? [...q.options] : undefined
  }));
  // الأشكال تُرفق مرة واحدة فقط عبر withExamFigures حسب المادة
  return items;
}

function hasOfficialStyleExam(grade, subject) {
  return !!getOfficialStyleExamKey(grade, subject);
}

/* ========== بنك أسئلة مربوط بالوحدات ========== */
const SY_UNIT_QUESTION_BANK = {
  m9u1: [
    { type: 'اختيار من متعدد', text: 'ناتج <span class="math">\\frac{2}{3} + \\frac{1}{6}</span> يساوي:', options: ['1/2', '5/6', '3/6', '1'], correctIndex: 1, answer: '5/6', difficulty: 'سهل' },
    { type: 'مسألة', text: 'بسّط ثم احسب: <span class="math">\\frac{3}{4} × \\frac{8}{9} − \\frac{1}{6}</span>', answer: '1/2', difficulty: 'متوسط' }
  ],
  m9u2: [
    { type: 'اختيار من متعدد', text: 'قيمة <span class="math">2⁴ × 2⁻¹</span> تساوي:', options: ['2³', '2⁵', '4', '8'], correctIndex: 0, answer: '2³', difficulty: 'سهل' },
    { type: 'مسألة', text: 'بسّط العبارة الرمزية: <span class="math">3(x − 2) − 2(x + 1)</span>', answer: 'x − 8', difficulty: 'متوسط' }
  ],
  m9u3: [
    { type: 'مسألة', text: 'حل المعادلة: <span class="math">5x − 7 = 3x + 9</span> ثم تحقق.', answer: 'x = 8', difficulty: 'متوسط' },
    { type: 'مسألة', text: 'حل المتراجحة ومثّل الحل: <span class="math">4x + 1 ≤ 13</span>', answer: 'x ≤ 3', difficulty: 'متوسط' }
  ],
  m9u4: [
    { type: 'مسألة', text: 'حل جملة المعادلتين: <span class="math">\\{ x + 2y = 8 \\\\ 3x − y = 3 \\}</span>', answer: 'x = 2 ، y = 3', difficulty: 'صعب' },
    { type: 'اختيار من متعدد', text: 'إذا كان <span class="math">x + y = 5</span> و <span class="math">x − y = 1</span> فإن x يساوي:', options: ['2', '3', '4', '5'], correctIndex: 1, answer: '3', difficulty: 'سهل' }
  ],
  m9u5: [
    { type: 'مسألة', text: 'ليكن <span class="math">f(x) = −2x + 6</span>. أوجد f(0) و f(3)، وبيّن إن كان متزايداً أم متناقصاً، ثم ارسم بيانه على [0 ، 3].', answer: '6 و 0 — متناقص — مستقيم', difficulty: 'متوسط' },
    { type: 'اختيار من متعدد', text: 'ميل التابع <span class="math">f(x) = 4x − 1</span> هو:', options: ['−1', '1', '4', '0'], correctIndex: 2, answer: '4', difficulty: 'سهل' }
  ],
  m9u6: [
    { type: 'مسألة', text: 'صندوق فيه 4 كرات حمراء و 6 زرقاء. سُحبت كرة عشوائياً. احسب احتمال أن تكون زرقاء، واحتمال ألا تكون حمراء.', answer: '3/5 و 3/5', difficulty: 'متوسط' },
    { type: 'أكمل الفراغ', text: 'متوسط الأعداد 4 ، 6 ، 10 ، 12 يساوي ......... ومداها يساوي .........', answer: '8 و 8', difficulty: 'سهل' }
  ],
  m9u7: [
    { type: 'مسألة', figure: 'right_triangle', text: 'في مثلث قائم، زاوية حادة قياسها 30° والوتر 10 cm. احسب طولي الضلعين الآخرين.', answer: '5 و 5√3', difficulty: 'متوسط' },
    { type: 'اختيار من متعدد', figure: 'right_triangle', text: 'في مثلث قائم، <span class="math">sin θ = المقابل / الوتر</span>. إذا كان المقابل 3 والوتر 5 فإن sin θ =', options: ['3/4', '3/5', '4/5', '5/3'], correctIndex: 1, answer: '3/5', difficulty: 'سهل' }
  ],
  m9u8: [
    { type: 'مسألة', figure: 'circle_central', text: 'دائرة نصف قطرها 6 cm. احسب طول وتر يقابل زاوية مركزية 60°، ثم طول القوس المقابل (بدلالة π).', answer: 'الوتر 6 — القوس 2π', difficulty: 'صعب' },
    { type: 'صح أو خطأ', figure: 'circle_center', text: 'الزاوية المحيطية التي تحصر القوس نفسه تساوي نصف الزاوية المركزية.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' }
  ],
  m9u9: [
    { type: 'مسألة', figure: 'pythagoras', text: 'مثلث قائم ساقيه 9 و 12. احسب الوتر ثم المساحة.', answer: '15 و 54', difficulty: 'متوسط' },
    { type: 'مسألة', figure: 'cylinder', text: 'أسطوانة نصف قطر قاعدتها 3 cm وارتفاعها 10 cm. احسب حجمها (π ≈ 3.14).', answer: '≈ 282.6 cm³', difficulty: 'متوسط' }
  ],
  m7u1: [
    { type: 'اختيار من متعدد', text: 'ناتج <span class="math">(-5) + 12</span> =', options: ['−17', '7', '−7', '17'], correctIndex: 1, answer: '7' },
    { type: 'مسألة', text: 'احسب: <span class="math">(-3)² − 4 × (−2)</span>', answer: '17' }
  ],
  m7u2: [
    { type: 'مسألة', text: 'حل: <span class="math">2(x + 3) = 14</span>', answer: 'x = 4' },
    { type: 'مسألة', text: 'بسّط: <span class="math">5x − 2x + 7 − 1</span>', answer: '3x + 6' }
  ],
  m7u4: [
    { type: 'مسألة', text: 'زاويتا مثلث 50° و 60°. احسب الزاوية الثالثة.', answer: '70°' }
  ],
  m8u1: [
    { type: 'اختيار من متعدد', text: 'تحليل <span class="math">x² − 16</span>:', options: ['(x−4)(x+4)', '(x−8)²', 'x(x−16)', '(x−4)²'], correctIndex: 0, answer: '(x−4)(x+4)' }
  ],
  m8u5: [
    { type: 'مسألة', text: 'مثلث قائم، ساقيه 8 و 15. احسب الوتر.', answer: '17' }
  ],
  m12u1: [
    { type: 'مسألة', text: 'متتالية حسابية حدها الأول 3 والأساس 4. أوجد u₁₀ ومجموع عشرة حدود أولى.', answer: 'u₁₀=39 ، S₁₀=210', difficulty: 'متوسط' }
  ],
  m12u3: [
    { type: 'مسألة', text: 'ليكن <span class="math">f(x)=x³−3x</span>. احسب f′(x) وادرس إشارتها، ثم عيّن القيم الحدية المحلية.', answer: "f′=3(x²−1)؛ حدية عند ±1", difficulty: 'صعب' }
  ],
  m12u5: [
    { type: 'مسألة', text: 'احسب <span class="math">∫₀¹ (2x + 1) dx</span> وفسّر الناتج كمساحة إن أمكن.', answer: '2', difficulty: 'متوسط' }
  ],
  m12u7: [
    { type: 'مسألة', text: 'اكتب <span class="math">z = √3 + i</span> بالشكل المثلثي ثم احسب z⁶.', answer: '2 cis(π/6) ؛ z⁶ = 64', difficulty: 'صعب' }
  ],
  p9u1: [
    { type: 'اختيار من متعدد', text: 'سيارة قطعت 120 km في 2 h. سرعتها الوسطية:', options: ['40 km/h', '60 km/h', '80 km/h', '100 km/h'], correctIndex: 1, answer: '60 km/h' },
    { type: 'مسألة', figure: 'forces_vectors', text: 'جسم يتحرك بانتظام بسرعة 8 m/s لمدة 5 s. احسب المسافة المقطوعة.', answer: '40 m' }
  ],
  p9u2: [
    { type: 'علل', figure: 'forces_vectors', text: 'لماذا يستمر الجسم المتحرك على خط مستقيم بسرعة ثابتة إن انعدمت محصلة القوى؟', answer: 'قانون نيوتن الأول (القصور الذاتي)' },
    { type: 'مسألة', figure: 'incline_block', text: 'جسم كتلته 4 kg تؤثر فيه قوة محصلة 20 N. احسب تسارعه.', answer: '5 m/s²' }
  ],
  p9u3: [
    { type: 'مسألة', figure: 'forces_vectors', text: 'رُفع جسم كتلته 2 kg شاقولياً بارتفاع 3 m (g=10). احسب الشغل المنجز ضد الجاذبية وطاقته الكامنة.', answer: '60 J' }
  ],
  p9u6: [
    { type: 'مسألة', figure: 'circuit_series', text: 'دارة فيها مقاومة 8 Ω وتوتر 24 V. احسب شدة التيار والاستطاعة.', answer: 'I=3 A ، P=72 W' }
  ],
  c9u1: [
    { type: 'اختيار من متعدد', text: 'العدد الذري يساوي عدد:', options: ['النترونات', 'البروتونات', 'الإلكترونات والنترونات', 'الجزيئات'], correctIndex: 1, answer: 'البروتونات' }
  ],
  c9u3: [
    { type: 'مسألة', text: 'كتلة مولية لـ H₂O تساوي 18 g/mol. ما عدد المولات في 36 g ماء؟', answer: '2 mol' }
  ],
  a9u1: [
    { type: 'تحليل نص', text: 'اقرأ: «الكتابُ خيرُ جليسٍ؛ يفتح أمامك أبواب المعرفة دون أن يطلب أجراً.»<br>1) الفكرة العامة؟ 2) استخرج تشبيهاً وبيّن طرفيه.', answer: 'فضل القراءة — تشبيه الكتاب بالجليس' }
  ],
  a9u2: [
    { type: 'إعراب', text: 'أعرب: <u>العلمُ</u> نورٌ يضيء <u>العقولَ</u>.', answer: 'العلم: مبتدأ — العقول: مفعول به' }
  ],
  a9u4: [
    { type: 'مقالي', text: 'اكتب موضوعاً (10–14 سطراً) في: «القراءة عادة تصنع العقول».', answer: 'يُصحَّح وفق الترابط واللغة' }
  ],
  b9u1: [
    { type: 'رسم', figure: 'animal_cell', text: 'سمِّ الأجزاء المشار إليها بالأرقام (1) و (2) و (3) و (4) على الشكل.', answer: '1 ميتوكوندريا — 2 نواة — 3 سيتوبلازم — 4 غشاء خلوي' },
    { type: 'اختيار من متعدد', text: 'تحمل المعلومات الوراثية في الخلية داخل:', options: ['الميتوكوندريا', 'النواة', 'الجدار', 'الفجوة'], correctIndex: 1, answer: 'النواة' }
  ],
  b9u4: [
    { type: 'رسم', figure: 'food_chain', text: 'سمِّ ما تشير إليه الأرقام (1) و (2) و (3) في الشكل، ثم بيّن أيها منتج وأيها مستهلك.', answer: '1 نبات (منتج) — 2 أرنب (مستهلك أول) — 3 ثعلب (مستهلك ثانٍ)' }
  ],
  e9u1: [
    { type: 'تحليل نص', text: 'Read: “Libraries help students learn quietly and find useful books.”<br>1) What do libraries help students do?<br>2) Find a word that means “silently”.', answer: '1) learn / find books — 2) quietly' }
  ],
  e9u2: [
    { type: 'اختيار من متعدد', text: 'Choose: She ...... English every day.', options: ['study', 'studies', 'studied', 'studying'], correctIndex: 1, answer: 'studies' }
  ],
  p12u1: [
    { type: 'مسألة', text: 'نوّاس ثقلي طوله L = 0.4 m و g = 10. احسب الدور للاهتزازات الصغيرة.', answer: 'T ≈ 1.26 s' }
  ],
  p12u2: [
    { type: 'مسألة', text: 'مقاومة 5 Ω يمر فيها 3 A. احسب التوتر والاستطاعة.', answer: 'U=15 V ، P=45 W' }
  ]
};

function cloneQ(q, extras = {}) {
  const merged = {
    ...q,
    ...extras,
    options: q.options ? [...q.options] : undefined,
    pairs: q.pairs ? q.pairs.map((p) => ({ ...p })) : undefined,
    weight: q.weight || 1,
    mark: q.mark || 0
  };
  // لا تُحمَّل الصورة هنا لتجنب التكرار؛ withExamFigures يتكفّل بذلك حسب المادة
  return merged;
}

function getQuestionsForUnit(unitId) {
  const list = SY_UNIT_QUESTION_BANK[unitId];
  if (!list || !list.length) return [];
  return list.map((q) => cloneQ(q, { unitId }));
}

/** بنك جاهز لصفوف الحلقة الأولى رياضيات (معرفات القالب) */
[
  ['الرياض_الأول_u1', 'عد'],
  ['الرياض_الثاني_u1', 'عد'],
  ['الرياض_الثالث_u1', 'عد'],
  ['الرياض_الرابع_u1', 'عد'],
  ['الرياض_الأول_u2', 'عمليات'],
  ['الرياض_الثاني_u2', 'عمليات'],
  ['الرياض_الثالث_u2', 'عمليات'],
  ['الرياض_الرابع_u2', 'عمليات'],
  ['الرياض_الأول_u3', 'هندسة'],
  ['الرياض_الثاني_u3', 'هندسة'],
  ['الرياض_الثالث_u3', 'هندسة'],
  ['الرياض_الرابع_u3', 'هندسة'],
  ['الرياض_الأول_u4', 'مسائل'],
  ['الرياض_الثاني_u4', 'مسائل'],
  ['الرياض_الثالث_u4', 'مسائل'],
  ['الرياض_الرابع_u4', 'مسائل']
].forEach(([id, kind]) => {
  if (SY_UNIT_QUESTION_BANK[id]) return;
  if (kind === 'عد') {
    SY_UNIT_QUESTION_BANK[id] = [
      { type: 'اختيار من متعدد', text: 'العدد الأكبر بين 45 و 54 و 39 هو:', options: ['45', '54', '39', '35'], correctIndex: 1, answer: '54', difficulty: 'سهل' },
      { type: 'أكمل الفراغ', text: 'اكتب العدد 36 بالحروف: ..........', answer: 'ستة وثلاثون', difficulty: 'سهل' },
      { type: 'مسألة', text: 'عدّ العناصر: 8 أقلام زرقاء و 7 حمراء. كم قلمًا كلها؟', answer: '15', difficulty: 'سهل' }
    ];
  } else if (kind === 'عمليات') {
    SY_UNIT_QUESTION_BANK[id] = [
      { type: 'اختيار من متعدد', text: 'ناتج <span class="math">36 + 28</span> =', options: ['54', '64', '62', '74'], correctIndex: 1, answer: '64', difficulty: 'سهل' },
      { type: 'مسألة', text: 'احسب: <span class="math">81 − 37</span>', answer: '44', difficulty: 'سهل' },
      { type: 'مسألة', text: 'مع ليلى 50 ل.س اشترت غرضاً بـ 27 ل.س. كم بقي معها؟', answer: '23 ل.س', difficulty: 'سهل' }
    ];
  } else if (kind === 'هندسة') {
    SY_UNIT_QUESTION_BANK[id] = [
      { type: 'اختيار من متعدد', text: 'شكل له 4 أضلاع متساوية و4 زوايا قائمة هو:', options: ['مثلث', 'مربع', 'دائرة', 'مستطيل غير مربع'], correctIndex: 1, answer: 'مربع', difficulty: 'سهل' },
      { type: 'مسألة', text: 'مربع ضلعه 7 cm. احسب محيطه.', answer: '28 cm', difficulty: 'سهل' },
      { type: 'مسألة', text: 'مستطيل طوله 9 cm وعرضه 4 cm. احسب محيطه.', answer: '26 cm', difficulty: 'متوسط' }
    ];
  } else {
    SY_UNIT_QUESTION_BANK[id] = [
      { type: 'مسألة', text: 'ثمن تفاحة 20 ل.س وتفاحتان. كم ثمن التفاحتين؟', answer: '40 ل.س', difficulty: 'سهل' },
      { type: 'مسألة', text: 'في الصف 32 طالباً غاب منهم 5. كم حاضراً؟', answer: '27', difficulty: 'سهل' },
      { type: 'اختيار من متعدد', text: 'ناتج <span class="math">10 + 10 + 5</span> =', options: ['20', '25', '30', '15'], correctIndex: 1, answer: '25', difficulty: 'سهل' }
    ];
  }
});

/** يولّد أسئلة امتحانية حقيقية (بأرقام ومعطيات) حسب الصف والمادة والوحدة — بدون قوالب فارغة */
function synthesizeUnitQuestions(unit, grade, subject) {
  const name = String(unit?.name || '');
  const topics = (unit?.topics || []).join(' ');
  const book = String(unit?.book || '');
  const blob = `${subject || ''} ${grade || ''} ${name} ${topics} ${book}`;
  const uid = unit?.id || '';
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c1';
  const qs = [];

  const add = (q) => qs.push(cloneQ(q, { unitId: uid }));

  // ——— رياضيات مرحلة أولى (1–4) ———
  if (subject === 'الرياضيات' && stage === 'c1') {
    if (/عد|أعداد|قراءة|كتابة/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'العدد التالي بعد 17 هو:', options: ['16', '18', '27', '71'], correctIndex: 1, answer: '18', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'اكتب بالحروف العدد 24: .......... ، والعدد الذي يسبق 30 هو ..........', answer: 'أربعة وعشرون — 29', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'في صندوق 9 كرات حمراء و 6 كرات زرقاء. كم عدد الكرات كلها؟ وكم يزيد الأحمر عن الأزرق؟', answer: '15 كرة — يزيد بـ 3', difficulty: 'متوسط' });
    } else if (/جمع|طرح|عمليات/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'ناتج <span class="math">28 + 17</span> =', options: ['35', '45', '44', '55'], correctIndex: 1, answer: '45', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'اشترى سامي 35 قلماً وأعطى صديقه 12 قلماً. كم قلماً بقي معه؟', answer: '23 قلماً', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب: <span class="math">64 − 29</span> ثم تحقق بالجمع.', answer: '35', difficulty: 'متوسط' });
    } else if (/شكل|قياس|طول|هندس/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'كم ضلعاً للمثلث؟', options: ['2', '3', '4', '5'], correctIndex: 1, answer: '3', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'مربع طول ضلعه 5 cm. احسب محيطه.', answer: '20 cm', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'مستطيل طوله 8 cm وعرضه 3 cm. احسب محيطه.', answer: '22 cm', difficulty: 'متوسط' });
    } else if (/حيات|تطبيق|مسائل/.test(blob)) {
      add({ type: 'مسألة', text: 'ثمن كتاب 150 ل.س وثمن دفتر 75 ل.س. اشتريت كتاباً ودفترين. كم دفعت؟', answer: '300 ل.س', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'حافلة تقل 48 طالباً نزل منها 19. كم طالباً بقي؟', answer: '29 طالباً', difficulty: 'سهل' });
      add({ type: 'اختيار من متعدد', text: 'ساعة تبدأ من 2 وتنتظر 3 ساعات. أي ساعة تصل؟', options: ['4', '5', '6', '3'], correctIndex: 1, answer: '5', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'ناتج <span class="math">9 + 6</span> =', options: ['14', '15', '16', '13'], correctIndex: 1, answer: '15', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'رتّب الأعداد تصاعدياً: 12 ، 7 ، 19 ، 4', answer: '4 ، 7 ، 12 ، 19', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب: <span class="math">40 − 18</span>', answer: '22', difficulty: 'سهل' });
    }
    return qs;
  }

  // ——— رياضيات 5–6 ———
  if (subject === 'الرياضيات' && stage === 'c2a') {
    if (/كسر|عشر/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الكسر المكافئ لـ <span class="math">\frac{1}{2}</span> هو:', options: ['2/5', '2/4', '3/5', '1/3'], correctIndex: 1, answer: '2/4', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب: <span class="math">\frac{3}{4} + \frac{1}{8}</span>', answer: '7/8', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'حوّل 0.75 إلى كسر عادي بأبسط صورة.', answer: '3/4', difficulty: 'سهل' });
    } else if (/مساحة|محيط|هندس/.test(blob)) {
      add({ type: 'مسألة', text: 'مستطيل طوله 12 cm وعرضه 5 cm. احسب المساحة والمحيط.', answer: 'المساحة 60 — المحيط 34', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'مساحة مربع ضلعه 6 cm تساوي:', options: ['24', '36', '12', '30'], correctIndex: 1, answer: '36', difficulty: 'سهل' });
    } else if (/إحصاء|جدول/.test(blob)) {
      add({ type: 'مسألة', text: 'درجات طالب: 8 ، 10 ، 7 ، 9. احسب المتوسط الحسابي.', answer: '8.5', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'أكبر عدد في المجموعة 3 ، 11 ، 7 ، 11 هو .......... ومدى المجموعة يساوي ..........', answer: '11 — 8', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'ناتج <span class="math">7 × 8</span> =', options: ['54', '56', '64', '48'], correctIndex: 1, answer: '56', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب: <span class="math">144 ÷ 12</span> ثم تحقق بالضرب.', answer: '12', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'اشترى تاجر 8 صناديق في كل منها 15 علبة. كم علبة اشتراها؟', answer: '120 علبة', difficulty: 'متوسط' });
    }
    return qs;
  }

  // ——— رياضيات 7–9 عامة إن لم يوجد بنك ———
  if (subject === 'الرياضيات' && stage === 'c2b') {
    if (/مثلث|زاوية|هندس|فيثاغور|دائر/.test(blob)) {
      add({ type: 'مسألة', figure: 'right_triangle', text: 'مثلث قائم ساقيه 6 cm و 8 cm. احسب طول الوتر ثم المساحة.', answer: 'الوتر 10 — المساحة 24', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'مجموع زوايا المثلث يساوي:', options: ['90°', '180°', '270°', '360°'], correctIndex: 1, answer: '180°', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'زاويتا مثلث 45° و 70°. احسب الزاوية الثالثة.', answer: '65°', difficulty: 'سهل' });
    } else if (/معادل|جبر|عبارة|قوى/.test(blob)) {
      add({ type: 'مسألة', text: 'حل المعادلة: <span class="math">3x − 5 = 16</span>', answer: 'x = 7', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'بسّط: <span class="math">4(x − 2) − 3(x + 1)</span>', answer: 'x − 11', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'قيمة <span class="math">(-2)³</span> =', options: ['8', '−8', '−6', '6'], correctIndex: 1, answer: '−8', difficulty: 'سهل' });
    } else if (/احتمال|إحصاء|نسب/.test(blob)) {
      add({ type: 'مسألة', text: 'صندوق فيه 5 كرات بيضاء و 3 حمراء. سُحبت كرة عشوائياً. ما احتمال أن تكون بيضاء؟', answer: '5/8', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب النسبة المئوية للعدد 15 من 60.', answer: '25%', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'ناتج <span class="math">(-4) + 9</span> =', options: ['−13', '5', '−5', '13'], correctIndex: 1, answer: '5', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'احسب: <span class="math">\frac{2}{5} + \frac{1}{10}</span>', answer: '1/2', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'مستطيل طوله 14 cm وعرضه 9 cm. احسب المساحة.', answer: '126 cm²', difficulty: 'سهل' });
    }
    return qs;
  }

  // ——— علوم مرحلة أولى ———
  if (subject === 'العلوم' && (stage === 'c1' || stage === 'c2a')) {
    if (/جسم|حواس|صحة/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'عضو الشم عند الإنسان هو:', options: ['الأذن', 'الأنف', 'العين', 'اللسان'], correctIndex: 1, answer: 'الأنف', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'غسل اليدين قبل الأكل يحمي من الأمراض.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' });
      add({ type: 'علل', text: 'لماذا يجب تنظيف الأسنان يومياً؟', answer: 'لحمايتها من التسوس والجراثيم', difficulty: 'سهل' });
    } else if (/نبات|حيوان|كائن/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'تحتاج النباتات للنمو إلى:', options: ['ضوء وماء وهواء', 'ملح فقط', 'ظلام تام', 'ثلج'], correctIndex: 0, answer: 'ضوء وماء وهواء', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'الحيوانات التي تتغذى على النباتات تسمى ..........', answer: 'عاشبة / مستهلك أول', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'السمكة تتنفس بالرئتين مثل الإنسان.', tfAnswer: 'خطأ', answer: 'خطأ (بالخياشيم)', difficulty: 'متوسط' });
    } else if (/مادة|مواد/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الماء في حالته السائلة عند درجة حرارة الغرفة يكون:', options: ['صلباً', 'سائلًا', 'غازاً', 'بلازما'], correctIndex: 1, answer: 'سائلًا', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'اذكر حالتين للمادة وأعطِ مثالاً لكل حالة.', answer: 'صلب: حجر — سائل: ماء — غاز: هواء', difficulty: 'سهل' });
    } else if (/طقس|فصل|بيئة|أرض|فضاء/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الفصل الذي تكثر فيه الأمطار غالباً في بلادنا هو:', options: ['الصيف', 'الشتاء', 'الخريف فقط', 'الربيع فقط'], correctIndex: 1, answer: 'الشتاء', difficulty: 'سهل' });
      add({ type: 'علل', text: 'لماذا نرتدي ملابس ثقيلة في الشتاء؟', answer: 'للحفاظ على حرارة الجسم من البرد', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'مصدر الضوء الطبيعي الأساسي على الأرض هو:', options: ['القمر', 'الشمس', 'المصباح', 'النجم القطبي'], correctIndex: 1, answer: 'الشمس', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'الهواء ضروري لتنفس الإنسان.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'الماء يغلي عند درجة حرارة .......... مئوي تقريباً.', answer: '100', difficulty: 'سهل' });
    }
    return qs;
  }

  // ——— لغة عربية مرحلة أولى ———
  if (subject === 'اللغة العربية' && (stage === 'c1' || stage === 'c2a')) {
    if (/قراءة|حروف|نص|فهم/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الحرف الأول من كلمة «مدرسة» هو:', options: ['د', 'م', 'ر', 'س'], correctIndex: 1, answer: 'م', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'أكمل: القــ.....ر يضيء في الليل. (مـر / مـ)', answer: 'القمر', difficulty: 'سهل' });
      add({ type: 'تحليل نص', text: 'اقرأ: «يحبّ التلميذُ كتابَه ويحافظ عليه.»<br>1) من يحب الكتاب؟ 2) ماذا يفعل به؟', answer: 'التلميذ — يحافظ عليه', difficulty: 'سهل' });
    } else if (/إملاء|خط|همزة|تاء/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الكلمة المكتوبة بشكل صحيح:', options: ['مسءلة', 'مسألة', 'مسلةً', 'مساءلةا'], correctIndex: 1, answer: 'مسألة', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: 'اكتب الهمزة المناسبة: س.....ل (ؤ / أ / ئ)', answer: 'سؤال', difficulty: 'متوسط' });
    } else if (/تعبير|محادثة|وصف/.test(blob)) {
      add({ type: 'مقالي', text: 'اكتب خمسة أسطر تصف فيها يومك في المدرسة.', answer: 'يُصحَّح وفق الترابط واللغة', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'رتّب الكلمات لتكون جملة: (المعلمُ — الدرسَ — شرحَ)', answer: 'شرحَ المعلمُ الدرسَ', difficulty: 'سهل' });
    } else if (/قواعد|جملة|نحو/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الجملة الاسمية تبدأ بـ:', options: ['فعل', 'اسم', 'حرف جر', 'أداة استفهام فقط'], correctIndex: 1, answer: 'اسم', difficulty: 'سهل' });
      add({ type: 'إعراب', text: 'عيّن المبتدأ والخبر: المدرسةُ كبيرةٌ.', answer: 'المدرسة: مبتدأ — كبيرة: خبر', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'ضد كلمة «كبير»:', options: ['عظيم', 'صغير', 'طويل', 'كثير'], correctIndex: 1, answer: 'صغير', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'مفرد كلمة «كتب» هو ..........', answer: 'كتاب', difficulty: 'سهل' });
      add({ type: 'مقالي', text: 'اكتب جملة مفيدة عن الصداقة.', answer: 'مثال: الصداقة كنز ثمين.', difficulty: 'سهل' });
    }
    return qs;
  }

  // ——— أحياء ———
  if (subject === 'علم الأحياء') {
    if (/خلية|نواة|ميتو/.test(blob)) {
      add({ type: 'رسم', figure: 'animal_cell', text: 'سمِّ الأجزاء المشار إليها بالأرقام (1) و (2) و (3) و (4).', answer: '1 ميتوكوندريا — 2 نواة — 3 سيتوبلازم — 4 غشاء', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'توجد المادة الوراثية داخل:', options: ['الفجوة', 'النواة', 'الجدار', 'السيتوبلازم فقط'], correctIndex: 1, answer: 'النواة', difficulty: 'سهل' });
    } else if (/سلسلة|غذاء|بيئة|تنوع/.test(blob)) {
      add({ type: 'رسم', figure: 'food_chain', text: 'سمِّ ما تشير إليه الأرقام، وبيّن المنتج والمستهلك.', answer: 'نبات منتج — أرنب مستهلك أول — ثعلب مستهلك ثانٍ', difficulty: 'متوسط' });
      add({ type: 'صح أو خطأ', text: 'المنتج في السلسلة الغذائية يصنع غذاءه بنفسه.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'وحدة بناء الكائن الحي هي:', options: ['العضو', 'الخلية', 'الجهاز', 'النسيج فقط'], correctIndex: 1, answer: 'الخلية', difficulty: 'سهل' });
      add({ type: 'علل', text: 'لماذا تُعد النواة مهمة في الخلية؟', answer: 'لأنها تحتوي المادة الوراثية وتتحكم بنشاط الخلية', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: 'عملية انقسام الخلية تهدف إلى ..........', answer: 'النمو / التكاثر / الترميم', difficulty: 'متوسط' });
    }
    return qs;
  }

  // ——— فيزياء ———
  if (subject === 'الفيزياء') {
    if (/دارة|مقاوم|تيار|كهرب/.test(blob)) {
      add({ type: 'مسألة', figure: 'circuit_series', text: 'مقاومة 6 Ω يمر فيها تيار 2 A. احسب التوتر والاستطاعة.', answer: 'U=12 V ، P=24 W', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'وحدة شدة التيار هي:', options: ['فولت', 'أمبير', 'أوم', 'واط'], correctIndex: 1, answer: 'أمبير', difficulty: 'سهل' });
    } else if (/قوة|نيوتن|حركة|شغل|طاقة/.test(blob)) {
      add({ type: 'مسألة', figure: 'forces_vectors', text: 'جسم كتلته 5 kg تؤثر فيه قوة محصلة 20 N. احسب التسارع.', answer: '4 m/s²', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'جسم يتحرك بسرعة ثابتة 10 m/s لمدة 6 s. احسب المسافة.', answer: '60 m', difficulty: 'سهل' });
    } else if (/نوّاس|نواس|اهتز/.test(blob)) {
      add({ type: 'مسألة', figure: 'pendulum', text: 'نوّاس ثقلي طوله 0.9 m و g = 10. احسب الدور تقريباً.', answer: 'T ≈ 1.88 s', difficulty: 'صعب' });
    } else {
      add({ type: 'اختيار من متعدد', text: 'وحدة القوة في الجملة الدولية:', options: ['kg', 'N', 'J', 'W'], correctIndex: 1, answer: 'N', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'سيارة قطعت 90 km في 1.5 h. احسب السرعة الوسطية.', answer: '60 km/h', difficulty: 'سهل' });
      add({ type: 'علل', text: 'لماذا يتوقف الجسم المتحرك على سطح خشن إن لم تؤثر فيه قوة دافعة؟', answer: 'بسبب قوة الاحتكاك', difficulty: 'متوسط' });
    }
    return qs;
  }

  // ——— كيمياء (أسئلة حسب موضوع الوحدة — بدون تكرار عام) ———
  if (subject === 'الكيمياء') {
    if (/عضوي|هيدروكربون|ألكان|مركب/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'الصيغة العامة للألكانات هي:', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'], correctIndex: 1, answer: 'CₙH₂ₙ₊₂', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: 'الميثان صيغته ...... وهو أول أفراد سلسلة ......', answer: 'CH₄ — الألكانات', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'ما عدد ذرات الهيدروجين في جزيء الإيثان C₂H₆؟ واكتب صيغة البروبان.', answer: '6 ذرات — C₃H₈', difficulty: 'سهل' });
      add({ type: 'علل', text: 'لماذا تُعد الهيدروكربونات مهمة صناعياً؟', answer: 'وقود ومواد أولية لصناعة البلاستيك والمواد العضوية', difficulty: 'متوسط' });
    } else if (/حرك|سرعة|اتزان/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'زيادة درجة الحرارة عادةً تؤدي إلى:', options: ['إنقاص سرعة التفاعل دائماً', 'زيادة سرعة معظم التفاعلات', 'إيقاف التصادمات', 'إنقاص عدد الجزيئات'], correctIndex: 1, answer: 'زيادة سرعة معظم التفاعلات', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'عند الاتزان الكيميائي تتوقف التفاعلات تماماً.', tfAnswer: 'خطأ', answer: 'خطأ — تستمر بالاتجاهين بسرعتين متساويتين', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'في تفاعل متوازن: إذا زاد تركيز المتفاعلات، فبأي اتجاه يزاح الاتزان وفق مبدأ لو شاتولييه؟', answer: 'باتجاه تكوين النواتج', difficulty: 'متوسط' });
      add({ type: 'علل', text: 'علل تأثير وجود حفّاز على سرعة التفاعل دون تغيير موضع الاتزان.', answer: 'يخفض طاقة التنشيط للاتجاهين معاً', difficulty: 'صعب' });
    } else if (/كهرب|خلية|تحليل|أكسدة|إرجاع/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'في خلية غلفانية يحدث عند المصعد:', options: ['إرجاع', 'أكسدة', 'تعادل فقط', 'ترسيب الملح دائماً'], correctIndex: 1, answer: 'أكسدة', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: 'الأكسدة هي ...... إلكترونات، والإرجاع هو ...... إلكترونات.', answer: 'فقدان — اكتساب', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'في التحليل الكهربائي لمصهور كلوريد الصوديوم، ماذا يتحرر عند المهبط تقريباً؟', answer: 'الصوديوم المعدني (إرجاع Na⁺)', difficulty: 'متوسط' });
      add({ type: 'علل', text: 'لماذا يلزم منبع كهربائي خارجي في خلية التحليل الكهربائي؟', answer: 'لأن التفاعل غير تلقائي ويحتاج طاقة', difficulty: 'متوسط' });
    } else if (/صناع|بيئ|تلوث|تطبيق/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'من أهم ملوثات الهواء الناتجة عن احتراق الوقود الأحفوري:', options: ['الأكسجين فقط', 'أكاسيد الكربون والكبريت', 'الهيليوم', 'الأرغون'], correctIndex: 1, answer: 'أكاسيد الكربون والكبريت', difficulty: 'سهل' });
      add({ type: 'علل', text: 'علل أهمية معالجة المياه الصناعية قبل صرفها إلى الأنهار.', answer: 'لمنع تلوث المياه وحماية الكائنات والصحة', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: 'اذكر منتجاً صناعياً كيميائياً واحداً ومادة أولية يدخل فيها، مع فائدة بيئية واحدة لترشيد استخدامه.', answer: 'مثال: الأمونيا من N₂ وH₂ — ترشيد يقلل الانبعاثات', difficulty: 'متوسط' });
      add({ type: 'صح أو خطأ', text: 'إعادة التدوير تسهم في تقليل استهلاك الموارد الطبيعية.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' });
    } else if (/حمض|أسس|محلول|pH|تعادل/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'محلول pH = 2 يُعد:', options: ['معتدلاً', 'حامضياً قوياً نسبياً', 'قاعدياً', 'ملحاً فقط'], correctIndex: 1, answer: 'حامضياً قوياً نسبياً', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'عند تعادل حمض قوي مع أساس قوي ينتج عادةً:', answer: 'ملح وماء', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'الأيون المسؤول عن الحموضة في المحاليل المائية هو ......', answer: 'H⁺ / H₃O⁺', difficulty: 'سهل' });
    } else if (/ذرة|جدول|عدد ذري|إلكترون|رابطة/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'العدد الذري يساوي عدد:', options: ['النترونات', 'البروتونات', 'الجزيئات', 'الروابط'], correctIndex: 1, answer: 'البروتونات', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'ذرة عددها الذري 11 وعدد كتلتها 23. احسب عدد النترونات والإلكترونات (ذرة معتدلة).', answer: 'نترونات 12 — إلكترونات 11', difficulty: 'متوسط' });
      add({ type: 'صح أو خطأ', text: 'العناصر في المجموعة الواحدة تتشابه غالباً في عدد إلكترونات التكافؤ.', tfAnswer: 'صح', answer: 'صح', difficulty: 'سهل' });
    } else if (/حساب|مول|معادل|موازنة/.test(blob)) {
      add({ type: 'مسألة', text: 'كتلة مولية للماء 18 g/mol. ما كتلة 2 mol من الماء؟', answer: '36 g', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'وازن المعادلة: H₂ + O₂ → H₂O', answer: '2H₂ + O₂ → 2H₂O', difficulty: 'سهل' });
      add({ type: 'اختيار من متعدد', text: 'المول الواحد من أي مادة يحوي تقريباً:', options: ['6.02×10²³ جسيم', '18 جسيماً', '100 جزيء', '2 إلكترون'], correctIndex: 0, answer: '6.02×10²³ جسيم', difficulty: 'سهل' });
    } else if (/ماد|خليط|تغير|محاليل|ماء/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'ذوبان السكر في الماء مثال على تغير:', options: ['كيميائي', 'فيزيائي', 'نووي', 'حيوي فقط'], correctIndex: 1, answer: 'فيزيائي', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'التغير الفيزيائي يُنتج مادة جديدة.', tfAnswer: 'خطأ', answer: 'خطأ', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'صنّف: الهواء — الماء المقطر — صدأ الحديد (خليط / مركب / عنصر تقريباً للماء كمركب).', answer: 'الهواء خليط — الماء مركب — الصدأ ناتج تفاعل كيميائي', difficulty: 'متوسط' });
    } else {
      add({ type: 'اختيار من متعدد', text: `مفهوم أساسي في وحدة «${name}» يرتبط بـ:`, options: [topics.split(/\s+/)[0] || name, 'مفهوم من الفيزياء الفلكية فقط', 'تعريف غير كيميائي', 'لا شيء مما ذكر'], correctIndex: 0, answer: topics.split(/\s+/)[0] || name, difficulty: 'سهل' });
      add({ type: 'علل', text: `اذكر أهمية دراسة «${name}» مع مثال تطبيقي واحد.`, answer: 'فهم المواد والتفاعلات وتطبيقات حياتية/صناعية', difficulty: 'متوسط' });
      add({ type: 'مسألة', text: `اكتب تعريفاً قصيراً لمصطلح من وحدة «${name}» ثم طبّقه بمثال رقمي أو رمزي بسيط.`, answer: 'حسب مصطلح الوحدة في الكتاب', difficulty: 'متوسط' });
    }
    return qs;
  }

  // ——— English (all text in English only) ———
  if (subject === 'اللغة الإنكليزية') {
    const n = name.toLowerCase();
    const seed = (uid || name || 'en').length % 3;
    if (stage === 'c1' || /alphabet|greeting|number|color|simple sentence/.test(n)) {
      const packs = [
        [
          { type: 'اختيار من متعدد', text: 'Choose the correct letter that starts the word <strong>Apple</strong>:', options: ['B', 'A', 'C', 'D'], correctIndex: 1, answer: 'A', difficulty: 'سهل' },
          { type: 'أكمل الفراغ', text: 'Fill in: Good ......, teacher! (morning / night)', answer: 'morning', difficulty: 'سهل' },
          { type: 'مقالي', text: 'Write 3 short sentences about your school bag.', answer: 'Any 3 correct simple sentences', difficulty: 'سهل' }
        ],
        [
          { type: 'اختيار من متعدد', text: 'What colour is the sky on a clear day?', options: ['green', 'blue', 'black', 'brown'], correctIndex: 1, answer: 'blue', difficulty: 'سهل' },
          { type: 'أكمل الفراغ', text: 'Complete: One, two, ......, four. (three / tree)', answer: 'three', difficulty: 'سهل' },
          { type: 'تحليل نص', text: 'Read: “Sara has a red book and a blue pen.”<br>1) What colour is the book?<br>2) What does Sara have?', answer: '1) red — 2) a red book and a blue pen', difficulty: 'سهل' }
        ],
        [
          { type: 'اختيار من متعدد', text: 'Choose: ...... is my friend. (He / Him)', options: ['Him', 'He', 'His', 'Them'], correctIndex: 1, answer: 'He', difficulty: 'سهل' },
          { type: 'أكمل الفراغ', text: 'Write the plural: one cat → two ......', answer: 'cats', difficulty: 'سهل' },
          { type: 'مقالي', text: 'Write 4 words you use in the classroom.', answer: 'e.g. book, pen, desk, teacher', difficulty: 'سهل' }
        ]
      ];
      packs[seed].forEach(add);
      return qs;
    }
    if (stage === 'c2a' || /present simple|vocabulary|paragraph|short text|dialogue/.test(n)) {
      if (/present|grammar|tense/.test(n)) {
        add({ type: 'اختيار من متعدد', text: 'Choose the correct form: She ...... English every day.', options: ['study', 'studies', 'studied', 'studying'], correctIndex: 1, answer: 'studies', difficulty: 'سهل' });
        add({ type: 'أكمل الفراغ', text: 'Fill in with Present Simple: They ...... (play) football on Friday.', answer: 'play', difficulty: 'سهل' });
        add({ type: 'صح أو خطأ', text: 'True or False: We use “does” with he / she / it in Present Simple questions.', tfAnswer: 'صح', answer: 'True', difficulty: 'متوسط' });
      } else if (/vocab|dialogue/.test(n)) {
        add({ type: 'اختيار من متعدد', text: 'Choose the best reply: “How are you?”', options: ['I am fine, thank you.', 'I am 10 years.', 'Yes, I do.', 'It is a book.'], correctIndex: 0, answer: 'I am fine, thank you.', difficulty: 'سهل' });
        add({ type: 'أكمل الفراغ', text: 'Complete the dialogue: A: Where is the ......? B: It is next to the board. (window / windowe)', answer: 'window', difficulty: 'سهل' });
        add({ type: 'مزاوجة', text: 'Match the words with their meanings.', pairs: [{ left: 'happy', right: 'feeling good' }, { left: 'big', right: 'large' }, { left: 'quick', right: 'fast' }], answer: 'happy→feeling good; big→large; quick→fast', difficulty: 'سهل' });
      } else if (/writ|paragraph/.test(n)) {
        add({ type: 'مقالي', text: 'Write a short paragraph (40–60 words) about your favourite animal. Use Present Simple.', answer: 'Marked for grammar, vocabulary and organisation', difficulty: 'متوسط' });
        add({ type: 'أكمل الفراغ', text: 'Reorder: (school / I / to / go / every day) → ..........', answer: 'I go to school every day', difficulty: 'سهل' });
      } else {
        add({ type: 'تحليل نص', text: 'Read: “Ali wakes up early. He eats breakfast then goes to school by bus.”<br>1) When does Ali wake up?<br>2) How does he go to school?', answer: '1) early — 2) by bus', difficulty: 'سهل' });
        add({ type: 'اختيار من متعدد', text: 'The word “early” in the text is closest in meaning to:', options: ['late', 'before the usual time', 'never', 'slowly'], correctIndex: 1, answer: 'before the usual time', difficulty: 'متوسط' });
        add({ type: 'أكمل الفراغ', text: 'Fill in: There ...... many students in the class. (is / are)', answer: 'are', difficulty: 'سهل' });
      }
      return qs;
    }
    if (stage === 'c2b' || /comprehension|tense|function|writing|email/.test(n)) {
      if (/reading|comprehension/.test(n)) {
        add({ type: 'تحليل نص', text: 'Read the text then answer:<br><em>Libraries help students learn quietly and find useful books. Many learners visit the library after school to finish projects.</em><br>1) What do libraries help students do?<br>2) When do many learners visit the library?<br>3) Find a word that means “silently”.', answer: '1) learn / find books — 2) after school — 3) quietly', difficulty: 'متوسط' });
        add({ type: 'اختيار من متعدد', text: 'According to the text, students go to the library mainly to:', options: ['play games', 'finish projects', 'buy books', 'sleep'], correctIndex: 1, answer: 'finish projects', difficulty: 'سهل' });
      } else if (/grammar|tense/.test(n)) {
        add({ type: 'اختيار من متعدد', text: 'Choose: If it rains tomorrow, we ...... at home.', options: ['stay', 'will stay', 'stayed', 'staying'], correctIndex: 1, answer: 'will stay', difficulty: 'متوسط' });
        add({ type: 'أكمل الفراغ', text: 'Put the verb in the correct tense: Yesterday they ...... (visit) the museum.', answer: 'visited', difficulty: 'سهل' });
        add({ type: 'اختيار من متعدد', text: 'Choose the correct sentence:', options: ['He don’t like tea.', 'He doesn’t like tea.', 'He not likes tea.', 'He no like tea.'], correctIndex: 1, answer: 'He doesn’t like tea.', difficulty: 'سهل' });
      } else if (/vocab|function/.test(n)) {
        add({ type: 'أكمل الفراغ', text: 'Fill in with: (borrow / return / quiet / librarian)<br>Please ...... the books on time. The ...... asked us to keep ...... in the hall. You may ...... two books only.', answer: 'return / librarian / quiet / borrow', difficulty: 'متوسط' });
        add({ type: 'اختيار من متعدد', text: 'Which expression is polite for asking help?', options: ['Give me that!', 'Could you help me, please?', 'You must help.', 'Do it now.'], correctIndex: 1, answer: 'Could you help me, please?', difficulty: 'سهل' });
      } else {
        add({ type: 'مقالي', text: 'Write an email (70–90 words) to your friend about your last school trip. Include: where you went, what you did, and how you felt.', answer: 'Marked for content, grammar and cohesion', difficulty: 'متوسط' });
        add({ type: 'أكمل الفراغ', text: 'Complete with linking words: I was tired ...... I finished my homework. (but / so / because)', answer: 'but / so / because — any logical choice with justification', difficulty: 'متوسط' });
      }
      return qs;
    }
    // Secondary / baccalaureate
    if (/reading|literature|comprehension/.test(n)) {
      add({ type: 'تحليل نص', text: 'Read carefully then answer:<br><em>Technology has changed the way students learn. Online resources offer practice exercises, videos and quizzes. However, teachers still play a key role in guiding learners and checking understanding.</em><br>1) How has technology changed learning?<br>2) What do online resources offer?<br>3) Why are teachers still important?<br>4) Find a synonym of “important role”.', answer: '1) changed how students learn — 2) exercises/videos/quizzes — 3) guide and check understanding — 4) key role', difficulty: 'صعب' });
    } else if (/grammar|advanced/.test(n)) {
      add({ type: 'اختيار من متعدد', text: 'Choose the correct option: The essay ...... by the students last week.', options: ['writes', 'was written', 'written', 'is writing'], correctIndex: 1, answer: 'was written', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: 'Rewrite using the passive: “They built this school in 1998.” → This school ......', answer: 'was built in 1998', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'Choose: I wish I ...... harder for the exam.', options: ['study', 'had studied', 'am studying', 'studies'], correctIndex: 1, answer: 'had studied', difficulty: 'صعب' });
    } else {
      add({ type: 'مقالي', text: 'Write an essay (120–150 words) on: <strong>“The importance of learning English today”</strong>. Give reasons and examples.', answer: 'Marked for organisation, grammar, vocabulary and relevance', difficulty: 'صعب' });
      add({ type: 'أكمل الفراغ', text: 'Complete with a relative pronoun: The teacher ...... helped me is very kind. (who / which / where)', answer: 'who', difficulty: 'متوسط' });
    }
    if (!qs.length) {
      add({ type: 'اختيار من متعدد', text: 'Choose: She ...... to school every morning.', options: ['go', 'goes', 'going', 'gone'], correctIndex: 1, answer: 'goes', difficulty: 'سهل' });
      add({ type: 'مقالي', text: 'Write 5 sentences about your daily routine.', answer: 'Any 5 correct Present Simple sentences', difficulty: 'سهل' });
    }
    return qs;
  }

  // ——— Français (texte entièrement en français) ———
  if (subject === 'اللغة الفرنسية') {
    const n = name.toLowerCase();
    if (stage === 'c1' || /alphabet|salutation|mots|phrases/.test(n)) {
      add({ type: 'اختيار من متعدد', text: 'Choisissez la bonne forme : Je ...... élève.', options: ['es', 'suis', 'sont', 'avons'], correctIndex: 1, answer: 'suis', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'Complétez : Bonjour, comment ......-vous ? (allez / va)', answer: 'allez', difficulty: 'سهل' });
      add({ type: 'مقالي', text: 'Écrivez 3 phrases simples sur votre école.', answer: '3 phrases correctes', difficulty: 'سهل' });
      return qs;
    }
    if (/grammaire|présent|temps/.test(n)) {
      add({ type: 'اختيار من متعدد', text: 'Choisissez : Nous ...... au collège. (allons / allez / va)', options: ['allez', 'allons', 'va', 'vais'], correctIndex: 1, answer: 'allons', difficulty: 'سهل' });
      add({ type: 'أكمل الفراغ', text: 'Conjuguez au présent : Tu ...... (manger) une pomme.', answer: 'manges', difficulty: 'سهل' });
      add({ type: 'صح أو خطأ', text: 'Vrai ou Faux : « être » et « avoir » sont des verbes auxiliaires.', tfAnswer: 'صح', answer: 'Vrai', difficulty: 'متوسط' });
      return qs;
    }
    if (/compréhension|lecture|texte/.test(n)) {
      add({ type: 'تحليل نص', text: 'Lisez le texte puis répondez :<br><em>Léa va à l’école à pied. Elle aime lire des histoires dans la bibliothèque.</em><br>1) Comment Léa va-t-elle à l’école ?<br>2) Que fait-elle à la bibliothèque ?', answer: '1) à pied — 2) elle lit des histoires', difficulty: 'متوسط' });
      add({ type: 'اختيار من متعدد', text: 'Dans le texte, « à pied » signifie :', options: ['en voiture', 'en marchant', 'en avion', 'en bus'], correctIndex: 1, answer: 'en marchant', difficulty: 'سهل' });
      return qs;
    }
    add({ type: 'مقالي', text: 'Écrivez un paragraphe (60–80 mots) sur votre matière préférée.', answer: 'Selon grammaire, vocabulaire et organisation', difficulty: 'متوسط' });
    add({ type: 'أكمل الفراغ', text: 'Complétez avec un article : ...... école est grande. (Le / La / Les)', answer: 'L’ / La', difficulty: 'سهل' });
    add({ type: 'اختيار من متعدد', text: 'Choisissez : Il ...... un livre. (a / as / ont / êtes)', options: ['as', 'a', 'ont', 'êtes'], correctIndex: 1, answer: 'a', difficulty: 'سهل' });
    return qs;
  }

  // ——— تربية إسلامية / مسيحية / وطنية / اجتماعيات ———
  if (/تربية إسلامية|تربية مسيحية|تربية وطنية|دراسات اجتماعية|تاريخ|جغرافيا|فلسفة/.test(subject || '')) {
    if (/تاريخ/.test(subject || '') || /تاريخ|حضارة/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'من أهم مصادر دراسة التاريخ:', options: ['الإشاعات', 'الوثائق والآثار', 'التخمين فقط', 'الأحلام'], correctIndex: 1, answer: 'الوثائق والآثار', difficulty: 'سهل' });
      add({ type: 'علل', text: `علل أهمية دراسة موضوع «${name}» في فهم حاضرنا.`, answer: 'لمعرفة الجذور وفهم التطورات', difficulty: 'متوسط' });
      add({ type: 'أكمل الفراغ', text: `أكمل فكرة أساسية تتعلق بـ «${topics || name}»: ..........`, answer: 'يُحدد وفق محتوى الوحدة في الكتاب', difficulty: 'متوسط' });
    } else if (/جغراف/.test(subject || '') || /خريطة|مناخ|سكان/.test(blob)) {
      add({ type: 'اختيار من متعدد', text: 'تُستخدم الخريطة لـ:', options: ['طبخ الطعام', 'تمثيل المكان جغرافياً', 'قياس الوزن', 'حساب الزمن فقط'], correctIndex: 1, answer: 'تمثيل المكان جغرافياً', difficulty: 'سهل' });
      add({ type: 'مسألة', text: 'إذا كان مقياس رسم خريطة 1 : 100000 فما طول المسافة الحقيقية لخط طوله 2 cm على الخريطة؟', answer: '2 km', difficulty: 'متوسط' });
      add({ type: 'علل', text: `بيّن أهمية دراسة «${name}» في فهم البيئة المحيطة.`, answer: 'لفهم العلاقات بين الإنسان والمكان', difficulty: 'سهل' });
    } else {
      add({ type: 'اختيار من متعدد', text: `أيّ مما يأتي يرتبط بوحدة «${name}»؟`, options: [`قيمة أساسية في ${topics || name}`, 'موضوع من مادة أخرى بالكامل', 'تعريف لا علاقة له', 'مصطلح تقني بعيد'], correctIndex: 0, answer: `قيمة أساسية في ${topics || name}`, difficulty: 'سهل' });
      add({ type: 'علل', text: `اذكر فائدة واحدة عملية لدراسة «${topics || name}» في حياتك.`, answer: 'ترسيخ القيم / السلوك الإيجابي', difficulty: 'سهل' });
      add({ type: 'مقالي', text: `اكتب فقرة قصيرة (5–7 أسطر) عن أهمية «${name}».`, answer: 'يُصحَّح وفق الأفكار واللغة', difficulty: 'متوسط' });
    }
    return qs;
  }

  // ——— معلوماتية / فن / موسيقا / رياضة ———
  if (/معلوماتية|فنية|موسيقا|رياضية/.test(subject || '')) {
    add({ type: 'اختيار من متعدد', text: `مفهوم أساسي في وحدة «${name}» هو:`, options: [`${topics.split(' ')[0] || name}`, 'مفهوم من وحدة بعيدة', 'مصطلح غير مقرر', 'لا شيء مما ذكر'], correctIndex: 0, answer: topics.split(' ')[0] || name, difficulty: 'سهل' });
    add({ type: 'أكمل الفراغ', text: `أكمل: من تطبيقات وحدة «${name}» في الواقع: ..........`, answer: 'مثال عملي من الكتاب المدرسي', difficulty: 'سهل' });
    add({ type: 'مقالي', text: `اشرح بإيجاز فكرة من وحدة «${name}» مع مثال.`, answer: 'يُصحَّح وفق الدقة والوضوح', difficulty: 'متوسط' });
    return qs;
  }

  // ——— ثانوي رياضيات/عام ———
  if (subject === 'الرياضيات') {
    add({ type: 'مسألة', text: 'حل: <span class="math">2x + 5 = 17</span> ثم تحقق.', answer: 'x = 6', difficulty: 'سهل' });
    add({ type: 'اختيار من متعدد', text: 'ميل المستقيم <span class="math">y = 3x − 2</span> هو:', options: ['−2', '2', '3', '1'], correctIndex: 2, answer: '3', difficulty: 'سهل' });
    add({ type: 'مسألة', text: 'احسب مساحة مثلث قاعدته 10 cm وارتفاعه 6 cm.', answer: '30 cm²', difficulty: 'سهل' });
    return qs;
  }

  // افتراضي عام — أسئلة مكتملة بمعطيات (ليست قوالب فارغة)
  add({
    type: 'اختيار من متعدد',
    text: `ضمن وحدة «${name}»، أيّ عبارة صحيحة؟`,
    options: [
      `تُبنى مفاهيم الوحدة على أمثلة وتطبيقات من الكتاب`,
      `لا تحتاج الوحدة إلى أمثلة`,
      `تُلغى التمارين من التقويم`,
      `الموضوع خارج المنهاج`
    ],
    correctIndex: 0,
    answer: 'تُبنى مفاهيم الوحدة على أمثلة وتطبيقات من الكتاب',
    difficulty: 'سهل'
  });
  add({
    type: 'أكمل الفراغ',
    text: `اذكر مصطلحاً أساسياً من وحدة «${name}» ثم عرّفه بجملة واحدة: ..........`,
    answer: (topics || name).split(' ')[0] || name,
    difficulty: 'متوسط'
  });
  add({
    type: 'مسألة',
    text: `طبّق مفهوم «${topics.split(' ')[0] || name}» على المثال الآتي: إذا كان لديك حالتان أ و ب من تمارين الوحدة، قارن بينهما واحسب / استنتج الناتج المطلوب وفق قاعدة الدرس.`,
    answer: 'يُصحَّح وفق قاعدة الوحدة في الكتاب',
    difficulty: 'متوسط'
  });
  return qs;
}

/**
 * تركيب ورقة امتحان من وحدات مختارة — هيكل وزاري احترافي
 * @returns {Array} أسئلة كاملة مع ترويسة الوحدات
 */
function composeExamFromUnits(grade, subject, unitIds, opts = {}) {
  const lesson = opts.lesson || null;
  const allUnits = (typeof getAllUnits === 'function') ? getAllUnits(grade, subject) : [];
  const selected = (unitIds || [])
    .map((id) => allUnits.find((u) => u.id === id) || (typeof getUnitById === 'function' ? getUnitById(grade, subject, id) : null))
    .filter(Boolean);

  // ورقة وزارية قوية لجميع المواد (~100 درجة، هيكل رسمي)
  const unitsForPaper = selected.length ? selected : allUnits;
  if (typeof composeMinistryExamForSubject === 'function') {
    const ministry = composeMinistryExamForSubject(subject, grade, unitsForPaper);
    if (ministry && ministry.length) return ministry.map((q) => cloneQ(q));
  }

  if (!selected.length) {
    return getOfficialStyleExam(grade, subject, lesson);
  }

  const pool = [];
  const seenText = new Set();
  const normText = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  selected.forEach((u) => {
    let qs = getQuestionsForUnit(u.id);
    if (!qs.length && typeof getLangUnitQuestions === 'function') {
      qs = getLangUnitQuestions(subject, grade, u).map((q) => cloneQ(q, { unitId: u.id }));
    }
    if (!qs.length) qs = synthesizeUnitQuestions(u, grade, subject);
    qs.forEach((q) => {
      const key = normText(q.text);
      if (!key || seenText.has(key)) return; // منع تكرار نفس السؤال على وحدات مختلفة
      seenText.add(key);
      pool.push({ ...q, _unitName: u.name, _book: u.book || '' });
    });
  });

  // توزيع مهني مع تنويع الوحدات: خذ من كل وحدة قدر الإمكان
  const byType = (types) => pool.filter((q) => types.includes(q.type));
  const pickDiverse = (arr, n) => {
    const out = [];
    const usedUnits = new Set();
    const rest = [];
    arr.forEach((q) => {
      if (out.length >= n) return;
      if (q._unitName && !usedUnits.has(q._unitName)) {
        usedUnits.add(q._unitName);
        out.push(q);
      } else {
        rest.push(q);
      }
    });
    while (out.length < n && rest.length) out.push(rest.shift());
    // إن بقي نقص، خذ من باقي arr غير المختار
    const chosen = new Set(out);
    for (const q of arr) {
      if (out.length >= n) break;
      if (!chosen.has(q)) out.push(q);
    }
    return out;
  };

  const takeMcq = pickDiverse(byType(['اختيار من متعدد']), Math.min(4, Math.max(2, byType(['اختيار من متعدد']).length)));
  const takeTf = pickDiverse(byType(['صح أو خطأ', 'أكمل الفراغ']), Math.min(3, Math.max(1, byType(['صح أو خطأ', 'أكمل الفراغ']).length || 1)));
  const takeShort = pickDiverse(byType(['علل', 'قارن', 'إعراب', 'تحليل نص', 'مقالي']), Math.min(3, Math.max(1, byType(['علل', 'قارن', 'إعراب', 'تحليل نص', 'مقالي']).length || 1)));
  const takeProb = pickDiverse(byType(['مسألة', 'رسم']), Math.min(4, Math.max(2, byType(['مسألة', 'رسم']).length || 1)));

  const used = new Set([...takeMcq, ...takeTf, ...takeShort, ...takeProb]);
  const rest = pool.filter((q) => !used.has(q));
  while (takeProb.length < 2 && rest.length) takeProb.push(rest.shift());
  while (takeMcq.length < 2 && rest.length) takeMcq.push(rest.shift());

  const sec = {
    mcq: 'أولاً — اختر الإجابة الصحيحة:',
    tf: 'ثانياً — صح / غلط أو أكمل:',
    short: 'ثالثاً — أسئلة مقالية / تحليل:',
    prob: 'رابعاً — التمارين والمسائل:'
  };

  const chip = (q) => `<span class="unit-chip">[${q._unitName}]</span> `;

  const sections = [
    ...takeMcq.map((q, i) => cloneQ(q, {
      weight: 8,
      mark: 8,
      text: (i === 0 ? `<strong>${sec.mcq}</strong><br>` : '') + chip(q) + q.text
    })),
    ...takeTf.map((q, i) => cloneQ(q, {
      weight: 10,
      mark: 10,
      text: (i === 0 ? `<strong>${sec.tf}</strong><br>` : '') + chip(q) + q.text
    })),
    ...takeShort.map((q, i) => cloneQ(q, {
      weight: 12,
      mark: 12,
      text: (i === 0 ? `<strong>${sec.short}</strong><br>` : '') + chip(q) + q.text
    })),
    ...takeProb.map((q, i) => cloneQ(q, {
      weight: 15,
      mark: 15,
      text: (i === 0 ? `<strong>${sec.prob}</strong><br>` : '') + chip(q) + q.text
    }))
  ];

  if (!sections.length) return getOfficialStyleExam(grade, subject, lesson);
  return sections;
}

function hasUnitCatalog(grade, subject) {
  return typeof getUnitsCatalogKey === 'function' && !!getUnitsCatalogKey(grade, subject);
}
