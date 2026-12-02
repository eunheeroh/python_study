/* 한국어 ↔ English 전환
 * - 교재 내용(개념·문제·해설·코드)은 data/en/chN.js 영어판으로 통째로 바꾼다 (app.js에서 처리)
 * - 화면의 메뉴·버튼·안내 문구는 이 파일의 사전으로 번역한다.
 *   화면에 나타나는 글자를 자동으로 찾아 바꾸므로, 앱 코드 곳곳을 고치지 않아도 된다.
 * - 코드 에디터, 실행 결과, 코드 예시, 학생이 입력한 내용은 번역하지 않는다.
 */
(function () {
  const KEY = "pystart_lang";
  let lang = "ko";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "ko"; } catch {}

  /* ---------- 숫자가 들어가는 문장 (먼저 적용) ---------- */
  const RULES = [
    [/^(.+)님, 반가워요!/, "Welcome, $1!"],
    [/파이썬, 오늘 한 걸음씩 시작해요/, "Let's take Python one step at a time today"],
    [/출제 가능 (\d+)문제 → (\d+)문제 출제/, "$1 available → $2 questions"],
    [/(\d+)문제 중 (\d+)문제 답함/, "$2 of $1 answered"],
    [/(\d+) \/ (\d+) 답함/, "$1 / $2 answered"],
    [/틀렸던 문제만 \((\d+)개\)/, "Only questions I got wrong ($1)"],
    [/좋아요! (\d+)개 섹션 중 /, "Nice! Out of $1 sections, you've finished "],
    [/^(\d+)개$/, "$1"],
    [/^개념 (\d+)$/, "Concepts $1"], [/^객관식 (\d+)$/, "Multiple choice $1"], [/^출력예측 (\d+)$/, "Output $1"], [/^코딩 (\d+)$/, "Coding $1"],
    [/(\d+)개 장/, "$1 chapters"],
    [/연속 학습 (\d+)일/, "$1-day streak"],
    [/학습한 날 (\d+)일/, "$1 study days"],
    [/(\d+)일 연속으로 학습했어요/, "Studied $1 days in a row"],
    [/(\d+)일 연속/, "$1-day streak"],
    [/외 (\d+)개/, "+$1 more"],
    [/\((\d+)점\)/, "($1 pts)"],
    [/시도 (\d+)회/, "$1 attempts"],
    [/채점하기 \(테스트 (\d+)개\)/, "Grade it ($1 tests)"],
    [/(\d+)\/(\d+)개 통과/, "$1/$2 passed"],
    [/^테스트 (\d+)$/, "Test $1"],
    [/테스트 (\d+)/, "Test $1"],
    [/예시 (\d+) · 입력/, "Example $1 · Input"],
    [/예시 (\d+) · 출력/, "Example $1 · Output"],
    [/^문제 (\d+)$/, "Problem $1"],
    [/객관식 (\d+)번/, "Multiple choice #$1"],
    [/출력예측 (\d+)번/, "Output prediction #$1"],
    [/(\d+)번 문제의 실행 결과 답안/, "Answer for question $1 (program output)"],
    [/오답입니다\. 정답은 (\d+)번입니다\./, "Not quite. The correct answer is #$1."],
    [/미응답 · 정답은 (\d+)번/, "No answer · Correct answer: #$1"],
    [/오답 · 정답은 (\d+)번/, "Wrong · Correct answer: #$1"],
    [/정답: (\d+)번/, "Answer: #$1"],
    [/(\d+)번 /, "#$1 "],
    [/(\d+)번째 줄부터 달라요\. 기대: /, "Line $1 differs. Expected: "],
    [/ \/ 내 출력: /, " / Yours: "],
    [/(\d+)번째 줄의 형식은 맞는데 숫자가 달라요\. 계산식이나 소수점 자릿수\(%\.2f 등\)를 확인하세요\./, "Line $1 has the right format but a different number. Check your calculation or the number of decimal places (e.g. %.2f)."],
    [/출력 줄 수가 달라요\. 기대 출력은 (\d+)줄인데 내 출력은 (\d+)줄이에요\./, "The number of lines differs: expected $1, yours $2."],
    [/(\d+)번째 줄에서 (\w+) 오류가 났어요\./, "Line $1 raised a $2."],
    [/(\w+) 오류가 났어요\./, "A $1 occurred."],
    [/(\d+)번째 줄 · /, "Line $1 · "],
    [/실행 시간이 (\d+)초를 넘어 중단했습니다\./, "Stopped: the program ran longer than $1 seconds."],
    [/(\d+)장 전체/, "All of Ch.$1"],
    [/^(\d+)장$/, "Ch.$1"],
    [/(\d+)장 /, "Ch.$1 "],
    [/(\d+)장/g, "Ch.$1"],
    [/(\d+)문제/g, "$1 questions"],
    [/오전 /, "AM "], [/오후 /, "PM "]
  ];

  /* ---------- 문구 사전 (긴 것부터 바꾼다) ---------- */
  const DICT = {
    // 공통 · 메뉴
    "컴퓨팅적사고와 코딩기초 · 교양필수": "Computational Thinking & Coding Basics · Required General Education",
    "컴퓨팅적사고와 코딩기초 문제은행": "Computational Thinking & Coding Basics — Question Bank",
    "컴퓨팅적사고와 코딩기초": "Computational Thinking & Coding Basics",
    "무단 복제 및 배포를 금지합니다.": "Unauthorized copying or distribution is prohibited.",
    "홈": "Home", "자유 실습장": "Playground", "오답 노트": "Mistake Notes", "학습 리포트": "Progress Report", "문제은행": "Question Bank",
    "목차": "Contents", "메뉴 열기": "Open menu",
    // 홈
    "교재로 배우고, 바로 실행하고,": "Learn from the textbook, run code instantly,",
    "문제로 확인하는 파이썬": "and check yourself with practice — Python",
    "설치 없이 브라우저에서 바로 파이썬 코드를 실행할 수 있어요. 각 장의 개념을 읽고 예제를 돌려 본 뒤, 연습문제와 코딩 실습으로 실력을 확인하세요.": "Run Python right in your browser — no installation needed. Read each chapter's concepts, run the examples, then test yourself with exercises and coding practice.",
    "첫 장부터 시작하기": "Start from Chapter 1", "이어서 학습하기 · ": "Continue · ", "자유 실습장 열기": "Open Playground",
    "전체 진도": "Overall progress", "객관식 정답": "Multiple choice correct", "코딩 문제 통과": "Coding problems passed", "연속 학습": "Day streak",
    "오늘의 추천 학습": "Recommended next step", "바로 시작하기 →": "Start now →", "모의고사 보러 가기 →": "Take a mock exam →",
    "모든 학습을 끝냈어요! 정말 대단해요.": "You've finished everything! Amazing work.", "문제은행 모의고사로 실력을 점검해 보세요.": "Check your skills with a mock exam in the Question Bank.",
    "학습 방법": "How to study", "각 장은 4단계로 구성되어 있어요": "Each chapter has 4 steps",
    "교재 핵심 내용을 읽고 예제 코드를 직접 실행·수정해 봅니다.": "Read the key ideas and run or modify the example code yourself.",
    "교재 연습문제와 추가 문제를 풀고 즉시 해설을 확인합니다.": "Solve textbook and extra questions with instant explanations.",
    "코드를 눈으로 읽고 실행 결과를 직접 써 봅니다.": "Read code and write down what it will print.",
    "직접 프로그램을 작성하고 자동 채점으로 확인합니다.": "Write your own programs and get them graded automatically.",
    "1. 개념 학습": "1. Concepts", "2. 객관식 문제": "2. Multiple Choice", "3. 출력 예측": "3. Output Prediction", "4. 코딩 실습": "4. Coding Practice",
    "챕터 목록": "Chapters", "학습하기 →": "Study →",
    "나의 첫 파이썬 프로그램": "My first Python program", "이름을 입력하세요: ": "Enter your name: ", "이름: 파이썬": "Name: Python", "안녕, 파이썬!": "Hi, Python!",
    // 카테고리
    "개발 환경": "Setup", "기초 문법": "Basics", "제어 구조": "Control Flow", "자료 구조": "Data Structures", "함수": "Functions",
    // 장 화면
    "📖 개념 학습": "📖 Concepts", "✅ 객관식": "✅ Multiple Choice", "🔍 출력 예측": "🔍 Output Prediction", "💻 코딩 실습": "💻 Coding",
    "이 장 진도": "Chapter progress", "학습 목표": "Learning goals", "핵심 키워드": "Key terms", "핵심 정리": "Key takeaways", "이 장의 섹션": "Sections in this chapter",
    "이 내용을 이해했어요": "I understand this", "학습 완료됨 (취소)": "Completed (undo)", "완료": "Done",
    "객관식 문제 풀러 가기 →": "Go to multiple choice →", "다음 장으로 →": "Next chapter →", "출력 예측 문제로 →": "Go to output prediction →", "코딩 실습으로 →": "Go to coding practice →",
    "이번 장에서는 ": "In this chapter: ",
    "예제는 ▶ 실행으로 직접 돌려 보고, 값을 바꿔 다시 실행해 보세요. 다 읽은 섹션은 아래 ": "Run each example with ▶ Run, then change a value and run it again. When you finish a section, click ",
    "'이해했어요'": "'I understand this'", "를 눌러 체크해요.": " below to check it off.",
    "를 끝냈어요. 다음은 ": ". Next up: ", " 차례예요.": ".",
    "개념 학습 완료! ": "Concepts complete! ",
    "이제 문제로 확인해 볼까요? 바로 풀어야 오래 기억에 남아요.": "Ready to check yourself with questions? Practicing right away helps you remember.",
    "다음 장으로 넘어가 볼까요?": "Shall we move on to the next chapter?",
    "🔊 이 장 개념 전체 듣기": "🔊 Listen to the whole chapter", "설명을 소리로 들으며 따라 읽어 보세요. 코드는 읽지 않아요.": "Listen to the explanations and read along. Code is not read aloud.",
    "듣기": "Listen", "설명 듣기": "listen", "설명 듣기 재생기": "Audio player", "이전 문단": "Previous paragraph", "다음 문단": "Next paragraph", "읽기 속도": "Reading speed", "듣기 종료": "Stop listening", "일시정지": "Pause", "계속 듣기": "Resume",
    "TIP": "TIP", "주의": "Note",
    // 코드 박스
    "되돌리기": "Reset", "원래 코드로": "Back to original", "▶ 실행": "▶ Run", "⏳ 실행 중": "⏳ Running", "실행 중...": "Running...",
    "⌨ 입력값 (input()에 한 줄씩 차례로 들어갑니다)": "⌨ Input (each line is fed to input() in order)", "입력값 (한 줄에 하나씩)": "Input (one per line)",
    "▶ 실행 버튼(또는 Ctrl+Enter)을 눌러 결과를 확인하세요.": "▶ Click Run (or press Ctrl+Enter) to see the result.",
    "파이썬을 준비하는 중입니다... (처음 한 번만 10초 정도 걸려요)": "Getting Python ready... (takes about 10 seconds the first time only)",
    "(출력 없음)": "(no output)", "원래 코드로 되돌렸습니다.": "Restored the original code.", "📘 교재 실행 결과": "📘 Textbook output", "🖥 실행 화면": "🖥 Output",
    "Python · 읽기 전용 예시 (IDLE에서 실습하세요)": "Python · Read-only example (try it in IDLE)", "코드 입력": "Code editor", "내 코드": "my code",
    "... (출력이 너무 많아 생략합니다)": "... (output too long; truncated)",
    // 오류 도움말
    "문법 오류입니다. 콜론(:) 빠짐, 괄호·따옴표 짝, 오타를 확인하세요.": "Syntax error. Check for a missing colon (:), unmatched brackets or quotes, and typos.",
    "들여쓰기 오류입니다. if/for/while/def 다음 줄은 같은 칸(보통 4칸)만큼 들여써야 합니다.": "Indentation error. Lines after if/for/while/def must be indented by the same amount (usually 4 spaces).",
    "탭과 스페이스가 섞여 있습니다. 들여쓰기는 스페이스 4칸으로 통일하세요.": "Tabs and spaces are mixed. Use 4 spaces for indentation consistently.",
    "정의되지 않은 이름을 사용했습니다. 변수/함수 이름 오타, 또는 값을 넣기 전에 사용했는지 확인하세요.": "You used a name that isn't defined. Check for typos in variable/function names, or using a variable before assigning it.",
    "자료형이 맞지 않습니다. 예: 문자열과 숫자를 + 할 수 없습니다. int()/str()로 변환해 보세요.": "Type mismatch. For example, you can't + a string and a number. Try converting with int() or str().",
    "값의 형태가 잘못되었습니다. 예: int(\"3.5\")나 int(\"abc\")는 변환할 수 없습니다.": "Invalid value. For example, int(\"3.5\") or int(\"abc\") can't be converted.",
    "0으로 나눌 수 없습니다.": "You can't divide by zero.",
    "인덱스 범위를 벗어났습니다. 리스트/문자열의 길이를 확인하세요 (인덱스는 0부터 시작).": "Index out of range. Check the length of the list/string (indexes start at 0).",
    "딕셔너리에 없는 키를 사용했습니다. get()을 사용하거나 키가 있는지(in) 먼저 확인하세요.": "That key isn't in the dictionary. Use get(), or check first with in.",
    "해당 자료형에 없는 기능(메서드)을 사용했습니다. 철자와 자료형을 확인하세요.": "That type doesn't have this method. Check the spelling and the data type.",
    "input()이 읽을 입력값이 부족합니다. 코드 아래 '입력값' 칸에 값을 한 줄에 하나씩 더 적어 주세요.": "input() ran out of input. Add more values, one per line, in the Input box below the code.",
    "이 모듈은 브라우저 환경에서 사용할 수 없습니다. (예: winsound, turtle 등은 IDLE에서 실습하세요)": "This module isn't available in the browser. (Practice winsound, turtle, etc. in IDLE.)",
    "무한 반복에 빠졌을 수 있습니다. while 조건이 언젠가 거짓이 되는지, break가 실행되는지 확인하세요.": "You may be stuck in an infinite loop. Make sure the while condition eventually becomes False or that break runs.",
    "인터넷 연결 후 새로고침해 주세요.": "Please connect to the internet and refresh.",
    "입력값이 부족합니다": "Not enough input",
    "파이썬 실행 환경을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.": "Couldn't load Python. Please check your internet connection.",
    "파이썬 실행 환경 오류가 발생했습니다.": "The Python runtime hit an error.",
    "파이썬을 불러오는 데 시간이 너무 오래 걸려요. 인터넷 연결을 확인한 뒤 다시 실행해 주세요.": "Loading Python is taking too long. Check your internet connection and run again.",
    // 객관식
    "정답 / 푼 문제 / 전체": "Correct / Answered / Total", "↺ 다시 풀기": "↺ Retry all", "교재 연습문제": "Textbook exercise", "추가 문제": "Extra question",
    "정답": "Correct", "오답": "Wrong", "⭕ 정답입니다!": "⭕ Correct!", "⭕ 재도전 성공!": "⭕ Got it on the retry!",
    "↺ 해설을 읽었다면, 이 문제 다시 풀기": "↺ Read the explanation? Try this question again",
    "정답이에요!": "Correct!", "아쉬워요. 해설을 꼭 읽어 보세요": "Not quite — be sure to read the explanation",
    "이 장의 객관식 기록을 지우고 다시 풀까요?": "Clear this chapter's multiple-choice record and start over?",
    // 출력 예측
    "맞힌 문제": "Solved", "실행하지 않고": "without running it", "코드를 ": "Predict the result ", " 결과를 예측해 적어 보세요. 줄 끝 공백은 무시합니다.": " and write it down. Trailing spaces are ignored.",
    "결과를 예측해 적어 보세요. 줄 끝 공백은 무시합니다.": "write down the result. Trailing spaces are ignored.",
    "실행 결과를 그대로 적으세요 (여러 줄 가능)": "Type the exact output (multiple lines OK)", "실행 결과를 그대로 적으세요": "Type the exact output",
    "제출하기": "Submit", "정답 보기": "Show answer", "▶ 직접 실행해 보기": "▶ Run it yourself", "정답 확인함": "Answer viewed", "다시 도전": "Try again",
    "❌ 결과가 다릅니다. 한 줄씩 다시 따라가 보세요!": "❌ That's not the output. Trace it again line by line!",
    "공백·줄바꿈·따옴표 유무까지 정확히 적어야 합니다.": "Spaces, line breaks and quotes must match exactly.",
    "답을 먼저 적어 주세요": "Please type your answer first",
    "정확해요! 코드를 잘 읽었어요": "Exactly right! You read the code well", "한 줄씩 변수 값을 적으며 다시 따라가 봐요": "Write down each variable's value line by line and trace again",
    "정답과 같아요! (정답을 본 뒤라 점수에는 반영되지 않아요)": "Matches the answer! (Not scored, since you viewed the answer.)",
    "입력값: ": "Input: ",
    // 코딩
    "입력": "Input", "출력": "Output", "없음": "None", "(없음)": "(none)", "통과 ✓": "Passed ✓",
    "💡 힌트": "💡 Hint", "📗 모범 답안": "📗 Model solution", "↺ 처음 코드로": "↺ Starter code", "⏳ 채점 중...": "⏳ Grading...",
    "모범 답안": "Model solution", "정답은 여러 가지일 수 있어요. 내 코드와 비교해 보세요.": "There can be many correct answers. Compare it with your code.",
    "작성한 코드를 지우고 시작 코드로 되돌릴까요?": "Erase your code and go back to the starter code?",
    "아직 한 번도 채점하지 않았어요. 스스로 먼저 도전해 보는 것을 추천해요!\n그래도 모범 답안을 볼까요?": "You haven't graded your code yet. Try it yourself first!\nShow the model solution anyway?",
    "이미 통과한 문제예요. 다른 방법으로도 풀어 보세요!": "Already passed! Try solving it a different way.",
    "모든 테스트 통과! 훌륭해요.": "All tests passed! Excellent.",
    " — 아래 ": " — check ", "파이의 진단": "Pi's diagnosis", "을 보고 기대 출력과 내 출력을 비교해 보세요.": " below and compare the expected output with yours.",
    " 막혔다면 ": " Stuck? Try opening ", "를 열어 보는 것도 좋아요.": ".",
    "기대 출력": "Expected", "내 출력": "Your output", "통과! 멋져요": "Passed! Awesome", " 통과!": " passed!",
    "※ 채점할 때는 input()의 안내 문구가 출력되지 않습니다. print()로 출력한 내용만 비교합니다.": "※ During grading, input() prompts are not printed. Only what you print() is compared.",
    "input()을 테스트 입력 줄 수보다 많이 호출했어요. 입력을 몇 번 받는지 문제의 '입력' 설명과 비교해 보세요.": "input() was called more times than there are test input lines. Compare how many inputs you read with the problem's Input description.",
    "실행이 끝나지 않았어요. 반복문의 조건이 언젠가 거짓이 되는지, break가 실행되는지 확인하세요.": "The program didn't finish. Make sure the loop condition eventually becomes False or that break runs.",
    "아무것도 출력되지 않았어요. print()로 결과를 출력했는지 확인하세요.": "Nothing was printed. Make sure you print() the result.",
    "내용은 맞는데 공백이나 줄바꿈 위치가 달라요. 쉼표(,)로 출력하면 사이에 공백이 자동으로 들어가니 f-문자열로 형식을 정확히 맞춰 보세요.": "The content is right, but spaces or line breaks differ. Printing with commas adds spaces automatically — use an f-string to match the format exactly.",
    "기대 출력 앞에 다른 줄이 더 출력됐어요. 안내 문구는 print()가 아니라 input(\"안내\") 안에 넣어야 채점에 포함되지 않아요.": "Extra lines were printed before the expected output. Put prompts inside input(\"prompt\") instead of print() so they aren't graded.",
    // 실습장
    "▶ 자유 실습장": "▶ Playground", "아무 파이썬 코드나 작성하고 실행해 보세요. 코드는 자동 저장됩니다.": "Write and run any Python code. Your code is saved automatically.",
    "⌨ 에디터 단축키": "⌨ Editor shortcuts", "실행": "Run", "들여쓰기 (4칸)": "Indent (4 spaces)", "내어쓰기": "Unindent", "뒤 Enter → 자동 들여쓰기": "then Enter → auto-indent", "에디터 밖으로 이동": "leave the editor",
    "※ 브라우저 환경이라 turtle, tkinter, winsound, 파일 저장 등은 동작하지 않습니다. 이런 예제는 IDLE에서 실습하세요.": "※ turtle, tkinter, winsound, file saving, etc. don't work in the browser. Practice those examples in IDLE.",
    "# 자유롭게 코드를 작성해 보세요!": "# Write any code you like!", "안녕하세요": "Hello",
    // 오답 노트
    "✎ 오답 노트": "✎ Mistake Notes", "틀린 문제를 모아 봤어요. 다시 풀어서 정답을 맞히면 목록에서 사라집니다.": "Here are the questions you missed. Solve them again correctly and they disappear from the list.",
    "내가 고른 답: ": "Your answer: ", " → 정답: ": " → Correct: ", "이 문제 다시 풀기": "Retry this question", "다시 도전하기 →": "Try again →", "코딩": "Coding",
    "오답이 없어요! 문제를 풀다가 틀린 문제가 생기면 여기에 모입니다.": "No mistakes! Questions you get wrong will collect here.",
    // 리포트
    "≡ 학습 리포트": "≡ Progress Report", "내 학습 현황을 확인하고, 필요하면 인쇄(PDF 저장)해 제출할 수 있어요.": "Review your progress and print (or save as PDF) to submit if needed.",
    "이름": "Name", "학번": "Student ID", "학과": "Department", "홍길동": "Jane Doe", "○○학과": "Your department", "이름 미입력": "No name entered", "출력일": "Printed",
    "🖨 인쇄 / PDF 저장": "🖨 Print / Save PDF", "인쇄 / PDF 저장": "Print / Save PDF", "장": "Chapter", "개념 학습": "Concepts", "출력 예측": "Output prediction", "코딩 통과": "Coding passed", "진도": "Progress", "합계": "Total",
    "획득한 배지": "Badges earned", "학습 기록 관리": "Manage your records",
    "학습 기록은 이 브라우저(localStorage)에만 저장됩니다. 다른 컴퓨터로 옮기려면 내보내기/가져오기를 사용하세요.": "Your records are stored only in this browser (localStorage). Use export/import to move them to another computer.",
    "⬇ 기록 내보내기 (.json)": "⬇ Export records (.json)", "⬆ 기록 가져오기": "⬆ Import records", "🗑 전체 기록 초기화": "🗑 Reset all records",
    "모든 학습 기록을 삭제할까요? 되돌릴 수 없습니다.": "Delete all your learning records? This can't be undone.",
    "기록을 가져왔어요": "Records imported", "올바른 기록 파일이 아니에요": "That isn't a valid record file", "초기화했습니다": "All records reset",
    // 배지
    "배지 획득! ": "Badge earned! ", "첫 실행": "First Run", "코드를 처음으로 실행했어요": "Ran code for the first time", "실험가": "Experimenter", "코드를 50번 실행했어요": "Ran code 50 times",
    "개념 탐험가": "Explorer", "개념 섹션 10개를 학습했어요": "Completed 10 concept sections", "정답 30": "30 Correct", "객관식 30문제를 맞혔어요": "Answered 30 multiple-choice questions correctly",
    "첫 통과": "First Pass", "코딩 문제를 처음 통과했어요": "Passed your first coding problem", "코더": "Coder", "코딩 문제 10개를 통과했어요": "Passed 10 coding problems",
    "완주": "Finisher", "문제가 있는 장 하나를 100% 끝냈어요": "Completed a chapter with exercises 100%", "시험 준비 완료": "Exam Ready", "10문제 이상 모의고사에서 90점 이상": "Scored 90%+ on a mock exam with 10+ questions",
    // 학습 완료 토스트
    "이 장의 개념을 모두 학습했어요!": "You've studied every concept in this chapter!", "학습 완료! 잘하고 있어요": "Done! You're doing great",
    // 문제은행
    "2~9장의 문제를 모아 시험처럼 풀어 보세요. 모의고사 기록은 장별 진도와 따로 저장됩니다.": "Practice questions from Chapters 2–9 like a real exam. Mock exam records are kept separately from chapter progress.",
    "객관식": "Multiple choice", "코딩 문제": "Coding problems", "틀린 문제": "Wrong answers",
    "풀던 모의고사가 있어요": "You have an unfinished mock exam", "답함 · ": "answered · ", "이어서 풀기": "Continue", "버리기": "Discard",
    "풀던 모의고사를 버릴까요?": "Discard the unfinished mock exam?", "풀던 모의고사가 있어요. 새로 시작할까요?": "You have an unfinished mock exam. Start a new one?",
    "모의고사 만들기": "Create a mock exam", "출제 범위": "Chapters", "전체 선택": "Select all", "전체 해제": "Clear all", "문제 유형": "Question types", "문제 수": "Number of questions", "전체": "All", "출제 방식": "Mode",
    "모의고사 시작": "Start mock exam", "전체 문제 보기 · 인쇄": "View all questions · Print", "모의고사 기록": "Mock exam history", "응시 일시": "Date", "범위": "Scope", "점수": "Score",
    "아직 응시 기록이 없어요.": "No mock exams taken yet.", "모의고사": "Mock exam", "제출하고 채점하기": "Submit and grade",
    "만점이에요! 시험 준비 완벽해요.": "Perfect score! You're ready for the exam.",
    "좋은 점수예요! 틀린 문제 ": "Good score! Just review the ", "만 해설로 정리하면 완벽해요.": " wrong answer(s) and you're all set.",
    "의 해설을 꼭 확인하고, 해당 장의 개념을 한 번 더 복습해 봐요.": " wrong answer(s): read the explanations and review those chapters once more.",
    "틀린 문제만 다시 풀기": "Retry wrong answers only", "새 모의고사": "New mock exam", "채점 완료: ": "Graded: ",
    "아직 ": "", "문제를 풀지 않았어요. 그래도 제출할까요?": " question(s) unanswered. Submit anyway?",
    "미응답": "No answer", "오답 · 정답": "Wrong · Correct answer", "전체 장": "All chapters", "출력예측": "Output prediction", "재시험": "Retake", "오답": "Wrong",
    "전체 문제 보기": "All questions", "장별로 모든 문제를 확인하고 인쇄할 수 있어요.": "Browse every question by chapter and print them.",
    "유형": "Type", "코딩": "Coding", "정답·해설 모두 펼치기": "Expand all answers", "← 문제은행": "← Question Bank", "정답 · 해설": "Answer · Explanation", "풀러 가기 · 자동 채점": "Solve it · Auto-graded", "통과": "Passed",
    "(정답 포함)": "(with answers)", " (정답 포함)": " (with answers)",
    // 오늘의 추천
    "개념 학습 · ": "Concepts · ", " · 객관식 문제 풀기": " · Multiple choice", " · 출력 예측 도전": " · Output prediction", "코딩 실습 · ": "Coding · ",
    // QR코드
    "📱 휴대폰으로 접속하기": "📱 Open on your phone", "QR코드를 찍으면 이 사이트가 바로 열려요": "Scan the QR code to open this site", "⛶ 크게 보기": "⛶ Enlarge", "QR코드 크게 보기": "Enlarge QR code", "사이트 접속 QR코드": "QR code for this site",
    "휴대폰 카메라로 QR코드를 찍어 접속하세요": "Scan with your phone camera to open the site", "화면을 누르거나 Esc를 누르면 닫혀요": "Click anywhere or press Esc to close",
    // 캐릭터
    "학습 도우미 파이": "Study buddy Pi",
    // 음성 안내 토스트
    "이 브라우저는 음성 읽기를 지원하지 않아요. 크롬이나 엣지를 사용해 주세요.": "This browser doesn't support read-aloud. Please use Chrome or Edge.",
    "한국어 음성이 없어 기본 음성으로 읽어요. 크롬·엣지에서 더 자연스럽게 들려요.": "No matching voice found, so the default voice is used. Chrome or Edge sound more natural.",
    // 공부 팁 (캐릭터)
    "예제는 눈으로만 보지 말고 꼭 ▶ 실행해 보세요. 숫자 하나만 바꿔 다시 실행해 보면 이해가 두 배가 됩니다.": "Don't just read the examples — ▶ run them. Change one number and run again, and you'll understand twice as much.",
    "오류 메시지는 적이 아니라 힌트예요. 마지막 줄의 오류 이름과 줄 번호부터 확인해 보세요.": "Error messages are hints, not enemies. Start with the error name and line number on the last line.",
    "코딩 문제는 바로 정답을 보기보다 힌트 → 다시 시도 → 모범 답안 순서로 보면 실력이 쌓여요.": "For coding problems, go hint → try again → model solution, instead of jumping to the answer.",
    "출력 예측 문제는 종이에 변수 값을 한 줄씩 적어 가며 따라가면 정확도가 확 올라가요.": "For output prediction, write down variable values line by line on paper — your accuracy will jump.",
    "매일 20분이 주말 3시간보다 효과적이에요. 오늘의 학습을 조금이라도 이어가 볼까요?": "20 minutes a day beats 3 hours on the weekend. Shall we keep going a little today?",
    "틀린 문제는 오답 노트에 모여요. 시험 전에는 문제은행의 '틀렸던 문제만' 모의고사가 최고예요.": "Missed questions collect in Mistake Notes. Before an exam, a 'wrong answers only' mock exam is the best review.",
    "들여쓰기는 파이썬의 문법이에요. if, for, while, def 다음 줄은 스페이스 4칸!": "Indentation is part of Python's grammar. After if, for, while or def: 4 spaces!",
    "input()은 항상 문자열을 돌려줘요. 숫자로 계산하려면 int()나 float()로 바꿔야 해요.": "input() always returns a string. Convert it with int() or float() before doing math.",
    "막히면 print()로 중간 값을 찍어 보세요. 프로그래머들이 가장 많이 쓰는 디버깅 방법이에요.": "Stuck? print() intermediate values. It's the debugging method programmers use most.",
    "같은 코드를 세 번 이상 복사하고 있다면, 반복문이나 함수로 바꿀 때라는 신호예요.": "If you've copied the same code three times, it's time for a loop or a function."
  };
  // 짧은 단독 문구는 글자 전체가 같을 때만 바꾼다 (다른 단어 일부를 잘못 바꾸지 않도록)
  const EXACT = { "일": "", "문제": "Problem", "예시": "Example", "개념": "Concepts", "아래": "below", "점)": "pts)", "개)": ")", "학생": "student" };

  const PHRASES = Object.keys(DICT).sort((a, b) => b.length - a.length);
  const HANGUL = /[가-힣]/;

  function tr(s) {
    if (lang !== "en" || !s || !HANGUL.test(s)) return s;
    const t = s.trim();
    if (EXACT[t] != null) return s.replace(t, EXACT[t]);
    if (DICT[t] != null) return s.replace(t, DICT[t]);
    for (const [re, to] of RULES) s = s.replace(re, to);
    if (!HANGUL.test(s)) return s;
    for (const p of PHRASES) if (s.includes(p)) s = s.split(p).join(DICT[p]);
    return s;
  }

  // 번역하지 않는 영역: 코드·실행 결과·학생 입력·언어 버튼
  const SKIP = "pre, code, textarea, input, select option, .editor, .output, .mockup pre, [data-notr], script, style";
  function translate(root) {
    if (lang !== "en" || !root) return;
    if (root.nodeType === 3) { const p = root.parentElement; if (p && !p.closest(SKIP) && HANGUL.test(root.nodeValue)) { const v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; } return; }
    if (root.nodeType !== 1 || root.closest?.(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (HANGUL.test(n.nodeValue) && !n.parentElement.closest(SKIP) ? 1 : 3) });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
    const els = root.querySelectorAll ? [root, ...root.querySelectorAll("[placeholder],[title],[aria-label],img[alt]")] : [root];
    els.forEach((el) => ["placeholder", "title", "aria-label", "alt"].forEach((a) => { const v = el.getAttribute?.(a); if (v && HANGUL.test(v) && !el.closest("[data-notr]")) el.setAttribute(a, tr(v)); }));
  }
  let mo = null;
  function watch() {
    if (mo || lang !== "en") return;
    mo = new MutationObserver((list) => list.forEach((m) => {
      if (m.type === "characterData") translate(m.target);
      else m.addedNodes.forEach((n) => translate(n));
    }));
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  const origConfirm = window.confirm.bind(window);
  window.confirm = (msg) => origConfirm(tr(String(msg)));

  function apply() {
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Computational Thinking & Coding Basics" : "컴퓨팅적사고와 코딩기초";
    const b = document.getElementById("langBtn");
    if (b) { b.textContent = lang === "en" ? "한국어" : "English"; b.setAttribute("aria-label", lang === "en" ? "한국어로 보기" : "View in English"); }
    if (lang === "en") { translate(document.body); watch(); }
    else if (mo) { mo.disconnect(); mo = null; }
  }

  window.I18N = {
    get lang() { return lang; },
    tr, translate, apply,
    set(l) { lang = l === "en" ? "en" : "ko"; try { localStorage.setItem(KEY, lang); } catch {} }
  };
})();
