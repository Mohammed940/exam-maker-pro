/* بنك أسئلة متدرج — English & Français حسب الصف والوحدة (نصوص بالكامل بلغة المادة) */
'use strict';

function _lq(q) {
  return { difficulty: q.difficulty || 'متوسط', ...q };
}

/** English packs by stage + unit theme */
function getEnglishUnitQuestions(grade, unit) {
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c1';
  const name = String(unit?.name || '').toLowerCase();
  const out = [];

  const add = (...arr) => arr.forEach((q) => out.push(_lq(q)));

  // ——— Grades 1–4 ———
  if (stage === 'c1') {
    if (/alphabet|word/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Which letter comes after <strong>M</strong>?', options: ['L', 'N', 'O', 'K'], correctIndex: 1, answer: 'N', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose the word that starts with <strong>B</strong>:', options: ['Apple', 'Book', 'Cat', 'Door'], correctIndex: 1, answer: 'Book', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Write the missing letter: A B C ...... E', answer: 'D', difficulty: 'سهل' },
        { type: 'مقالي', text: 'Write 5 English letters and one word for each letter.', answer: 'e.g. A–ant, B–ball…', difficulty: 'سهل' }
      );
    } else if (/greeting|classroom/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choose the best reply: “Good morning!”', options: ['Good morning!', 'I am fine.', 'Yes, I can.', 'It is blue.'], correctIndex: 0, answer: 'Good morning!', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Complete: May I ...... in, please? (come / came)', answer: 'come', difficulty: 'سهل' },
        { type: 'مزاوجة', text: 'Match:', pairs: [{ left: 'Hello', right: 'Hi' }, { left: 'Thank you', right: 'You are welcome' }, { left: 'Goodbye', right: 'See you' }], answer: 'Hello→Hi; Thank you→You are welcome; Goodbye→See you', difficulty: 'سهل' },
        { type: 'مقالي', text: 'Write a short classroom dialogue (4 lines) between a teacher and a student.', answer: 'Any polite correct dialogue', difficulty: 'متوسط' }
      );
    } else if (/number|color/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'What number comes after 8?', options: ['7', '9', '10', '6'], correctIndex: 1, answer: '9', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'What colour is grass?', options: ['red', 'green', 'blue', 'yellow'], correctIndex: 1, answer: 'green', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Write the number in words: 12 = ..........', answer: 'twelve', difficulty: 'سهل' },
        { type: 'تحليل نص', text: 'Read: “Tom has two red apples and one yellow banana.”<br>1) How many apples does Tom have?<br>2) What colour is the banana?', answer: '1) two — 2) yellow', difficulty: 'سهل' }
      );
    } else {
      add(
        { type: 'اختيار من متعدد', text: 'Choose the correct sentence:', options: ['I is a student.', 'I am a student.', 'I are a student.', 'I be a student.'], correctIndex: 1, answer: 'I am a student.', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Reorder: (my / This / book / is) → ..........', answer: 'This is my book', difficulty: 'سهل' },
        { type: 'مقالي', text: 'Write 4 simple sentences about your family.', answer: 'Any 4 correct simple sentences', difficulty: 'سهل' }
      );
    }
    return out;
  }

  // ——— Grades 5–6 ———
  if (stage === 'c2a') {
    if (/reading|short text/.test(name)) {
      add(
        { type: 'تحليل نص', text: 'Read: “Nora walks to school every day. She likes science because she does experiments.”<br>1) How does Nora go to school?<br>2) Why does she like science?<br>3) Find a verb in the Present Simple.', answer: '1) walks / on foot — 2) experiments — 3) walks/likes/does', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'In the text, “every day” shows that the action is:', options: ['finished once', 'habitual', 'impossible', 'in the future only'], correctIndex: 1, answer: 'habitual', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Write a title for the text in 3–5 words: ..........', answer: 'e.g. Nora’s school day', difficulty: 'سهل' }
      );
    } else if (/present simple|grammar/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choose: He ...... football on Fridays.', options: ['play', 'plays', 'playing', 'played'], correctIndex: 1, answer: 'plays', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose the negative form: She likes tea.', options: ['She don’t like tea.', 'She doesn’t like tea.', 'She not like tea.', 'She no likes tea.'], correctIndex: 1, answer: 'She doesn’t like tea.', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Make a question: ...... you live in Damascus? (Do / Does)', answer: 'Do', difficulty: 'سهل' },
        { type: 'صح أو خطأ', text: 'True or False: We add “-s” to the verb with he/she/it in Present Simple affirmative.', tfAnswer: 'صح', answer: 'True', difficulty: 'سهل' }
      );
    } else if (/vocab|dialogue/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choose the best reply: “Where is the library?”', options: ['It is next to the lab.', 'I am 12.', 'Yes, please.', 'It is Monday.'], correctIndex: 0, answer: 'It is next to the lab.', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Fill in: (hungry / menu / delicious / restaurant)<br>We went to a ...... . The ...... looked nice. I was ...... and the food was ...... .', answer: 'restaurant / menu / hungry / delicious', difficulty: 'متوسط' },
        { type: 'مزاوجة', text: 'Match the opposites:', pairs: [{ left: 'hot', right: 'cold' }, { left: 'open', right: 'closed' }, { left: 'early', right: 'late' }], answer: 'hot→cold; open→closed; early→late', difficulty: 'سهل' }
      );
    } else {
      add(
        { type: 'مقالي', text: 'Write a paragraph (50–70 words) about your daily routine. Use Present Simple and time expressions (in the morning, at night…).', answer: 'Marked for grammar, vocabulary and organisation', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Link the ideas: I finished my homework ...... I watched TV. (then / because / but)', answer: 'then / but', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose the best topic sentence for a paragraph about “My school”:', options: ['I have a pen.', 'My school is big and friendly.', 'Yesterday was Friday.', 'Open the door.'], correctIndex: 1, answer: 'My school is big and friendly.', difficulty: 'متوسط' }
      );
    }
    return out;
  }

  // ——— Grades 7–9 ———
  if (stage === 'c2b') {
    if (/reading|comprehension/.test(name)) {
      add(
        { type: 'تحليل نص', text: 'Read the text then answer:<br><em>Many teenagers prefer studying with friends because they can share ideas. Others say that studying alone helps them focus. Both ways can work if students manage their time well.</em><br>1) Why do some teenagers study with friends?<br>2) What is an advantage of studying alone?<br>3) What do both ways need to succeed?<br>4) Find a word that means “concentrate”.', answer: '1) share ideas — 2) focus — 3) manage time — 4) focus', difficulty: 'متوسط' },
        { type: 'اختيار من متعدد', text: 'The main idea of the text is about:', options: ['school food', 'different study habits', 'sports rules', 'computer games'], correctIndex: 1, answer: 'different study habits', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Give a synonym from your own vocabulary for “teenagers”: ..........', answer: 'adolescents / young people', difficulty: 'متوسط' }
      );
    } else if (/grammar|tense/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choose: They ...... the museum yesterday.', options: ['visit', 'visited', 'visiting', 'visits'], correctIndex: 1, answer: 'visited', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose: If you heat ice, it ...... .', options: ['melt', 'melts', 'melted', 'melting'], correctIndex: 1, answer: 'melts', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Correct the mistake: “He go to school every day.” → ..........', answer: 'He goes to school every day.', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose the future form: Tomorrow we ...... a test.', options: ['have', 'will have', 'had', 'having'], correctIndex: 1, answer: 'will have', difficulty: 'سهل' }
      );
    } else if (/vocab|function/.test(name)) {
      add(
        { type: 'أكمل الفراغ', text: 'Fill in with: (borrow / polite / appointment / urgent)<br>1) Please be ...... when you ask for help.<br>2) I need to ...... a book from the library.<br>3) The message is ...... ; call me now.<br>4) I have a doctor’s ...... at 5 p.m.', answer: '1 polite 2 borrow 3 urgent 4 appointment', difficulty: 'متوسط' },
        { type: 'اختيار من متعدد', text: 'Which sentence is a polite request?', options: ['Open the window now!', 'Could you open the window, please?', 'You open window.', 'Window open.'], correctIndex: 1, answer: 'Could you open the window, please?', difficulty: 'سهل' },
        { type: 'مزاوجة', text: 'Match the function with the expression:', pairs: [{ left: 'Apologising', right: 'I am sorry.' }, { left: 'Suggesting', right: 'Let’s revise together.' }, { left: 'Agreeing', right: 'I think you are right.' }], answer: 'Apologising→I am sorry; Suggesting→Let’s…; Agreeing→I think you are right', difficulty: 'متوسط' }
      );
    } else {
      add(
        { type: 'مقالي', text: 'Write an email (80–100 words) to your English teacher explaining why you missed the exam and asking for a new date. Use a proper greeting and closing.', answer: 'Marked for format, grammar, vocabulary and politeness', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Complete with a linker: I was ill ...... I could not come to school. (so / although / or)', answer: 'so', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Choose the best closing for a formal email:', options: ['See ya', 'Yours sincerely', 'Bye bye', 'XOXO'], correctIndex: 1, answer: 'Yours sincerely', difficulty: 'سهل' }
      );
    }
    return out;
  }

  // ——— Secondary ———
  if (/reading|literature|comprehension/.test(name)) {
    add(
      { type: 'تحليل نص', text: 'Read carefully:<br><em>Critical reading means questioning the writer’s purpose and evidence. Students who annotate texts remember ideas longer and write stronger arguments. Still, reading without reflection may leave only superficial understanding.</em><br>1) What is critical reading?<br>2) How does annotating help students?<br>3) What happens if we read without reflection?<br>4) Suggest a suitable title.', answer: '1) questioning purpose/evidence — 2) remember/write better — 3) superficial understanding — 4) e.g. Critical reading skills', difficulty: 'صعب' },
      { type: 'اختيار من متعدد', text: 'The tone of the text is mainly:', options: ['humorous', 'advisory / academic', 'angry', 'advertising'], correctIndex: 1, answer: 'advisory / academic', difficulty: 'متوسط' }
    );
  } else if (/grammar|advanced/.test(name)) {
    add(
      { type: 'اختيار من متعدد', text: 'Choose: The report ...... by the committee last Monday.', options: ['writes', 'was written', 'written', 'is writing'], correctIndex: 1, answer: 'was written', difficulty: 'متوسط' },
      { type: 'أكمل الفراغ', text: 'Rewrite in reported speech: She said, “I am tired.” → She said that she ...... tired.', answer: 'was', difficulty: 'متوسط' },
      { type: 'اختيار من متعدد', text: 'Choose: I wish I ...... the answer yesterday.', options: ['know', 'knew', 'had known', 'knows'], correctIndex: 2, answer: 'had known', difficulty: 'صعب' },
      { type: 'أكمل الفراغ', text: 'Combine with a relative clause: The scientist is famous. He discovered the vaccine. → The scientist ......', answer: 'who discovered the vaccine is famous', difficulty: 'متوسط' }
    );
  } else {
    add(
      { type: 'مقالي', text: 'Write an essay (140–180 words) on: <strong>“Should students use smartphones in class?”</strong> Present two arguments for, two against, and your opinion.', answer: 'Marked for organisation, argumentation, grammar and vocabulary', difficulty: 'صعب' },
      { type: 'أكمل الفراغ', text: 'Complete with a discourse marker: ......, online learning offers flexibility; however, it requires self-discipline. (Firstly / Because / So that)', answer: 'Firstly', difficulty: 'متوسط' },
      { type: 'اختيار من متعدد', text: 'Which sentence best starts a conclusion?', options: ['In conclusion, …', 'Once upon a time, …', 'Buy now!', 'Hello teacher,'], correctIndex: 0, answer: 'In conclusion, …', difficulty: 'سهل' }
    );
  }
  return out;
}

