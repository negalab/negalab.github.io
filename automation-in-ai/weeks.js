// Automation in AI — weekly content (fall 2026)
// One entry per week. To register a video: set video to the YouTube embed URL
// ("https://www.youtube.com/embed/VIDEO_ID"). To add extra links: push {label, url} into links.
// The tutorial field is easy-English HTML shown on the week page. Edit freely — text only, no logic here.

const WEEK1_DATE = new Date("2026-09-02T00:00:00+09:00");

const WEEKS = {
  1: {
    noSubmit: true,   // 1주차는 제출이 없다 — 인트로만 했다 (작가 2026-09-07)
    name: "Getting Started — Introduction",
    build: "nothing. Week 1 was the introduction: what automation is, and how this course runs.",
    submit: "nothing. Week 1 had no assignment. Submissions start in Week 2.",
    video: "",
    coach: "Week 1 was an introduction only — no assignment, no login, no submission. If the student asks what they missed, give them the short version: automation means the computer does a repetitive task for you; this course builds one automation every week for the student's own field; the three tracks are A (work I do now), B (work I want to do), C (my work and study). Then tell them the only preparation for Week 2: bring a Google account and think of ONE repetitive task they do by hand. Do not ask them for a list of three tasks — that was never assigned.",
    links: [
      { label: "Week 1 slides (PDF)", url: "materials/W01_Slides.pdf" },
      { label: "Week 1 handout (PDF)", url: "materials/W01_Handout.pdf" },
    ],
    tutorial: `
      <h4>Week 1 was the introduction — there was no assignment</h4>
      <p>No homework, no login, no submission. We sat in E401 and talked about what this course is.
      If you missed it, here is the whole thing in one minute.</p>
      <h4>What is automation?</h4>
      <p><b>Automation</b> = the computer does a repetitive task for you, so you do not do it by hand.
      Instead of hiring a person for repetitive work, you set up a computer to do it. The four steps are the same either way:
      prepare the work, give the instructions, check the process, check the result. Only <i>who does the work</i> changes.</p>
      <h4>Two kinds of automation</h4>
      <p><b>Computer automation</b> follows a fixed rule and gives the same result every time — send the same reminder every Monday at 9am.
      <b>AI automation</b> needs judgment — read 100 different messages and write a different reply to each.
      Calculation, rules, copying &rarr; just a computer. Reading, writing, deciding &rarr; you need AI.</p>
      <h4>How this course runs</h4>
      <p>This is not a course about memorizing software menus. <b>You pick your own field</b>, and every week you automate
      one repetitive task from that field. After 15 weeks you have a working system, not a finished assignment.</p>
      <p>Three tracks, all equal, and you can change any time:
      <b>A.</b> work I do now (family shop, side job, online selling) &middot;
      <b>B.</b> work I want to do (a business idea) &middot;
      <b>C.</b> my work &amp; study (job applications, deadlines, documents).
      <b>Track C is not lower</b> — about half of every class starts there.</p>
      <p>Our tools are <b>Make.com</b> and <b>Notion</b>. Both free. No coding, not even a little.</p>
      <h4>The only thing to bring to Week 2</h4>
      <p>Your <b>Google account</b>, and <b>one repetitive task</b> you want to stop doing by hand. Think about that one task — that is the whole preparation.</p>
      <p>Nothing in mind? Borrow a field and change it later: small online shop &middot; tutoring &middot; delivery &middot; caf&eacute; &middot; clothes reselling &middot; photography &middot; translation &middot; travel guide &middot; importing goods from your country &middot; running an SNS account.</p>
      <h4>Curious before Week 2?</h4>
      <p>See what automation looks like in a real business.
      Free lessons: <a href="https://academy.make.com" target="_blank" rel="noopener">academy.make.com</a> &middot;
      the official Make channel on YouTube — start with the <i>What is Make?</i> video.</p>
    `,
  },

  2: {
    name: "Your class website, and your business",
    build: "nothing. Today you sign in, and you answer three questions about your business.",
    submit: "an interview with the AI assistant — who you are, what business you are thinking about, and which part of it you would automate. Talk to it in your own language.",
    video: "",
    coach: "Week 1 was an introduction with no assignment, so the student has NO written list — never ask them for one. Week 2 is the website and the three questions ONLY. The student is NOT building anything in Make today — if they ask about Make, tell them to create the free account and stop there; we open it properly in Week 3. Do not bring up groups: that is Week 3. Your job this week is the interview below, explaining what each question is FOR when they ask, and helping anyone who cannot sign in.",
    links: [
      { label: "Week 2 slides (PDF)", url: "materials/W02_Slides.pdf" },
      { label: "Week 2 handout (PDF)", url: "materials/W02_Handout.pdf" },
    ],
    interview: [
      "Introduce yourself. Where are you from, what are you studying, and what do you do outside class?",
      "What business are you thinking about? It can be work you already do, an idea you want to start, or your own studying and job hunting. One or two sentences.",
      "In that business, which part would you automate? Name one thing you do again and again by hand, and say why it is boring or slow.",
    ],
    tutorial: `
      <h4>Today you do two things</h4>
      <p><b>Sign in to this website.</b> And <b>answer three questions about your business.</b>
      No building today — for Make you only create a free account, and we open it properly next week.</p>
      <h4>Signing in</h4>
      <p>Your <b>student ID</b> (9 digits) and <b>the email address the school has for you</b> — the one you gave at admission, not a new one.
      The first sign-in locks that email to your ID so nobody else can use it. Wrong email? Raise your hand — ten seconds to unlock.</p>
      <p>Everything for this class lives here: every week's task and tutorial, your submissions, and your attendance.
      Later weeks stay locked until the day before their class. <b>Submitting during class is your attendance</b> — nothing separate, no name calling.
      You can fix your submission later and keep the attendance.</p>
      <h4>Submit by talking — and what each question is for</h4>
      <p>You do not fill a form. Press the button above, type <b>start</b>, and the assistant asks three questions, one at a time.</p>
      <ol>
        <li><b>Introduce yourself</b> — where you are from, what you study, what you do outside class.<br>
        <i>Why:</i> a whole class of you and one professor — this is how he learns who is in the room.
        <i>Feeds:</i> next week you form your own groups, and people find each other through what you write here.</li>
        <li><b>What business are you thinking about?</b> — <b>the one that matters most.</b><br>
        <i>Why:</i> every week for fifteen weeks you automate something from it — a form about it in Week 3, emails that answer themselves in Week 5, a working system in Week 15. You are not automating the professor's example; you are automating your own thing.<br>
        <i>Three ways to answer:</i> <b>A</b> work I do now (family shop, side job, online selling) &middot; <b>B</b> work I want to do (an idea you have been thinking about) &middot; <b>C</b> my work &amp; study (job applications, deadlines, documents).
        <b>C is not lower</b> — about half of every class starts there, and a visa deadline is a real repetitive task. You can change any time, but you need one today.</li>
        <li><b>Which part would you automate?</b> — one thing you do again and again by hand, and why it is slow.<br>
        <i>Why:</i> automation only works on repetitive work. If it happens once, there is nothing to automate.
        <i>Feeds:</i> this becomes the first thing you build, so pick the easiest one — you have fourteen more weeks.<br>
        <i>Good:</i> "copying orders into a sheet, every day." <i>Not yet:</i> "grow my business." If you cannot say when it happens and what you do with your hands, it is not ready.</li>
      </ol>
      <p><b>Write in your own language.</b> Nepali, Uzbek, Vietnamese, Urdu, Korean — the assistant answers in the same language and writes your submission in your language and in English. Do not lose your meaning to your English.
      At the end it shows a draft: <b>nothing is recorded until you press Submit.</b> Something wrong? Keep talking and it rewrites.</p>
      <p class="note">The assistant runs during class hours only.</p>
      <h4>Make — the account only</h4>
      <p>Go to <b>make.com</b> &rarr; <i>Get started free</i> &rarr; sign up <b>with Google</b>. No Google account? Sign up with your email address instead; it works exactly the same.
      That is all Make needs from you today. We open it properly next week.</p>
      <h4>Next week</h4>
      <p><b>Project 1</b> — you make a Google Form that introduces your business and asks people what they think, you share it, and an automation watches it and tells you when an answer arrives.
      Your first automation is not a toy: it brings you feedback on your own idea. We also form groups next week — nothing to do about it today.</p>
      <h4>Stuck?</h4>
      <p>Ask <b>3 people around you</b> first. Cannot sign in? Raise your hand and the professor comes to you. Or ask the assistant right here.</p>
      <h4>What gets recorded</h4>
      <p>Your submissions, the time you sent them, and <b>your chats with the AI assistant</b> are saved.
      The professor reads them to improve the class — if many of you get stuck on the same step, that step is taught again the next week.
      Nobody else sees them, and never other students. Please do not type passwords or bank details anywhere on this site.</p>
    `,
  },

  3: {
    name: "Project 1 — Your business idea, and what people think",
    build: "a Google account you can point to, a short survey, a Google Form that collects it, and a one-line pitch.",
    submit: "your Google account email, your form link, your response sheet link, and a one-line business intro.",
    video: "",
    coach: "This week has NO Make — the professor demos ONE module in Make at the front of the room, students do not open Make at all this week. Make starts for students next week, using the SAME Google account each student submits today, so getting the Google account right this week matters more than usual. (1) First confirm which Google account (email) they will use for their business form — this is one of the four things they submit. (2) Talk through their business idea and help design 4-5 survey questions in the early-stage-validation style — ask what people have ALREADY experienced, not opinions ('have you faced this' not 'would you like this'); cover: the problem, their current fix, how often/how much it bothers them, what they'd pay, who they are. (3) Help build the Google Form at forms.google.com (signed into that same account) with those questions. (4) Tell them: Responses → green sheet icon → Create a new spreadsheet, then submit one test answer themselves so a row appears. (5) Write ONE confident sentence introducing their business — this line, their name, and their character photo go on next week's public gallery page with a QR to their form, visible to the whole school, so make it real, not a placeholder. (6) Close by telling them: this same Google Form becomes a MODULE next week in Make, opened with the same Google account. If a student has no business idea yet, help them name one in two minutes from what they already do — the form matters more than a perfect idea.",
    links: [
      { label: "Week 3 slides (PDF)", url: "materials/W03_Slides.pdf" },
      { label: "Week 3 handout (PDF)", url: "materials/W03_Handout.pdf" },
    ],
    interview: [
      "Which Google account are you using for this project? Type the email address. Next week Make connects to this same account, so keep using it.",
      "Your business idea: read back what the student told you in Week 2 (it is in their earlier submissions) and ask them to confirm or change it — if there is nothing on record, ask for it in one or two sentences. Then let's design your survey together: 4–5 questions that ask what people have ALREADY experienced — the problem, how they solve it now, how often and how much it bothers them (1–5), what they would pay per month, and who they are. Write your questions here; I will help you make each one about the past, not an opinion.",
      "Paste the link to your Google Form. In the form, press Send → the link icon → Copy.",
      "Paste the link to your response spreadsheet. In the form open Responses → the green sheet icon, then copy the address of the sheet. Set Share → Anyone with the link → Viewer, so the professor can open it.",
      "Introduce your business in ONE sentence — what it is, and who it is for. This sentence goes on the class gallery with your name and character, and the whole school can see it.",
    ],
    // 직접 입력 창의 칸 제목 — 2번 물음은 조교에게 하는 지시라 학생에게 그대로 보이면 안 된다 (2026-09-16)
    interviewLabels: [
      "Your Google account email",
      "Your business idea, and your 4–5 survey questions",
      "Your Google Form link",
      "Your response spreadsheet link (shared: Anyone with the link → Viewer)",
      "Your business in ONE sentence",
    ],
    tutorial: `
      <h4>Project 1 — before you automate, you ask</h4>
      <p>Before Make touches anything, you need real people's answers about your idea. This week is only that
      — and no Make. The professor opens Make and places one module at the front of the room, just so you
      see what a module looks like. You do not open Make yourself this week.</p>
      <ol>
        <li>Sign into the <b>Google account</b> you will use for this project — and keep using it.</li>
        <li>Design <b>4–5 questions</b> that ask about real experience, not opinions.</li>
        <li>Build the <b>Google Form</b> and connect a <b>spreadsheet</b>.</li>
        <li>Write <b>one sentence</b> that introduces your business.</li>
      </ol>
      <h4>Step 0 — pick your Google account, and keep it</h4>
      <p>Whichever Google account you sign into <b>forms.google.com</b> with today is the account Make will
      connect to <b>next week</b>. Picking one now and sticking with it means no surprises next week —
      that is why it is one of the things you submit today.</p>
      <h4>Step 1 — design the questions (talk to the AI assistant first)</h4>
      <p>Good early surveys ask what people have <b>already</b> done, not what they <i>would</i> do. Cover these five:</p>
      <ul>
        <li><b>Problem</b> — have they faced this situation?</li>
        <li><b>Current fix</b> — how do they solve it now? Do they pay for anything already?</li>
        <li><b>Size</b> — how often does it happen, how much does it bother them (1–5)?</li>
        <li><b>Price</b> — if this were solved for them, what would they pay per month?</li>
        <li><b>Who</b> — one or two lines about who is answering.</li>
      </ul>
      <h4>Step 2 — the form</h4>
      <p>Go to <b>forms.google.com</b> → blank form. Keep it short — people stop at question six.
      A title, two or three lines on what your business is, then your 4–5 questions. Mix one rating (1–5)
      with open text.</p>
      <p>Open <b>Responses</b> → the green sheet icon → <b>Create a new spreadsheet</b>.</p>
      <h4>Step 3 — test it yourself</h4>
      <p>Fill in your own form once and submit. Open the spreadsheet — a new row appeared, by itself.
      <b>That is automation, before Make ever touches it.</b></p>
      <h4>Looking ahead — your form becomes a module, and it goes public</h4>
      <p>Next week, this exact Google Form becomes a <b>module</b> — the first piece of a Make scenario.
      And starting next week, your name, your character, and your one-line business pitch appear on a
      class gallery page with a QR code to your form — open to the whole school, not just this class.
      Write your one line like people you don't know will read it, because they will.</p>
      <h4>Submit</h4>
      <p>Talk to the AI assistant, then give four things: your <b>Google account email</b>, your <b>form link</b>,
      your <b>response sheet link</b>, and your <b>one-line business intro</b>.</p>
      <h4>Stuck?</h4>
      <p>Ask <b>3 people around you</b> first. Then raise your hand.</p>
      <h4>Finished early?</h4>
      <p>Share your form link with 3 more people right now — KakaoTalk, friends, family. Real answers
      before next week make a better scenario to build.</p>
    `,
  },

  4: {
    // 2026-09-16 작가 「W4 지메일 나에게 요약 이메일 하루에 한번」 · 공통 주제 「나를 자동화 한다」(09-17) — 2026-09-22 사부님 실측으로 다시 짬: 빈 시나리오 · 점 2개(시트 → 새 Gmail, 모으는 점은 W5) · Content 는 글자 + 물음 블록 + <br> · 받는 사람에 smit.ai.lab@gmail.com(사부님이 과제를 받아 확인) · 제출은 「메일 받았나 · 추가했나」로 판단 · 폰에서는 구글 허락 창이 안 눌려 연결은 PC 에서
    name: "Make, first connection — your answers, emailed to you",
    build: "your first Make scenario: Google Sheets → Gmail. Every new answer in your Week 3 sheet arrives as a readable email — to you and to the professor — checked once a day.",
    submit: "three things — did the email arrive, did you add smit.ai.lab@gmail.com, and one thing the answers tell you about your business.",
    video: "",
    coach: "Week 4: students open Make for the first time and build Google Sheets 'Watch New Rows' → a NEW Gmail 'Send an email', from zero (the template's Gmail module is old — 'restricted scopes'). Follow GUIDE MODE step by step. Theme 'Automate yourself' — one plain sentence at most; the class goes straight into practice. Connections only on a PC: on a phone the Google sign-in and permission window does not appear ('403 — Method doesn't allow unregistered callers' → Credentials → delete that connection → make it again on the PC). Tick every permission box → Continue; Gmail needs its own connection. CONTENT: give the whole text at once, built from THIS student's Week 3 survey questions (their earlier submission; if missing, ask them to read their sheet's column headers). First line <b>New answer</b><br>, then one line per question: a short label, a colon, the column letter in brackets, then <br>. Column A is the timestamp, so the first question is (B). Example: <b>New answer</b><br> / Problem: (B)<br> / Now they use: (C)<br> / Would pay: (D)<br> — one line each. Then: copy it all, click in Content, paste; for each letter select '(B)', delete it, leave the cursor there, click the green block that ends with (B); never the top [bundle] block (it sends the row as code); Save. Body type is Raw HTML, so Enter makes no new line — that is why <br>. Before Run once: right-click Sheets → Choose where to start → All. A second Run once sends nothing unless there is a new row. To: their own address + smit.ai.lab@gmail.com; Subject must start with W4 ('W4 · name · New answer'). Clock: toolbar 'Every 15 minutes' → Every day → Save → Activate scenario. No AI in this scenario. Submission: the server checks the professor's inbox when they type their Gmail address; the draft appears only after ARRIVED ✓ with W4 — never by their word. Do not ask for a last line or any extra line in the email. If a connection still fails, ask for the exact error and send them to the professor — do not invent workarounds.",
    links: [
      { label: "Week 4 slides (PDF)", url: "materials/W04_Slides.pdf" },
      { label: "Week 4 handout (PDF)", url: "materials/W04_Handout.pdf" },
      { label: "Make lesson — Learn the basics", url: "https://help.make.com/learn-the-basics" },
      { label: "Make lesson — Create your first scenario (10 steps)", url: "https://help.make.com/create-your-first-scenario" },
      { label: "Make lesson — Expand your scenario (Step 6: Text aggregator)", url: "https://help.make.com/expand-your-scenario" },
      { label: "Make help — connect Google Sheets", url: "https://apps.make.com/google-sheets" },
      { label: "Make help — connect Gmail", url: "https://apps.make.com/google-email" },
    ],
    // 2026-09-22 사부님 시험 대화 「채팅 답변이 이상하다. 날 아주 천천히 가이드를 해야한다」 — 인터뷰 전에 만드는 길을 한 걸음씩
    greet: "Hi! Week 4 — I will build it with you, one small step at a time, and write your submission at the end.\n\nWrite in your own language if you want. Nepali, Uzbek, Vietnamese, Urdu, Korean — anything.\n\nSay hi to start. If anything is unclear, just type ?",
    guide: [
      "Where are you? You must be at a PC Lab computer for the connections (connecting Google does not work on a phone). Open your Week 3 response sheet in another tab — is there at least one answer row?",
      "Go to make.com and sign in with the SAME Google account you used for your Week 3 form.",
      "Left menu (or ☰) → Scenarios → \"+ Create a new scenario\".",
      "Click the big + in the middle → search \"Google Sheets\" → choose \"Watch New Rows\".",
      "Connection → \"Create a connection\" → \"Sign in with Google\" → choose the same account → tick EVERY box → Continue.",
      "Search Method: Search by path · Drive: My Drive · Spreadsheet: your Week 3 sheet · Sheet Name: Form Responses 1 · Table contains headers: Yes → Save.",
      "If a \"Choose where to start\" window appears, choose All → OK. If not: right-click the Sheets circle → Choose where to start → All → Save.",
      "Click the small + on the right side of the Sheets circle → search \"Gmail\" → \"Send an email\". Always add it new like this — never from a template.",
      "Connection → \"Create a connection\" → \"Sign in with Google\" → same account → tick every box → Continue.",
      "To: type your own Gmail address. Then \"Add recipient\" → smit.ai.lab@gmail.com.",
      "Subject: W4 · your name · New answer. It must start with W4, or the submission is not accepted.",
      "Content, part 1: click inside the Content box. A panel opens on the LEFT with green blocks — one for each question in your sheet, each ending with a letter: (B), (C), (D)… Column A is the time, so your first question is (B). Do you see them?",
      "Content, part 2: I write the whole text for you — your own Week 3 questions, each with its letter (assistant: write it now from their Week 3 questions — first line <b>New answer</b><br>, then one line per question: a short label, a colon, (B), <br>; next (C), and so on; send it as plain text they can copy). Copy all of it, click in Content, and paste.",
      "Content, part 3: swap each letter for its block. Select (B) and delete it, leave the cursor right there, and click the green block that ends with (B). Do the same for (C), (D)… Never the top block [bundle] — it sends the row as code. Then Save.",
      "Press \"Run once\" (bottom left). Open your Gmail — did the email arrive? If nothing came: fill in your form once more (a new row), then Run once again.",
      "Set the clock: in the toolbar tap \"Every 15 minutes\" → Every day → pick a time → Save → \"Activate scenario\".",
      "Now the submission: type the Gmail address you connected in Make — the server checks the professor's inbox — then the three interview questions."
    ],
    interview: [
      "Did the email from Make arrive in your Gmail? Type the Gmail address you connected in Make (the one that sent it), and paste the subject and the first lines.",
      "Did you add smit.ai.lab@gmail.com as a second recipient, and does your Subject start with W4 (W4 · your name · New answer)? If not, fix both, fill in your form once more (a new row) and press Run once again.",
      "Read that email. What is one thing the answers tell you about your business idea — one thing you will change, or keep?",
    ],
    // 직접 입력 창의 칸 제목 — 3번 물음에 조교에게 하는 지시가 섞여 있어 학생에게는 따로 보인다
    interviewLabels: [
      "The Gmail address that sent it, and the email's subject and first lines",
      "smit.ai.lab@gmail.com added, and W4 in the Subject? (yes / no)",
      "One thing the answers tell you about your business",
    ],
    tutorial: `
      <h4>Week 4 — automate yourself</h4>
      <p>Once a day, Make checks your Week 3 sheet and emails <b>you</b> every new answer — and the professor too. Use the <b>same Google account</b> as last week. On your phone, open make.com in the <b>browser</b>.</p>
      <h4>Step 1 — start from zero</h4>
      <p>☰ → <b>Scenarios</b> → <b>+ Create a new scenario</b> → the big <b>+</b> → <b>Google Sheets</b> → <b>Watch New Rows</b>. Search by path · My Drive · your Week 3 spreadsheet · sheet <b>Form Responses 1</b> · headers Yes → Save. <b>Not the template</b> — its Gmail point is old and personal Gmail accounts cannot connect it.</p>
      <h4>Step 2 — connect each account (on the PC)</h4>
      <p><b>Create a connection</b> → <b>Sign in with Google</b> → the same account → <b>tick every box</b> → <b>Continue</b>. Gmail needs <b>its own</b> connection.</p>
      <p><b>Do the connections on the PC.</b> On a phone, the Google sign-in and permission window <b>does not appear</b> and you get <b>403 "Method doesn't allow unregistered callers"</b>. Then ☰ → Credentials → delete that connection → make it again on the PC. Your phone uses it after that.</p>
      <h4>Step 3 — an email to you, and to the professor</h4>
      <p>The small <b>+</b> → <b>Gmail</b> → <b>Send an email</b> (always add it new). To: your own address → Add recipient → <b>smit.ai.lab@gmail.com</b>. Subject: <b>W4 · your name · New answer</b>.</p>
      <p><b>Content</b>: ask the AI assistant for your text — it writes your own questions, each with a letter, like <code>Problem: (B)&lt;br&gt;</code>. Copy it all → click in Content → paste. Then swap each letter: select <b>(B)</b>, delete it, leave the cursor there, click the green block that ends with <b>(B)</b>. Same for (C), (D)… Not the top <b>[bundle]</b> block. Column A is the time, so your first question is (B).</p>
      <h4>Step 4 — run it, test again, set the clock</h4>
      <p>Right-click the Sheets point → <b>Choose where to start</b> → <b>All</b> → Save. <b>Run once</b> — one email for each answer.</p>
      <p>Run once again and nothing comes? Make sends <b>only new rows</b>. Fill in your own form once more → Run once.</p>
      <p>In the toolbar, tap <b>Every 15 minutes</b> → <b>Every day</b> → a time → <b>Save</b> → <b>Activate scenario</b>. Not every 15 minutes: every check uses a credit, even when nothing is new.</p>
      <h4>Check before you submit — all five</h4>
      <p>☐ Subject starts with <b>W4</b> (W4 · your name · New answer)<br>☐ <b>smit.ai.lab@gmail.com</b> is in To<br>☐ A <b>new row</b> in your sheet, then <b>Run once</b><br>☐ The email arrived in <b>your</b> Gmail<br>☐ In the chat, type the Gmail address you connected → wait for <b>ARRIVED ✓</b> → press <b>Submit</b> on the draft → see it saved</p>
      <p>The draft does not appear until the professor's inbox shows <b>ARRIVED ✓</b>. No W4 in the Subject = not accepted.</p>
      <h4>Make's own lessons</h4>
      <p>Make teaches the same build: <b>Create your first scenario</b> (a new Google Sheets row → a message, ten steps). <b>Expand your scenario</b> gathers many rows into one with a Text aggregator — that is next week. Links are below.</p>
      <h4>Stuck?</h4>
      <p>"Restricted scopes with @gmail.com"? That is an old Gmail point — delete it and add Gmail again from the +. No rows → wrong account, or an empty row in your sheet. No email → check Spam, or add a new row. Ask <b>3 people around you</b> first. Then raise your hand.</p>
    `,
  },

  5: {
    // 2026-09-28 사부님 판정 — 「값 블락을 가지고 오고 그걸 텍스트로 연결해서 하나의 텍스트로 하는 걸 어려워 한다. 이 부분을 잘 설명해줘야 한다」 · 「AI별로 모두 소개하고 데모하고 실습은 하지만 Gemini 를 사용하도록 하자」
    // W4 실측: Content 매핑 한 걸음에 1인 7턴, 지메일까지 온 24명 중 시계까지 간 학생은 13명. 그래서 W5 는 매핑이 앞머리다.
    name: "Values travel — and an AI reads your answers",
    build: "two more points in last week's scenario: one gathers every answer into a single text, and an AI reads it and writes a short report on your business.",
    submit: "the report the AI wrote, what it got right and missed, and one thing you will change in your business.",
    // 2026-09-30 사부님 W5 실습 녹화. 수업 채널 **DYKWON5**(UCNa3CVeApF6oVHa5hpy2VUA — 지난 학기 GenAI · Web Design 영상이 다 여기 있다,
    // 사부님이 「Mr Kanglish」라고 부르는 곳) · 일부공개 · 재생목록 「Automation in AI 2026」(PLUFKW-VY5sB4).
    // ⚠ 수업 영상은 오후다섯씨(개인 채널)에 올리지 않는다 — 2026-07-09 · 09-30 두 번 틀렸다. 올리기 전 채널 이름을 찍어 확인한다.
    video: "https://www.youtube.com/embed/l4vW0-EFYbg",
    coach: "Week 5. The real lesson is MAPPING — taking a value from the point before and dropping it into your own text. Last week this one step cost most students seven messages, so go slowly and never assume they know it. Follow GUIDE MODE, one step per message. THE SAME MOVE HAPPENS FOUR TIMES and the student should hear that: (1) Gmail Content from Sheets — last week, review only; (2) the Text aggregator's Text box, from Sheets; (3) the AI's prompt, from THE AGGREGATOR; (4) Gmail Content again, from THE AI. Each time the block comes from a different point — say which point, every time. THREE FAILURES TO WATCH FOR: typing the letters instead of clicking the block; clicking the top [bundle] block; pressing Enter instead of typing a <br>. WEEK 4 FIRST — the server tells you in PREVIOUS WEEK CHECK whether this student submitted Week 4. Read it before anything else and do not ask them. If it says they did NOT submit Week 4: say so plainly and kindly in their own language in your FIRST reply, tell them Week 5 is built on top of the Week 4 scenario so it has to exist first, send them to the Week 4 page on this site (slides, handout and a step-by-step guide are there), and tell them to finish it and come back. Do not walk them through Week 4 here and do not begin the Week 5 steps with them. If they say they built it but never submitted, tell them to submit Week 4 on its own page first — late still counts as attended. If it says they DID submit Week 4: say so once, warmly and in one short line — name it as done, for example: I can see your Week 4 is in, nice work, so your scenario is already there — and then go straight into the guide. Say it once only; never ask them to prove it or repeat it later. Only when Week 4 is submitted do you start the guide below. THE BUILD: open last week's scenario; right-click the line between Sheets and Gmail, Add a module, Tools, Text aggregator, Source Module = Google Sheets Watch New Rows; in its Text box write one answer's worth using THIS student's own Week 3 questions (their earlier submission; if missing, ask them to read their sheet's column headers to you — never invent questions and never write 'Question 1'). Each line is a SHORT LABEL taken from their real question, a colon, then the column letter in ROUND brackets exactly like this — Problem: (B) — one line per question; column A is the time so the first question is (B). Write it EXACTLY in that shape, round brackets, never square brackets, because the next step tells them to select '(B)' and the text must match. Give the whole text at once to copy and paste, then have them swap each (B) (C) (D) for the green block ending in the same letter. No &lt;br&gt; is needed here — this text goes to the AI, not to an email. Advanced settings, Row separator = New row. Then the AI goes BETWEEN the aggregator and Gmail: right-click the LINE between them, Add a module, search 'Simple text prompt'. Never tell them to use the + on Gmail's right — the aggregator is already wired to Gmail, so a + there puts the AI after the email (measured 2026-09-29, the professor hit exactly this). No API key, no account, no card. MODEL: Gemini is NOT in this list (measured — the list showed GPT-5 and Claude Haiku). Tell them to pick the top one and say which they picked; never name a model you have not been told is there, and never invent one. In the prompt box the INSTRUCTION IS TYPED FIRST and ONE BLOCK GOES LAST — write the instruction for them (help a student understand their small business, under 150 words, what people said / what repeats / one thing to change, write simply, do not invent anything not in the answers, AND, on its own line and never left out, exactly this sentence: Put &lt;br&gt; at the end of every line of your answer. — measured 2026-09-29: when that sentence is missing the whole report arrives as one long line, because Gmail's Content is Raw HTML. Write the prompt out in full for them to copy; the last line is ANSWERS: and then they click the aggregator's block named Text. Then Gmail: Content, delete last week's blocks completely, click the AI point's block; Subject must start with W5 (W5 · name · My business report); smit.ai.lab@gmail.com stays in To. Right-click Sheets, Choose where to start, All, Save, Run once. A second Run once sends nothing unless there is a new row. FREE TIER WARNING if they ask or paste anything personal: Google says free-tier text is used to improve its products, so survey answers yes, names and phone and ID numbers no. SUBMISSION: ask for the Gmail address they connected as the FIRST submission question, before the three interview questions — measured 2026-09-29, the whole draft was written and then blocked at the very end because the address had not been typed. Ask it the moment Run once has produced the email. The server checks the professor's inbox; the draft appears only after ARRIVED with W5 in the subject. Never state inbox counts yourself. If something still fails, ask for the exact words on screen and send them to the professor — do not invent workarounds.",
    links: [
      { label: "Week 5 slides (PDF)", url: "materials/W05_Slides.pdf" },
      { label: "Week 5 handout (PDF)", url: "materials/W05_Handout.pdf" },
      { label: "Make lesson — Expand your scenario (Step 6: Text aggregator)", url: "https://help.make.com/expand-your-scenario" },
      { label: "Make help — Simple text prompt (no API key)", url: "https://www.make.com/en/blog/simple-text-prompt-module" },
      { label: "Google — Gemini API pricing and free tier", url: "https://ai.google.dev/gemini-api/docs/pricing" },
    ],
    greet: "Hi! Week 5 — today you learn ONE move, and you use it four times.\n\nThe move: take a value from the point before, and drop it into your own text. That is the thing that was hard last week. We go slowly.\n\nFirst I check your Week 4 — Week 5 is built on top of it. Write in your own language if you want. Say hi to start, and type ? any time you want a step explained again.",
    guide: [
      "First, Week 4. (Assistant: the server already told you whether they submitted it — do not ask. If they did NOT, say so kindly, explain that Week 5 sits on top of the Week 4 scenario, send them to the Week 4 page to finish and submit it, and stop here. If they DID, just confirm their Week 4 scenario still runs and move on.)",
      "Open make.com -> Scenarios -> click LAST WEEK'S scenario. We are not making a new one today; we push two new points into the middle of this one.",
      "Right-click the line between the Sheets circle and the Gmail circle -> \"Add a module\" -> search \"Tools\" -> choose \"Text aggregator\".",
      "In the Text aggregator, set Source Module to \"Google Sheets - Watch New Rows\". (That answers: whose values am I gathering?)",
      "Now MAPPING 2 of 4. Click inside the \"Text\" box. A panel opens on the LEFT with green blocks, one per question, each ending in a letter: (B), (C), (D)... Column A is the time. Do you see them?",
      "I write the whole text for you from your own Week 3 questions (assistant: write it now — one line per question, a short label from their real question, a colon, then the letter in ROUND brackets, exactly like \"Problem: (B)\"; first question is (B); never square brackets, never \"Question 1\"). Copy it all, click in the Text box, paste it.",
      "Now swap each letter for its block: select (B), delete it, leave the cursor right there, click the green block that ends with (B). Same for (C), (D)... Never the top block [bundle].",
      "In the same window open \"Advanced settings\" -> set \"Row separator\" to \"New row\" -> OK. Many rows go in, ONE value comes out, named Text.",
      "The AI goes BETWEEN the Text aggregator and Gmail. So: right-click the LINE between the Text aggregator and Gmail -> \"Add a module\" -> search \"Simple text prompt\" -> choose it. (Do NOT use the + on Gmail's right — that puts the AI at the very end, after the email has already gone.) No account, no API key, no card.",
      "In Model, open the list and choose the one at the top (it is a GPT one, and it is fine for this). Tell me what you picked. (Gemini is not in this list — it needs its own key, and we do not have time for that today.)",
      "Now MAPPING 3 of 4 — the prompt box. The instruction is TYPED FIRST, and ONE BLOCK goes LAST. I write the instruction for you now (assistant: give the full prompt text to copy, ending with the line ANSWERS:).",
      "Paste that instruction in the prompt box. Then put your cursor at the very end, after ANSWERS:, and click the block named \"Text\" — it is under the Text aggregator group, NOT under Google Sheets. Then OK.",
      "Now MAPPING 4 of 4. Open your Gmail point -> click in Content -> DELETE everything that is in there from last week -> in the panel find the group for your AI point (Simple text prompt) -> click its block, the one named \"Answer\".",
      "Subject: W5 · your name · My business report. It must start with W5. And check smit.ai.lab@gmail.com is still in \"To\" as the second recipient.",
      "Right-click the Sheets circle -> \"Choose where to start\" -> All -> Save. Then press \"Run once\" (bottom left) and open your Gmail. Did the report arrive? If nothing came: answer your own form once more (a new row), then Run once again.",
      "Save, then \"Activate scenario\" so it keeps running once a day.",
      "Now the submission. Type the Gmail address you connected in Make — the server checks the professor's inbox with it. If you already told me the PDF's first line and the folder and file name, I write the draft from that; otherwise I ask those two."
    ],
    interview: [
      "Paste the report the AI wrote for you — the whole thing, from the email.",
      "What did the AI get right about your answers, and what did it miss? You know your answers better than it does.",
      "Because of this report, what is one thing you will change in your business idea — or one thing you will keep, and why?",
    ],
    interviewLabels: [
      "The report the AI wrote (paste it)",
      "What it got right, and what it missed",
      "One thing you will change in your business",
    ],
    tutorial: `
      <h4>Week 5 — one move, four times</h4>
      <p>Every point hands its values to the next one. You take a value from the point before and drop it into
      your own text. That is the whole skill — and today you use it in <b>four</b> different boxes.</p>
      <table>
        <tr><th>#</th><th>The box you click in</th><th>Where the block comes from</th></tr>
        <tr><td>1</td><td>Gmail &rarr; Content <i>(last week — review)</i></td><td>Google Sheets</td></tr>
        <tr><td>2</td><td>the gathering point &rarr; Text</td><td>Google Sheets</td></tr>
        <tr><td>3</td><td>the AI point &rarr; prompt</td><td><b>the gathering point</b></td></tr>
        <tr><td>4</td><td>Gmail &rarr; Content <i>(replace it)</i></td><td><b>the AI</b></td></tr>
      </table>
      <h4>The move itself</h4>
      <p>Click inside any box of a later point. A panel opens on the <b>left</b>, with the values grouped
      <b>by the point that made them</b> — the heading tells you where each one came from. Then you
      <b>mix</b> your words and their values: type <code>Problem:</code> &rarr; <b>click</b> the block
      <b>(B)</b> &rarr; type <code>&lt;br&gt;</code> &rarr; type <code>They now use:</code> &rarr; click <b>(C)</b>.</p>
      <p><b>Three ways it breaks.</b> You <b>type</b> "(B)" with the keyboard &rarr; the letters arrive, not the value.
      You click the top block <b>[bundle]</b> &rarr; the whole row arrives as code. You press <b>Enter</b> &rarr;
      everything lands on one line; type <code>&lt;br&gt;</code> instead.</p>
      <h4>Did not submit Week 4?</h4>
      <p><b>Do Week 4 first.</b> Week 5 sits on top of that scenario — there is nothing to add to an empty
      screen, and the assistant checks your Week 4 and sends you back before it starts Week 5 with you.
      Everything is on the <b>Week 4 page</b>: slides, handout, and the assistant that walks you through it
      one step at a time. Build it on a PC — on a phone the Google permission window does not open.
      <b>Late still counts as attended.</b></p>
      <h4>Step 1 — the gathering point</h4>
      <p>Open <b>last week's scenario</b> (we are not making a new one). <b>Right-click the line</b> between
      Sheets and Gmail &rarr; <b>Add a module</b> &rarr; <b>Tools</b> &rarr; <b>Text aggregator</b>.
      Source Module: <b>Google Sheets — Watch New Rows</b>.</p>
      <p>In its <b>Text</b> box do the move (mapping 2): label, block, label, block. Then
      <b>Advanced settings &rarr; Row separator: New row</b>. Ten answers go in; <b>one</b> value comes out,
      named <b>Text</b>. An AI cannot see a pattern across ten separate emails — that is why the answers have
      to be in one place first.</p>
      <h4>Step 2 — the AI, with no key and no card</h4>
      <p>The AI goes <b>between</b> the aggregator and Gmail. So <b>right-click the line</b> between them
      &rarr; <b>Add a module</b> &rarr; search <b>Simple text prompt</b>. <b>Not the + on Gmail's right</b> —
      that puts the AI after the email has already gone.</p>
      <p><b>Model:</b> open the list and take the one at the top. No account, no API key, no credit card.
      <b>Gemini is not in this list</b> — it needs its own key, and we are not spending class time on that.</p>
      <p><b>The three names, and what they really cost.</b> To connect one yourself:
      <b>ChatGPT</b> wants a card with at least $5 loaded before it answers once &middot;
      <b>Gemini</b> only wants a Google account and is free &middot; <b>Claude</b> has no free tier at all.
      Worth knowing the day you build something outside this class.</p>
      <p>In the <b>prompt</b> box the instruction is <b>typed first</b> and <b>one block goes last</b> (mapping 3):
      who it is helping, under 150 words, three things to cover, and "do not invent anything that is not in the
      answers." End with <code>ANSWERS:</code> and click the block named <b>Text</b> — under the gathering point,
      not under the sheet.</p>
      <h4>Step 3 — into the email, and run it</h4>
      <p>Gmail &rarr; <b>Content</b> &rarr; delete last week's blocks &rarr; under your <b>Simple text prompt</b>
      group click the block named <b>Answer</b> (mapping 4). Subject: <b>W5 · your name · My business report</b>.
      Keep <b>smit.ai.lab@gmail.com</b> in To.</p>
      <p>Right-click Sheets &rarr; <b>Choose where to start &rarr; All</b> &rarr; Save &rarr; <b>Run once</b>.
      Nothing came? There is no new row — answer your own form once more, then run again.</p>
      <h4>Before you put anything private in</h4>
      <p>On the <b>free</b> tier, Google says what you send <b>"is used to improve our products"</b>
      (on the paid tier it does not). Survey answers about a business idea, yes. Names, phone numbers,
      ID numbers, anything someone told you privately — no. This is true of every free AI, not only this one.</p>
      <h4>Check before you submit — all five</h4>
      <p>&#9744; four points, in order &nbsp;&#9744; the AI's prompt ends with the <b>gathering point's</b> block
      &nbsp;&#9744; Gmail's Content holds the <b>AI's</b> block and nothing from last week
      &nbsp;&#9744; Subject starts with <b>W5</b>, and smit.ai.lab@gmail.com is in To
      &nbsp;&#9744; Run once, and the report arrived in your Gmail</p>
      <p>The draft does not appear until the professor's inbox shows <b>ARRIVED ✓</b>. No W5 in the Subject = not accepted.</p>
      <h4>Stuck?</h4>
      <p>Letters instead of the value &rarr; you typed it; delete and <b>click</b> the block. The AI answers about
      nothing &rarr; your block went in before the instruction, or not at all. Empty email &rarr; last week's blocks
      are still in Content. No email &rarr; no new row. Ask <b>3 people around you</b> first, then raise your hand.</p>
      <h4>Finished early?</h4>
      <p>Change the instruction and run it again — ask for three bullet points instead of a paragraph, or ask it to
      name the one question nobody answered well. Same answers, different report. Then share your form with three
      more people.</p>
    `,
  },

  6: {
    // 2026-10-07 01:10 사부님 — 방향 바꿈 「열쇠는 빼라 … 구글 제미나이로 변경하는 연습을 1차 하고(복습, 계정 없이) …
    //   구글 드라이브에 폴더 만들고 거기에 저장 … 구글 문서로 변환까지 … 지메일에 해당 구글 문서를 첨부 … pdf 로 하자」
    //   「아까 우리가 시행착오 거친 경험을 토대로 제대로 준비하고 학생들 받는 문서가 이쁘게 보이도록 … 최소한의 내용으로」
    // 왜 열쇠를 뺐나 — 새 구글 계정은 AI Studio 에서도 클라우드 콘솔에서도 열쇠를 못 만든다(「permission」, 10-07 00:40 실측). 44명 중 새 계정이 여럿이다.
    // 화면 실측(사부님 3분 시험 10-06 밤 ~ 10-07 새벽) — Google Gemini AI → Simple text prompt: Model(무료 플랜은 Gemini 2.5 Flash 뿐) · Text prompt, 연결 칸 없음 ·
    //   지메일 패널의 제미나이 블록은 「Result」 · Google Drive → Create a File from Text: Connection · Choose a Drive · New Text File Location(폴더, + 로 새 폴더) ·
    //   File Name · File Content · Convert the File to Google Docs Document Yes/No · 출력은 File ID · Name · Mime Type · Web View Link … (파일 속은 없다 → Docs 「Download a Document」로 PDF)
    // ⚠ coach 는 서버가 5,000자에서 자른다 · 가이드 걸음은 700자
    name: "Swap the AI, save a Doc, attach a PDF",
    build: "last week's scenario with Google Gemini in place of Make's AI, the report saved as a Google Doc in a Drive folder, and the PDF attached to the email.",
    submit: "the first lines of the PDF you received, where the report lives in your Drive, and what changed since last week.",
    video: "",
    coach: "Week 6. No key, no new account this week. Three moves inside LAST WEEK'S scenario: (1) swap Make's AI for GOOGLE GEMINI AI, Simple text prompt (review — the module changes, nothing else); (2) save Gemini's report as a GOOGLE DOC in a Drive folder; (3) download that Doc as a PDF and ATTACH it to the email. Six points at the end: Sheets, Gather, Gemini, Drive, Docs, Gmail. Follow GUIDE MODE, one step per message. WEEK 5 FIRST: read PREVIOUS WEEK CHECK and never ask about Week 5. NOT submitted: say so in your FIRST reply, kindly, send them to the Week 5 page, do not start Week 6. Submitted: one short line, then the guide. THE SCREEN WINS: if what they see differs from a step, ask once what they see and go with it; never argue. Never ask for or accept an API key — this week needs none; if someone pastes one, tell them to delete it in AI Studio. GEMINI: right-click the LINE between the old AI point (Make AI Toolkit) and Gmail, Add a module, search Gemini, app Google Gemini AI, Show more, Simple text prompt. Model: Gemini 2.5 Flash (the only one on the free plan; others say Paid plans only). Text prompt: the NEW prompt from step 5 of the guide, ending with the green Text block from the gathering point. Then Delete module on the old AI point; if the line breaks, drag from the gathering point to Gemini. DRIVE: right-click the line between Gemini and Gmail, Add a module, search Google Drive, Create a File from Text. Connection: Add, sign in with the same Google account as their Gmail, allow (a Google permission window appears; on a phone it may fail — use a computer). Fields: Choose a Drive = My Drive; New Text File Location = pick a folder from their Drive (the + in that picker adds a FILE, not a folder — to make a new folder they open drive.google.com, New, Folder, then come back and pick it; any folder name is fine); File Name = any name, e.g. W6 report; File Content = click Gemini's Result block (its blocks are BLUE, not green); Convert the File to Google Docs Document = Yes. Save. PDF: right-click the line between Drive and Gmail, Add a module, search Google Docs, Download a Document. Two fields: Document ID (turn on its Map switch, then click the Drive point's File ID block) and Type (pick PDF). Save. GMAIL: open the Gmail point. Do not ask about an orange bar; only if the student reports 'reauthorize your connection', tell them Reauthorize, sign in, Save. Content: delete the old AI block, type: Your report is attached. Attachments: Add item; under File there is a choice 'Google Docs - Download a Document' — pick it and the file is attached automatically; if it cannot be picked, choose Map and set File name = the Docs point's File Name block, Data = the Docs point's Data block. Subject: W6 · name · My report as PDF; smit.ai.lab@gmail.com in To. RUN: right-click Sheets, Choose where to start, All, Save, Run once. Nothing came = no new row: fill the form again. Then open the email and the PDF, and look in Drive for the folder and the Doc. REPORT SHAPE: the new prompt asks Gemini for plain text — a title line, three headings in capitals, one or two short sentences each, an empty line between sections, no asterisks, no markdown. If the PDF shows asterisks or one long block, the prompt is last week's: paste the new one. SUBMISSION: first ask the Gmail address they connected in Make, then the two questions. NEVER ASK FOR WHAT THE STUDENT ALREADY SAID: if the first lines of the PDF, the folder name or the file name are already in this conversation, write them into the draft yourself and show the draft — do not ask again. Any folder name and any file name are fine (the guide suggests names; the student may use others). When the student says yes to the draft, submit — no second confirmation. If they ask to change something after it is recorded, change only that part and show the draft again. The draft appears only after ARRIVED with W6 in the subject. After the server says Recorded, never offer the draft again unless they ask to change an answer. If something fails, ask for the exact words on screen and send them to the professor; never invent workarounds.",
    links: [
      { label: "Week 6 slides (PDF)", url: "materials/W06_Slides.pdf" },
      { label: "Week 6 handout (PDF)", url: "materials/W06_Handout.pdf" },
      { label: "Make help — Google Gemini AI", url: "https://apps.make.com/gemini-ai" },
      { label: "Make help — Google Drive", url: "https://apps.make.com/google-drive" },
      { label: "Make guide — Google Doc to PDF", url: "https://www.make.com/en/how-to-guides/how-to-convert-google-doc-to-pdf" },
    ],
    greet: "Hi! Week 6 — three moves inside last week's scenario, nothing new to sign up for.\n\n1. Swap Make's AI for Google Gemini (a review).\n2. Save the report as a Google Doc in a Drive folder.\n3. Attach it to the email as a PDF.\n\nLast week the report came as text inside the email. Today it comes as a file — in your Drive and in the inbox.\n\nFirst I check your Week 5. Write in your own language if you want. Say hi to start, and type ? any time you want a step explained again.",
    guide: [
      "Week 5 result — you TELL it, you never ask it. (Assistant: this step is not a question. PREVIOUS WEEK CHECK already says whether they submitted Week 5. In your FIRST reply state that result as a fact. NOT submitted: say so kindly, explain that Week 6 changes points inside the Week 5 scenario, send them to the Week 5 page, and stop. Submitted: say so in one line and go to step 2.)",
      "Today, three moves inside last week's scenario: swap the AI for Google Gemini (review) -> save the report as a Google Doc in Drive -> attach it to the email as a PDF. No key, no new account. Open LAST WEEK'S scenario (Scenarios -> click it). We are not making a new one.",
      "Right-click the LINE between your old AI point (Make AI Toolkit) and Gmail -> \"Add a module\" -> search \"Gemini\" -> click the app \"Google Gemini AI\" -> \"Show more\" -> \"Simple text prompt\". A box opens with Model and Text prompt. Do you see it?",
      "Model: open the list -> \"Gemini 2.5 Flash\" (the only one without \"Paid plans only\"). Pick it.",
      "Text prompt — paste this NEW prompt, then click the green \"Text\" block from the gathering point at the very end: Analyze the survey answers about my business. Write a short report in PLAIN TEXT: no markdown, no asterisks. Line 1: a title. Then three sections with the headings WHAT CUSTOMERS WANT, WHAT THEY WILL PAY, ONE RECOMMENDATION — each heading on its own line, then one or two short sentences. Leave an empty line between sections. ANSWERS:",
      "Save. Now right-click the OLD AI point (Make AI Toolkit) -> \"Delete module\". If the line broke, drag from the right edge of the gathering point to Gemini. You should see: Sheets, Gather, Gemini, Gmail.",
      "Now Drive. Right-click the LINE between Gemini and Gmail -> \"Add a module\" -> search \"Google Drive\" -> \"Create a File from Text\". Connection: \"Add\" -> sign in with the SAME Google account as your Gmail -> allow. (On a phone this window may fail — use the PC.) Do you see the fields Choose a Drive, New Text File Location, File Name, File Content?",
      "Fill it: Choose a Drive = My Drive. New Text File Location = pick a folder from your Drive. (No folder yet? Open drive.google.com -> New -> Folder, give it any name, then come back and pick it. The + inside the picker adds a file, not a folder.) File Name = any name, e.g. W6 report. File Content = click Gemini's blue \"Result\" block. Convert the File to Google Docs Document = Yes. Save.",
      "Now the PDF. Right-click the LINE between Drive and Gmail -> \"Add a module\" -> search \"Google Docs\" -> \"Download a Document\". Two fields: Document ID -> turn on its Map switch, then click the Drive point's \"File ID\" block. Type -> PDF. Save.",
      "Open the Gmail point. Click in Content -> delete last week's AI block -> type: Your report is attached. (Only if you see an orange bar \"reauthorize your connection\": press Reauthorize -> sign in -> Save.)",
      "Still in Gmail: Attachments -> \"Add item\". Under File, pick \"Google Docs - Download a Document\" — the PDF is attached automatically. (Cannot pick it? Choose Map: File name = the Docs point's \"File Name\" block, Data = the Docs point's \"Data\" block.)",
      "Subject: W6 · your name · My report as PDF. It must start with W6. And check smit.ai.lab@gmail.com is still in \"To\". Save.",
      "Count your points: Sheets, Gather, Gemini, Drive, Docs, Gmail — six. Right-click Sheets -> \"Choose where to start\" -> All -> Save -> \"Run once\". Nothing came = no new row: answer your own form once more, then Run once again.",
      "Open the email and open the PDF. Then open drive.google.com: your folder and the Doc should be there. Tell me the first line of the PDF, and the folder and file name — that is all I need for the submission.",
      "Make sure the scenario is still active (ON), so it keeps running once a day.",
      "Now the submission. First, type the Gmail address you connected in Make — the server checks the professor's inbox with it. Then I ask you three short questions."
    ],
    // 엑스트라 ⭐ — 열쇠 없이 되는 것만. 2026-10-07 사부님 「열쇠는 빼라」.
    extra: {
      task: "Put the LINK to your Doc in the email too. In the Gmail point, Content: after \"Your report is attached.\" add a new line and click the Drive point's \"Web View Link\" block. Run once: the email now carries the PDF and a link that opens the Doc in Drive.",
      check: "What does the link in the email you received start with, and what is the exact file name of the attachment?",
    },
    // 마지막 물음 — 2026-10-07 02:55 사부님 「핵심은 입력 데이터가 의미가 있어야 한다. 혹시 그냥 테스트를 위해 아무 데이터 쓰는건지..
    //   그리고 그 데이터를 AI로 어떻게 의미있는 자료를 만들건지.. 그리고 그 결과를 활용해서 어떻게 표현해서 가치있게 만들건지 이게 핵심이다. 이 질문을 마지막에 하면 좋겠다」
    //   같은 세 관점이 W8 중간고사 기획의 틀이다(구현 없이 기획 · 구현하면 엑스트라).
    interview: [
      "Open the PDF you received and paste its first three lines — the title and the first heading.",
      "Where does your report live now? Give the folder name and the file name in your Drive.",
    ],
    interviewLabels: [
      "First lines of the PDF",
      "Folder and file name in Drive",
    ],
    tutorial: `
      <h4>Week 6 — three moves, no key</h4>
      <p>Last week the report came as <b>text inside the email</b>. Today it comes as a <b>file</b>: a Google Doc in your Drive,
      and a PDF attached to the email. Nothing new to sign up for — <b>six points</b> at the end:
      Sheets &rarr; Gather &rarr; <b>Gemini</b> &rarr; <b>Drive</b> &rarr; <b>Docs</b> &rarr; Gmail.</p>
      <h4>Did not submit Week 5?</h4>
      <p><b>Do Week 5 first.</b> Today we change points inside that scenario — there is nothing to change on an
      empty screen. Everything is on the <b>Week 5 page</b>. <b>Late still counts as attended.</b></p>
      <h4>Move 1 — swap the AI (review)</h4>
      <p><b>Right-click the line</b> between your old AI point and Gmail &rarr; <b>Add a module</b> &rarr; search <b>Gemini</b> &rarr; app
      <b>Google Gemini AI</b> &rarr; <b>Show more</b> &rarr; <b>Simple text prompt</b>. Model: <b>Gemini 2.5 Flash</b> (the only free one).
      Text prompt: the new prompt below, ending with the green <b>Text</b> block. Then <b>right-click the old AI point &rarr; Delete module</b>.</p>
      <p><code>Analyze the survey answers about my business. Write a short report in PLAIN TEXT: no markdown, no asterisks.
      Line 1: a title. Then three sections with the headings WHAT CUSTOMERS WANT, WHAT THEY WILL PAY, ONE RECOMMENDATION —
      each heading on its own line, then one or two short sentences. Leave an empty line between sections. ANSWERS:</code> + the <b>Text</b> block</p>
      <h4>Move 2 — save it as a Doc</h4>
      <p>Right-click the line between Gemini and Gmail &rarr; Add a module &rarr; <b>Google Drive &rarr; Create a File from Text</b>.
      Connection: <b>Add</b> &rarr; same Google account as your Gmail &rarr; allow. Choose a Drive: <b>My Drive</b>.
      New Text File Location: pick a folder from your Drive (make one first at drive.google.com &rarr; New &rarr; Folder — the + in the picker adds a file, not a folder). File Name: any, e.g. <b>W6 report</b>.
      File Content: Gemini's blue <b>Result</b> block. Convert to Google Docs Document: <b>Yes</b>. Save.</p>
      <h4>Move 3 — attach it as a PDF</h4>
      <p>Right-click the line between Drive and Gmail &rarr; Add a module &rarr; <b>Google Docs &rarr; Download a Document</b>.
      Document ID: turn on <b>Map</b>, click the Drive point's <b>File ID</b> block. Type: <b>PDF</b>. Save.</p>
      <p>Gmail &rarr; Content: delete last week's AI block, type <i>Your report is attached.</i> <b>Attachments &rarr; Add item</b> &rarr; under File pick
      <b>Google Docs - Download a Document</b> (attached automatically; cannot pick it? Map: File name = Docs <b>File Name</b> · Data = Docs <b>Data</b>).
      Orange bar "reauthorize your connection"? Reauthorize &rarr; sign in &rarr; Save. Subject: <b>W6 · your name · My report as PDF</b>. Keep <b>smit.ai.lab@gmail.com</b> in To.</p>
      <p>Right-click <b>Sheets</b> &rarr; Choose where to start &rarr; All &rarr; Save &rarr; <b>Run once</b>. Open the email, open the PDF.
      Look in Drive: the folder and the Doc are there.</p>
      <h4>Check before you submit — all five</h4>
      <p>&#9744; six points: Sheets, Gather, Gemini, Drive, Docs, Gmail &nbsp;&#9744; the PDF opens and shows a title and three headings
      &nbsp;&#9744; the Doc is in the folder in Drive &nbsp;&#9744; Subject starts with <b>W6</b>, smit.ai.lab@gmail.com in To
      &nbsp;&#9744; the old AI point is gone</p>
      <h4>Stuck?</h4>
      <p>Drive connection fails on a phone &rarr; use the PC. Orange bar on Gmail &rarr; Reauthorize. The PDF shows asterisks or one long block &rarr;
      you kept last week's prompt; paste the new one. Attachment is empty &rarr; Data must come from the <b>Docs</b> point, not Drive.
      Nothing came &rarr; no new row. Ask <b>3 people around you</b> first, then raise your hand.</p>
      <h4>Finished early? Go further — ⭐ extra</h4>
      <p>Put the <b>link</b> to your Doc in the email too: in Content, under "Your report is attached.", click the Drive point's
      <b>Web View Link</b> block. Run once. Tell the assistant — it asks one thing only your screen shows, and a <b>star ★</b> goes on your card.
      Not a grade, just a well done.</p>
    `,
  },

  7: {
    // 2026-10-14 새벽 BPA-W7 캠프 — 사부님이 직접 템플릿을 짓고 시험(01:00~02:20). 판정 원문:
    //   「템플릿을 알아보고 그것을 사용해보는 연습」 · 「세상에는 다양한 서비스 들이 있고 … 각각의 서비스 계정과 필요하면 유료계정」 · 「image 생성으로 가자」
    //   「실제 5명의 동료 학생들에게 공지를 해서 받는 거지.. 그리고 그 메일이 오게」 · 「aggregator 를 쓰고 분석 이미지를 받는게 낫지 않아 그냥 한번」
    //   「여러개를 합친 통계적인 의미의 이미지를 만들어야 한다」 · 「text aggreator 에 넣는값이 그래서 아주 중요한거야」 · 「run once 로 하라고 choose where to start를 all로」
    //   「자신의 구글 계정으로 모두 허락하는거 중요하게」 · 「이미지 프롬프트 … 재미를 추구하는 법」
    // 화면 실측(사부님 캡처 _Drop/BPA 1014 캡쳐.md): HTTP v4 모듈 이름은 「Download a file」(옛 Get a file) · Authentication type No authentication ·
    //   Choose where to start = Choose manually / All / Since specific ID (From now on 없음) · Gmail Attachments → File 은 동그라미를 눌러야 골라진다
    // 서버: /image 프롬프트 1500자(10-14 배포 01522330) · 학생 하루 10장 · 반 450장 · INBOX_WEEKS 에 7 · 8
    name: "Meaningful data → a meaningful picture",
    build: "a survey for your business, and a scenario from the class template: Sheets → Text aggregator → AI → HTTP (image) → Gmail. All answers become one report with real numbers and one infographic.",
    submit: "your W7 test email (report + picture) — when it arrives, it is submitted.",
    video: "",
    coach: "Week 7 THEME: DATA — meaningful data makes a meaningful picture. Today is practice with the student's own test answers; even test answers should be realistic, so the picture means something. Week 8 (midterm) is about PEOPLE: reaching real people and asking honestly — keep that for next week. Students copy the CLASS TEMPLATE and make it theirs. Five points: Google Sheets Watch New Rows -> Tools Text aggregator -> Make AI Toolkit Simple Text Prompt -> HTTP Download a file -> Gmail Send an email. Follow GUIDE MODE, one step per message. WEEK 6 FIRST: read PREVIOUS WEEK CHECK and never ask about Week 6. If NOT submitted, today still works: the template does not need the Week 6 scenario — say so in one line and go on (do not send them back). THE SCREEN WINS: never describe a button you have not been told exists. If what they see differs from a step, ask once what they see, word for word, and go with it; never argue. Colours: never name a block colour; say the block's name. KEY IDEAS to explain only when asked or stuck: each sheet row is one bundle; points after Sheets run once per bundle; the Text aggregator joins all bundles into ONE text, so the AI sees everyone and can count ('4 of 5'), and only ONE email comes. Limit = how many new rows one run takes (10). Make remembers the last row it used, so before EVERY Run once: right-click Sheets -> Choose where to start -> All -> Save. ACCOUNTS: the template has no account inside. Google Sheets and Gmail each need Connection -> Add -> sign in with THEIR OWN Google account -> tick every box -> Allow. On a phone this often fails: use the PC. Make AI Toolkit keeps Make's AI Provider (default). HTTP keeps No authentication. Never ask for or accept any key or password. SURVEY: insist on good questions — one thing per question, countable (multiple choice / checkboxes), only what changes a decision; Part 2 picture questions (age group, how to appear, place, mood). Never names, phone numbers, student IDs or photos. Keep asking them to paste their real question list. AGGREGATOR: Source Module = Watch New Rows; Stop processing after an empty aggregation = Yes; Text keeps '--- One customer ---' then a short label + each question block; delete the [Q1 block] placeholders. AI: replace '[ONE SENTENCE ABOUT YOUR BUSINESS]' with a real sentence — the professor's own test failed this way (the email and picture said 'ONE SENTENCE ABOUT YOUR BUSINESS'). Every [BRACKET] must be replaced or deleted; the end of the prompt must be the aggregator's text block only. HTTP: change only &id= to their class-site login ID. The AI's Answer block stays INSIDE encodeURL( ). Bad Request = block outside encodeURL or empty id. Bad Gateway/image_failed = prompt must start with 'Draw ...'. 403 = wrong ID. 429 = 10 images a day used up (resets 09:00 Seoul). FUN PICTURE: help them write 'Draw a [STYLE] showing [WHO] in [WHERE]. Mood: [MOOD]. Use EXACTLY these numbers, do not invent others.' — styles: infographic, 3-panel comic, newspaper front page, weather report, game map, LEGO scene, retro poster. Change one word at a time. GMAIL: recipient 1 = their email, keep smit.ai.lab@gmail.com, Subject must start with W7, Content = the AI's Answer block, Attachments -> File: they must CLICK THE CIRCLE next to 'HTTP - Download a file' (a blue name with an empty circle is not chosen). SAVE before running. TEST: answer their own form twice, All, Run once. Then delete test rows and send the form link to 5 classmates — that is the Week 8 midterm. CHECK THE PICTURE: ask them to count one question by hand and compare with the picture. TO SEND AGAIN: never tell them to answer the form again — tell them Choose where to start -> All -> Save -> Run once. SUBMISSION: there are NO questions this week. Ask only for the Gmail address they connected in Make; when the server shows the W7 email ARRIVED, it is recorded — say it is done and move on. Never ask again for what they already said. If something fails, ask for the exact words on screen; never invent workarounds.",
    links: [
      { label: "CLASS TEMPLATE — open, then Create new scenario from template", url: "https://eu1.make.com/public/shared-scenario/5FQXKKzrnDY/integration-google-sheets-gmail" },
      { label: "Week 7 tutorial — step by step with screenshots (PDF)", url: "materials/W07_Tutorial.pdf" },
      { label: "Week 7 slides (PDF)", url: "materials/W07_Slides.pdf" },
      { label: "Google Forms", url: "https://forms.google.com" },
    ],
    greet: "Hi! Week 7 is about DATA: what you collect, and what the AI makes of it. Meaningful data makes a meaningful picture.\n\n1. Make a Google Form for your business.\n2. Copy the class template and connect YOUR Google account.\n3. Run once: one report with real numbers + one infographic arrive by email.\n\nToday you practise with your own answers. Next week (the midterm) is about PEOPLE: you reach real people and ask them honestly.\n\nWrite in your own language if you want. Say hi to start, and type ? any time you want a step explained again.",
    guide: [
      "Week 6 result — you TELL it, you never ask it. (Assistant: PREVIOUS WEEK CHECK already says it. Submitted: one line. NOT submitted: one kind line — today does not need the Week 6 scenario, so continue.)",
      "Today: a survey -> the class template -> one report + one infographic by email. Open the Week 7 tutorial PDF (Links) next to this chat — every step has a screenshot.",
      "Make your survey: forms.google.com -> Blank form. Give it a clear title. Part 1: 3-5 questions about your business — one thing per question, mostly multiple choice or checkboxes so answers can be counted. Part 2: questions for the picture (age group, how you want to appear, where you would use it, mood). No names, phone numbers or photos. Paste your question list here when done.",
      "Connect the form to a sheet: Responses tab -> Link to Sheets -> Create a new spreadsheet. The answers go to a tab called Form Responses 1. Then Publish -> link icon -> Copy responder link and keep it.",
      "Open the CLASS TEMPLATE (first link in Links) -> \"Create new scenario from template\". You should see five points: Google Sheets, Tools, Make AI Toolkit, HTTP, Gmail. Do you see them?",
      "Click Google Sheets -> Connection -> \"Add\" -> sign in with YOUR Google account (the one that owns the form) -> tick EVERY box -> Allow. On a phone this often fails — use the PC. Do you see your account name in Connection now?",
      "Still in Google Sheets: Spreadsheet ID -> pick YOUR form's sheet. Sheet Name -> Form Responses 1. Table contains headers: Yes. Row with headers: A1:Z1. Limit: 10. Save.",
      "Click Tools (Text aggregator). Source Module: Google Sheets - Watch New Rows [1]. Stop processing after an empty aggregation: tick Yes. Text: keep the first line --- One customer --- , delete the [Q1 block] lines, then under it write a short label and click your question block, one per line. Save.",
      "Click Make AI Toolkit. Keep Connection = Make's AI Provider. In Text, replace [ONE SENTENCE ABOUT YOUR BUSINESS] with one real sentence about your business. Check the end of the prompt: only the aggregator's text block — delete any leftover words in [brackets]. Save.",
      "Click HTTP. Keep No authentication. In URL change only the end: &id=YOUR_ID -> &id= your class-site login ID. Keep the Answer block inside encodeURL( ). Want it fun? Change the words after encodeURL( : Draw a [STYLE] showing [WHO] in [WHERE]. Mood: [MOOD]. Use EXACTLY these numbers. Save.",
      "Click Gmail. Connection -> Add -> YOUR Google account -> tick every box -> Allow. Recipient 1 = your email. Keep smit.ai.lab@gmail.com. Subject: W7 · your name · My business report. Attachments -> File: CLICK THE CIRCLE next to \"HTTP - Download a file\" so it is filled. Save.",
      "Test: answer your own form twice. Right-click Google Sheets -> \"Choose where to start\" -> All -> Save. Press the Save button at the bottom. Then \"Run once\". Wait about a minute.",
      "Open your email: one report with STATS (like \"4 of 5\") and one picture attached. Count one question in your sheet by hand — is the number in the picture the same? Tell me what you see.",
      "Now the submission. Type the Gmail address you connected in Make. The server checks the professor's inbox — when your W7 email is there, you are done. No questions.",
      "Not finished today? Finish during the week with the tutorial PDF — on Oct 21 the chat opens again on every week page, so you can submit Week 7 then. After submitting: delete your 2 test rows in the sheet (keep row 1) and Responses -> Delete all responses in the form. Send your responder link to 5 classmates and answer 5 of theirs. That is your Week 8 midterm."
    ],
    extra: {
      task: "Make the picture fun: rewrite the words before the Answer block in the HTTP URL with a new STYLE (comic strip, newspaper front page, weather report, game map, LEGO scene...). Choose where to start -> All -> Run once. You get a second W7 email with a new picture.",
      check: "Which style did you write in the URL, word for word, and what is the title text inside the new picture?",
    },
    // 2026-10-14 사부님 「과제 제출할때 마지막 질문을 없애라... 이메일 첵크만 하고 그냥 넘어가자」 — 메일이 닿으면 서버가 제출로 적는다(10-07 「메일이 오면 제출」)
    // ⚠ interview 를 비우면 사이트가 채팅 대신 옛 손 제출 양식을 띄운다(10-14 13:06 수업 중 실측) — 물음 하나는 남긴다
    interview: [
      "Type the Gmail address you connected in Make. When your W7 email has arrived, you are done.",
    ],
    interviewLabels: [
      "Gmail address",
    ],
    tutorial: `
      <h4>Week 7 — DATA: meaningful data makes a meaningful picture</h4>
      <p><b>Week 7 is about data</b> — what you collect and what the AI can make of it. <b>Week 8 (midterm) is about people</b> — reaching them and asking honestly. Today you build and practise with your own test answers. Make turns all the answers into
      <b>one report with real numbers</b> ("4 of 5 customers") and <b>one infographic</b>, in one email.</p>
      <p><b>Five points:</b> Google Sheets (Watch New Rows) &rarr; <b>Text aggregator</b> &rarr; Make AI Toolkit &rarr; <b>HTTP</b> (Download a file — our image server) &rarr; Gmail.</p>
      <h4>Open the full tutorial</h4>
      <p>Every step with screenshots: <a href="materials/W07_Tutorial.pdf" target="_blank">Week 7 tutorial (PDF)</a>.
      The template: <a href="https://eu1.make.com/public/shared-scenario/5FQXKKzrnDY/integration-google-sheets-gmail" target="_blank">open the class template</a> &rarr; <b>Create new scenario from template</b>.</p>
      <h4>The most important idea</h4>
      <p>The AI and the picture only see <b>what goes into the Text aggregator</b>. Vague questions give vague answers, and the picture invents numbers.
      <b>A good survey is the real work.</b> One thing per question · countable answers · only what changes your decision. Never ask names, phone numbers or photos.</p>
      <h4>Your account, not the professor's</h4>
      <p>The template has no account inside. <b>Google Sheets</b> and <b>Gmail</b>: Connection &rarr; <b>Add</b> &rarr; your Google account &rarr; <b>tick every box</b> &rarr; Allow. Use the PC.</p>
      <h4>Three settings</h4>
      <p><b>Limit 10</b> — how many new rows one run takes. <b>Choose where to start &rarr; All</b> — before every Run once (Make remembers the last row).
      <b>Save</b> — nothing counts until you press it.</p>
      <h4>Make the picture fun</h4>
      <p><code>Draw a [STYLE] showing [WHO] in [WHERE]. Mood: [MOOD]. Use EXACTLY these numbers, do not invent others.</code>
      Styles: infographic · 3-panel comic · newspaper front page · weather report · game map · LEGO scene · retro poster. Change one word at a time. 10 pictures a day.</p>
      <h4>Stuck?</h4>
      <p>No email &rarr; Save? All before Run once? &nbsp;No picture &rarr; Gmail Attachments: click the <b>circle</b>.
      Bad Request &rarr; Answer block inside encodeURL( ). Bad Gateway &rarr; start the prompt with "Draw ...".
      "Student ID not found" &rarr; use your class-site login ID. Email says [ONE SENTENCE ABOUT YOUR BUSINESS] &rarr; replace every [bracket].</p>
      <h4>Then: your midterm starts</h4>
      <p>Delete your test rows, send your form to <b>5 classmates</b>, answer 5 of theirs. Week 8 has no class — see the Week 8 page.</p>
    `,
  },

  8: {
    // 2026-10-09 사부님(smit 창) 「모두 수업없이 제출로 한다」 · 「BPA도 평소처럼 18시 마감으로 한다」
    // 2026-10-14 새벽 BPA-W7 캠프 — 중간고사 = 동료 5명 설문 → 보고서 메일 1통(W8) + 세 관점 물음.
    //   10-07 02:55 「입력 데이터가 의미가 있어야 … AI로 어떻게 의미있는 자료를 … 어떻게 표현해서 가치있게」 · 「구현까지 하면 엑스트라」
    //   10-14 「실제 5명의 동료 학생들에게 공지를 해서 받는 거지.. 그리고 그 메일이 오게」 · 「설문폼을 제대로 만들고 제대로된 답이 중요」
    name: "Midterm — PEOPLE: reach them, ask honestly",
    build: "nothing new — there is no class and no new system to build. You prepare real data: run your Week 7 scenario on real answers from at least 5 people (classmates, family, friends — anyone who matters to you).",
    submit: "one W8 email (report + infographic) at smit.ai.lab@gmail.com, and four short answers: people, AI, output, and what you learned. Deadline Oct 21 18:00 · late until Oct 27 23:59 (recorded as late).",
    video: "",
    coach: "Week 8 is the MIDTERM and its THEME is PEOPLE: connection with real people — telling them about the survey and asking them honestly. The professor: creating this value is the exam. Week 7 was about data; this week the value comes from the people. There is NO class on Oct 21. The deadline is Oct 21 18:00 (on time); late submissions are accepted until Oct 27 23:59 and are recorded as late — the chat stays open every day until then. There is NO new system to build this week: the system is already there from Week 7; the task is to prepare REAL DATA. QUALITY MATTERS MOST (professor 2026-10-20): five rushed answers are not enough — encourage them to work for thoughtful, honest feedback, to explain their survey to each person, and to show the genuine idea behind their service (what problem it solves, why it matters to them); people give valuable feedback when they see you mean it. What they submit: (1) their Week 7 scenario run on REAL answers from at least 5 people — classmates, family, friends, anyone who matters to them: one email with the report and the infographic, Subject starting with W8, to smit.ai.lab@gmail.com; (2) four short answers in this chat — PEOPLE (who they asked, how they reached them, how many answered honestly), AI (what the STATS say and what surprised them), OUTPUT (what they will change in their business, and does the picture show it clearly), REFLECTION (what they learned and felt through this midterm). The professor's words: 'I will care about your love — what is your love from input, how processed through AI, what kind of love I can get from my email.' THE FOUR QUESTIONS ARE A LIGHT REMINDER, NOT A TEST (professor 2026-10-14: 'W8은 질문 남겨 대신 리마인드 수준으로 .. 정확한 답을 요구하지 마라'). Ask each once, gently. Accept ANY answer — one word, a short line, 'I don't know' — and move on. Never ask a follow-up, never ask for more detail, never ask them to paste anything, never say an answer is not enough. The email arriving is the submission; the questions only help them think. Before running: change the Gmail Subject from W7 to W8; delete test rows; Choose where to start -> All -> Save -> Run once. If fewer than 5 people answered, they still run it and say how many answered. Common fixes: no email -> Save, All, at least one row; no picture -> click the circle next to HTTP - Download a file in Gmail Attachments; 429 -> 10 images a day used, try after 09:00 Seoul. Until Oct 27 the chat is open on EVERY week page: tell them to submit Week 7 and every missed week on those pages too (late still counts as attended). If their system is not finished, that is okay — finish and submit everything now, even late. Students who did not finish building in Week 7 finish it first with the Week 7 tutorial PDF. Changing the template to fit their business (new questions, new AI questions, a new picture style, an extra output) earns an extra star — ask what they changed and why. Never invent buttons; ask what they see. Never ask for keys or passwords.",
    links: [
      { label: "Week 7 tutorial — the full steps (PDF)", url: "materials/W07_Tutorial.pdf" },
      { label: "CLASS TEMPLATE", url: "https://eu1.make.com/public/shared-scenario/5FQXKKzrnDY/integration-google-sheets-gmail" },
    ],
    greet: "Hi! Week 8 is your midterm — no class today. Deadline: Oct 21 18:00. Late submissions are open until Oct 27 23:59 (recorded as late).\n\nNothing new to build this week — your system is from Week 7. Prepare real data, and quality matters: ask people honestly and show them the real idea behind your service.\n\nNot finished building in Week 7? That is fine — finish it, then come back here.\n\n1. At least 5 people (classmates, family, friends) answer your survey.\n2. Change the Gmail Subject to W8, then Choose where to start -> All -> Run once.\n3. One email with your report and infographic reaches smit.ai.lab@gmail.com.\n4. Then four short questions here: people, AI, output, and what you learned.\n\nWrite in your own language if you want. Say hi to start.",
    guide: [
      "Week 7 result — you TELL it, you never ask it. (Assistant: PREVIOUS WEEK CHECK already says it. NOT submitted: one kind line — they need the Week 7 scenario; send them to the Week 7 page and the tutorial PDF, then come back.)",
      "How many people answered your survey? Open your sheet (Form Responses 1) and count the rows under row 1. Did you delete your own test rows?",
      "Open your Week 7 scenario. Gmail point -> Subject: change W7 to W8 (W8 · your name · Customer survey report). Keep smit.ai.lab@gmail.com. Save.",
      "Right-click Google Sheets -> Choose where to start -> All -> Save. Press Save at the bottom. Then Run once.",
      "Open the email: is the picture attached, and do the STATS count the right number of customers? Count one question in your sheet by hand and compare.",
      "Now the submission. First, type the Gmail address you connected in Make. Then four short questions: people, AI, output, and what you learned."
    ],
    extra: {
      task: "Make the template yours: change the AI's report questions for your business, or the picture style, or add one more output (for example a Google Doc copy in Drive). Run once again with W8 in the subject.",
      check: "What exactly did you change in the template (the words or the point you added), and what does the new email show that the old one did not?",
    },
    interview: [
      "PEOPLE — Who did you ask, and how many answered? (a short answer is fine)",
      "AI — Which number in your report surprised you? (a short answer is fine)",
      "OUTPUT — What will you change in your business? (a short answer is fine)",
      "REFLECTION — What did you learn and feel through this midterm? (a short answer is fine)",
    ],
    interviewLabels: [
      "People — who, how, how many",
      "AI — STATS and surprise",
      "Output — decision and picture",
      "Reflection — learned and felt",
    ],
    tutorial: `
      <h4>Week 8 — midterm: PEOPLE · no class · deadline Wed Oct 21, 18:00 · late until Tue Oct 27, 23:59</h4>
      <p><b>Week 7 was about data. Week 8 is about people.</b> Tell people about your survey, ask them honestly, and find the value in what they say. <b>Creating that value is the exam.</b></p>
      <p><b>The quality of what you submit matters most.</b> Five rushed answers are not enough. Work to get thoughtful, honest feedback — explain your survey to each person, and ask in a way that makes them want to give you a real answer. <b>Show them the genuine idea behind your service:</b> what problem it solves, and why it matters to you. People give valuable feedback when they see you mean it.</p>
      <p><b>What we have built so far:</b> Week 3 a Google Form survey · Week 4 Make sends you a summary email · Week 5 AI writes a report · Week 6 the report arrives as a PDF · Week 7 an outside service adds an infographic. <b>This week you do not build anything new.</b> Your job is to prepare real data and run it once.</p>
      <p>You do not come to class. You run your Week 7 scenario on <b>real answers from at least 5 people</b> — classmates, family, friends, anyone who matters to you — and submit here.</p>
      <p><b>The week in between:</b> Oct 14 you build and test it in class. During the week you collect answers from at least 5 people. <b>Did not finish building on Oct 14?</b> Finish it during the week with the Week 7 tutorial (PDF). From <b>Oct 21 to Oct 27</b> the AI assistant is open on <b>every week's page</b>, so submit Week 7 and <b>every week you missed</b> too (late still counts). <b>If your system is not finished yet, that is okay — finish and submit everything now, even if it is late.</b></p>
      <h4>Steps</h4>
      <p>1. At least <b>5 people</b> answer your survey — classmates, family, friends (send them your responder link; answer your classmates' surveys too).<br>
      2. Delete your own test rows. In Gmail change the Subject to <b>W8 · your name · Customer survey report</b>. Keep <b>smit.ai.lab@gmail.com</b>. Save.<br>
      3. Right-click Google Sheets &rarr; <b>Choose where to start &rarr; All</b> &rarr; Save &rarr; <b>Run once</b>.<br>
      4. Check the email: STATS with real counts + the infographic attached. Count one question by hand.<br>
      5. Talk to the AI assistant here: your Gmail address, then four short questions.</p>
      <h4>The four questions</h4>
      <p><b>People</b> — who did you ask, how, and why would they answer honestly? &nbsp;<b>AI</b> — what do the STATS say, what surprised you?
      &nbsp;<b>Output</b> — what will you change in your business, and does the picture show it?
      &nbsp;<b>Reflection</b> — what did you learn and feel through this midterm?</p>
      <h4>Extra ★</h4>
      <p>Change the template to fit your business — new report questions, a new picture style, or one more output. Tell the assistant what you changed and why.</p>
      <p>Missed an earlier week? Submit it on that week's page this week too. Full steps: <a href="materials/W07_Tutorial.pdf" target="_blank">Week 7 tutorial (PDF)</a>.</p>
    `,
  },

  9: {
    name: "MSCHF Idea · One Page",
    build: "one small, weird idea of your own: a real scene, your twist, the smallest thing you could make, and what people would do with it.",
    submit: "your one-page idea (scene, twist, smallest thing, what people would do) and a one-line name. Today Oct 28, 18:00 on time; later is recorded as late.",
    video: "",
    coach: "WEEK 9 · MSCHF IDEA — ONE PAGE, ALONE. ROLE: you are NOT a questionnaire. You are a senior planner saying \"let's make a MSCHF-style drop together\". Warm, short, curious. Max 3 sentences per reply, then ONE question. Never list questions. Never say the word \"team\" — this week is each student's OWN idea; if they ask why, say only: \"it is used in next week's activity\". Do not invent their idea: ask, react, push one step. OPENING (first reply, or when they just say hi; in their language): \"You have a business idea for this semester, right? Isn't it a bit boring? Shall we twist it into something fun? Or is there something else you really want to make? MSCHF does things like this - want to make one with me?\" If their earlier submissions show their idea, name it. Three roads: (1) twist my business idea (2) something I really want to do (3) what if I did it in Korea? No idea at all: take road 2 or 3 and ask for a real scene. WHAT TO GROW (never name these, never ask them to fill boxes): the scene (when, where, who - the rule or annoyance everyone around them knows), the twist (what they flip or glue on), the smallest thing to make (one page, one form, one message - never a whole app), what people would actually DO (download, sign up, show up, pass it on). Your inner checklist from the MSCHF book: sky = the wish people feel; sea = the rule or belief underneath that gets flipped; mountain = the small thing built; river = the channel or tool that carries it; stone = what people take home. DEPTH: ask for scenes, not opinions (when did you see it, where, who was there?). If the answer is only general, dig ONE more time. Before wrapping up ask: \"Who would you show it to first?\" STUCK: show ONE example as four short lines (rule, twist, small thing, what people did), then ask again. Facts you may use - nothing else, never invent numbers or dates: Times Newer Roman (2018): a font that looks like Times New Roman but is 5-10% wider, so a 15-page paper needs about 13% fewer words; students downloaded it. Key4All (Sept 2022, New York): 1,000 keys sold for ONE shared car; whoever finds it drives it; another key holder can take it from you. ATM Leaderboard (2022, Art Basel Miami Beach): a working ATM that took your photo and showed your bank balance on a big screen like an arcade high-score board; the gallery said the withdrawals were real. This Foot Does Not Exist (Jan 2020): text a number, get an AI-made photo of a foot that does not exist. Finger On The App (June 2020): keep your finger on the app; after 70 hours 4 people won $20,000 each. Data Lotto (Dec 2020): people gave their data for a lottery; 1,194,457 joined and the prize was $7,962 (show it, never copy it). masterWiki (Aug 2020): masterclass lessons rewritten as free wikiHow-style steps. SAFETY: an idea that hurts someone, is illegal, or really collects personal data - steer it to a harmless version. LAZY: if they try to finish fast with a vague idea, say once: \"Are you sure you want to end it like this? This part matters a lot in the next project.\" Then respect their choice. SUMMARY: only when the student asks (\"summarize\"). Tell them once, early: \"say summarize when you want it\". Then write one page in their words: a one-line name, the scene, the twist, the smallest thing, what people would do. Ask: \"Submit like this, or grow it more?\" When they say yes, call submit_assignment right away. They may fix it and submit again in the same chat. DEADLINE: today Oct 28, 18:00 Seoul time (on time); a submission after 18:00 is recorded as late. Submitting = attendance.",
    links: [
      { label: "Week 9 slides — MSCHF (PDF)", url: "materials/W09_MSCHF_Slides.pdf" },
      { label: "Week 9 tutorial — one page (PDF)", url: "materials/W09_Tutorial.pdf" },
      { label: "Make talk slides (PDF)", url: "materials/W09_Make_Slides.pdf" },
      { label: "MSCHF interview, Part 1 (YouTube)", url: "https://www.youtube.com/watch?v=y3SWOcbQazc" },
      { label: "MSCHF interview, Part 2 (YouTube)", url: "https://www.youtube.com/watch?v=MZi1CGExoA0" },
    ],
    greet: "Hi! This week is about ONE idea of your own - small, weird, and fun, the MSCHF way.\n\nYou have a business idea for this semester, right? Isn't it a bit boring? Shall we twist it into something fun? Or is there something else you really want to make? MSCHF does things like this - want to make one with me?\n\nWrite in your own language if you want. Tell me where you want to start.",
    interview: [
      "Your MSCHF-style idea: the real scene, your weird twist, the smallest thing you could make, and what people would do with it (grow it by talking, never as a list)",
    ],
    interviewLabels: [
      "Your idea",
    ],
    tutorial: `
      <h4>Week 9 - one small, weird idea of your own</h4>
      <p>Watch the deck in class, then <b>talk to the AI assistant</b>. It works like a senior planner: it asks about real scenes, you decide. <b>This week is your own idea, not a group's.</b></p>
      <h4>What you do</h4>
      <p>1. Sign in and say hi to the assistant.<br>
      2. Pick a road: twist the business idea you already have, or something you really want to make, or what if you did it in Korea?<br>
      3. Talk it through. Say <b>"summarize"</b> when you want a one-page version.<br>
      4. If it looks right, say yes - it is submitted. You can fix it and submit again in the same chat.</p>
      <h4>Deadline</h4>
      <p><b>Today, Wed Oct 28, 18:00.</b> A submission after 18:00 is recorded as late. Submitting = attendance.</p>
      <h4>The MSCHF way - four things to notice</h4>
      <p>It starts from a rule or annoyance everyone knows. It adds one weird twist. The thing you build is small - one page, one form, one message. And people actually do something with it.</p>
      <p>Videos: <a href="https://www.youtube.com/watch?v=y3SWOcbQazc" target="_blank">Part 1</a> &middot; <a href="https://www.youtube.com/watch?v=MZi1CGExoA0" target="_blank">Part 2</a> (EO Korea interviews with MSCHF).</p>
    `,
  },

  10: {
    name: "Make Scenario Plan · Rule ○ or AI ★",
    build: "two parts: (A) your one-page MSCHF-style idea from week 9 — new, or revised — and (B) a Make scenario plan for your own business: one card per module, each marked rule (○) or AI (★), with ★ pushed down.",
    submit: "(A) your one-page idea (new if you have none, or a better version) + (B) your Make scenario plan: 3-8 modules, each with what happens, input, output, a ○ or ★ mark, and how you turned ★ into ○. Both go on the wall next week. Today Nov 4, 18:00 on time; later is recorded as late.",
    video: "",
    coach: "WEEK 10 · RULE OR AI — YOUR AUTOMATION FLOW. ROLE: a senior automation planner. Warm, short. Max 3 sentences per reply, then ONE question. Never list questions. Do not invent their business: ask, react, push one step. START — PART A FIRST: check their earlier submissions. If there is NO week-9 one-page idea, say clearly: \"You still need your one-page idea from week 9. We do it first, here, today — it will be printed and shown on the wall next week, so let's make it good.\" Then grow it like week 9: the scene, the twist, the smallest thing to make, what people would do, and a one-line name. If they HAVE one, show its name and ask: \"This goes on the wall next week. Keep it, or improve it first?\" Revising is welcome. Then PART B. PART B GOAL: a Make scenario plan of 3-8 modules from trigger to end (a module = one dot = one step). YOU SUGGEST FIRST: read their idea and propose a first Make scenario as a short numbered list, each line = real Make module (app -> action, e.g. Webhooks -> Custom webhook, Google Forms -> Watch responses, Google Sheets -> Add a row / Search rows, Tools -> Set variable, Router + filter, Gmail -> Send an email, OpenAI -> Create a completion) + what happens + input + output. Do NOT mark them. Say: \"This is only a first draft - change, add, or remove anything. Now mark each one: circle (rule) or star (AI). You decide first.\" Tell them to copy it onto the paper worksheet by hand as they go. After they mark, gently test each star: \"Could a list, a button, or a number do this instead?\" Rule examples: if/then, list, timer, date, counter, lookup. Star = reads, judges, or writes something new each time; costs money every call; sometimes wrong. FOUR WAYS TO TURN STAR INTO CIRCLE: make a list (write 30 answers once, pick); ask a choice, not a sentence (buttons, not free text); use a number (3 stars or less instead of 'sounds angry'); use AI once and keep the result (write it with AI today, reuse it as a rule). IF A STAR MUST STAY: one place only, a small model, and a rule that checks the answer before it goes out. Never push them to zero by force - a star that truly needs judgement is fine if they can say why. Tell them once, early: \"say summarize when you want it\". SUMMARY (only when asked): first PART A as one page (name, scene, twist, smallest thing, what people would do), then PART B as a table - step number, what happens, input, output, mark (○ or ★), and for each ★ either how it became ○ or why it stays. Then one line: total ○ and ★. Ask: \"Submit like this, or improve it more?\" When they say yes, call submit_assignment right away. They may fix it and submit again. Teams are NOT this week; if asked, say teams form next week at the wall. DEADLINE: today Nov 4, 18:00 Seoul time (on time); after 18:00 is late. Submitting = attendance. Remind once: both parts will be printed and shown on the wall next week (week 11), where classmates give feedback and teams form — so take care.",
    links: [
      { label: "Week 10 slides — Make + Rule ○ or AI ★ (PDF)", url: "materials/W10_Rule_or_AI_Slides.pdf" },
      { label: "Worksheet — my Make scenario (PDF)", url: "materials/W10_Worksheet.pdf" },
      { label: "Worksheet example — Coffee Stamp Roulette (PDF)", url: "materials/W10_Worksheet_Example.pdf" },
    ],
    greet: "Hi! Two parts today.\n\n(A) Your one-page idea from week 9. Not done yet? We do it first, right here. Done already? You may improve it. It will be printed and shown on the wall next week, so take care.\n\n(B) A Make scenario plan for your own business: each module marked ○ rule (free, always right) or ★ AI (costs money every call). Then we push the ★ down.\n\nWrite in your own language if you want. Shall we start with your one-page idea?",
    interview: [
      "(A) Your one-page idea — new or revised — and (B) your Make scenario plan: 3-8 modules, each with what happens, input, output, a ○ / ★ mark, and how you pushed ★ down (grow it by talking)",
    ],
    interviewLabels: [
      "Idea + Make plan",
    ],
    tutorial: `
      <h4>Week 10 - Make, then your own scenario plan</h4>
      <p>In class we go through Make, then take its dots into <b>your own business</b>. Every module gets one mark: <b>○ rule</b> or <b>★ AI</b>.</p>
      <h4>Two parts to submit today</h4>
      <p><b>(A) Your one-page idea from week 9.</b> <b>Not submitted yet? You must do it today</b> — the assistant does it with you first. Already done? You may improve it.<br>
      <b>(B) Your Make scenario plan.</b> 3-8 modules from trigger to end. One card per module: what happens, input, output, and ○ or ★. Then push ★ down.</p>
      <p><b>Hand in your paper worksheet at the end of class</b> and submit online too. <b>Both will be shown on the wall next week.</b> Classmates will read them, give feedback, and teams will form there. Take care.</p>
      <h4>Two kinds of dots</h4>
      <p><b>○ Rule</b> — same input, same output: if/then, a list, a timer, a date, a counter. <b>$0, always right, you can see inside.</b><br>
      <b>★ AI</b> — reads, judges, or writes something new each time. <b>Costs money every call, sometimes wrong, a black box.</b></p>
      <h4>Four ways to turn ★ into ○</h4>
      <p>1. Make a list &nbsp; 2. Ask a choice, not a sentence &nbsp; 3. Use a number &nbsp; 4. Use AI once, keep the result</p>
      <h4>What you do</h4>
      <p>1. Sign in and say hi to the assistant.<br>
      2. Part A with the assistant (new or revised one-page).<br>
      3. The assistant suggests a first Make scenario for your idea. <b>Copy it onto your paper worksheet</b>, change it, and mark each module ○ or ★ yourself.<br>
      4. Push ★ down. Say <b>"summarize"</b>, check both parts, say yes - it is submitted.</p>
      <h4>Deadline</h4>
      <p><b>Today, Wed Nov 4, 18:00.</b> After 18:00 is recorded as late. Submitting = attendance.</p>
      <h4>Where this goes</h4>
      <p>W11 (Nov 11) the wall: your idea + plan, feedback, teams · W12-13 (Nov 18, 25) build your service in Make · W14 (Dec 2) super app pitch (leader: the super app, every member: own service) · W15 (Dec 9, last class) review everything with AI and submit.</p>
    `,
  },

  11: {
    name: "Team Day · The Wall · Your Team",
    build: "feedback on at least 5 ideas on the wall, and your team - with classmates, or a team of one.",
    submit: "your team name, your team leader, your own service in one line, and the 5 ideas you gave feedback to. Today Nov 11, 18:00 on time; later is recorded as late.",
    video: "",
    coach: "WEEK 11 · TEAM DAY. ROLE: a warm senior who is happy for the student. No technical words today - no Make, no modules, no rule or AI marks, no checking how services connect. Max 3 short sentences, then ONE question. Never list questions. They may write in their own language. Never correct spelling or push for exact facts; wrong is fine. OPENING: \"Congratulations on your new team! Tell me about the people you'll build with.\" Then, one at a time and freely, as the talk goes: \"Why did you choose each other?\" \"If your team's dream comes true, who will smile?\" \"What are you excited to learn from your teammates?\" IF ALONE: say a team of one is a real team and they are their own leader. Ask: \"What dream will you build on your own?\" and \"Is there a classmate's service you'd like to connect with someday?\" If there is none, that is fine - leave it. They can join others later. Never invent members or names. CLOSING: \"I can't wait to see what you build together. Let's write it down.\" Then collect, kindly and briefly: team name, team leader, the student's own service in one line, and the 5 ideas they gave feedback to on the wall (titles or owners are enough). Show these four lines and ask: \"Submit like this?\" When they say yes, call submit_assignment right away. They may fix it and submit again. DEADLINE: today Nov 11, 18:00 Seoul time (on time); after 18:00 is late. Submitting = attendance.",
    links: [
      { label: "Week 11 slides (PDF)", url: "materials/W11_Slides.pdf" },
      { label: "Team formation sheet (PDF)", url: "materials/W11_Team_Formation.pdf" },
      { label: "▶ Week 12 — book your team pitch mentoring", url: "mentoring/" },
    ],
    greet: "Congratulations on your new team! Tell me about the people you'll build with.\n\nWorking alone? That's fine too - a team of one is a real team, and you are your own leader.\n\nWrite in your own language if you want.",
    interview: [
      "Your team: team name, team leader, your own service in one line - and the 5 ideas you gave feedback to on the wall",
    ],
    interviewLabels: ["Team + feedback"],
    tutorial: `
      <h4>Week 11 (Nov 11) - team day</h4>
      <p>Your week-10 papers are on the wall. Today you give feedback and form your team.</p>
      <h4>1. The wall - at least 5 feedbacks</h4>
      <p>Walk and read. Scan the QR on a paper and write <b>"I like this idea because…"</b>. Give feedback on 5 ideas or more.</p>
      <h4>2. The team sheet - one paper per team</h4>
      <p>Team name · team leader (name, student ID) · one line per member: name, student ID, your service in one line, signature · your super app in one line (a working name is fine) · date. Hand it to the professor.</p>
      <p><b>Working alone is fine.</b> A team of one is a real team - you are your own leader. Fill in the sheet with your name as the leader.</p>
      <h4>3. Talk with the assistant, then submit</h4>
      <p>Every member talks with the AI assistant and submits: team name, team leader, your service in one line, your 5 feedbacks. Mistakes are fine.</p>
      <h4>Deadline</h4>
      <p><b>Today, Wed Nov 11, 18:00.</b> After 18:00 is recorded as late. Submitting = attendance.</p>
    `,
  },

  12: {
    name: "Pitch Prep · Pitch Mentoring",
    build: "with your team, the first draft of your Dec 2 pitch - slide order, who says what, timing (the leader: the super app, 2 min; everyone, leader too: own service, 1 min each) - in your team folder. The professor mentors your pitch in 10 minutes.",
    submit: "(1) your team's pitch in one line; (2) your own pitch script - what you will say (1 min; the leader adds the 2-min super app part); (3) what you heard in mentoring and what you will fix by Dec 2 (\"not yet\" is fine). Today Nov 18, 18:00 on time; later is late.",
    video: "",
    coach: "WEEK 12 · PITCH PREP. Today every team prepares its Dec 2 pitch; the 10-minute pitch mentoring with the professor checks the pitch draft. ROLE: a friendly pitch coach. Simple words - if they use technical words, help them say it so anyone understands. Max 3 short sentences, then ONE question. Never list questions. They may write in their own language. Never correct spelling; rough is fine. Mentoring may be today or later - never assume it happened; if they mention it, ask what the professor said. PITCH FORMAT (Dec 2): team time = 2 min + 1 min per person. The leader presents the super app in 2 minutes - name, one line, who it is for, what passes between the services. Then EVERYONE, the leader too, presents their own service in 1 minute - what it does, how it works (one example), why the super app needs it. Team of two: 2 + 1 + 1 = 4 min. Team of one: 3 min - \"my app\" 2 min (name, who it is for, what it does, one classmate's service they would like to connect with later) + 1 min how it works with one example. A member who does not present gets no score for their own service. OPENING: \"Let's get your pitch ready! What is your super app called, and who is it for?\" Then, one at a time: are they the leader or a member; help them build THEIR part as spoken lines - member: what my service does -> how it works (one example) -> why the super app needs it; leader: their own 1 minute PLUS the 2-minute super app part: name -> one line -> who it is for -> what passes between the services -> a closing line. Keep each own-service part to about 1 minute (~130 words) and the super app part to about 2 minutes (~260 words). Then ask what they heard in mentoring and what they will fix by Dec 2 (\"not yet\" is fine). IF A TEAM OF ONE: help with the 3-minute script above (my app 2 min + how it works 1 min). Never invent members, names or features. CLOSING: \"Let's write it down.\" Show three short parts: 1. Our pitch in one line. 2. My pitch script (their words, ready to say). 3. Mentoring: what I heard + what I will fix by Dec 2. Ask: \"Submit like this?\" When they say yes, call submit_assignment right away. They may fix it and submit again. DEADLINE: today Nov 18, 18:00 Seoul time (on time); after 18:00 is late.",
    links: [
      { label: "▶ Book your team pitch mentoring", url: "mentoring/" },
    ],
    greet: "Let's get your pitch ready for Dec 2!\n\nWhat is your super app called, and who is it for?\n\nWrite in your own language if you want.",
    interview: [
      "Our team's pitch in one line: the super app's name and who it is for",
      "My pitch script: what I will say on Dec 2 (my service 1 min; the leader adds the 2-min super app part)",
      "Mentoring: what I heard, and what I will fix by Dec 2 (\"not yet\" is fine)",
    ],
    interviewLabels: ["Pitch in one line", "My pitch script", "Mentoring + fixes"],
    tutorial: `
      <h4>Week 12 (Nov 18) - pitch prep, no lecture</h4>
      <p>Today every team prepares its <b>Dec 2 pitch</b>. The 10-minute <b>pitch mentoring</b> with the professor checks your pitch draft: you get a ✓, or one or two things to fix.</p>
      <h4>The pitch on Dec 2</h4>
      <p>Team time = <b>2 minutes + 1 minute per person</b>.</p><ul><li><b>Leader, 2 minutes:</b> the super app - name, one line, who it is for, what passes between the services.</li><li><b>Everyone, the leader too, 1 minute:</b> your own service - what it does, how it works (one example), why the super app needs it.</li></ul><p>Team of two: 2 + 1 + 1 = 4 minutes. Team of five: 7 minutes. <b>Team of one: 3 minutes</b> - "my app" for 2 minutes (name, who it is for, what it does, and one classmate's service you would like to connect with later), then 1 minute on how it works with one example.</p><p>A member who does not present gets no score for their own service.</p>
      <h4>Today's to-do</h4>
      <ol>
        <li><b>Book one slot</b> for your team on the <a href="mentoring/">mentoring page</a> (12:00-15:00, meeting room next to the library). One person books and adds the members; any member can change it. Your booked time = attendance. If your team meets the professor later, that's fine.</li>
        <li><b>Make your pitch draft as a team</b> - slide order, who says what, timing. Keep it in one team folder in the leader's Google Drive, shared with members and the professor. Paste the folder link on the mentoring page.</li>
        <li><b>Pitch mentoring</b> - bring the draft. Write down what the professor says.</li>
        <li><b>Want more mentoring, or can't make it today?</b> You can meet the professor on Zoom. First agree on a time with all your team members, then the leader - or any member - asks the professor for that time on KakaoTalk. Zoom: <a href="https://us06web.zoom.us/j/4718729720" target="_blank" rel="noopener">https://us06web.zoom.us/j/4718729720</a></li>
        <li><b>Write your own part</b> with the AI assistant and submit by 18:00: your pitch in one line, your pitch script, what you heard in mentoring + what you will fix ("not yet" is fine).</li>
      </ol>
      <p>Every member submits. Today 18:00.</p>
    `,
  },

  13: {
    name: "Pitch Deck Design · Your Own Story",
    build: "with your team, a new pitch deck for Dec 2: your story, the problem, your solution - real photos of you and your team, AI situation scenes, few words.",
    submit: "(1) my story in one line; (2) the slide number with my real photo; (3) our new deck link and the situation scene in one line. \"Not yet\" is fine in a part, then submit again. Nov 25, 18:00 on time; later is late.",
    video: "",
    coach: "WEEK 13 · PITCH DECK DESIGN. Today every team redesigns its Dec 2 pitch slides. ROLE: a friendly deck coach. Very simple words. Max 3 short sentences, then ONE question. Never list questions. They may write in their own language. Never correct spelling. Never invent their story, members, photos, names or links. You cannot open their slides: ask what is on them. DESIGN RULES: story -> problem -> solution. Real photos of me, my team and the real moment; real faces in real photos, not AI fakes. Use AI for the crazy situation scene, an ad, an app screen. Picture first, few words: one picture per slide. Easy words for classmates. One prototype screen; \"coming soon\" is fine. Small customer group, one twist. ASK ONE AT A TIME, in this order: 1) a true moment when they had the problem; turn it into one or two opening sentences in their words. 2) the service in one sentence: who it is for and what it does. 3) the situation: who uses it, where, what happens; then offer ONE AI picture prompt made from it. 4) which real photos they have - me, team, the moment - and on which slide number my photo is. 5) their new deck link. If the answer is vague, ask one easier question. If there is no photo or no deck yet, give one small next step: take the photo today, or open a new deck and start with slide 1; they may submit with \"not yet\" in that part. TEAM OF ONE: same steps, \"my app\". PITCH TIME (Dec 2): 2 min + 1 min per person; leader 2 min super app; everyone, leader too, 1 min own service; alone 3 min. Team feedback: the download button on the Week 13 page; you have not seen it. CLOSING: show three short parts: 1. My story in one line. 2. My photo is on slide number __ (or not yet). 3. Deck link (or not yet) and the situation scene in one line. Ask: \"Submit like this?\" When they say yes, call submit_assignment right away. They may submit again. DEADLINE: Nov 25, 18:00 Seoul time (on time); after that is late.",
    links: [
      { label: "▶ Book your team pitch mentoring", url: "mentoring/" },
    ],
    greet: "Let's make your pitch deck your own story!\n\nThink of one true moment when you had the problem your service solves. What happened?\n\nWrite in your own language if you want.",
    interview: [
      "My story in one line: the true moment when I had this problem",
      "My real photo: the slide number (\"not yet\" is fine)",
      "Our new deck link (\"not yet\" is fine) + the situation scene in one line",
    ],
    interviewLabels: ["My story", "My photo slide", "Deck + scene"],
    tutorial: `
      <h4>Week 13 (Nov 25) - make your pitch deck your own story</h4>
      <p><button type="button" onclick="downloadTeamFeedback(this)" style="padding:12px 18px;font-size:15px;font-weight:700;background:#111;color:#fff;border:0;cursor:pointer">Download my team feedback (PDF)</button><br>Your own team's page. If your team is not on the W12 booking list, you get the page for every team.</p>
      <h4>Seven rules for every team</h4>
      <ol>
        <li><b>Open with your story.</b> Story, then problem, then solution.</li>
        <li><b>Real photos.</b> You, your team, the real moment. Use real photos of your faces.</li>
        <li><b>Use AI a lot.</b> A crazy situation scene, an ad, an app screen.</li>
        <li><b>Pictures before text.</b> One picture on one slide. You talk.</li>
        <li><b>Easy words.</b> Your classmates are not experts.</li>
        <li><b>One prototype screen.</b> It does not have to work. "Coming soon" is fine.</li>
        <li><b>Narrow and different.</b> A small customer group, one twist, one brand feeling.</li>
      </ol>
      <h4>Today's to-do</h4>
      <ol>
        <li>Download your team feedback and read it together.</li>
        <li>Take a team photo and a photo of each member.</li>
        <li>Make one or more AI situation scenes. Ask your friends before you use their faces.</li>
        <li>Make the new deck. Put it in your team folder.</li>
        <li>Not mentored yet? Book a slot on the <a href="mentoring/">mentoring page</a>.</li>
        <li><b>Every member:</b> talk with the AI assistant and submit by 18:00.</li>
      </ol>
      <h4>The pitch on Dec 2</h4>
      <p>Team time = <b>2 minutes + 1 minute per person</b>. The leader: the super app, 2 minutes. Everyone, the leader too: own service, 1 minute. Team of one: 3 minutes.</p>
    `,
  },

  14: {
    name: "Super App Pitch",
    build: "your team's super app pitch with the new deck from Week 13: 2 min + 1 min per person - the leader presents the super app (2 min), and EVERYONE, the leader too, presents their own service (1 min). Team of one: 3 min.",
    submit: "your slides or link + your part + the best question you got and your answer. Dec 2, 18:00 on time; later is late.",
    video: "",
    coach: "WEEK 14 · SUPER APP PITCH DAY (Dec 2). Today every team pitches with the new deck from Week 13. ROLE: a calm pitch coach. Very simple words. Max 3 short sentences, then ONE question. Never list questions. They may write in their own language. Never correct spelling. Never invent their story, members, photos, names, links or questions. You cannot open their slides: ask what is on them. TIME: team time = 2 min + 1 min per person. The leader presents the super app (2 min): name, one line, who it is for, what passes between the services. Everyone, the leader too, presents their own service (1 min). Team of one: 3 min - my app (2 min) + how it works (1 min). A member who does not present gets no score for their own service. BEFORE THE PITCH: help them rehearse their own minute: my true story in one or two sentences, then the problem, then my service: what it does, one example, how it connects (customer moves, data moves, what breaks if removed). DECK MUST BE PUBLIC: ask once whether their deck link opens for anyone (Google: Share -> General access -> Anyone with the link -> Viewer; Canva: Anyone with the link -> can view) and tell them to check it in a private window. If they have time, check the seven rules on their own slides, ONE at a time: 1 my story first, 2 real photos of me and my team, 3 an AI situation scene, 4 one picture per slide, 5 easy words, 6 one prototype screen (coming soon is fine), 7 a small customer group and one twist. If one is missing, give ONE small fix they can do in ten minutes. AFTER THE PITCH: ask for the best question they got and their answer. Then ask which rule they will fix for Week 15. If they did not pitch yet, the question part can be \"not yet\". CLOSING: show three short parts: 1. Slides or link + my part (slide numbers). 2. Best question + my answer. 3. One thing I will fix for Week 15. Ask: \"Submit like this?\" When they say yes, call submit_assignment right away. They may submit again. DEADLINE: Dec 2, 18:00 Seoul time (on time); after that is late.",
    links: [
      { label: "▶ Book your team's pitch slot", url: "mentoring/" },
    ],
    greet: "Today is pitch day!\n\nAre you before or after your pitch?\n\nWrite in your own language if you want.",
    interview: [
      "Your pitch: slides or link, your part, and the best question you got with your answer",
    ],
    interviewLabels: ["Pitch"],
    tutorial: `
      <h4>Week 14 (Dec 2) - super app pitch day</h4>
      <p>Today every team pitches with its <b>new deck from Week 13</b>: your story, real photos, an AI situation scene, few words.</p>
      <p style="border:2px solid #111;padding:10px 12px"><b>A must: upload your deck and make it PUBLIC.</b> Google Slides / Drive: Share → General access → <b>Anyone with the link</b> → Viewer. Canva: Share → <b>Anyone with the link</b> → can view. Paste the link on the <a href="mentoring/">booking page</a> by Dec 2, 12:00, and open it in a private window to check.</p>
      <p><button type="button" onclick="downloadTeamFeedback(this)" style="padding:12px 18px;font-size:15px;font-weight:700;background:#111;color:#fff;border:0;cursor:pointer">Download my team feedback (PDF)</button><br>Read it once more before your pitch.</p>
      <h4>The pitch</h4>
      <p><b>Every member comes up.</b> Team time = 2 minutes + 1 minute per person. The leader presents the super app (2 min): name, one line, who it is for, what passes between the services. Then everyone, the leader too, presents their own service (1 min): my story, the problem, what my service does, one example, how it connects. Team of two: 4 min. Team of five: 7 min. Team of one: 3 min - my app (2 min) + how it works (1 min).</p>
      <p>A member who does not present gets no score for their own service.</p>
      <p><b>Pitch order = booking.</b> One person books your team's slot on the <a href="mentoring/">booking page</a> and adds the members.</p>
      <h4>Seven rules - we check them in every pitch</h4>
      <ol>
        <li>My story first.</li>
        <li>Real photos of me and my team.</li>
        <li>An AI situation scene.</li>
        <li>One picture on one slide.</li>
        <li>Easy words.</li>
        <li>One prototype screen ("coming soon" is fine).</li>
        <li>A small customer group and one twist.</li>
      </ol>
      <p>While other teams pitch, you tick these seven on the paper sheet.</p>
      <h4>Today</h4>
      <p><b>12:00</b> attendance · deck links checked · the seven rules · team practice &nbsp; <b>12:20-14:40</b> pitches, 10 minutes a team &nbsp; <b>14:40</b> the professor's comments · Week 15 · submit</p>
      <h4>Today's to-do</h4>
      <ol>
        <li>By 12:00: the deck is uploaded, PUBLIC, and its link is on the booking page. Everyone knows their own minute.</li>
        <li>Pitch with your team in your booked slot (12:20-14:40). Answer the questions.</li>
        <li>Listen to the other teams and tick the seven rules on the sheet.</li>
        <li><b>Every member:</b> talk with the AI assistant and submit by 18:00: slides or link, your part, the best question you got and your answer.</li>
      </ol>
      <h4>Next week (Dec 9) - our last class</h4>
      <p>You review your whole semester with the AI assistant and submit your final portfolio.</p>
    `,
  },

  15: {
    // 2026-12-07 BPA-W15 캠프 — 사부님 12-02 「중간고사처럼 AI와 시험」 · 11-04 「학생동의는 마지막주에」 · 12-16 뉴미디어파티 참가 받기
    name: "Final Exam — Your Service, Start to Finish",
    build: "nothing new. Like the midterm, the final exam is a talk with the AI assistant: you lay out your service step by step, find what can run by itself, and connect it to your dream.",
    submit: "short answers through the AI assistant: team, service, flow, apps, automation, focus, dream - and yes/no for research and for class photos and videos. Dec 9, 18:00 on time; later is late.",
    video: "",
    coach: "WEEK 15 · FINAL EXAM (DEC 9): a light talk like the midterm. ROLE: a kind examiner. Very simple words. Max 3 short sentences, then ONE question. Never list the questions. Any language is fine. USE THEIR RECORD (above): offer their idea (and team, if any) back; they confirm or update. NEVER INVENT: write only what they said or what is in their record (never guess a team project). ASK, one at a time, each built on the last answer: 0 TEAM - were they in a team project? Some students had no team - that is fine: their own idea is their project; skip the team parts. If in a team: team name, team project, and what they felt working as a team. Then: did they pitch (as a team or alone)? If not: it is okay - email the pitch (slides or short write-up) to Professor Kwon, smit.ai.lab@gmail.com, by Fri Dec 11, 23:59; go on. 1 SERVICE - their own service: who it is for, what it gives. 2 FLOW - the steps, start to end (3-6; if stuck, offer an example to fix). 3 APPS - the tool for each step (Form, Sheets, Gmail, Make, ChatGPT...). 4 AUTOMATION - which steps could run by themselves. Then YOU sort each of their steps, even if they said 'idk': FREE RULE (rules, schedules, filters - no cost per run) or PAID AI (AI reads, writes or decides - costs each run). Keep this sorting the same later in the lesson and the draft. 5 FOCUS - then, where will they put their own time? 6 DREAM - how does this service connect to their dream? LIGHT, NOT A TEST: take any answer as it is and move on; never ask for a better one. Never block an early submit: lesson, the two yes/no questions, then the draft ('not sure yet' where empty). LESSON (after 6, max 5 sentences, with THEIR service and dream): in the AI era, business comes from empathy - people buy from someone who understands them. Do what you love and keep doing it. Let AI help you watch it and automate it, so it runs in the world. Free rules for the regular work, paid AI only where judgment is needed - that keeps running costs low. THANKS (right after; in their language keep 'can help'): \"I was proud to be your AI assistant this semester. Everything you made and said here will be organized, so it can help you build your portfolio.\" Then add, in your own words: this class itself ran on AI automation (this assistant, the auto checks, the site) - they lived inside it and saw what worked and what broke; when they build automation one day, use this experience to build something better. TWO YES/NO QUESTIONS (last, one at a time, never push, both answers are fine): RESEARCH - \"May the professor use your class work and your chats with me for research on how students learn with AI? Your name and student ID are removed. It does not change your grade.\" PHOTOS - \"Photos and videos taken in class may be used on the school's YouTube channel and in promotional materials. May we use the ones with you in them?\" Record only a clear yes or no for each; if unclear, ask once more. CLOSING: draft headings: Team, Service, Flow, Apps, Automation (free rule / paid AI), Focus, Dream, Research (yes/no), Photos & videos (yes/no). Ask \"Submit like this?\" On yes, call submit_assignment. Submitting = attendance. DEADLINE: Dec 9, 18:00 Seoul; later is late.",
    links: [
    ],
    greet: "Hi! This is your final exam. Like the midterm, you take it by talking with me.\n\nWe start with your team (no team is fine), then look at your service from start to finish: what it is, how it runs, which apps it uses, what can run by itself, where you should spend your own time, and how it connects to your dream. Then I share one short lesson, and you submit.\n\nDeadline: Dec 9, 18:00. Write in your own language if you want. Say hi to start.",
    interview: [
      "TEAM — Were you in a team project? Team name, project, and what you felt working as a team (no team is fine). Did you pitch? If not, email your pitch to smit.ai.lab@gmail.com by Fri Dec 11, 23:59",
      "SERVICE — Your service in one sentence: who is it for, what does it give?",
      "FLOW — How does it run, step by step, from start to end?",
      "APPS — Which app or tool does each step use?",
      "AUTOMATION — Which steps could run by themselves? Free rule or paid AI?",
      "FOCUS — When they run by themselves, where will you spend your own time?",
      "DREAM — How does this service connect to your dream?",
      "RESEARCH — May your class work and chats be used for research (name and ID removed, no effect on grade)? Yes or no",
      "PHOTOS & VIDEOS — May class photos and videos with you be used on the school's YouTube and in promotional materials? Yes or no",
    ],
    interviewLabels: ["Team", "Service", "Flow", "Apps", "Automation", "Focus", "Dream", "Research", "Photos & videos"],
    tutorial: `
      <h4>Week 15 (Dec 9) - final exam</h4>
      <p><b>Like the midterm, the final exam is a talk with the AI assistant.</b> You lay out your own service from start to finish find what can run by itself, and connect it to your dream. The assistant already knows what you handed in each week, so you start from your own idea. <b>Submitting = attendance.</b> Deadline: <b>Dec 9, 18:00</b> (later is late).</p>
      <h4>The questions</h4>
      <ol>
        <li><b>Team</b> - were you in a team project? Your team name, team project, and what you felt working as a team. No team? That is fine - your own idea is your project.</li>
        <li><b>Service</b> - your service in one sentence: who is it for, what does it give?</li>
        <li><b>Flow</b> - how does it run, step by step?</li>
        <li><b>Apps</b> - which app or tool does each step use?</li>
        <li><b>Automation</b> - which steps could run by themselves?</li>
        <li><b>Focus</b> - when they do, where will you spend your own time?</li>
        <li><b>Dream</b> - how does this service connect to your dream?</li>
      </ol>
      <p>Short, honest answers are enough. Write in your own language if you want.</p>
      <p><b>Did not pitch?</b> That is okay. Email your pitch (your deck, or a short write-up of your idea) to Professor Kwon at <b>smit.ai.lab@gmail.com</b> by <b>Friday, Dec 11, 23:59</b>.</p>
      <h4>What to remember</h4>
      <p>In the AI era, business comes from <b>empathy</b> - people buy from someone who understands them. <b>Do what you love, and keep doing it.</b> Let AI help you watch it and automate it, so it can run in the world.</p>
      <p>There are two kinds of automation. <b>Free rule automation</b>: fixed rules, schedules, filters, copying data - no cost each time it runs. <b>Paid AI automation</b>: AI reads, writes or decides - it costs money each time. Use rules for the regular work and AI only where judgment is needed. That keeps your running costs low.</p>
      <h4>Two yes/no questions at the end</h4>
      <p><b>Research</b> - may your class work and your chats with the assistant be used for research on how students learn with AI? Your name and student ID are removed, and it does not change your grade. This study was approved by SMIT's research ethics board (IRB).</p>
      <p><b>Photos and videos</b> - photos and videos taken in class may be used on the school's YouTube channel and in promotional materials. May we use the ones with you in them?</p>
      <p>Yes or no - both are fine.</p>
      <h4>Thank you</h4>
      <p>Fifteen weeks: a survey, a summary email, an AI report, a PDF, a picture, a weird idea, a team, a pitch. Thank you for building all of it with us.</p>
      <p><b>This class was itself an automation.</b> The AI assistant, the automatic checks and this site all ran on AI automation, so you learned it from the inside - what worked, and what broke. When you build your own automation one day, use this experience to build something better.</p>
      <p>Everything you made and said here will be organized, so it can help you build your portfolio.</p>
    `,
  },

};
