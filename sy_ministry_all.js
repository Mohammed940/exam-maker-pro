/* أوراق وزارية كاملة (~100 درجة) لجميع مواد المنهاج السوري — محتوى تدريبي أصلي */
'use strict';

function _mq(q) {
  return { difficulty: q.difficulty || 'متوسط', weight: q.mark || 5, mark: q.mark || 5, ...q };
}
function _st(grade) {
  return (typeof gradeStage === 'function') ? gradeStage(grade) : 'c2b';
}

function composeMathMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>أولاً — اختر الإجابة الصحيحة:</strong><br><strong>1)</strong> ناتج <span class="math">17 + 8</span> =', options: ['24', '25', '26', '23'], correctIndex: 1, answer: '25' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>2)</strong> ناتج <span class="math">30 − 12</span> =', options: ['16', '18', '20', '22'], correctIndex: 1, answer: '18' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>3)</strong> كم ضلعاً للمربع؟', options: ['3', '4', '5', '6'], correctIndex: 1, answer: '4' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>4)</strong> العدد التالي بعد 29 هو:', options: ['28', '30', '39', '19'], correctIndex: 1, answer: '30' }),
      _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً — أكمل:</strong><br>1) ........ + 7 = 15<br>2) محيط مربع ضلعه 5 cm = ........ cm<br>3) اكتب 24 بالحروف: ........', answer: '1) 8 — 2) 20 — 3) أربعة وعشرون' }),
      _mq({ type: 'صح أو خطأ', mark: 12, text: '<strong>ثالثاً — صح أو غلط:</strong><br>1) 9 أكبر من 12.<br>2) المثلث له 3 أضلاع.<br>3) 10 − 10 = 0.', answer: '1) غلط — 2) صح — 3) صح' }),
      _mq({ type: 'مسألة', mark: 20, text: '<strong>رابعاً — مسائل:</strong><br>1) اشترى سامي 45 قلماً وأعطى 18. كم بقي؟<br>2) مستطيل طوله 8 cm وعرضه 3 cm. احسب المحيط.', answer: '1) 27 — 2) 22 cm' }),
      _mq({ type: 'مسألة', mark: 21, text: '<strong>خامساً:</strong> رتّب تصاعدياً: 15 ، 7 ، 22 ، 9 ثم احسب مجموع أصغر عددين.', answer: '7 ، 9 ، 15 ، 22 — المجموع 16' })
    ];
  }
  if (s === 'c2a') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>أولاً — اختر الصحيح:</strong><br><strong>1)</strong> ناتج <span class="math">7 × 8</span> =', options: ['54', '56', '64', '48'], correctIndex: 1, answer: '56' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>2)</strong> الكسر المكافئ لـ <span class="math">\\frac{1}{2}</span>:', options: ['2/5', '2/4', '3/5', '1/3'], correctIndex: 1, answer: '2/4' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>3)</strong> مساحة مربع ضلعه 6 cm:', options: ['24', '36', '12', '30'], correctIndex: 1, answer: '36' }),
      _mq({ type: 'أكمل الفراغ', mark: 12, text: '<strong>ثانياً — أكمل:</strong><br>1) <span class="math">144 ÷ 12</span> = ........<br>2) <span class="math">\\frac{3}{4}+\\frac{1}{8}</span> = ........', answer: '1) 12 — 2) 7/8' }),
      _mq({ type: 'صح أو خطأ', mark: 12, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) محيط المستطيل = 2(طول+عرض).<br>2) 0.75 = 3/4.', answer: '1) صح — 2) صح' }),
      _mq({ type: 'مسألة', mark: 26, text: '<strong>رابعاً:</strong> مستطيل 12×5. احسب المساحة والمحيط.', answer: 'المساحة 60 — المحيط 34' }),
      _mq({ type: 'مسألة', mark: 26, text: '<strong>خامساً:</strong> متوسط الأعداد 8 ، 10 ، 7 ، 9 ثم المدى.', answer: 'المتوسط 8.5 — المدى 3' })
    ];
  }
  if (s === 'c2b') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 7, text: '<strong>أولاً — اختر الصحيح:</strong><br><strong>1)</strong> حل <span class="math">2x−5=7</span>:', options: ['1', '6', '−6', '2'], correctIndex: 1, answer: '6' }),
      _mq({ type: 'اختيار من متعدد', mark: 7, text: '<strong>2)</strong> إذا <span class="math">f(x)=2x+1</span> فإن <span class="math">f(3)</span>=', options: ['5', '6', '7', '8'], correctIndex: 2, answer: '7' }),
      _mq({ type: 'اختيار من متعدد', mark: 7, text: '<strong>3)</strong> مثلث قائم ساقيه 3 و 4؛ الوتر=', options: ['5', '6', '7', '12'], correctIndex: 0, answer: '5', figure: 'right_triangle' }),
      _mq({ type: 'اختيار من متعدد', mark: 7, text: '<strong>4)</strong> ميل <span class="math">y=3x−2</span>:', options: ['−2', '2', '3', '1'], correctIndex: 2, answer: '3' }),
      _mq({ type: 'صح أو خطأ', mark: 12, text: '<strong>ثانياً — صح/غلط:</strong><br>1) مجموع زوايا المثلث 180°.<br>2) <span class="math">x²=−4</span> لها حل في ℝ.<br>3) بيان التابع الخطي مستقيم.', answer: '1) صح — 2) غلط — 3) صح' }),
      _mq({ type: 'أكمل الفراغ', mark: 12, text: '<strong>ثالثاً — أكمل:</strong><br>1) محيط دائرة نصف قطرها r = ........<br>2) احتمال وجه زوجي لنرد = ........', answer: '1) 2πr — 2) 1/2' }),
      _mq({ type: 'مسألة', mark: 16, text: '<strong>رابعاً — التابع:</strong> <span class="math">f(x)=−x+4</span><br>أ) f(0) و f(2)<br>ب) متزايد أم متناقص؟ علل.', answer: 'أ) 4 و 2 — ب) متناقص (ميل سالب)' }),
      _mq({ type: 'مسألة', mark: 16, text: '<strong>خامساً — جبر:</strong> بسّط <span class="math">(2x+3)(x−1)−(x²−4)</span>', answer: 'x²+x+1' }),
      _mq({ type: 'مسألة', mark: 16, text: '<strong>سادساً — هندسة:</strong> مثلث قائم ساقيه 6 و 8. احسب الوتر والمساحة.', answer: 'الوتر 10 — المساحة 24', figure: 'pythagoras' })
    ];
  }
  // ثانوي
  return [
    _mq({ type: 'اختيار من متعدد', mark: 6, text: '<strong>أولاً — اختر الصحيح:</strong><br><strong>1)</strong> نهاية <span class="math">\\lim_{x→0}\\frac{\\sin x}{x}</span> =', options: ['0', '1', '∞', '−1'], correctIndex: 1, answer: '1' }),
    _mq({ type: 'اختيار من متعدد', mark: 6, text: '<strong>2)</strong> مشتق <span class="math">x³</span> =', options: ['3x', '3x²', 'x²', '3'], correctIndex: 1, answer: '3x²' }),
    _mq({ type: 'اختيار من متعدد', mark: 6, text: '<strong>3)</strong> متتالية حسابية a₁=3 ، r=4 ؛ u₁₀=', options: ['35', '39', '43', '7'], correctIndex: 1, answer: '39' }),
    _mq({ type: 'اختيار من متعدد', mark: 6, text: '<strong>4)</strong> <span class="math">∫(2x)dx</span> =', options: ['x²+C', '2x²+C', 'x+C', '2+C'], correctIndex: 0, answer: 'x²+C' }),
    _mq({ type: 'أكمل الفراغ', mark: 12, text: '<strong>ثانياً — أكمل:</strong><br>1) مشتق ثابت يساوي ........<br>2) شرط تزايد f هو f′ ........ 0', answer: '1) 0 — 2) >' }),
    _mq({ type: 'صح أو خطأ', mark: 10, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) كل دالة مستمرة قابلة للاشتقاق.<br>2) التكامل عملية عكسية للاشتقاق.', answer: '1) غلط — 2) صح' }),
    _mq({ type: 'مسألة', mark: 18, text: '<strong>رابعاً — متتالية:</strong> حسابية حدها الأول 3 والأساس 4. أوجد u₁₀ و S₁₀.', answer: 'u₁₀=39 ، S₁₀=210' }),
    _mq({ type: 'مسألة', mark: 18, text: '<strong>خامساً — اشتقاق:</strong> <span class="math">f(x)=x³−3x</span>. احسب f′ وادرس إشارتها والقيم الحدية.', answer: "f′=3(x²−1)؛ حديتان عند ±1" }),
    _mq({ type: 'مسألة', mark: 18, text: '<strong>سادساً — تكامل:</strong> احسب <span class="math">∫₀¹ (2x+1) dx</span> وفسّر هندسياً.', answer: '2 (مساحة تحت المنحني)' })
  ];
}

function composeArabicMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) الحرف الأول من «مدرسة»:', options: ['د', 'م', 'ر', 'س'], correctIndex: 1, answer: 'م' }),
      _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) ضد «كبير»:', options: ['عظيم', 'صغير', 'طويل', 'كثير'], correctIndex: 1, answer: 'صغير' }),
      _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً — أكمل:</strong><br>1) مفرد «كتب» ........<br>2) القــ.....ر يضيء ليلاً.', answer: '1) كتاب — 2) القمر' }),
      _mq({ type: 'تحليل نص', mark: 25, text: '<strong>ثالثاً — اقرأ ثم أجب:</strong><br>«يحبّ التلميذُ كتابَه ويحافظ عليه.»<br>1) من يحب الكتاب؟ 2) ماذا يفعل؟', answer: 'التلميذ — يحافظ عليه' }),
      _mq({ type: 'إعراب', mark: 15, text: '<strong>رابعاً:</strong> عيّن المبتدأ والخبر: المدرسةُ كبيرةٌ.', answer: 'المدرسة مبتدأ — كبيرة خبر' }),
      _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً — تعبير:</strong> اكتب 6–8 أسطر عن «مدرستي».', answer: 'يُصحَّح وفق الترابط واللغة', lines: 8 })
    ];
  }
  if (s === 'c2a' || s === 'c2b') {
    return [
      _mq({ type: 'تحليل نص', mark: 25, text: '<strong>أولاً — النصوص:</strong><br>اقرأ: «العلمُ نورٌ يضيء العقولَ، والقراءةُ مفتاحُ النجاح.»<br>1) الفكرة العامة؟<br>2) استخرج تشبيهاً وبيّن طرفيه.<br>3) ضد «نور».', answer: 'فضل العلم/القراءة — العلم كالنور — ظلام' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '<strong>ثانياً — قواعد:</strong><br>1) الجملة الاسمية تبدأ بـ:', options: ['فعل', 'اسم', 'حرف فقط', 'أداة نفي فقط'], correctIndex: 1, answer: 'اسم' }),
      _mq({ type: 'اختيار من متعدد', mark: 8, text: '2) «العقولَ» في الجملة السابقة:', options: ['فاعل', 'مفعول به', 'مبتدأ', 'خبر'], correctIndex: 1, answer: 'مفعول به' }),
      _mq({ type: 'إعراب', mark: 14, text: '<strong>ثالثاً — أعرب:</strong> العلمُ نورٌ يضيء العقولَ.', answer: 'العلم مبتدأ — نور خبر — يضيء فعل — العقول مفعول به' }),
      _mq({ type: 'أكمل الفراغ', mark: 10, text: '<strong>رابعاً — إملاء:</strong> اكتب الهمزة الصحيحة: س.....ال / مس.....لة', answer: 'سؤال / مسألة' }),
      _mq({ type: 'علل', mark: 10, text: '<strong>خامساً — بلاغة:</strong> علامَ يدل تشبيه العلم بالنور؟', answer: 'على الهداية وإزالة الجهل' }),
      _mq({ type: 'مقالي', mark: 25, text: '<strong>سادساً — تعبير:</strong> اكتب موضوعاً (10–12 سطراً) في: «القراءة تصنع العقول».', answer: 'يُصحَّح وفق الأفكار واللغة والترابط', lines: 12 })
    ];
  }
  return [
    _mq({ type: 'تحليل نص', mark: 30, text: '<strong>أولاً — النص الأدبي:</strong><br>اقرأ الأبيات/النص المقرر أسلوبياً ثم أجب:<br>1) الفكرة العامة والعاطفية.<br>2) صورتان بيانيتان مع الشرح.<br>3) أسلوب إنشائي وآخر خبري.<br>4) الإعراب: كلمة يحددها المدرّس من النص.', answer: 'وفق النص المقرر' }),
    _mq({ type: 'إعراب', mark: 20, text: '<strong>ثانياً — النحو:</strong> أعرب ما تحته خط (نموذجاً): «إنّ العلمَ يرفعُ قدرَ صاحبهِ.»', answer: 'إنّ حرف ناسخ — العلم اسمها — يرفع فعل — قدر مفعول — صاحبه مضاف إليه' }),
    _mq({ type: 'قارن', mark: 15, text: '<strong>ثالثاً — بلاغة:</strong> فرّق بين التشبيه والاستعارة مع مثال لكل منهما.', answer: 'التشبيه يذكر الطرفين — الاستعارة تحذف أحدهما' }),
    _mq({ type: 'مقالي', mark: 35, text: '<strong>رابعاً — التعبير:</strong> اكتب موضوعاً متكاملاً (مقدمة–عرض–خاتمة) في أحد الموضوعات المقررة.', answer: 'سلّم التصحيح الوزاري للتعبير', lines: 16 })
  ];
}

function composeIslamicMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1' || s === 'c2a') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) أركان الإسلام عددها:', options: ['3', '4', '5', '6'], correctIndex: 2, answer: '5' }),
      _mq({ type: 'اختيار من متعدد', mark: 12, text: '2) من صفات المؤمن:', options: ['الصدق', 'الكذب', 'الغش', 'التكبر'], correctIndex: 0, answer: 'الصدق' }),
      _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً — أكمل:</strong><br>1) شهادة أن لا إله إلا الله وأن ...... رسول الله.<br>2) الصلاة ...... مرات في اليوم.', answer: '1) محمداً — 2) خمس' }),
      _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) برّ الوالدين واجب.<br>2) الإسراف محمود شرعاً دائماً.', answer: '1) صح — 2) غلط' }),
      _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong> أهمية الصدق في حياة المسلم.', answer: 'يثمر الثقة ويوافق أوامر الشرع' }),
      _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> اكتب فقرة عن آداب المسجد أو نظافة الجسم.', answer: 'وفق القيم المقررة', lines: 8 })
    ];
  }
  return [
    _mq({ type: 'أكمل الفراغ', mark: 20, text: '<strong>أولاً — القرآن الكريم:</strong><br>أكمل الآيات المقررة مع الضبط (يحددها المدرّس من المحفوظ).', answer: 'وفق المقرر' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>ثانياً — عقيدة/فقه:</strong><br>1) من أركان الإيمان:', options: ['الإيمان بالملائكة', 'اللعب فقط', 'الإسراف', 'التفاخر'], correctIndex: 0, answer: 'الإيمان بالملائكة' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) الطهارة شرط لصحة:', options: ['البيع فقط', 'الصلاة', 'اللعب', 'النوم'], correctIndex: 1, answer: 'الصلاة' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط مع التصحيح:</strong><br>1) الغيبة محرّمة.<br>2) الأمانة خلق مذموم.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong><br>1) تحريم الظلم.<br>2) مشروعية الزكاة.', answer: '1) حماية الحقوق — 2) تطهير المال ومواساة الفقراء' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً — مقال:</strong> اكتب في أثر الإيمان في سلوك المسلم مع المجتمع.', answer: 'أفكار مترابطة وأدلة', lines: 12 })
  ];
}

function composeChristianMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) من ثمار الإيمان في الحياة:', options: ['المحبة والرجاء', 'الأنانية', 'الكراهية', 'الإهمال'], correctIndex: 0, answer: 'المحبة والرجاء' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '2) الصلاة تعبير عن:', options: ['الصلة بالله', 'اللعب', 'النوم', 'الغضب'], correctIndex: 0, answer: 'الصلة بالله' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً — أكمل:</strong><br>1) من الوصايا: أكرم ...... و ......<br>2) المحبة لل ...... كالمحبة للنفس.', answer: '1) أباك وأمك — 2) القريب' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) الغفران قيمة مسيحية أساسية.<br>2) مساعدة المحتاج أمر مرفوض.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong> أهمية الصدق والمحبة في الأسرة والمجتمع.', answer: 'تبني الثقة والسلام' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> اكتب فقرة عن مثل مسيحي في حياتك اليومية (خدمة/تسامح).', answer: 'وفق القيم المقررة', lines: 10 })
  ];
}

function composeSciencesMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1' || s === 'c2a') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) عضو السمع:', options: ['الأنف', 'الأذن', 'العين', 'اللسان'], correctIndex: 1, answer: 'الأذن' }),
      _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) تحتاج النباتات إلى:', options: ['ضوء وماء وهواء', 'ظلام تام', 'ملح فقط', 'ثلج'], correctIndex: 0, answer: 'ضوء وماء وهواء' }),
      _mq({ type: 'اختيار من متعدد', mark: 10, text: '3) الماء عند الغرفة غالباً:', options: ['صلب', 'سائل', 'غاز فقط', 'بلازما'], correctIndex: 1, answer: 'سائل' }),
      _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثانياً — صح/غلط:</strong><br>1) الشمس مصدر ضوء طبيعي.<br>2) السمكة تتنفس بالرئتين كالإنسان.', answer: '1) صح — 2) غلط' }),
      _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثالثاً — أكمل:</strong><br>1) حالات المادة: ...... و ...... و ......<br>2) فصل ...... تكثر فيه الأمطار غالباً.', answer: '1) صلب سائل غاز — 2) الشتاء' }),
      _mq({ type: 'علل', mark: 15, text: '<strong>رابعاً — علل:</strong> أهمية غسل اليدين قبل الأكل.', answer: 'منع انتقال الجراثيم' }),
      _mq({ type: 'مسألة', mark: 25, text: '<strong>خامساً — تطبيق/شكل:</strong> سمِّ حالات المادة في الشكل إن وُجد، واذكر مثالاً لكل حالة.', figure: 'states_matter', answer: 'صلب/سائل/غاز مع أمثلة' })
    ];
  }
  return [
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً:</strong> 1) الخلية وحدة بناء الكائن الحي.', options: ['خطأ المفهوم', 'صحيح', 'للنبات فقط', 'للجماد'], correctIndex: 1, answer: 'صحيح' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) القوة تسبب:', options: ['تغيّر الحركة غالباً', 'اللون فقط', 'الاسم فقط', 'لا شيء'], correctIndex: 0, answer: 'تغيّر الحركة غالباً' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثانياً:</strong><br>1) الطاقة لا تُفنى ولا تُستحدث من العدم في الفهم المبسط للحفظ.<br>2) التكيف يساعد الكائنات على البقاء.', answer: '1) صح (مفهوم مبسّط) — 2) صح' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>ثالثاً — علل:</strong> أهمية التنوع الحيوي.', answer: 'توازن بيئي وموارد وغذاء' }),
    _mq({ type: 'مسألة', mark: 20, text: '<strong>رابعاً:</strong> جسم يتحرك 20 m في 4 s. احسب السرعة الوسطية.', answer: '5 m/s' }),
    _mq({ type: 'رسم', mark: 25, text: '<strong>خامساً — شكل:</strong> سمِّ حلقات السلسلة الغذائية وحدد المنتج.', figure: 'food_chain', answer: 'نبات منتج — مستهلكات' })
  ];
}

function composeSocialMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) الأسرة هي:', options: ['نواة المجتمع', 'شركة تجارية فقط', 'فريق رياضي فقط', 'لا أهمية لها'], correctIndex: 0, answer: 'نواة المجتمع' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) من رموز الوطن:', options: ['العلم', 'اللعبة فقط', 'الإشاعة', 'الفوضى'], correctIndex: 0, answer: 'العلم' }),
    _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً — أكمل:</strong><br>1) عاصمة سورية هي ........<br>2) المواطنة تعني حقوقاً و ........', answer: '1) دمشق — 2) واجبات' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) احترام القانون واجب.<br>2) الإضرار بالممتلكات العامة مقبول.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong> أهمية التعاون داخل المدرسة والمجتمع.', answer: 'ينجز الأعمال ويبني الانتماء' }),
    _mq({ type: 'مقالي', mark: 30, text: '<strong>خامساً:</strong> اكتب عن واجباتك تجاه الوطن والأسرة.', answer: 'أفكار واضحة وأمثلة', lines: 10 })
  ];
}

function composeHistoryMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1' || s === 'c2a') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 15, text: '<strong>أولاً:</strong> من مصادر دراسة الماضي:', options: ['الوثائق والآثار', 'الإشاعات فقط', 'الأحلام', 'التخمين بلا دليل'], correctIndex: 0, answer: 'الوثائق والآثار' }),
      _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً:</strong> التاريخ يساعدنا على فهم ........', answer: 'الحاضر / جذور الأحداث' }),
      _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong> الرموز الوطنية تعبّر عن هوية الشعب.', tfAnswer: 'صح', answer: 'صح' }),
      _mq({ type: 'علل', mark: 25, text: '<strong>رابعاً — علل:</strong> أهمية حفظ الآثار.', answer: 'ذاكرة الأمة ودليل حضاري' }),
      _mq({ type: 'مقالي', mark: 30, text: '<strong>خامساً:</strong> اكتب قصة قصيرة عن رمز وطني أو حدث محلي تعرفه.', answer: 'سرد منظم', lines: 10 })
    ];
  }
  return [
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) من حضارات الشرق القديم:', options: ['بلاد الرافدين/الشام', 'لا حضارة', 'عصر الحاسوب فقط', 'خيال علمي'], correctIndex: 0, answer: 'بلاد الرافدين/الشام' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) الوثيقة التاريخية مهمة لأنها:', options: ['دليل على أحداث الماضي', 'قصة خيالية دائماً', 'إشاعة', 'لعبة'], correctIndex: 0, answer: 'دليل على أحداث الماضي' }),
    _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً — أكمل:</strong><br>1) يُقسَم التاريخ إلى عصور: قديم و ...... و ......<br>2) من عوامل قيام الحضارات: ...... و ......', answer: '1) وسيط وحديث — 2) ماء/زراعة/موقع…' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط مع التصحيح:</strong><br>1) الاستعمار كان دائماً لصالح الشعوب المستعمَرة بلا أثر سلبي.<br>2) الوعي بالتاريخ يعزز الهوية.', answer: '1) غلط — 2) صح' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong><br>1) أهمية الموقع الجغرافي في نشوء الحضارات.<br>2) دراسة التاريخ الحديث لفهم الحاضر.', answer: '1) موارد وتواصل — 2) جذور القضايا المعاصرة' }),
    _mq({ type: 'مقالي', mark: 30, text: '<strong>خامساً — مقال:</strong> اكتب في دور سورية التاريخي أو محطة وطنية مقررة.', answer: 'مقدمة عرض خاتمة مع أمثلة', lines: 12 })
  ];
}

function composeGeoMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) الخريطة تُستخدم لـ:', options: ['تمثيل المكان', 'الطبخ', 'قياس الوزن فقط', 'الغناء'], correctIndex: 0, answer: 'تمثيل المكان' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) اتجاه الشمال على الخريطة يُشار إليه غالباً بـ:', options: ['سهم بوصلة/سهم شمال', 'لون عشوائي', 'رقم الهاتف', 'لا يشار'], correctIndex: 0, answer: 'سهم بوصلة/سهم شمال' }),
    _mq({ type: 'مسألة', mark: 20, text: '<strong>ثانياً — مهارات:</strong> مقياس رسم 1:100000. ما المسافة الحقيقية لخط طوله 3 cm على الخريطة؟', answer: '3 km' }),
    _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثالثاً — أكمل:</strong><br>1) عناصر الخريطة تشمل العنوان و ...... و ......<br>2) المناخ يتأثر بـ ...... و ......', answer: '1) مفتاح/مقياس — 2) الموقع/التضاريس…' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>رابعاً — صح/غلط:</strong><br>1) التضاريس تؤثر في النشاط البشري.<br>2) الموارد المائية غير مهمة للتنمية.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 15, text: '<strong>خامساً — علل:</strong> أهمية دراسة المناخ في التخطيط الزراعي.', answer: 'تحديد المحاصيل ومواعيد الزراعة' }),
    _mq({ type: 'مقالي', mark: 15, text: '<strong>سادساً:</strong> صف محافظتك أو منطقتك من حيث الموقع وأهم الموارد.', answer: 'وصف منظم', lines: 8 })
  ];
}

function composePhilosophyMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً — اختر الصحيح:</strong><br>1) التفكير الفلسفي يقوم على:', options: ['التساؤل والحجاج', 'التقليد الأعمى فقط', 'الإشاعة', 'الإنكار بلا حجة'], correctIndex: 0, answer: 'التساؤل والحجاج' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '2) من خصائص الحكم العقلي:', options: ['الوضوح والاتساق', 'التناقض المقصود', 'العشوائية', 'اللغو'], correctIndex: 0, answer: 'الوضوح والاتساق' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً — أكمل:</strong><br>1) الحجة تتكون من مقدمات و ........<br>2) حرية الإنسان ترتبط بالمسؤولية و ........', answer: '1) نتيجة — 2) الوعي/الأخلاق' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً — صح/غلط:</strong><br>1) الحوار العقلاني يحترم الرأي الآخر.<br>2) الحقيقة العلمية لا تقبل المراجعة أبداً.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong> أهمية النقد البنّاء في بناء المعرفة.', answer: 'يكشف الخطأ ويحسّن الأفكار' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً — مقال فلسفي:</strong> ناقش: «هل الحرية المطلقة ممكنة في المجتمع؟»', answer: 'تعريف–حجاج–رأي معلّل', lines: 12 })
  ];
}

function composeCivicsMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً:</strong> المواطنة تعني:', options: ['حقوقاً وواجبات', 'حقوقاً بلا واجبات', 'واجبات بلا حقوق', 'لا شيء'], correctIndex: 0, answer: 'حقوقاً وواجبات' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: 'حب الوطن يظهر عبر:', options: ['العمل والإخلاص', 'الإضرار بالمرافق', 'الفوضى', 'الإشاعات'], correctIndex: 0, answer: 'العمل والإخلاص' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً:</strong> من واجبات المواطن احترام ...... والمحافظة على ......', answer: 'القانون — الممتلكات العامة' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) المشاركة الإيجابية تقوي المجتمع.<br>2) التمييز بين المواطنين محمود.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً — علل:</strong> أهمية الوحدة الوطنية.', answer: 'قوة المجتمع واستقراره' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> اكتب عن دور الشباب في بناء الوطن.', answer: 'أمثلة عملية', lines: 10 })
  ];
}

function composeITMinistryExam(grade) {
  const s = _st(grade);
  if (s === 'c1' || s === 'c2a') {
    return [
      _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً:</strong> وحدة إدخال من وحدات الحاسوب:', options: ['لوحة المفاتيح', 'الشاشة فقط كإدخال', 'السماعة كإدخال رئيسي', 'الورق'], correctIndex: 0, answer: 'لوحة المفاتيح' }),
      _mq({ type: 'اختيار من متعدد', mark: 12, text: 'نظام التشغيل مثال عليه:', options: ['Windows/Linux', 'الدفتر الورقي', 'القلم', 'الطاولة'], correctIndex: 0, answer: 'Windows/Linux' }),
      _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً:</strong> الملفات تُحفظ في ...... وامتداد الصورة قد يكون ......', answer: 'مجلدات — jpg/png…' }),
      _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) كلمة المرور القوية أهم لحماية الحساب.<br>2) مشاركة كلمة المرور مع الجميع آمن.', answer: '1) صح — 2) غلط' }),
      _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً:</strong> علل أهمية النسخ الاحتياطي.', answer: 'حماية البيانات من الضياع' }),
      _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> اذكر خطوات إنشاء مجلد وحفظ ملف نصي.', answer: 'خطوات مرتبة', lines: 8 })
    ];
  }
  return [
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '<strong>أولاً:</strong> 1) الخوارزمية هي:', options: ['خطوات لحل مسألة', 'فيروس', 'شاشة', 'كبل'], correctIndex: 0, answer: 'خطوات لحل مسألة' }),
    _mq({ type: 'اختيار من متعدد', mark: 10, text: '2) في البرمجة، الحلقة تُستخدم لـ:', options: ['تكرار أوامر', 'إيقاف الحاسوب نهائياً', 'مسح القرص دائماً', 'لا شيء'], correctIndex: 0, answer: 'تكرار أوامر' }),
    _mq({ type: 'أكمل الفراغ', mark: 15, text: '<strong>ثانياً:</strong> قاعدة البيانات تنظّم البيانات في ...... و ......', answer: 'جداول / حقول وسجلات' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) الشبكات تسمح بمشاركة الموارد.<br>2) البرمجيات الضارة غير مؤذية.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'مسألة', mark: 25, text: '<strong>رابعاً — خوارزمية:</strong> اكتب خطوات خوارزمية لحساب متوسط ثلاث درجات مع شرط النجاح ≥ 50.', answer: 'إدخال–جمع–قسمة–مقارنة–إخراج' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> اشرح فرق بين التخزين المحلي والسحابي مع ميزتين لكل منهما.', answer: 'مقارنة واضحة', lines: 10 })
  ];
}

function composeArtMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً:</strong> من عناصر التصميم:', options: ['الخط واللون', 'الضوضاء فقط', 'السرعة فقط', 'الوزن فقط'], correctIndex: 0, answer: 'الخط واللون' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: 'الألوان الأساسية تشمل:', options: ['أحمر أصفر أزرق', 'أبيض فقط', 'رمادي فقط', 'شفاف'], correctIndex: 0, answer: 'أحمر أصفر أزرق' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً:</strong> المنظور يساعد على إظهار ...... في الرسم، والتباين يوضح ......', answer: 'البعد/العمق — الفروق' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) التوازن مبدأ في التكوين الفني.<br>2) الخامات لا تؤثر في العمل الفني.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً:</strong> علل أهمية التخطيط قبل التنفيذ في العمل الفني.', answer: 'يحسّن النتيجة ويقلل الأخطاء' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً — تطبيق:</strong> صف عملاً فنياً منفّذاً أو مقترحاً (فكرة، خامات، خطوات).', answer: 'وصف عملي منظم', lines: 10 })
  ];
}

function composeMusicMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً:</strong> الإيقاع يعني:', options: ['تنظيم الأزمنة الموسيقية', 'اللون فقط', 'الارتفاع فقط', 'الصمت الدائم'], correctIndex: 0, answer: 'تنظيم الأزمنة الموسيقية' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: 'السلم الموسيقي يحتوي درجات صوتية متتابعة.', options: ['خطأ', 'صح', 'للإيقاع فقط', 'للآلات فقط'], correctIndex: 1, answer: 'صح' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً:</strong> النوتة تُكتب على ...... وعلامة ...... تحدد الطبقة.', answer: 'مدرج — المفتاح' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) اللحن تتابع نغمات.<br>2) الاستماع الواعي غير مفيد للتذوق.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً:</strong> علل أهمية التمرين المنتظم للعازف/المغني.', answer: 'يحسّن الأداء والدقة' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> صف مقطوعة استمعت إليها: الطابع، الآلات/الأصوات، شعورك.', answer: 'تذوق منظم', lines: 8 })
  ];
}

function composePEMinistryExam(grade) {
  return [
    _mq({ type: 'اختيار من متعدد', mark: 12, text: '<strong>أولاً:</strong> الإحماء قبل التمرين يهدف إلى:', options: ['تجهيز الجسم وتقليل الإصابات', 'الإنهاك فوراً', 'إيقاف الدورة الدموية', 'لا هدف'], correctIndex: 0, answer: 'تجهيز الجسم وتقليل الإصابات' }),
    _mq({ type: 'اختيار من متعدد', mark: 12, text: 'من المهارات الأساسية:', options: ['الجري والقفز والرمي', 'النوم فقط', 'الجلوس بلا حركة دائماً', 'إهمال القواعد'], correctIndex: 0, answer: 'الجري والقفز والرمي' }),
    _mq({ type: 'أكمل الفراغ', mark: 16, text: '<strong>ثانياً:</strong> اللعب النظيف يعني احترام ...... و ......', answer: 'القانون — الخصم/الزملاء' }),
    _mq({ type: 'صح أو خطأ', mark: 15, text: '<strong>ثالثاً:</strong><br>1) شرب الماء مهم أثناء الجهد.<br>2) الإصابات تُعالَج بتجاهلها.', answer: '1) صح — 2) غلط' }),
    _mq({ type: 'علل', mark: 20, text: '<strong>رابعاً:</strong> علل أهمية الرياضة للصحة النفسية والجسدية.', answer: 'لياقة، مزاج، تعاون' }),
    _mq({ type: 'مقالي', mark: 25, text: '<strong>خامساً:</strong> صمّم حصة قصيرة: إحماء–مهارة–لعبة–تهدئة.', answer: 'خطة زمنية واضحة', lines: 8 })
  ];
}

/** المدخل الموحد: ورقة وزارية قوية لأي مادة */
function composeMinistryExamForSubject(subject, grade, selectedUnits) {
  // تفويض لما هو مخصص مسبقاً إن وُجد
  if (subject === 'اللغة الإنكليزية' && typeof composeEnglishOfficialExam === 'function') {
    return composeEnglishOfficialExam(grade, selectedUnits || []);
  }
  if (subject === 'اللغة الفرنسية' && typeof composeFrenchOfficialExam === 'function') {
    return composeFrenchOfficialExam(grade, selectedUnits || []);
  }
  if (typeof composeScienceOfficialExam === 'function') {
    const sci = composeScienceOfficialExam(subject, grade, selectedUnits || []);
    if (sci && sci.length) return sci;
  }

  switch (subject) {
    case 'الرياضيات': return composeMathMinistryExam(grade);
    case 'اللغة العربية': return composeArabicMinistryExam(grade);
    case 'التربية الإسلامية': return composeIslamicMinistryExam(grade);
    case 'التربية المسيحية': return composeChristianMinistryExam(grade);
    case 'العلوم': return composeSciencesMinistryExam(grade);
    case 'الدراسات الاجتماعية': return composeSocialMinistryExam(grade);
    case 'التاريخ': return composeHistoryMinistryExam(grade);
    case 'الجغرافيا': return composeGeoMinistryExam(grade);
    case 'الفلسفة': return composePhilosophyMinistryExam(grade);
    case 'التربية الوطنية': return composeCivicsMinistryExam(grade);
    case 'المعلوماتية': return composeITMinistryExam(grade);
    case 'التربية الفنية': return composeArtMinistryExam(grade);
    case 'الموسيقا': return composeMusicMinistryExam(grade);
    case 'التربية الرياضية': return composePEMinistryExam(grade);
    default: return null;
  }
}
