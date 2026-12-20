import type { JobRequirements, MatchScore, ResumeProfile, RoadmapStep, SkillGap } from "@/lib/ai/types";

const skills = [
  "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "SQL", "React", "Next.js", "Node.js",
  "HTML", "CSS", "Tailwind CSS", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "AWS", "Azure", "GCP",
  "Docker", "Kubernetes", "Git", "Linux", "REST APIs", "GraphQL", "PyTorch", "TensorFlow", "Machine Learning",
  "Data Analysis", "RAG", "LLMs", "System Design", "CI/CD", "Agile", "Communication", "Leadership",
] as const;

const aliases: Record<(typeof skills)[number], string[]> = {
  Python: ["python"], JavaScript: ["javascript", "js"], TypeScript: ["typescript", "ts"], Java: ["java"], "C++": ["c++"], "C#": ["c#", "c sharp"],
  Go: ["golang", "go"], Rust: ["rust"], SQL: ["sql"], React: ["react"], "Next.js": ["next.js", "nextjs"], "Node.js": ["node.js", "nodejs"],
  HTML: ["html"], CSS: ["css"], "Tailwind CSS": ["tailwind"], PostgreSQL: ["postgresql", "postgres"], MySQL: ["mysql"], MongoDB: ["mongodb"],
  Redis: ["redis"], Supabase: ["supabase"], AWS: ["aws", "amazon web services"], Azure: ["azure"], GCP: ["gcp", "google cloud"],
  Docker: ["docker"], Kubernetes: ["kubernetes", "k8s"], Git: ["git", "github"], Linux: ["linux"], "REST APIs": ["rest api", "restful"],
  GraphQL: ["graphql"], PyTorch: ["pytorch"], TensorFlow: ["tensorflow"], "Machine Learning": ["machine learning", "ml model"],
  "Data Analysis": ["data analysis", "data analytics"], RAG: ["retrieval augmented", "rag"], LLMs: ["large language model", "llm"],
  "System Design": ["system design", "distributed systems"], "CI/CD": ["ci/cd", "continuous integration"], Agile: ["agile", "scrum"],
  Communication: ["communication", "communicate"], Leadership: ["leadership", "led a team", "team lead"],
};

const clean = (value: string) => ` ${value.toLowerCase().replace(/[^a-z0-9+#.]+/g, " ").replace(/\s+/g, " ").trim()} `;

function findSkills(text: string) {
  const source = clean(text);
  return skills.filter((skill) => aliases[skill].some((alias) => source.includes(clean(alias))));
}

function evidenceFor(skill: string, resumeText: string) {
  const lines = resumeText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const terms = aliases[skill as keyof typeof aliases] ?? [skill.toLowerCase()];
  const match = lines.find((line) => terms.some((term) => line.toLowerCase().includes(term.trim())));
  return match ? [match.slice(0, 180)] : [];
}

export function createDemoCareerAnalysis(resumeText: string, job: { title: string; description: string }, hoursPerWeek: number) {
  const resumeSkills = findSkills(resumeText);
  const jobSkills = findSkills(job.description);
  const requirementsList = jobSkills.length ? jobSkills : ["Communication", "Problem solving", "Role-specific experience"];
  const demonstrated = requirementsList.filter((skill) => resumeSkills.includes(skill as (typeof skills)[number]));
  const missing = requirementsList.filter((skill) => !demonstrated.includes(skill));
  const ratio = demonstrated.length / Math.max(1, requirementsList.length);
  const hasProjects = /\b(project|built|developed|created|implemented|deployed)\b/i.test(resumeText);
  const hasEducation = /\b(university|college|bachelor|master|degree|b\.?s\.?|m\.?s\.?)\b/i.test(resumeText);
  const match = Math.max(20, Math.min(92, Math.round(ratio * 75 + (hasProjects ? 12 : 3) + (hasEducation ? 8 : 3))));

  const profile: ResumeProfile = {
    summary: `Demo extraction found ${resumeSkills.length} recognizable skills and ${hasProjects ? "project evidence" : "limited project evidence"}.`,
    skills: resumeSkills,
    education: hasEducation ? ["Education evidence detected in the resume"] : [],
    experience: /\b(experience|intern|engineer|developer|analyst|manager)\b/i.test(resumeText) ? ["Relevant experience language detected"] : [],
    projects: hasProjects ? ["Project or delivery evidence detected"] : [],
  };
  const requirements: JobRequirements = {
    title: job.title,
    requiredSkills: requirementsList,
    preferredSkills: [],
    responsibilities: ["Demonstrate the role's core skills with specific evidence", "Communicate impact clearly"],
  };
  const gaps: SkillGap[] = requirementsList.slice(0, 12).map((skill, index) => ({
    skill,
    status: demonstrated.includes(skill) ? "strong" : "missing",
    evidence: demonstrated.includes(skill) ? evidenceFor(skill, resumeText) : [],
    priority: demonstrated.includes(skill) ? 2 : Math.max(3, 5 - Math.floor(index / 3)),
  }));
  const score: MatchScore = {
    overall: match,
    rationale: `[Demo mode] Keyword evidence suggests a ${match}% match. This estimate is useful for exploration but is not an AI judgment.`,
    dimensions: {
      technicalSkills: Math.round(ratio * 100),
      experience: profile.experience.length ? 65 : 30,
      education: hasEducation ? 75 : 40,
      evidence: hasProjects ? 70 : 30,
    },
    strengths: demonstrated.length ? demonstrated.slice(0, 6) : resumeSkills.slice(0, 6).length ? resumeSkills.slice(0, 6) : ["Resume uploaded", "Target role selected"],
    recommendations: missing.length
      ? missing.slice(0, 4).map((skill) => `Build a small ${skill} project and document the result.`)
      : ["Add measurable outcomes to your strongest examples.", "Practice explaining one project end to end."],
  };
  const roadmapSkills = missing.length ? missing.slice(0, 6) : requirementsList.slice(0, 3);
  const steps: RoadmapStep[] = roadmapSkills.map((skill, index) => ({
    title: `${index === 0 ? "Learn" : "Practice"} ${skill} with evidence`,
    skill,
    outcome: `Explain the fundamentals of ${skill} and apply them in a role-relevant example.`,
    estimatedHours: Math.max(2, Math.min(12, Math.round(hoursPerWeek / 2))),
    evidenceRequired: `A short project, write-up, or recorded explanation demonstrating ${skill}.`,
  }));
  return { profile, requirements, gaps, score, steps };
}

