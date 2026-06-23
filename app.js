/* ============== DEPI English Guide — Questions & Interactivity ============== */

const DATA = {
  time: [
    {n:"Q1", t:"She has been studying English _____ three years.", o:["since","for","during","by"], a:1, e:"Duration → <b>FOR</b> (we can say 'for three years')."},
    {n:"Q2", t:"The meeting starts _____ 10 o'clock.", o:["in","on","at","by"], a:2, e:"Exact clock time → <b>AT</b>."},
    {n:"Q3", t:"I was born _____ 2003.", o:["at","on","in","for"], a:2, e:"Year → <b>IN</b>."},
    {n:"Q4", t:"He finished the project _____ Monday.", o:["in","on","at","by"], a:1, e:"Specific day → <b>ON</b>."},
    {n:"Q5", t:"Please send the email _____ Friday — no later!", o:["until","by","since","during"], a:1, e:"Deadline → <b>BY</b>."},
    {n:"Q6", t:"I haven't seen her _____ last summer.", o:["for","since","during","by"], a:1, e:"Starting point in the past → <b>SINCE</b>."},
    {n:"Q7", t:"We go to the beach _____ summer.", o:["in","on","at","during"], a:0, e:"Season → <b>IN</b>."},
    {n:"Q8", t:"She couldn't sleep _____ the night.", o:["at","in","during","for"], a:2, e:"Within a period → <b>DURING</b>."}
  ],
  place: [
    {n:"Q9", t:"The keys are _____ the table.", o:["above","on","at","in"], a:1, e:"Resting on a surface → <b>ON</b>."},
    {n:"Q10", t:"She lives _____ a small village _____ the mountains.", o:["at / on","in / in","on / at","at / in"], a:1, e:"Village = enclosed area (<b>IN</b>), mountains = enclosed area (<b>IN</b>)."},
    {n:"Q11", t:"I'll meet you _____ the entrance of the museum.", o:["in","on","at","by"], a:2, e:"Specific point → <b>AT</b>."},
    {n:"Q12", t:"The supermarket is _____ the pharmacy and the bank.", o:["among","between","next to","above"], a:1, e:"Between exactly TWO things → <b>BETWEEN</b>."},
    {n:"Q13", t:"He stood _____ the window and looked outside.", o:["at","on","in front of","above"], a:2, e:"Facing something → <b>IN FRONT OF</b>."}
  ],
  collocation: [
    {n:"Q14", t:"She is very proud _____ her achievements in the program.", o:["of","from","about","with"], a:0, e:"<b>proud OF</b> — fixed collocation."},
    {n:"Q15", t:"He applied _____ three different scholarships last month.", o:["to","for","at","in"], a:1, e:"<b>apply FOR</b> — fixed collocation."},
    {n:"Q16", t:"Are you interested _____ learning data science?", o:["at","about","in","for"], a:2, e:"<b>interested IN</b> — fixed collocation."},
    {n:"Q17", t:"The final result depends _____ how much effort you put in.", o:["in","at","on","from"], a:2, e:"<b>depend ON</b> — fixed collocation."},
    {n:"Q18", t:"I am not satisfied _____ my English level yet.", o:["of","from","about","with"], a:3, e:"<b>satisfied WITH</b> — fixed collocation."}
  ],
  tenses: [
    {n:"Q19", t:"She _____ for the company since she graduated in 2021.", o:["works","is working","has been working","worked"], a:2, e:"SINCE + still ongoing = <b>Present Perfect Continuous</b>."},
    {n:"Q20", t:"I _____ my homework before the teacher arrived.", o:["finish","am finishing","was finishing","had finished"], a:3, e:"Action completed before another past action = <b>Past Perfect</b>."},
    {n:"Q21", t:"Look at those dark clouds — it _____ to rain!", o:["will","is going","has rained","rains"], a:1, e:"Evidence-based prediction (seeing clouds) = <b>going to</b>."},
    {n:"Q22", t:"He _____ three cups of coffee every morning.", o:["is drinking","drinks","has drunk","drank"], a:1, e:"Daily habit = <b>Simple Present</b>."},
    {n:"Q23", t:"When I arrived at the party, everyone _____ already.", o:["left","was leaving","had left","has left"], a:2, e:"Action completed before a past moment = <b>Past Perfect</b>."}
  ],
  vocab: [
    {n:"Q24", t:"The new policy will _____ all employees who joined after 2023.", o:["effect","affect","accept","except"], a:1, e:"<b>affect</b> = verb (to influence / impact)."},
    {n:"Q25", t:"She gave me very useful _____ on how to prepare for the interview.", o:["advise","advice","advices","advised"], a:1, e:"<b>advice</b> = uncountable noun (no plural)."},
    {n:"Q26", t:"The scientist's discovery had a huge _____ on modern medicine.", o:["affect","effect","influence on","impact for"], a:1, e:"<b>effect</b> = noun (the result/outcome) — note: 'impact on' also works but 'effect' fits best here."}
  ],
  reading: [
    {n:"QR1", t:"According to the passage, what is one benefit of AI in healthcare?", o:["It reduces the cost of medicines","It can detect diseases earlier and more accurately","It replaces all doctors in hospitals","It improves human creativity"], a:1, e:"Directly stated in sentence 2 of the passage."},
    {n:"QR2", t:"What does the passage say about human skills in the future?", o:["They will no longer be needed","They will be replaced by AI by 2030","Creativity and critical thinking will remain essential","Machines will fully replace human thinking"], a:2, e:"Last sentence: 'human creativity and critical thinking will always remain essential'."},
    {n:"QR3", t:"What does the word 'personalised' (paragraph 1) most likely mean?", o:["general and standard for all users","designed for a specific individual's needs","very expensive and difficult to use","created by artificial intelligence only"], a:1, e:"Context: adapts to 'each student's pace and needs' = designed for the individual."}
  ],
  mock: [
    {n:"Q1", t:"I have been living in Alexandria _____ I was born.", o:["for","since","during","by"], a:1, e:"<b>since</b> = starting point."},
    {n:"Q2", t:"The conference will be held _____ the 15th of July.", o:["in","on","at","by"], a:1, e:"Specific date → <b>ON</b>."},
    {n:"Q3", t:"She arrived _____ the airport two hours early.", o:["in","on","at","to"], a:2, e:"Specific location point → <b>AT</b>."},
    {n:"Q4", t:"The report must be submitted _____ Friday afternoon.", o:["until","since","by","during"], a:2, e:"Deadline → <b>BY</b>."},
    {n:"Q5", t:"He sat _____ his two colleagues during the meeting.", o:["among","between","next to","beside"], a:1, e:"Between exactly two people → <b>BETWEEN</b>."},
    {n:"Q6", t:"She is very good _____ solving complex problems.", o:["in","at","with","for"], a:1, e:"<b>good AT</b> — fixed collocation."},
    {n:"Q7", t:"The students were excited _____ the upcoming trip.", o:["of","in","at","about"], a:3, e:"<b>excited ABOUT</b> — fixed collocation."},
    {n:"Q8", t:"We have been waiting _____ the results for three days.", o:["to","at","for","about"], a:2, e:"<b>wait FOR</b> — fixed collocation."},
    {n:"Q9", t:"I _____ to the gym every morning before university.", o:["am going","go","went","have gone"], a:1, e:"Daily habit → <b>Simple Present</b>."},
    {n:"Q10", t:"When I called her, she _____ a presentation for class.", o:["prepares","prepared","was preparing","has prepared"], a:2, e:"In progress at a past moment → <b>Past Continuous</b>."},
    {n:"Q11", t:"By the time we arrived, the lecture _____ already.", o:["ended","has ended","was ending","had ended"], a:3, e:"Completed before a past moment → <b>Past Perfect</b>."},
    {n:"Q12", t:"I think it _____ rain later today — the sky looks grey.", o:["is going to","will","rains","is raining"], a:0, e:"Visible evidence → <b>going to</b>."},
    {n:"Q13", t:"The new software _____ a significant _____ on productivity.", o:["affects / effect","has / affect","had / effect","make / affect"], a:2, e:"<b>effect</b> = noun; Simple Past = <b>had</b>."},
    {n:"Q14", t:"She asked for my _____ on which course to choose.", o:["advise","advisement","advice","advisory"], a:2, e:"<b>advice</b> = uncountable noun."},
    {n:"Q15", t:"This approach is quite different _____ what we tried before.", o:["to","from","than","with"], a:1, e:"<b>different FROM</b> — fixed collocation."},
    {n:"Q16", t:"He is responsible _____ managing the entire team.", o:["of","about","for","with"], a:2, e:"<b>responsible FOR</b> — fixed collocation."},
    {n:"Q17", t:"The files are stored _____ the main server in the cloud.", o:["at","on","in","by"], a:2, e:"Inside a system/server → <b>IN</b>."},
    {n:"Q18", t:"She has _____ finished setting up her profile — check it now!", o:["already","yet","still","never"], a:0, e:"Just completed action, positive sentence → <b>ALREADY</b>."},
    {n:"Q19", t:"Are you aware _____ the changes to the program schedule?", o:["about","on","of","for"], a:2, e:"<b>aware OF</b> — fixed collocation."},
    {n:"Q20", t:"He _____ the application three times before it finally worked.", o:["restarts","is restarting","has restarted","restarted"], a:3, e:"Completed past action (signals: times) → <b>Simple Past</b>."},
    {n:"Q21", t:"The book is _____ the shelf, _____ the window.", o:["on / next to","in / at","at / near","on / in front of"], a:0, e:"On a shelf (surface), next to the window (beside)."},
    {n:"Q22", t:"She _____ the company since it was founded in 2018.", o:["works for","is working for","has worked for","worked for"], a:2, e:"SINCE + still ongoing → <b>Present Perfect</b>."},
    {n:"Q23", t:"The new regulation will _____ all applicants equally.", o:["effect","affect","accept","except"], a:1, e:"<b>affect</b> = verb (to have an impact on)."},
    {n:"Q24", t:"I am looking forward _____ hearing from you soon.", o:["for","at","to","about"], a:2, e:"<b>look forward TO</b> — fixed collocation."},
    {n:"Q25", t:"The engineers were proud _____ what they had built.", o:["about","in","of","from"], a:2, e:"<b>proud OF</b> — fixed collocation."},
    {n:"Q26", t:"She _____ her homework when the electricity went off.", o:["does","did","was doing","had done"], a:2, e:"Interrupted past action → <b>Past Continuous</b>."}
  ]
};