/** Français — packs selon le niveau et l’unité */
function getFrenchUnitQuestions(grade, unit) {
  const stage = (typeof gradeStage === 'function') ? gradeStage(grade) : 'c1';
  const name = String(unit?.name || '').toLowerCase();
  const out = [];
  const add = (...arr) => arr.forEach((q) => out.push(_lq(q)));

  if (stage === 'c1') {
    if (/alphabet|salutation/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choisissez : Bonjour, ...... allez-vous ?', options: ['comment', 'combien', 'quand', 'où'], correctIndex: 0, answer: 'comment', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Complétez : Je ...... Paul. (m’appelle / s’appelle)', answer: 'm’appelle', difficulty: 'سهل' },
        { type: 'مقالي', text: 'Écrivez 4 salutations utiles en classe.', answer: 'Bonjour, Bonsoir, Au revoir, Merci…', difficulty: 'سهل' }
      );
    } else {
      add(
        { type: 'اختيار من متعدد', text: 'Choisissez : ...... est un livre. (Ce / Cette / Ces)', options: ['Cette', 'Ce', 'Ces', 'Cet'], correctIndex: 1, answer: 'Ce', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Remettez en ordre : (suis / Je / élève / un) → ..........', answer: 'Je suis un élève', difficulty: 'سهل' },
        { type: 'مقالي', text: 'Écrivez 3 phrases sur votre cartable.', answer: '3 phrases simples correctes', difficulty: 'سهل' }
      );
    }
    return out;
  }

  if (stage === 'c2a') {
    if (/compréhension|lecture/.test(name)) {
      add(
        { type: 'تحليل نص', text: 'Lisez : « Karim va au collège en bus. Il aime les mathématiques et joue au foot le vendredi. »<br>1) Comment Karim va-t-il au collège ?<br>2) Quel sport pratique-t-il ?<br>3) Quel jour joue-t-il ?', answer: '1) en bus — 2) foot — 3) vendredi', difficulty: 'سهل' },
        { type: 'اختيار من متعدد', text: 'Dans le texte, « aime » est au :', options: ['passé', 'présent', 'futur', 'impératif'], correctIndex: 1, answer: 'présent', difficulty: 'سهل' }
      );
    } else if (/grammaire|présent|base/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choisissez : Nous ...... français. (parlons / parlez / parle)', options: ['parlez', 'parlons', 'parle', 'parles'], correctIndex: 1, answer: 'parlons', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Conjuguez : Elle ...... (finir) ses devoirs.', answer: 'finit', difficulty: 'سهل' },
        { type: 'صح أو خطأ', text: 'Vrai ou Faux : « aller » est un verbe irrégulier.', tfAnswer: 'صح', answer: 'Vrai', difficulty: 'متوسط' }
      );
    } else if (/vocabulaire|dialogue/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Que répond-on à « Merci » ?', options: ['De rien', 'Bonne nuit seulement', 'Combien', 'Pourquoi'], correctIndex: 0, answer: 'De rien', difficulty: 'سهل' },
        { type: 'أكمل الفراغ', text: 'Complétez : (pain / marché / euros / achete)<br>Au ...... , je ...... du ...... . Ça coûte deux ...... .', answer: 'marché / achete / pain / euros', difficulty: 'متوسط' },
        { type: 'مزاوجة', text: 'Associez :', pairs: [{ left: 'le stylo', right: 'pour écrire' }, { left: 'la chaise', right: 'pour s’asseoir' }, { left: 'le cahier', right: 'pour prendre des notes' }], answer: 'stylo→écrire; chaise→s’asseoir; cahier→notes', difficulty: 'سهل' }
      );
    } else {
      add(
        { type: 'مقالي', text: 'Écrivez un paragraphe (40–60 mots) sur votre journée typique. Utilisez le présent.', answer: 'Selon grammaire et clarté', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Liez : Je me lève ...... je prends le petit-déjeuner. (puis / parce que / ou)', answer: 'puis', difficulty: 'سهل' }
      );
    }
    return out;
  }

  if (stage === 'c2b') {
    if (/compréhension|écrite|texte/.test(name)) {
      add(
        { type: 'تحليل نص', text: 'Lisez puis répondez :<br><em>Aujourd’hui, beaucoup d’élèves utilisent Internet pour réviser. Cela est pratique, mais il faut vérifier les sources et ne pas copier sans comprendre.</em><br>1) Pourquoi les élèves utilisent-ils Internet ?<br>2) Quelle précaution faut-il prendre ?<br>3) Proposez un titre.', answer: '1) pour réviser — 2) vérifier les sources / comprendre — 3) ex. Internet et les révisions', difficulty: 'متوسط' },
        { type: 'اختيار من متعدد', text: 'Le texte recommande surtout de :', options: ['copier sans lire', 'vérifier les sources', 'éviter Internet toujours', 'ignorer les devoirs'], correctIndex: 1, answer: 'vérifier les sources', difficulty: 'سهل' }
      );
    } else if (/grammaire|temps/.test(name)) {
      add(
        { type: 'اختيار من متعدد', text: 'Choisissez le passé composé : Hier, nous ...... au cinéma. (allons / sommes allés / irons)', options: ['allons', 'sommes allés', 'irons', 'alliez'], correctIndex: 1, answer: 'sommes allés', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Conjuguez au futur simple : Demain je ...... (finir) le projet.', answer: 'finirai', difficulty: 'متوسط' },
        { type: 'اختيار من متعدد', text: 'Choisissez : Il faut que tu ...... attentif. (sois / es / sera)', options: ['es', 'sois', 'sera', 'être'], correctIndex: 1, answer: 'sois', difficulty: 'صعب' }
      );
    } else if (/vocabulaire|dialogue/.test(name)) {
      add(
        { type: 'أكمل الفراغ', text: 'Complétez : (rendez-vous / retard / excusez / urgent)<br>......-moi pour le ...... . J’ai un ...... ...... chez le médecin.', answer: 'Excusez / retard / rendez-vous / urgent', difficulty: 'متوسط' },
        { type: 'اختيار من متعدد', text: 'Quelle formule est polie pour demander de l’aide ?', options: ['Aide-moi !', 'Pourriez-vous m’aider, s’il vous plaît ?', 'Tu dois m’aider.', 'Vite !'], correctIndex: 1, answer: 'Pourriez-vous m’aider, s’il vous plaît ?', difficulty: 'سهل' }
      );
    } else {
      add(
        { type: 'مقالي', text: 'Écrivez un courriel (70–90 mots) à votre professeur pour expliquer une absence et demander les devoirs.', answer: 'Format, politesse, grammaire', difficulty: 'متوسط' },
        { type: 'أكمل الفراغ', text: 'Complétez le connecteur : Je suis malade ...... je reste à la maison. (donc / mais / ou)', answer: 'donc', difficulty: 'سهل' }
      );
    }
    return out;
  }

  // Secondaire
  if (/texte|compréhension|lecture/.test(name)) {
    add(
      { type: 'تحليل نص', text: 'Lisez attentivement :<br><em>La lecture critique consiste à interroger le but de l’auteur et la solidité des arguments. Annoter un texte aide à mémoriser et à rédiger de meilleures réponses.</em><br>1) Qu’est-ce que la lecture critique ?<br>2) À quoi sert l’annotation ?<br>3) Proposez un titre pertinent.', answer: '1) interroger but/arguments — 2) mémoriser / mieux rédiger — 3) ex. Lire pour comprendre', difficulty: 'صعب' }
    );
  } else if (/grammaire|avanc/.test(name)) {
    add(
      { type: 'اختيار من متعدد', text: 'Choisissez : Le roman ...... par l’auteur en 2020. (écrit / a été écrit / écrire)', options: ['écrit', 'a été écrit', 'écrire', 'écrits'], correctIndex: 1, answer: 'a été écrit', difficulty: 'متوسط' },
      { type: 'أكمل الفراغ', text: 'Discours rapporté : Il dit : « Je viens. » → Il dit qu’il ...... .', answer: 'vient', difficulty: 'متوسط' },
      { type: 'اختيار من متعدد', text: 'Choisissez le subjonctif : Il faut que nous ...... prêts. (sommes / soyons / serons)', options: ['sommes', 'soyons', 'serons', 'être'], correctIndex: 1, answer: 'soyons', difficulty: 'صعب' }
    );
  } else {
    add(
      { type: 'مقالي', text: 'Rédigez un essai (120–150 mots) : <strong>« Les avantages et les inconvénients d’Internet pour les élèves »</strong>. Donnez votre avis.', answer: 'Organisation, arguments, grammaire, lexique', difficulty: 'صعب' },
      { type: 'أكمل الفراغ', text: 'Complétez : ...... , le numérique facilite l’accès au savoir. (En conclusion / Parce que / Ou)', answer: 'En conclusion', difficulty: 'متوسط' }
    );
  }
  return out;
}

