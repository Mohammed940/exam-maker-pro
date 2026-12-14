/* أوراق علمية بأسلوب النماذج الوزارية السورية — كيمياء / فيزياء / أحياء (محتوى تدريبي أصلي) */
'use strict';

function _sciQ(q) {
  return {
    difficulty: q.difficulty || 'متوسط',
    weight: q.mark || q.weight || 5,
    mark: q.mark || q.weight || 5,
    ...q
  };
}

function _unitsFocus(units) {
  const names = (units || []).map((u) => u.name).filter(Boolean).slice(0, 4);
  return names.length ? names.join('، ') : '';
}

/** ورقة كيمياء وزارية كاملة ~100 درجة */
function composeChemistryOfficialExam(grade, selectedUnits) {
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c2b';

if (stage === 'c1' || stage === 'c2a') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `<strong>أولاً — اختر الإجابة الصحيحة:</strong><br><strong>1)</strong> الماء في درجة حرارة الغرفة يكون عادةً:`, options: ['صلباً', 'سائلًا', 'غازاً فقط', 'بلازما'], correctIndex: 1, answer: 'سائلًا' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `<strong>2)</strong> ذوبان الملح في الماء مثال على تغير:`, options: ['كيميائي', 'فيزيائي', 'نووي', 'حيوي'], correctIndex: 1, answer: 'فيزيائي' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `<strong>3)</strong> الرمز الكيميائي للماء:`, options: ['CO₂', 'H₂O', 'O₂', 'NaCl'], correctIndex: 1, answer: 'H₂O' }),
      _sciQ({ type: 'صح أو خطأ', mark: 15, text: `<strong>ثانياً — ضع صح أو غلط:</strong><br>1) التغير الكيميائي يُنتج مادة جديدة.<br>2) الهواء مادة نقية عنصر واحد.<br>3) الغليان تغير فيزيائي.`, answer: '1) صح — 2) غلط — 3) صح' }),
      _sciQ({ type: 'أكمل الفراغ', mark: 15, text: `<strong>ثالثاً — أكمل:</strong><br>1) حالات المادة الثلاث: ...... و ...... و ......<br>2) الخليط يتكون من مادتين أو أكثر ...... متحدتين كيميائياً.`, answer: '1) صلب سائل غاز — 2) غير' }),
      _sciQ({ type: 'علل', mark: 20, text: `<strong>رابعاً — علل:</strong><br>1) يُحفظ بعض المواد الكيميائية بعيداً عن اللهب.<br>2) يُفضَّل إغلاق زجاجات المواد الطيّارة.`, answer: '1) لخطر الاشتعال — 2) لمنع التبخر والتسرب' }),
      _sciQ({ type: 'مسألة', mark: 20, text: `<strong>خامساً — تطبيق:</strong><br>صنّف ما يأتي (عنصر / مركب / خليط): أكسجين — ماء — هواء — حديد.<br>ثم اذكر مثالاً لتغير فيزيائي وآخر كيميائي من حياتك.`, answer: 'O₂ عنصر — H₂O مركب — هواء خليط — Fe عنصر', figure: 'states_matter' })
    ];
  }

  if (stage === 'c2b') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>أولاً — السؤال الأول:</strong> في كل مما يأتي اختر الإجابة الصحيحة فقط.<br><strong>1)</strong> العدد الذري يساوي عدد:`, options: ['النترونات', 'البروتونات', 'الجزيئات', 'الروابط'], correctIndex: 1, answer: 'البروتونات' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>2)</strong> تُرتَّب عناصر الجدول الدوري وفق:`, options: ['الكثافة', 'العدد الذري', 'اللون', 'درجة الغليان فقط'], correctIndex: 1, answer: 'العدد الذري' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>3)</strong> الرمز الكيميائي لماء هو:`, options: ['H₂O₂', 'H₂O', 'HO', 'H₂'], correctIndex: 1, answer: 'H₂O' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>4)</strong> محلول pH = 2 يُعد:`, options: ['قاعدياً', 'معتدلاً', 'حامضياً', 'ملحاً فقط'], correctIndex: 2, answer: 'حامضياً' }),
      _sciQ({ type: 'صح أو خطأ', mark: 12, text: `<strong>ثانياً — ضع صح أو غلط مع تصحيح الغلط:</strong><br>1) التغير الفيزيائي يُنتج مادة جديدة.<br>2) المول الواحد يحوي تقريباً 6.02×10²³ جسيم.<br>3) العناصر في مجموعة واحدة تتشابه غالباً في إلكترونات التكافؤ.`, answer: '1) غلط — 2) صح — 3) صح' }),
      _sciQ({ type: 'أكمل الفراغ', mark: 12, text: `<strong>ثالثاً — أكمل العبارات:</strong><br>1) الأكسدة هي ...... إلكترونات.<br>2) الكتلة المولية لـ H₂O تساوي ...... g/mol تقريباً.<br>3) التعادل بين حمض قوي وأساس قوي ينتج ...... و ......`, answer: '1) فقدان — 2) 18 — 3) ملح وماء' }),
      _sciQ({ type: 'علل', mark: 14, text: `<strong>رابعاً — علل ما يأتي:</strong><br>1) يُحفظ الصوديوم تحت الكيروسين.<br>2) يُعد احتراق الميثان تفاعلاً ناشرًا للحرارة.`, answer: '1) شديد التفاعل مع الهواء/الماء — 2) يحرر طاقة' }),
      _sciQ({ type: 'مقالي', mark: 10, text: `<strong>خامساً — اكتب المعادلات الموزونة:</strong><br>1) احتراق الكربون في الأكسجين.<br>2) HCl + NaOH → ......`, answer: '1) C+O₂→CO₂ — 2) NaCl+H₂O' }),
      _sciQ({ type: 'مسألة', mark: 20, text: `<strong>سادساً — مسألة حسابية:</strong><br>عينة من CaCO₃ كتلتها 50 g (Ca=40, C=12, O=16).<br>أ) احسب الكتلة المولية.<br>ب) احسب عدد المولات.<br>ج) احسب كتلة الكربون في العينة.`, answer: 'أ) 100 — ب) 0.5 mol — ج) 6 g' })
    ];
  }

  // ثانوي / بكالوريا — هيكل وزاري موسّع
  return [
    _sciQ({ type: 'اختيار من متعدد', mark: 5, text: `<strong>أولاً — اختر الإجابة الصحيحة في كل مما يأتي:</strong><br><strong>1)</strong> الصيغة العامة للألكانات:`, options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'], correctIndex: 1, answer: 'CₙH₂ₙ₊₂' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 5, text: `<strong>2)</strong> زيادة درجة الحرارة غالباً:`, options: ['توقف التفاعل', 'تزيد سرعة معظم التفاعلات', 'تنقص عدد الجزيئات', 'تلغي الحفّاز'], correctIndex: 1, answer: 'تزيد سرعة معظم التفاعلات' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 5, text: `<strong>3)</strong> في الخلية الغلفانية يحدث عند المصعد:`, options: ['إرجاع', 'أكسدة', 'تعادل فقط', 'توقف التيار'], correctIndex: 1, answer: 'أكسدة' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 5, text: `<strong>4)</strong> من ملوثات احتراق الوقود الأحفوري:`, options: ['He فقط', 'أكاسيد الكربون والكبريت', 'N₂ النقي المفيد دائماً', 'الأرغون'], correctIndex: 1, answer: 'أكاسيد الكربون والكبريت' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 5, text: `<strong>5)</strong> قيمة Kc الكبيرة نسبياً تعني أن الاتزان يميل نحو:`, options: ['المتفاعلات فقط', 'النواتج', 'إيقاف التفاعل', 'الحفّاز'], correctIndex: 1, answer: 'النواتج' }),
    _sciQ({ type: 'صح أو خطأ', mark: 10, text: `<strong>ثانياً — صح أو غلط مع التصحيح:</strong><br>1) عند الاتزان تتوقف التفاعلات تماماً.<br>2) الحفّاز يغيّر قيمة ثابت الاتزان.<br>3) الأكسدة فقدان إلكترونات.<br>4) التحليل الكهربائي يحتاج منبعاً خارجياً.`, answer: '1) غلط — 2) غلط — 3) صح — 4) صح' }),
    _sciQ({ type: 'أكمل الفراغ', mark: 10, text: `<strong>ثالثاً — أكمل:</strong><br>1) الميثان صيغته ......<br>2) مبدأ لو شاتولييه يصف إزاحة ...... عند اضطراب جملة متوازنة.<br>3) في خلية التحليل الكهربائي يتحرر عند المهبط ناتج ......`, answer: '1) CH₄ — 2) الاتزان — 3) إرجاع' }),
    _sciQ({ type: 'علل', mark: 15, text: `<strong>رابعاً — علل:</strong><br>1) أهمية الحفّاز في الصناعة الكيميائية.<br>2) ضرورة معالجة المياه الصناعية قبل صرفها.<br>3) كون تفاعل خلية التحليل غير تلقائي.`, answer: '1) يسرّع ويخفض التكلفة/الطاقة — 2) حماية البيئة — 3) يحتاج طاقة خارجية' }),
    _sciQ({ type: 'مقالي', mark: 10, text: `<strong>خامساً — معادلات وتطبيق:</strong><br>1) اكتب معادلة احتراق الميثان موزونة.<br>2) بيّن نصف تفاعلي أكسدة وإرجاع مبسّطين لمعدن يفقد إلكترونين.`, answer: '1) CH₄+2O₂→CO₂+2H₂O — 2) M→M²⁺+2e⁻' }),
    _sciQ({ type: 'مسألة', mark: 15, text: `<strong>سادساً — مسألة (1) حسابية:</strong><br>كتلة مولية للإيثانول C₂H₅OH = 46 g/mol.<br>أ) احسب عدد المولات في 92 g.<br>ب) احسب عدد الجزيئات تقريباً (Nₐ = 6.02×10²³).<br>ج) ما كتلة الكربون في هذه العينة؟ (C=12)`, answer: 'أ) 2 mol — ب) 1.204×10²⁴ — ج) 48 g' }),
    _sciQ({ type: 'مسألة', mark: 15, text: `<strong>سابعاً — مسألة (2) اتزان/حركية:</strong><br>للتفاعل المتوازن: N₂ + 3H₂ ⇌ 2NH₃ + حرارة<br>أ) ماذا يحدث للاتزان عند رفع درجة الحرارة؟<br>ب) ماذا يحدث عند زيادة ضغط الجملة (حجوم غازية)؟<br>ج) ماذا يفعل الحفّاز لـ Kc؟`, answer: 'أ) يزاح نحو المتفاعلات — ب) نحو النواتج — ج) لا يغيّر Kc' })
  ];
}

/** ورقة فيزياء وزارية */
function composePhysicsOfficialExam(grade, selectedUnits) {
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c2b';
  if (stage === 'c1' || stage === 'c2a') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 15, text: `<strong>أولاً — اختر الصحيح:</strong><br>1) وحدة القوة في الجملة الدولية:`, options: ['kg', 'N', 'J', 'W'], correctIndex: 1, answer: 'N' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 15, text: `2) مصدر الضوء الطبيعي الأساسي:`, options: ['القمر', 'الشمس', 'المصباح فقط', 'النار فقط'], correctIndex: 1, answer: 'الشمس' }),
      _sciQ({ type: 'صح أو خطأ', mark: 15, text: `<strong>ثانياً — صح/غلط:</strong><br>1) الصوت يحتاج وسطاً للانتشار.<br>2) الجسم الساكن لا تؤثر فيه أي قوة أبداً.`, answer: '1) صح — 2) غلط' }),
      _sciQ({ type: 'علل', mark: 25, text: `<strong>ثالثاً — علل:</strong> لماذا نسمع صوت الرعد بعد رؤية البرق؟`, answer: 'الضوء أسرع من الصوت' }),
      _sciQ({ type: 'مسألة', mark: 30, text: `<strong>رابعاً — مسألة:</strong> سيارة قطعت 90 km في 1.5 h. احسب السرعة الوسطية.`, answer: '60 km/h', figure: 'forces_vectors' })
    ];
  }

  if (stage === 'c2b') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>أولاً — اختر الصحيح:</strong><br>1) سيارة قطعت 120 km في 2 h سرعتها الوسطية:`, options: ['40', '60', '80', '100'], correctIndex: 1, answer: '60 km/h' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `2) وحدة شدة التيار:`, options: ['V', 'A', 'Ω', 'W'], correctIndex: 1, answer: 'A' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `3) قانون نيوتن الثاني يربط القوة بـ:`, options: ['الكتلة×التسارع', 'الكتلة/السرعة', 'الطاقة فقط', 'الضغط فقط'], correctIndex: 0, answer: 'الكتلة×التسارع' }),
      _sciQ({ type: 'صح أو خطأ', mark: 12, text: `<strong>ثانياً — صح/غلط:</strong><br>1) الطاقة كمية محفوظة في جملة معزولة.<br>2) المقاومة تقاس بالفولت.`, answer: '1) صح — 2) غلط (أوم)' }),
      _sciQ({ type: 'علل', mark: 14, text: `<strong>ثالثاً — علل:</strong><br>1) استمرار الحركة بسرعة ثابتة عند انعدام المحصلة.<br>2) تفضيل نقل الكهرباء بتوتر عالٍ.`, answer: '1) قصور ذاتي — 2) تقليل الضياع I²R' }),
      _sciQ({ type: 'مسألة', mark: 25, text: `<strong>رابعاً — مسألة قوى:</strong> جسم كتلته 4 kg تؤثر فيه محصلة 20 N. احسب التسارع ثم المسافة خلال 3 s من السكون.`, answer: 'a=5 — s=22.5 m', figure: 'forces_vectors' }),
      _sciQ({ type: 'مسألة', mark: 25, text: `<strong>خامساً — مسألة كهرباء:</strong> مقاومة 8 Ω وتوتر 24 V. احسب التيار والاستطاعة.`, answer: 'I=3 A ، P=72 W', figure: 'circuit_series' })
    ];
  }

  return [
    _sciQ({ type: 'اختيار من متعدد', mark: 6, text: `<strong>أولاً — اختر الصحيح:</strong><br>1) دور النوّاس الثقلي الصغير الاهتزاز يتناسب مع:`, options: ['√L', 'L²', '1/L', 'm فقط'], correctIndex: 0, answer: '√L' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 6, text: `2) الاستطاعة P =`, options: ['U/I', 'U·I', 'U+I', 'I/R²'], correctIndex: 1, answer: 'U·I' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 6, text: `3) وحدة التدفق المغناطيسي:`, options: ['T', 'Wb', 'V', 'H'], correctIndex: 1, answer: 'Wb' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 6, text: `4) في الاهتزاز التوافقي الطاقة الكلية:`, options: ['متغيرة عشوائياً', 'ثابتة (بإهمال الاحتكاك)', 'صفر دائماً', 'تساوي Ec فقط'], correctIndex: 1, answer: 'ثابتة' }),
    _sciQ({ type: 'صح أو خطأ', mark: 10, text: `<strong>ثانياً — صح/غلط:</strong><br>1) قانون أوم: U = R·I.<br>2) قوة لورنتز تؤثر على شحنة ساكنة في حقل B فقط.`, answer: '1) صح — 2) غلط' }),
    _sciQ({ type: 'علل', mark: 15, text: `<strong>ثالثاً — علل (اختر اثنتين):</strong><br>أ) نقل الطاقة الكهربائية بتوتر عالٍ.<br>ب) ظهور قوة لورنتز على شحنة متحركة في B.<br>ج) التحريض الكهرطيسي عند تغير التدفق.`, answer: 'أ) تقليل الضياع — ب) F=q v∧B — ج) قانون فارادي' }),
    _sciQ({ type: 'مسألة', mark: 25, text: `<strong>رابعاً — مسألة (1) نوّاس:</strong><br>نوّاس ثقلي L = 0.4 m و g = 10.<br>أ) احسب الدور للاهتزازات الصغيرة.<br>ب) اكتب شرط صلاحية القانون المستخدم.`, answer: 'أ) T≈1.26 s — ب) زوايا صغيرة/إهمال احتكاك', figure: 'pendulum' }),
    _sciQ({ type: 'مسألة', mark: 26, text: `<strong>خامساً — مسألة (2) كهرباء:</strong><br>مقاومة 5 Ω يمر فيها 3 A لمدة 4 s.<br>أ) احسب التوتر.<br>ب) احسب الاستطاعة.<br>ج) احسب الطاقة الحرارية المتحررة.`, answer: 'أ) 15 V — ب) 45 W — ج) 180 J', figure: 'circuit_series' })
  ];
}

/** ورقة أحياء وزارية */
function composeBiologyOfficialExam(grade, selectedUnits) {
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c2b';
  if (stage === 'c1' || stage === 'c2a') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 15, text: `<strong>أولاً:</strong> عضو الشم عند الإنسان:`, options: ['الأذن', 'الأنف', 'العين', 'الجلد'], correctIndex: 1, answer: 'الأنف' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 15, text: `تحتاج النباتات للنمو إلى:`, options: ['ضوء وماء وهواء', 'ملح فقط', 'ظلام تام', 'ثلج'], correctIndex: 0, answer: 'ضوء وماء وهواء' }),
      _sciQ({ type: 'صح أو خطأ', mark: 15, text: `<strong>ثانياً:</strong> غسل اليدين قبل الأكل يحمي من الأمراض.`, tfAnswer: 'صح', answer: 'صح' }),
      _sciQ({ type: 'علل', mark: 25, text: `<strong>ثالثاً — علل:</strong> أهمية تنظيف الأسنان يومياً.`, answer: 'منع التسوس والجراثيم' }),
      _sciQ({ type: 'رسم', mark: 30, text: `<strong>رابعاً — الشكل:</strong> سمِّ ما تشير إليه الأرقام في السلسلة الغذائية، وبيّن المنتج والمستهلك.`, figure: 'food_chain', answer: 'نبات منتج — مستهلك أول — مستهلك ثانٍ' })
    ];
  }

  if (stage === 'c2b') {
    return [
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `<strong>أولاً — اختر الصحيح:</strong><br>1) وحدة بناء الكائن الحي:`, options: ['العضو', 'الخلية', 'الجهاز', 'الجسم'], correctIndex: 1, answer: 'الخلية' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `2) المعلومات الوراثية توجد في:`, options: ['الفجوة', 'النواة', 'الجدار', 'السيتوبلازم فقط'], correctIndex: 1, answer: 'النواة' }),
      _sciQ({ type: 'اختيار من متعدد', mark: 10, text: `3) المنتج في السلسلة الغذائية:`, options: ['يصنع غذاءه', 'يفترس فقط', 'محلل فقط', 'لا دور له'], correctIndex: 0, answer: 'يصنع غذاءه' }),
      _sciQ({ type: 'صح أو خطأ', mark: 15, text: `<strong>ثانياً — صح/غلط:</strong><br>1) الميتوكوندريا مرتبطة بإنتاج الطاقة.<br>2) المستهلك لا يمكن أن يكون حيواناً.`, answer: '1) صح — 2) غلط' }),
      _sciQ({ type: 'علل', mark: 15, text: `<strong>ثالثاً — علل:</strong> أهمية النواة في الخلية.`, answer: 'تحتوي المادة الوراثية وتتحكم بالنشاط' }),
      _sciQ({ type: 'رسم', mark: 20, text: `<strong>رابعاً — شكل الخلية:</strong> سمِّ الأجزاء (1)(2)(3)(4).`, figure: 'animal_cell', answer: 'ميتوكوندريا — نواة — سيتوبلازم — غشاء' }),
      _sciQ({ type: 'رسم', mark: 20, text: `<strong>خامساً — سلسلة غذائية:</strong> سمِّ الحلقات وبيّن المنتج والمستهلكين.`, figure: 'food_chain', answer: 'نبات→أرنب→ثعلب' })
    ];
  }

  return [
    _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `<strong>أولاً — اختر الصحيح:</strong><br>1) الانقسام المتساوي ينتج خلايا:`, options: ['جنسية فقط', 'جسدية متماثلة وراثياً تقريباً', 'بدون نواة', 'غير حية'], correctIndex: 1, answer: 'جسدية متماثلة وراثياً تقريباً' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `2) الدم ينقل الأكسجين بفضل:`, options: ['البلازما فقط', 'الهيموغلوبين في الكريات الحمر', 'الصفيحات فقط', 'اللمف فقط'], correctIndex: 1, answer: 'الهيموغلوبين' }),
    _sciQ({ type: 'اختيار من متعدد', mark: 8, text: `3) التنفس الخلوي يحدث أساساً في:`, options: ['النواة', 'الميتوكوندريا', 'الجدار', 'الفجوة'], correctIndex: 1, answer: 'الميتوكوندريا' }),
    _sciQ({ type: 'صح أو خطأ', mark: 12, text: `<strong>ثانياً — صح/غلط:</strong><br>1) الجهاز العصبي ينسق استجابات الجسم.<br>2) النظام البيئي يتكون من أحياء فقط بلا مكونات غير حية.`, answer: '1) صح — 2) غلط' }),
    _sciQ({ type: 'علل', mark: 14, text: `<strong>ثالثاً — علل:</strong><br>1) أهمية الصمامات في القلب.<br>2) خطورة انقطاع التنفس على الدماغ.`, answer: '1) منع رجوع الدم — 2) حساسية الدماغ لنقص O₂' }),
    _sciQ({ type: 'مقالي', mark: 15, text: `<strong>رابعاً — قارن:</strong> بين الانقسام المتساوي والانقسام المنصّف من حيث: عدد الخلايا الناتجة ونوعها وعدد الصبغيات.`, answer: 'متساوٍ: خليتان جسديتان 2n — منصّف: 4 خلايا جنسية n' }),
    _sciQ({ type: 'رسم', mark: 15, text: `<strong>خامساً — الشكل:</strong> سمِّ أجزاء الخلية المرقّمة ثم اذكر وظيفة واحدة للنواة.`, figure: 'animal_cell', answer: '1 ميتوكوندريا 2 نواة 3 سيتوبلازم 4 غشاء — النواة وراثة/تحكم' }),
    _sciQ({ type: 'رسم', mark: 20, text: `<strong>سادساً — النظام البيئي:</strong> سمِّ حلقات السلسلة، وحدد المنتج والمستهلك الثاني، واذكر أثر اختفاء المنتج.`, figure: 'food_chain', answer: 'منتج نبات — مستهلك ثانٍ ثعلب — انهيار السلسلة' })
  ];
}

function composeScienceOfficialExam(subject, grade, selectedUnits) {
  if (subject === 'الكيمياء') return composeChemistryOfficialExam(grade, selectedUnits);
  if (subject === 'الفيزياء') return composePhysicsOfficialExam(grade, selectedUnits);
  if (subject === 'علم الأحياء') return composeBiologyOfficialExam(grade, selectedUnits);
  return null;
}