const READING_PASSAGE = "Artificial intelligence (AI) is rapidly transforming many industries. In healthcare, AI-powered tools can detect diseases earlier and more accurately than traditional methods. In education, personalised learning platforms adapt to each student's pace and needs. Experts predict that by 2030, most digital workplaces will rely heavily on AI to improve productivity and reduce human error. However, many professionals believe that human creativity and critical thinking will always remain essential skills that machines cannot fully replace.";

const LETTERS = ["A","B","C","D"];
let mockCorrect = 0;
const answeredMock = new Set();

function highlightBlank(text){
  return text.replace(/_+/g, '<span style="color:#2f6fed;font-weight:800;">______</span>');
}

function buildQuestion(q, setKey){
  const card = document.createElement("div");
  card.className = "qcard";

  const badge = document.createElement("span");
  badge.className = "qn";
  badge.textContent = q.n;
  card.appendChild(badge);

  if(setKey === "reading" && q.n === "QR1"){
    const p = document.createElement("div");
    p.className = "passage";
    p.innerHTML = "<b>Passage:</b> " + READING_PASSAGE;
    card.insertBefore(p, badge);
    card.insertBefore(badge, p.nextSibling);
  }

  const qt = document.createElement("div");
  qt.className = "qtext";
  qt.innerHTML = highlightBlank(q.t);
  card.appendChild(qt);

  const opts = document.createElement("div");
  opts.className = "opts";

  const explain = document.createElement("div");
  explain.className = "explain";
  explain.innerHTML = "✔ <b>Answer: " + LETTERS[q.a] + "</b> | " + q.e;

  q.o.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.innerHTML = '<span class="letter">' + LETTERS[i] + '</span><span class="otext">' + optText + '</span>';
    btn.addEventListener("click", () => {
      if(btn.classList.contains("disabled") || opts.dataset.done) return;
      opts.dataset.done = "1";
      const all = opts.querySelectorAll(".opt");
      all.forEach((b, j) => {
        b.classList.add("disabled");
        if(j === q.a){
          b.classList.add("correct");
          b.insertAdjacentHTML("beforeend", '<span class="mark">✓</span>');
        }
      });
      if(i !== q.a){
        btn.classList.add("wrong");
        btn.insertAdjacentHTML("beforeend", '<span class="mark">✗</span>');
      }
      explain.classList.add("show");

      if(setKey === "mock" && !answeredMock.has(q.n)){
        answeredMock.add(q.n);
        if(i === q.a) mockCorrect++;
        const sc = document.getElementById("mockScore");
        if(sc) sc.textContent = mockCorrect;
      }
    });
    opts.appendChild(btn);
  });

  card.appendChild(opts);
  card.appendChild(explain);
  return card;
}

document.querySelectorAll(".q-wrap[data-set]").forEach(wrap => {
  const setKey = wrap.dataset.set;
  const list = DATA[setKey] || [];
  list.forEach(q => wrap.appendChild(buildQuestion(q, setKey)));
});