function getLangUnitQuestions(subject, grade, unit) {
  if (subject === 'اللغة الإنكليزية') return getEnglishUnitQuestions(grade, unit);
  if (subject === 'اللغة الفرنسية') return getFrenchUnitQuestions(grade, unit);
  return [];
}

function composeEnglishOfficialExam(grade, selectedUnits) {
  const stage = (typeof gradeStage === "function") ? gradeStage(grade) : "c1";
  const unitHint = (selectedUnits || []).map((u) => u.name).filter(Boolean).slice(0, 3).join(", ");
  const focus = unitHint ? ` (Focus: ${unitHint})` : "";
  const Q = (q) => ({ difficulty: q.difficulty || "متوسط", weight: q.mark || q.weight || 5, mark: q.mark || q.weight || 5, ...q });

  if (stage === "c1") {
    return [
      Q({ type: "تحليل نص", mark: 20, text: `<strong>I. Reading Comprehension (20 marks)</strong><br>Read the text then answer the questions:${focus}<br><br><em>My name is Hiba. I am eight years old. I go to school every day. I have a blue bag and a red pencil. My best friend is Sara. We play in the garden after school.</em><br><br>1) How old is Hiba?<br>2) What colour is her bag?<br>3) Who is her best friend?<br>4) Where do they play?<br>5) Write Yes or No: Hiba goes to school every day. ......`, answer: "1) 8 — 2) blue — 3) Sara — 4) in the garden — 5) Yes" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>II. Vocabulary (20 marks)</strong><br>1) Choose: The sun is ...... .`, options: ["blue", "yellow", "green", "black"], correctIndex: 1, answer: "yellow" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `2) Choose the odd one out:`, options: ["cat", "dog", "apple", "bird"], correctIndex: 2, answer: "apple" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `3) Write the opposite: big ≠ ...... &nbsp;&nbsp; hot ≠ ......`, answer: "small / cold" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `4) Complete with a colour or number: I have ...... books. My book is ...... .`, answer: "any correct number + colour" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>III. Grammar (25 marks)</strong><br>1) Choose: I ...... a student.`, options: ["is", "am", "are", "be"], correctIndex: 1, answer: "am" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `2) Choose: ...... is my teacher.`, options: ["She", "Her", "Hers", "Him"], correctIndex: 0, answer: "She" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `3) Choose: This ...... my book.`, options: ["am", "is", "are", "be"], correctIndex: 1, answer: "is" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `4) Make plural: one pen → two ...... &nbsp;&nbsp; one box → two ......`, answer: "pens / boxes" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `5) Reorder: (friend / my / is / Ali) → ......`, answer: "Ali is my friend / My friend is Ali" }),
      Q({ type: "أكمل الفراغ", mark: 15, text: `<strong>IV. Dialogue (15 marks)</strong><br>Complete with: (Fine / morning / Thank / name)<br>A: Good ...... !<br>B: Good morning! What is your ...... ?<br>A: My name is Omar. How are you?<br>B: I am ...... , ...... you.`, answer: "morning / name / Fine / Thank" }),
      Q({ type: "مقالي", mark: 20, text: `<strong>V. Writing (20 marks)</strong><br>Write 6–8 sentences about <strong>“My school”</strong>. Use: I have / There is / My teacher…`, answer: "Marked for spelling, simple grammar and relevance", lines: 8 })
    ];
  }

  if (stage === "c2a") {
    return [
      Q({ type: "تحليل نص", mark: 25, text: `<strong>I. Reading Comprehension (25 marks)</strong><br>Read the following text carefully then answer the questions:${focus}<br><br><em>Salim gets up at six o’clock every morning. He has breakfast with his family, then he goes to school by bus. At school he studies Arabic, English, maths and science. In the afternoon he does his homework and plays football with his friends. At night he watches a short cartoon and goes to bed early because he wants to be ready for the next day.</em><br><br>A) Answer these questions: (15 marks)<br>1) What time does Salim get up?<br>2) How does he go to school?<br>3) Name two subjects he studies.<br>4) What does he do in the afternoon?<br>5) Why does he go to bed early?<br><br>B) True or False: (6 marks)<br>6) Salim has breakfast alone. (......)<br>7) He plays football with his friends. (......)<br>8) He goes to bed late. (......)<br><br>C) Vocabulary from the text: (4 marks)<br>9) Find a word that means “short film for children”: ......<br>10) Find the opposite of “late”: ......`, answer: "1) 6 o’clock — 2) by bus — 3) any two — 4) homework/football — 5) to be ready — 6) F — 7) T — 8) F — 9) cartoon — 10) early" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `<strong>II. Vocabulary & Functions (20 marks)</strong><br>1) Choose a synonym of <em>get up</em>:`, options: ["wake up", "sit down", "give up", "turn off"], correctIndex: 0, answer: "wake up" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `2) Choose the opposite of <em>early</em>:`, options: ["fast", "late", "near", "easy"], correctIndex: 1, answer: "late" }),
      Q({ type: "أكمل الفراغ", mark: 6, text: `3) Fill in: (library / borrow / quiet / return)<br>Students ...... books from the ...... . Please keep ...... and ...... the books on time.`, answer: "borrow / library / quiet / return" }),
      Q({ type: "اختيار من متعدد", mark: 6, text: `4) Choose the polite reply to “Can you help me, please?”`, options: ["No forever.", "Of course / Sure.", "You wrong.", "Stop."], correctIndex: 1, answer: "Of course / Sure." }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>III. Grammar (25 marks)</strong><br>1) She ...... English every day.`, options: ["study", "studies", "studied", "studying"], correctIndex: 1, answer: "studies" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `2) They ...... football yesterday.`, options: ["play", "plays", "played", "playing"], correctIndex: 2, answer: "played" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `3) ...... you live near the school?`, options: ["Does", "Do", "Is", "Are"], correctIndex: 1, answer: "Do" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `4) There ...... many students in the class.`, options: ["is", "are", "am", "be"], correctIndex: 1, answer: "are" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `5) Correct the verb: He go to school on foot. → He ...... to school on foot.`, answer: "goes" }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Dialogue (10 marks)</strong><br>Complete with: (subject / homework / weekend / library)<br>A: Where do you do your ...... ?<br>B: In the ...... because it is quiet.<br>A: What is your favourite ...... ?<br>B: English. We also meet at the ...... sometimes.`, answer: "homework / library / subject / weekend" }),
      Q({ type: "مقالي", mark: 20, text: `<strong>V. Writing (20 marks)</strong><br>Write a paragraph (70–90 words) about <strong>“My daily routine”</strong>. Use Present Simple and time words (in the morning, at night…).`, answer: "Marked for content, grammar, vocabulary and organisation", lines: 10 })
    ];
  }

  if (stage === "c2b") {
    return [
      Q({ type: "تحليل نص", mark: 30, text: `<strong>I. Reading Comprehension (30 marks)</strong><br>Read the following text carefully then answer all the questions:${focus}<br><br><em>Many students prefer studying in the morning because they feel more active and can remember information better. A quiet place, such as a library, helps them concentrate and finish homework faster. However, some learners study better at night when the house is calm. Teachers advise students to choose a fixed timetable, take short breaks, and avoid using phones while studying. Good habits do not only improve marks; they also reduce stress before exams.</em><br><br><strong>A. Answer the following questions:</strong> (12 marks)<br>1) Why do many students prefer morning study?<br>2) How does a quiet place help students?<br>3) When do some learners prefer to study?<br>4) What three pieces of advice do teachers give?<br><br><strong>B. Choose True or False and correct the false ones:</strong> (8 marks)<br>5) Studying in the morning makes some students less active. (......)<br>6) Using phones while studying is advised. (......)<br>7) Good study habits can reduce exam stress. (......)<br>8) The library is mentioned as a quiet place. (......)<br><br><strong>C. Vocabulary:</strong> (6 marks)<br>9) Find a word in the text that means “focus attention”: ......<br>10) Find a word that means “pressure / worry”: ......<br>11) Give a synonym of “faster”: ......<br><br><strong>D. Critical thinking:</strong> (4 marks)<br>12) In your opinion, is morning or night study better for you? Why? (2–3 sentences)`, answer: "1) more active/remember better — 2) concentrate/finish faster — 3) at night — 4) timetable, breaks, avoid phones — 5) F — 6) F — 7) T — 8) T — 9) concentrate — 10) stress — 11) quicker — 12) personal answer" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `<strong>II. Vocabulary (16 marks)</strong><br>1) A synonym of <em>habit</em> is:`, options: ["accident", "routine", "enemy", "noise"], correctIndex: 1, answer: "routine" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `2) The opposite of <em>reduce</em> is:`, options: ["increase", "finish", "start", "ignore"], correctIndex: 0, answer: "increase" }),
      Q({ type: "أكمل الفراغ", mark: 4, text: `3) Fill in: (deadline / revise / notes / dictionary)<br>Before the ...... , I ...... my ...... and check new words in a ...... .`, answer: "deadline / revise / notes / dictionary" }),
      Q({ type: "أكمل الفراغ", mark: 4, text: `4) Word formation: care → ...... (adj.) &nbsp;&nbsp; success → ...... (adj.)`, answer: "careful / successful" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `<strong>III. Grammar & Language Use (24 marks)</strong><br>1) She ...... to school every day.`, options: ["go", "goes", "going", "gone"], correctIndex: 1, answer: "goes" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `2) They ...... a science project last week.`, options: ["do", "did", "done", "doing"], correctIndex: 1, answer: "did" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `3) If it rains tomorrow, we ...... at home.`, options: ["stay", "will stay", "stayed", "staying"], correctIndex: 1, answer: "will stay" }),
      Q({ type: "اختيار من متعدد", mark: 4, text: `4) The homework ...... by the students yesterday.`, options: ["finishes", "was finished", "finished", "is finishing"], correctIndex: 1, answer: "was finished" }),
      Q({ type: "أكمل الفراغ", mark: 4, text: `5) Rewrite: “Open the window,” the teacher said. → The teacher told us ......`, answer: "to open the window" }),
      Q({ type: "أكمل الفراغ", mark: 4, text: `6) Correct: He don’t like tea. → ......`, answer: "He doesn’t like tea." }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Language Functions / Dialogue (10 marks)</strong><br>Complete the dialogue with suitable expressions:<br>A: ...... you help me with this exercise, please?<br>B: Of course. First, ...... your notebook.<br>A: I am ...... ; I don’t understand question 3.<br>B: No problem. ...... me show you an example.`, answer: "Could/Can ; open/take out ; confused/sorry ; Let" }),
      Q({ type: "مقالي", mark: 20, text: `<strong>V. Writing (20 marks)</strong><br>Write a composition (100–120 words) on ONE of the following:<br><strong>A)</strong> “How I prepare for exams”<br><strong>B)</strong> “A useful school activity”<br>Write a suitable title, an introduction, two body ideas, and a short conclusion.`, answer: "Marked for organisation, grammar, vocabulary, relevance and length", lines: 12 })
    ];
  }

  // Secondary / baccalaureate
  return [
    Q({ type: "تحليل نص", mark: 30, text: `<strong>I. Reading Comprehension (30 marks)</strong><br>Read the text carefully then answer the questions that follow:${focus}<br><br><em>Technology has changed the way students learn. Online resources offer practice exercises, videos and quizzes that learners can use at their own pace. However, digital tools are not a complete replacement for teachers, who still guide students, check understanding and encourage critical thinking. The most successful learners combine technology with good habits: setting goals, taking notes, and discussing ideas with classmates. Schools that train students to evaluate online information help them avoid misinformation and become more independent.</em><br><br><strong>A. Comprehension questions:</strong> (14 marks)<br>1) How has technology changed learning?<br>2) What do online resources offer?<br>3) Why are teachers still important?<br>4) What habits characterise successful learners?<br>5) How can schools help students with online information?<br><br><strong>B. True / False + correction:</strong> (8 marks)<br>6) Online tools completely replace teachers. (......)<br>7) Successful learners only study alone with videos. (......)<br>8) Evaluating online information helps avoid misinformation. (......)<br>9) Students can use digital resources at their own pace. (......)<br><br><strong>C. Reference & vocabulary:</strong> (8 marks)<br>10) What does “their” in “their own pace” refer to?<br>11) Find a word meaning “wrong or false information”: ......<br>12) Find a synonym of “encourage”: ......<br>13) Give an opposite of “independent”: ......`, answer: "1) changed how students learn — 2) exercises/videos/quizzes — 3) guide/check/critical thinking — 4) goals, notes, discussion — 5) train to evaluate info — 6) F — 7) F — 8) T — 9) T — 10) learners/students — 11) misinformation — 12) urge/support — 13) dependent" }),
    Q({ type: "اختيار من متعدد", mark: 4, text: `<strong>II. Vocabulary (16 marks)</strong><br>1) A synonym of <em>pace</em> is:`, options: ["speed/rate", "mistake", "building", "holiday"], correctIndex: 0, answer: "speed/rate" }),
    Q({ type: "اختيار من متعدد", mark: 4, text: `2) <em>Misinformation</em> is closest to:`, options: ["correct data", "false information", "school bag", "timetable"], correctIndex: 1, answer: "false information" }),
    Q({ type: "أكمل الفراغ", mark: 4, text: `3) Collocations: take ...... / set ...... / critical ......`, answer: "notes / goals / thinking" }),
    Q({ type: "أكمل الفراغ", mark: 4, text: `4) Word building: inform → ...... (n.) &nbsp;&nbsp; evaluate → ...... (n.)`, answer: "information / evaluation" }),
    Q({ type: "اختيار من متعدد", mark: 4, text: `<strong>III. Grammar (24 marks)</strong><br>1) The essay ...... by the students last week.`, options: ["writes", "was written", "written", "is writing"], correctIndex: 1, answer: "was written" }),
    Q({ type: "اختيار من متعدد", mark: 4, text: `2) I wish I ...... harder for the last exam.`, options: ["study", "studied", "had studied", "am studying"], correctIndex: 2, answer: "had studied" }),
    Q({ type: "اختيار من متعدد", mark: 4, text: `3) The teacher who ...... us is very patient.`, options: ["help", "helps", "helping", "have helped"], correctIndex: 1, answer: "helps" }),
    Q({ type: "أكمل الفراغ", mark: 4, text: `4) Reported speech: She said, “I am ready.” → She said that she ...... ready.`, answer: "was" }),
    Q({ type: "أكمل الفراغ", mark: 4, text: `5) Conditional: If he had revised, he ...... (pass) the test.`, answer: "would have passed" }),
    Q({ type: "أكمل الفراغ", mark: 4, text: `6) Rewrite using “despite”: Although it was difficult, she continued. → Despite ......`, answer: "the difficulty / being difficult, she continued" }),
    Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Language Functions (10 marks)</strong><br>Write a suitable expression for each situation:<br>1) Asking politely for clarification: ......<br>2) Agreeing with a classmate’s idea: ......<br>3) Apologising for being late: ......<br>4) Suggesting group revision: ......`, answer: "1) Could you explain…? 2) I agree… 3) I am sorry for… 4) Let’s revise together…" }),
    Q({ type: "مقالي", mark: 20, text: `<strong>V. Writing (20 marks)</strong><br>Write an essay (150–180 words) on ONE topic:<br><strong>A)</strong> “The advantages and disadvantages of online learning”<br><strong>B)</strong> “How reading builds a successful student”<br>Include: title, introduction, two developed arguments, and a conclusion.`, answer: "Marked for organisation, argumentation, grammar, vocabulary and length", lines: 14 })
  ];
}