export function createDemoTutorLesson(prompt: string) {
  const locale = prompt.match(/Respond in language code:\s*(en|es|fr|de|ar|he|ja|ko)/i)?.[1]?.toLowerCase() ?? "en";
  const topic = prompt.replace(/Respond in language code:\s*(en|es|fr|de|ar|he|ja|ko)\.?/gi, "").replace(/\s+/g, " ").trim().slice(0, 160);
  if (locale === "es") return { lesson: `[Modo demo] Empieza por definir la idea central de «${topic}». Divídela en entradas, proceso y resultados, y conecta cada parte con un caso real.`, example: `Crea un ejemplo pequeño de «${topic}» con datos de muestra y anota cada transformación.`, exercise: `Construye un mini proyecto de 30–60 minutos sobre «${topic}» y documenta el problema, el enfoque y una prueba de que funciona.`, quiz: [`¿Cómo explicarías «${topic}» a una persona no técnica?`, "¿Cuál es una limitación o modo de fallo importante?", "¿Qué evidencia demostraría que tu solución funciona?"], nextStep: "Completa el ejercicio y lleva tu explicación a Resume Coach." };
  if (locale === "fr") return { lesson: `[Mode démo] Commencez par définir l’idée centrale de « ${topic} ». Séparez les entrées, le processus et les résultats, puis reliez chaque partie à un cas concret.`, example: `Créez un petit exemple de « ${topic} » avec des données fictives et notez chaque transformation.`, exercise: `Réalisez un mini-projet de 30 à 60 minutes sur « ${topic} » et documentez le problème, l’approche et la preuve du résultat.`, quiz: [`Comment expliqueriez-vous « ${topic} » à un collègue non technique ?`, "Quelle est une limite ou un risque important ?", "Quelle preuve montrerait que la solution fonctionne ?"], nextStep: "Terminez l’exercice puis envoyez votre explication à Resume Coach." };
  if (locale === "de") return { lesson: `[Demo-Modus] Definiere zuerst die Kernidee von „${topic}“. Teile sie in Eingaben, Prozess und Ergebnisse auf und verbinde jeden Teil mit einem realistischen Anwendungsfall.`, example: `Erstelle ein kleines Beispiel für „${topic}“ mit Testdaten und notiere jede Umwandlung.`, exercise: `Baue ein 30–60-minütiges Miniprojekt zu „${topic}“ und dokumentiere Problem, Ansatz und Funktionsnachweis.`, quiz: [`Wie würdest du „${topic}“ einer nicht technischen Person erklären?`, "Was ist eine wichtige Einschränkung oder Fehlerquelle?", "Welcher Nachweis zeigt, dass die Lösung funktioniert?"], nextStep: "Schließe die Übung ab und sende deine Erklärung an Resume Coach." };
  if (locale === "ar") return { lesson: `[الوضع التجريبي] ابدأ بتعريف الفكرة الأساسية وراء «${topic}». قسّمها إلى مدخلات وعملية ومخرجات، ثم اربط كل جزء بحالة استخدام واقعية.`, example: `أنشئ مثالًا صغيرًا عن «${topic}» ببيانات تجريبية وسجّل كل خطوة تحويل.`, exercise: `أنشئ مشروعًا مصغرًا لمدة 30–60 دقيقة عن «${topic}» ووثّق المشكلة والمنهج ودليل نجاحه.`, quiz: [`كيف تشرح «${topic}» لزميل غير تقني؟`, "ما أحد القيود أو أنماط الفشل المهمة؟", "ما الدليل الذي يثبت أن الحل يعمل؟"], nextStep: "أكمل التمرين ثم أرسل شرحك إلى مدرب السيرة الذاتية." };
  if (locale === "he") return { lesson: `[מצב הדגמה] התחל בהגדרת הרעיון המרכזי של „${topic}”. חלק אותו לקלט, תהליך ופלט וחבר כל חלק למקרה שימוש אמיתי.`, example: `צור דוגמה קטנה ל„${topic}” עם נתוני דוגמה ותעד כל שלב.`, exercise: `בנה פרויקט קטן של 30–60 דקות על „${topic}” ותעד את הבעיה, הגישה והוכחה שהוא עובד.`, quiz: [`איך תסביר „${topic}” לעמית לא טכני?`, "מהי מגבלה או נקודת כשל חשובה?", "איזו ראיה תוכיח שהפתרון עובד?"], nextStep: "השלם את התרגיל ושלח את ההסבר ל-Resume Coach." };
  if (locale === "ja") return { lesson: `[デモモード] まず「${topic}」の中心的な考え方を定義します。入力・処理・出力に分け、それぞれを実際のユースケースにつなげましょう。`, example: `サンプルデータを使って「${topic}」の小さな例を作り、各変換を書き出します。`, exercise: `「${topic}」について30〜60分のミニプロジェクトを作り、問題、方法、動作の証拠をREADMEにまとめます。`, quiz: [`「${topic}」を非技術者にどう説明しますか？`, "重要な制約や失敗パターンは何ですか？", "実装が動くことを示す証拠は何ですか？"], nextStep: "演習を終え、説明をResume Coachに貼り付けてください。" };
  if (locale === "ko") return { lesson: `[데모 모드] 먼저 ‘${topic}’의 핵심 개념을 정의하세요. 입력, 처리, 출력으로 나누고 각 부분을 실제 사용 사례와 연결합니다.`, example: `샘플 데이터로 ‘${topic}’의 작은 예제를 만들고 각 변환 단계를 기록하세요.`, exercise: `‘${topic}’에 대한 30~60분 미니 프로젝트를 만들고 문제, 접근 방식, 작동 증거를 문서화하세요.`, quiz: [`‘${topic}’을 비기술 동료에게 어떻게 설명하겠어요?`, "중요한 한계나 실패 가능성은 무엇인가요?", "구현이 작동함을 어떤 증거로 보여줄 수 있나요?"], nextStep: "연습을 완료하고 설명을 Resume Coach에 붙여 넣으세요." };
  return {
    lesson: `[Demo mode] Start by defining the core idea behind “${topic}”. Break it into inputs, process, and outputs. Then connect each part to a small real-world use case. Focus on being able to explain why the approach is useful, not only how to copy it.`,
    example: `Create a tiny example for “${topic}” using sample data. Write down the expected input, each transformation, and the final output before implementing it.`,
    exercise: `Build a 30–60 minute mini-project about “${topic}”. Add a README with the problem, your approach, one tradeoff, and evidence that it works.`,
    quiz: [
      `How would you explain “${topic}” to a non-technical teammate?`,
      "What is one important tradeoff or failure mode?",
      "What evidence would prove that your implementation works?",
    ],
    nextStep: "Complete the exercise, then paste your explanation into Resume Coach for feedback.",
  };
}

export function createDemoResumeCoaching(prompt: string) {
  const text = prompt.replace(/\s+/g, " ").trim().slice(0, 600);
  return `[Demo mode]\n\nUse this evidence-first structure:\n\nAction + what you built or improved + tools used + verified outcome.\n\nDraft based only on your text:\n• ${text}\n\nImprove it by adding a truthful scope, result, or validation method. Do not add a percentage or metric unless you can support it.`;
}

export function createDemoInterviewPractice(prompt: string) {
  const topic = prompt.replace(/\s+/g, " ").trim().slice(0, 180);
  return {
    question: `[Demo mode] Tell me about a project or experience that best demonstrates: ${topic}`,
    whyItMatters: "Interviewers look for clear evidence, sound decisions, and honest reflection—not just a list of technologies.",
    strongAnswerOutline: ["Situation and goal", "Your specific responsibility", "Actions and tradeoffs", "Result and evidence", "What you would improve next"],
    followUps: ["What was the hardest technical decision?", "How did you verify the result?", "What did you personally own?"],
    coachingTip: "Keep the answer under two minutes and separate your contribution from the team's work.",
  };
}