function composeFrenchOfficialExam(grade, selectedUnits) {
  const stage = (typeof gradeStage === "function") ? gradeStage(grade) : "c1";
  const unitHint = (selectedUnits || []).map((u) => u.name).filter(Boolean).slice(0, 3).join(", ");
  const focus = unitHint ? ` (Thèmes : ${unitHint})` : "";
  const Q = (q) => ({ difficulty: q.difficulty || "متوسط", weight: q.mark || 5, mark: q.mark || 5, ...q });

  if (stage === "c1") {
    return [
      Q({ type: "تحليل نص", mark: 20, text: `<strong>I. Compréhension (20 points)</strong>${focus}<br><em>Je m’appelle Lina. J’ai sept ans. J’aime l’école. J’ai un cartable rouge.</em><br>1) Quel âge a Lina ?<br>2) Que dit-elle de l’école ?<br>3) De quelle couleur est le cartable ?`, answer: "1) 7 ans — 2) elle aime l’école — 3) rouge" }),
      Q({ type: "اختيار من متعدد", mark: 10, text: `<strong>II. Vocabulaire (20 points)</strong><br>1) Choisissez : Bonjour, ...... allez-vous ?`, options: ["comment", "où", "quand", "combien"], correctIndex: 0, answer: "comment" }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `2) Complétez : Je ...... Paul. (m’appelle / s’appelle)`, answer: "m’appelle" }),
      Q({ type: "اختيار من متعدد", mark: 10, text: `<strong>III. Grammaire (30 points)</strong><br>1) Je ...... élève.`, options: ["es", "suis", "sont", "avons"], correctIndex: 1, answer: "suis" }),
      Q({ type: "اختيار من متعدد", mark: 10, text: `2) ...... est un livre.`, options: ["Cette", "Ce", "Ces", "Les"], correctIndex: 1, answer: "Ce" }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `3) Pluriel : un stylo → des ......`, answer: "stylos" }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Dialogue (10 points)</strong><br>A: Bonjour ! B: ...... ! A: Merci. B: ...... .`, answer: "Bonjour / De rien" }),
      Q({ type: "مقالي", mark: 20, text: `<strong>V. Expression écrite (20 points)</strong><br>Écrivez 6 phrases sur <strong>« Mon école »</strong>.`, answer: "Phrases simples correctes", lines: 8 })
    ];
  }

  if (stage === "c2a" || stage === "c2b") {
    return [
      Q({ type: "تحليل نص", mark: 25, text: `<strong>I. Compréhension écrite (25 points)</strong>${focus}<br><em>Aujourd’hui, les élèves utilisent Internet pour réviser. C’est pratique, mais il faut vérifier les sources et comprendre avant de copier.</em><br>1) Pourquoi utilisent-ils Internet ?<br>2) Quelle précaution faut-il prendre ?<br>3) Vrai/Faux : On peut copier sans comprendre. (......)<br>4) Proposez un titre.`, answer: "1) pour réviser — 2) vérifier les sources — 3) Faux — 4) ex. Internet et les révisions" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>II. Vocabulaire (20 points)</strong><br>1) Un synonyme de <em>pratique</em> :`, options: ["utile", "sale", "froid", "vide"], correctIndex: 0, answer: "utile" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `2) Complétez : (devoirs / bibliothèque / silence / emprunter)<br>À la ...... , on doit garder le ...... et on peut ...... des livres pour faire les ...... .`, answer: "bibliothèque / silence / emprunter / devoirs" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `3) Formule polie :`, options: ["Aide-moi !", "Pourriez-vous m’aider, s’il vous plaît ?", "Vite !", "Non."], correctIndex: 1, answer: "Pourriez-vous m’aider…" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `4) Contraire : facile ≠ ......`, answer: "difficile" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>III. Grammaire (25 points)</strong><br>1) Nous ...... français.`, options: ["parlez", "parlons", "parle", "parles"], correctIndex: 1, answer: "parlons" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `2) Hier, nous ...... au cinéma.`, options: ["allons", "sommes allés", "irons", "allez"], correctIndex: 1, answer: "sommes allés" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `3) Futur : Demain je ...... (finir) le devoir.`, answer: "finirai" }),
      Q({ type: "أكمل الفراغ", mark: 5, text: `4) Article : ...... école est grande. (Le / La / L’)`, answer: "L’" }),
      Q({ type: "اختيار من متعدد", mark: 5, text: `5) Il faut que tu ...... attentif.`, options: ["es", "sois", "sera", "être"], correctIndex: 1, answer: "sois" }),
      Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Dialogue (10 points)</strong><br>Complétez un dialogue de 6 répliques pour demander un livre à la bibliothèque.`, answer: "Dialogue poli cohérent" }),
      Q({ type: "مقالي", mark: 20, text: `<strong>V. Expression écrite (20 points)</strong><br>Rédigez un paragraphe (80–100 mots) : <strong>« Ma journée à l’école »</strong>.`, answer: "Organisation, grammaire, lexique", lines: 10 })
    ];
  }

  return [
    Q({ type: "تحليل نص", mark: 30, text: `<strong>I. Compréhension (30 points)</strong>${focus}<br><em>La lecture critique consiste à interroger le but de l’auteur et la solidité des arguments. Annoter un texte aide à mémoriser et à mieux rédiger.</em><br>1) Qu’est-ce que la lecture critique ?<br>2) À quoi sert l’annotation ?<br>3) Vrai/Faux : Lire sans réfléchir suffit toujours. (......)<br>4) Proposez un titre.<br>5) Donnez votre avis en 2 phrases.`, answer: "1) interroger but/arguments — 2) mémoriser/rédiger — 3) Faux — 4) titre pertinent — 5) avis personnel" }),
    Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>II. Vocabulaire (15 points)</strong><br>1) Synonyme de <em>solidité</em> :`, options: ["faiblesse", "force / validité", "bruit", "jeu"], correctIndex: 1, answer: "force / validité" }),
    Q({ type: "أكمل الفراغ", mark: 5, text: `2) Formation : lire → ...... (n.) &nbsp;&nbsp; argumenter → ...... (n.)`, answer: "lecture / argumentation" }),
    Q({ type: "أكمل الفراغ", mark: 5, text: `3) Collocation : esprit ...... / prise de ......`, answer: "critique / notes" }),
    Q({ type: "اختيار من متعدد", mark: 5, text: `<strong>III. Grammaire (25 points)</strong><br>1) Le texte ...... par les élèves.`, options: ["lit", "a été lu", "lire", "lisant"], correctIndex: 1, answer: "a été lu" }),
    Q({ type: "أكمل الفراغ", mark: 5, text: `2) Discours rapporté : Il dit : « Je comprends. » → Il dit qu’il ...... .`, answer: "comprend" }),
    Q({ type: "اختيار من متعدد", mark: 5, text: `3) Il faut que nous ...... prêts.`, options: ["sommes", "soyons", "serons", "être"], correctIndex: 1, answer: "soyons" }),
    Q({ type: "أكمل الفراغ", mark: 5, text: `4) Relatif : L’auteur ...... propose ces idées est clair. (qui / que)`, answer: "qui" }),
    Q({ type: "أكمل الفراغ", mark: 5, text: `5) Connecteur : ...... , la lecture enrichit l’esprit. (En conclusion / Ou)`, answer: "En conclusion" }),
    Q({ type: "أكمل الفراغ", mark: 10, text: `<strong>IV. Fonctions langagières (10 points)</strong><br>Écrivez une expression pour : demander une clarification / exprimer un accord / conclure.`, answer: "Pourriez-vous préciser… / Je suis d’accord / En conclusion…" }),
    Q({ type: "مقالي", mark: 20, text: `<strong>V. Expression écrite (20 points)</strong><br>Essai (140–160 mots) : <strong>« L’importance de la lecture pour réussir à l’école »</strong>.`, answer: "Introduction, arguments, conclusion", lines: 14 })
  ];
}
