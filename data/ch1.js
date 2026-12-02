registerChapter({
  id: 1,
  title: "VS Code로 시작하는 파이썬 개발 환경",
  short: "VS Code 시작",
  summary: "파이썬과 VS Code를 설치하고, 작업 폴더에 첫 파이썬 파일을 만들어 실행해 봅니다. print()와 주석, 자주 만나는 설치 문제 해결법까지 익힙니다.",
  objectives: [
    "파이썬 인터프리터와 코드 편집기(VS Code)의 역할을 구분할 수 있다.",
    "파이썬과 VS Code, Python 확장을 설치하고 설치 여부를 확인할 수 있다.",
    "작업 폴더를 열고 .py 파일을 만들어 저장·실행할 수 있다.",
    "print()로 화면에 출력하고, #으로 주석을 작성할 수 있다.",
    "설치·실행 과정에서 자주 발생하는 문제를 스스로 해결할 수 있다."
  ],
  keywords: ["파이썬", "인터프리터", "VS Code", "확장(Extension)", "PATH", "터미널", ".py", "print()", "주석(#)"],
  sections: [
    {
      title: "1. 파이썬과 개발 환경 이해하기",
      blocks: [
        { t: "p", text: "**파이썬(Python)**은 문법이 간결하고 읽기 쉬워 처음 프로그래밍을 배우는 사람에게 가장 많이 추천되는 언어이다. 데이터 분석, 인공지능, 웹, 업무 자동화 등 다양한 분야에서 사용된다." },
        { t: "p", text: "파이썬으로 프로그램을 만들려면 두 가지가 필요하다. 코드를 **실행해 주는 프로그램(인터프리터)**과 코드를 **작성하는 프로그램(편집기)**이다." },
        { t: "table", head: ["구분", "역할", "예시"], rows: [
          ["인터프리터", "작성한 파이썬 코드를 한 줄씩 읽어 컴퓨터가 실행하도록 해 준다", "python.org에서 설치하는 Python"],
          ["코드 편집기 / IDE", "코드를 작성·저장·실행·오류 확인을 편하게 해 준다", "VS Code, IDLE, PyCharm"]
        ] },
        { t: "p", text: "이 수업에서는 무료이면서 전 세계에서 가장 많이 쓰이는 편집기인 **VS Code(Visual Studio Code)**를 사용한다. 파이썬 설치 시 함께 들어 있는 **IDLE**도 간단한 실습에 활용할 수 있다." },
        { t: "table", head: ["비교", "IDLE", "VS Code"], rows: [
          ["설치", "파이썬과 함께 자동 설치", "별도 설치 + Python 확장 필요"],
          ["장점", "가볍고 바로 사용 가능", "자동 완성, 오류 표시, 폴더 관리, 터미널 내장"],
          ["추천 용도", "짧은 코드 테스트", "과제·프로젝트 등 여러 파일 작업"]
        ] },
        { t: "tip", text: "이 학습 사이트의 코드 실행 창은 브라우저 안에서 파이썬을 돌려 주는 *연습용* 환경이다. 과제와 프로젝트는 VS Code에서 직접 작성하는 습관을 들이자." }
      ]
    },
    {
      title: "2. 파이썬 설치하기",
      blocks: [
        { t: "h", text: "Windows에서 설치하기" },
        { t: "list", items: [
          "웹 브라우저에서 **python.org** 에 접속한 뒤 `Downloads` 메뉴에서 최신 버전(Python 3.x)을 내려받는다.",
          "내려받은 설치 파일을 실행한다.",
          "첫 화면 아래쪽의 **`Add python.exe to PATH`** 체크박스를 반드시 체크한다.",
          "`Install Now`를 눌러 설치를 진행하고, 완료 화면이 나오면 `Close`를 누른다."
        ] },
        { t: "warn", text: "`Add python.exe to PATH`를 체크하지 않으면 터미널에서 `python` 명령을 찾지 못하는 오류가 발생한다. 이미 체크 없이 설치했다면 설치 파일을 다시 실행해 `Modify`로 수정하거나, 삭제 후 다시 설치한다." },
        { t: "h", text: "macOS에서 설치하기" },
        { t: "p", text: "python.org에서 macOS용 설치 파일(.pkg)을 내려받아 안내에 따라 설치한다. macOS에서는 명령어로 `python` 대신 **`python3`**를 사용하는 경우가 많다." },
        { t: "h", text: "설치 확인하기" },
        { t: "p", text: "Windows에서는 시작 메뉴에서 `cmd`(명령 프롬프트)를, macOS에서는 `터미널`을 열고 다음 명령을 입력한다. 버전 번호가 나오면 설치 성공이다." },
        { t: "code", noCheck: true, label: "터미널 (명령 프롬프트)", code: String.raw`python --version`, output: "Python 3.13.1",
          note: ["버전 숫자는 설치한 시기에 따라 다를 수 있다. `Python 3.x.x` 형태로 나오면 된다.", "macOS는 `python3 --version`으로 확인한다."] }
      ]
    },
    {
      title: "3. VS Code 설치와 Python 확장",
      blocks: [
        { t: "h", text: "VS Code 설치하기" },
        { t: "list", items: [
          "**code.visualstudio.com** 에 접속해 자신의 운영체제에 맞는 VS Code를 내려받는다.",
          "설치 중 `추가 작업 선택` 화면에서 **`PATH에 추가`**, **`Code(으)로 열기 작업을 ... 상황에 맞는 메뉴에 추가`**를 체크해 두면 편리하다.",
          "설치가 끝나면 VS Code를 실행한다."
        ] },
        { t: "h", text: "Python 확장(Extension) 설치하기" },
        { t: "p", text: "VS Code는 확장 프로그램을 설치해 기능을 늘리는 방식이다. 파이썬 코드를 실행하고 자동 완성을 쓰려면 **Python 확장**이 필요하다." },
        { t: "list", items: [
          "왼쪽 활동 막대에서 **확장 아이콘**(네모 4개 모양)을 클릭한다. 단축키 `Ctrl + Shift + X`",
          "검색창에 `Python`을 입력한다.",
          "게시자가 **Microsoft**인 `Python` 확장을 찾아 `Install`(설치)을 누른다.",
          "(선택) `Korean Language Pack`을 설치하면 메뉴가 한국어로 바뀐다."
        ] },
        { t: "warn", text: "이름이 비슷한 확장이 많다. 반드시 게시자가 **Microsoft**인 공식 Python 확장을 설치하자." },
        { t: "h", text: "VS Code 화면 구성" },
        { t: "table", head: ["영역", "위치", "하는 일"], rows: [
          ["활동 막대", "맨 왼쪽 세로 아이콘", "탐색기, 검색, 확장 등 화면 전환"],
          ["탐색기", "왼쪽 패널", "작업 폴더 안의 파일 목록"],
          ["편집기", "가운데", "코드를 작성하는 곳"],
          ["터미널", "아래쪽 패널", "명령 실행, 프로그램 실행 결과 확인"],
          ["상태 표시줄", "맨 아래", "선택된 파이썬 버전(인터프리터) 등 표시"]
        ] }
      ]
    },
    {
      title: "4. 작업 폴더와 첫 파이썬 파일 만들기",
      blocks: [
        { t: "p", text: "VS Code에서는 **폴더 단위로 작업**한다. 수업용 폴더를 하나 만들어 두고 매 시간 그 폴더를 열어 파일을 추가하면 관리가 쉽다." },
        { t: "list", items: [
          "바탕화면이나 문서 폴더에 `python_class` 같은 폴더를 만든다. (폴더 이름은 영문을 권장)",
          "VS Code 메뉴에서 **파일 → 폴더 열기**를 눌러 그 폴더를 선택한다. '이 폴더의 작성자를 신뢰하십니까?'가 나오면 `예, 작성자를 신뢰합니다`를 누른다.",
          "탐색기에서 **새 파일** 아이콘을 누르고 이름을 `hello.py`로 입력한다.",
          "편집기에 아래 코드를 입력하고 `Ctrl + S`로 저장한다."
        ] },
        { t: "warn", text: "파이썬 파일의 확장자는 반드시 **`.py`**여야 한다. `hello.txt`나 `hello`로 만들면 VS Code가 파이썬 파일로 인식하지 못한다." },
        { t: "code", code: String.raw`print("Hello, Python!")
print("안녕하세요, 파이썬!")`, output: "Hello, Python!\n안녕하세요, 파이썬!",
          note: ["이 사이트에서는 ▶ 실행 버튼으로 바로 확인할 수 있다. VS Code에서도 같은 결과가 나오는지 직접 해 보자."] },
        { t: "tip", text: "파일 탭 이름 옆에 **흰 동그라미(●)**가 보이면 아직 저장하지 않았다는 뜻이다. 메뉴 **파일 → 자동 저장**을 켜 두면 저장을 잊을 걱정이 없다." }
      ]
    },
    {
      title: "5. VS Code에서 코드 실행하기",
      blocks: [
        { t: "h", text: "방법 ① 실행 버튼 사용" },
        { t: "p", text: "`.py` 파일을 열면 편집기 오른쪽 위에 **▷ 삼각형 버튼(Run Python File)**이 생긴다. 이 버튼을 누르면 아래쪽 터미널이 열리면서 실행 결과가 표시된다." },
        { t: "h", text: "방법 ② 터미널에서 명령으로 실행" },
        { t: "p", text: "메뉴 **터미널 → 새 터미널**(단축키 **Ctrl + 백틱**, 숫자 1 왼쪽 키)을 열고 다음과 같이 입력한다. 터미널의 현재 위치가 작업 폴더여야 한다." },
        { t: "code", noCheck: true, label: "터미널", code: String.raw`python hello.py`, output: "Hello, Python!\n안녕하세요, 파이썬!" },
        { t: "h", text: "인터프리터(파이썬 버전) 선택하기" },
        { t: "p", text: "컴퓨터에 파이썬이 여러 개 설치되어 있거나 실행 버튼이 동작하지 않으면 인터프리터를 직접 선택한다." },
        { t: "list", items: [
          "`Ctrl + Shift + P`로 **명령 팔레트**를 연다.",
          "`Python: Select Interpreter`를 입력해 선택한다.",
          "목록에서 설치한 파이썬 버전(예: `Python 3.13.x`)을 고른다. 선택된 버전은 오른쪽 아래 상태 표시줄에 나타난다."
        ] },
        { t: "h", text: "자주 쓰는 단축키" },
        { t: "table", head: ["단축키", "기능"], rows: [
          ["Ctrl + S", "파일 저장"],
          ["Ctrl + `", "터미널 열기/닫기"],
          ["Ctrl + Shift + P", "명령 팔레트 열기"],
          ["Ctrl + Shift + X", "확장 화면 열기"],
          ["Ctrl + /", "선택한 줄 주석 처리/해제"],
          ["Ctrl + + / Ctrl + -", "화면 글자 확대/축소"],
          ["Tab / Shift + Tab", "들여쓰기 / 내어쓰기"]
        ] },
        { t: "tip", text: "macOS에서는 `Ctrl` 대신 `Cmd(⌘)` 키를 사용한다. (터미널 열기는 macOS에서도 Ctrl + 백틱)" }
      ]
    },
    {
      title: "6. print()와 주석",
      blocks: [
        { t: "h", text: "print() — 화면에 출력하기" },
        { t: "p", text: "`print()`는 괄호 안의 내용을 화면에 출력하는 함수이다. 글자(문자열)는 **큰따옴표(\"\") 또는 작은따옴표('')**로 감싸야 한다. 숫자는 따옴표 없이 쓰며, 계산식은 계산된 결과가 출력된다." },
        { t: "code", code: String.raw`print("파이썬을 배워요")
print('작은따옴표도 됩니다')
print(2026)
print(3 + 4)
print()
print("위에 빈 줄이 하나 생겼어요")`, output: "파이썬을 배워요\n작은따옴표도 됩니다\n2026\n7\n\n위에 빈 줄이 하나 생겼어요",
          note: ["`print()`처럼 괄호 안을 비우면 빈 줄이 출력된다.", "`print(3 + 4)`는 계산 결과인 7을 출력한다. `print(\"3 + 4\")`라면 글자 그대로 3 + 4가 출력된다."] },
        { t: "p", text: "쉼표(`,`)로 여러 값을 나열하면 사이에 공백을 넣어 한 줄에 출력한다." },
        { t: "code", code: String.raw`print("나이:", 20, "살")
print("1 + 2 =", 1 + 2)`, output: "나이: 20 살\n1 + 2 = 3" },
        { t: "h", text: "주석(#) — 코드에 메모 남기기" },
        { t: "p", text: "`#` 뒤에 쓴 내용은 **주석**으로, 파이썬이 실행하지 않고 건너뛴다. 코드 설명을 적거나 잠시 코드를 실행하지 않게 할 때 사용한다." },
        { t: "code", code: String.raw`# 나의 첫 번째 파이썬 프로그램
print("Hello")   # 인사 출력
# print("이 줄은 실행되지 않아요")
print("World")`, output: "Hello\nWorld" },
        { t: "tip", text: "VS Code에서 여러 줄을 드래그해 선택하고 `Ctrl + /`를 누르면 한꺼번에 주석 처리되고, 다시 누르면 해제된다." },
        { t: "h", text: "처음 만나는 오류" },
        { t: "p", text: "따옴표나 괄호의 짝이 맞지 않으면 **SyntaxError(문법 오류)**가 발생한다. 오류 메시지의 **줄 번호**를 보고 그 줄을 확인하는 습관을 들이자." },
        { t: "code", code: String.raw`print("Hello)`, output: "SyntaxError: unterminated string literal",
          note: ["닫는 따옴표가 빠졌다. `print(\"Hello\")`로 고치면 정상 실행된다.", "파이썬은 대소문자를 구분한다. `Print(\"Hello\")`라고 쓰면 NameError가 발생한다."] }
      ]
    },
    {
      title: "7. 자주 만나는 문제 해결",
      blocks: [
        { t: "p", text: "설치와 실행 단계에서 많은 학생이 겪는 문제와 해결 방법이다. 막히면 먼저 이 표를 확인하자." },
        { t: "table", head: ["증상", "원인", "해결 방법"], rows: [
          ["'python'은(는) 내부 또는 외부 명령... 이 아닙니다", "설치 시 PATH 추가를 체크하지 않음", "설치 파일 재실행 → Modify, 또는 재설치하며 Add python.exe to PATH 체크 후 VS Code 재시작"],
          ["python 입력 시 Microsoft Store가 열림", "Windows의 앱 실행 별칭이 켜져 있음", "설정 → 앱 → 고급 앱 설정 → 앱 실행 별칭에서 python.exe, python3.exe 끄기"],
          ["▷ 실행 버튼이 보이지 않음", "Python 확장 미설치 또는 .py 파일이 아님", "Microsoft Python 확장 설치, 파일 확장자 .py 확인"],
          ["고친 코드가 반영되지 않음", "파일을 저장하지 않음", "Ctrl + S로 저장, 자동 저장 켜기"],
          ["can't open file ... No such file or directory", "터미널 위치와 파일 위치가 다름", "파일 → 폴더 열기로 작업 폴더를 연 뒤 새 터미널에서 실행"],
          ["인터프리터를 찾을 수 없다는 알림", "VS Code가 설치된 파이썬을 모름", "Ctrl + Shift + P → Python: Select Interpreter"]
        ] },
        { t: "tip", text: "파이썬이나 확장을 설치한 뒤에는 **VS Code를 완전히 껐다가 다시 켜야** 변경 사항이 반영되는 경우가 많다." }
      ]
    },
    {
      title: "8. 이 학습 사이트와 함께 공부하기",
      blocks: [
        { t: "p", text: "앞으로의 각 장은 **개념 학습 → 객관식 → 출력 예측 → 코딩 실습** 순서로 진행된다. 다음과 같이 VS Code와 함께 활용하면 효과적이다." },
        { t: "list", items: [
          "개념 학습의 예제를 이 사이트에서 ▶ 실행해 보고, 같은 코드를 VS Code에 직접 타이핑해서 실행해 본다. (복사·붙여넣기보다 **직접 입력**이 훨씬 오래 기억된다)",
          "`input()`이 있는 코드는 VS Code 터미널에서 직접 값을 입력할 수 있다. 이 사이트에서는 '입력값' 칸에 미리 적어 둔다.",
          "코딩 실습은 VS Code에서 먼저 작성·테스트한 뒤, 완성한 코드를 이 사이트에 붙여넣어 **채점하기**로 확인해도 좋다.",
          "turtle, winsound처럼 브라우저에서 동작하지 않는 예제는 VS Code나 IDLE에서 실습한다."
        ] },
        { t: "tip", text: "장별 파일은 `ch02_변수.py`, `ch03_입출력.py`처럼 장 번호를 붙여 저장해 두면 시험 공부할 때 찾기 쉽다." }
      ]
    }
  ],
  summaryPoints: [
    "파이썬 코드를 실행하려면 **인터프리터(Python)**가, 작성하려면 **편집기(VS Code)**가 필요하다.",
    "Windows 설치 시 **Add python.exe to PATH**를 반드시 체크한다. 확인: `python --version`",
    "VS Code에는 게시자가 Microsoft인 **Python 확장**을 설치한다.",
    "파일 → 폴더 열기로 작업 폴더를 열고, 확장자가 `.py`인 파일을 만든다.",
    "실행은 ▷ 버튼 또는 터미널에서 `python 파일명.py`. 실행 전 `Ctrl + S`로 저장!",
    "`print()`는 출력, `#`은 주석. 문자열은 따옴표로 감싸고 짝을 맞춘다."
  ],
  quiz: [
    { source: "추가", q: "작성한 파이썬 코드를 컴퓨터가 실행할 수 있도록 한 줄씩 읽어 처리해 주는 프로그램은?", options: ["코드 편집기", "인터프리터", "웹 브라우저", "확장 프로그램"], answer: 1,
      explain: "파이썬 코드는 **인터프리터**가 읽고 실행한다. VS Code 같은 편집기는 코드를 작성하고 실행을 편하게 도와주는 도구이다." },
    { source: "추가", q: "Windows에서 파이썬을 설치할 때 터미널에서 `python` 명령을 사용하기 위해 반드시 체크해야 하는 항목은?", options: ["Install for all users", "Add python.exe to PATH", "Disable path length limit", "Use admin privileges"], answer: 1,
      explain: "**Add python.exe to PATH**를 체크해야 어느 위치에서든 `python` 명령으로 파이썬을 실행할 수 있다." },
    { source: "추가", q: "설치된 파이썬의 버전을 확인하는 터미널 명령으로 올바른 것은?", options: ["python --version", "python version()", "print(version)", "check python"], answer: 0,
      explain: "`python --version`(macOS는 `python3 --version`)을 입력하면 `Python 3.x.x`처럼 버전이 표시된다." },
    { source: "추가", q: "VS Code에서 파이썬 코드를 실행하고 자동 완성 기능을 쓰기 위해 설치해야 하는 것은?", options: ["Korean Language Pack", "게시자가 Microsoft인 Python 확장", "Live Server 확장", "아무것도 필요 없다"], answer: 1,
      explain: "VS Code는 확장으로 기능을 추가한다. 파이썬 작업에는 Microsoft의 **Python 확장**이 필요하다. 한국어 팩은 메뉴 언어만 바꿔 준다." },
    { source: "추가", q: "다음 중 VS Code에서 파이썬 파일로 인식되는 파일 이름은?", options: ["hello.txt", "hello.py", "hello.python", "hello"], answer: 1,
      explain: "파이썬 파일의 확장자는 **.py**이다." },
    { source: "추가", q: "VS Code에서 터미널을 열고 닫는 단축키는?", options: ["Ctrl + S", "Ctrl + /", "Ctrl + ` (백틱)", "Ctrl + Shift + X"], answer: 2,
      explain: "Ctrl + 백틱은 터미널, `Ctrl + S`는 저장, `Ctrl + /`는 주석, `Ctrl + Shift + X`는 확장 화면이다." },
    { source: "추가", q: "코드를 고쳤는데 실행 결과가 바뀌지 않는다. 가장 먼저 확인할 것은?", options: ["컴퓨터를 재부팅한다", "파이썬을 다시 설치한다", "파일을 저장(Ctrl + S)했는지 확인한다", "VS Code를 삭제한다"], answer: 2,
      explain: "저장하지 않은 코드는 실행에 반영되지 않는다. 탭 이름 옆의 ● 표시는 저장되지 않았다는 뜻이다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`# print("A")
print("B")`, options: ["A", "B", "A 다음 줄에 B", "아무것도 출력되지 않는다"], answer: 1,
      explain: "`#`으로 시작하는 줄은 주석이므로 실행되지 않는다. 따라서 B만 출력된다." },
    { source: "추가", q: "`print(\"5 + 3\")`과 `print(5 + 3)`의 출력 결과를 순서대로 바르게 짝지은 것은?", options: ["8 / 8", "5 + 3 / 8", "8 / 5 + 3", "5 + 3 / 5 + 3"], answer: 1,
      explain: "따옴표로 감싸면 글자(문자열)이므로 그대로 `5 + 3`이 출력되고, 따옴표가 없으면 계산된 `8`이 출력된다." },
    { source: "추가", q: "다음 중 **오류가 발생하는** 코드는?", options: ["print(\"안녕\")", "print('안녕')", "Print(\"안녕\")", "print(100)"], answer: 2,
      explain: "파이썬은 대소문자를 구분한다. `Print`는 정의되지 않은 이름이므로 NameError가 발생한다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("Hello")
print("Python")`, answer: "Hello\nPython",
      explain: "print()는 출력 후 줄을 바꾸므로 두 줄에 나뉘어 출력된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print(10 + 20)
print("10 + 20")`, answer: "30\n10 + 20",
      explain: "따옴표가 없으면 계산 결과(30), 따옴표가 있으면 글자 그대로 출력된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("학년:", 1)
# print("학과: 컴퓨터")
print("수업:", "파이썬")`, answer: "학년: 1\n수업: 파이썬",
      explain: "쉼표로 나열하면 사이에 공백이 들어간다. 주석 줄은 실행되지 않는다." },
    { q: "다음 코드의 실행 결과를 쓰시오. (빈 줄도 그대로 쓰세요)", code: String.raw`print("A")
print()
print("B")`, answer: "A\n\nB",
      explain: "`print()`는 빈 줄을 하나 출력한다." }
  ],
  coding: [
    { id: "c1-1", level: 1, title: "Hello, World!",
      desc: "프로그래밍의 첫걸음! 화면에 `Hello, World!`를 출력하시오. (대소문자, 쉼표, 느낌표까지 정확히)",
      inputDesc: "없음", outputDesc: "Hello, World!",
      starter: String.raw`# 아래에 print()를 사용해 작성하세요
`,
      tests: [ { stdin: "", expected: "Hello, World!" } ],
      hint: "`print(\"출력할 내용\")` 형태로 작성한다. 문자열은 따옴표로 감싸야 한다.",
      solution: String.raw`print("Hello, World!")` },
    { id: "c1-2", level: 1, title: "세 줄 자기소개",
      desc: "다음 세 줄을 그대로 출력하시오.\n- 첫째 줄: `안녕하세요`\n- 둘째 줄: `저는 파이썬을 배우는 1학년입니다`\n- 셋째 줄: `잘 부탁드립니다`",
      inputDesc: "없음", outputDesc: "안녕하세요\n저는 파이썬을 배우는 1학년입니다\n잘 부탁드립니다",
      starter: String.raw`# print()를 세 번 사용하세요
`,
      tests: [ { stdin: "", expected: "안녕하세요\n저는 파이썬을 배우는 1학년입니다\n잘 부탁드립니다" } ],
      hint: "print() 한 번이 한 줄을 출력한다.",
      solution: String.raw`print("안녕하세요")
print("저는 파이썬을 배우는 1학년입니다")
print("잘 부탁드립니다")` },
    { id: "c1-3", level: 2, title: "별 계단 출력하기",
      desc: "print()를 사용해 아래 출력 예시와 같은 별 계단 모양을 출력하시오. 1줄에 별 1개부터 4줄에 별 4개까지이며, 각 줄 앞에 공백은 없다.",
      inputDesc: "없음", outputDesc: "별 계단 4줄 (아래 출력 예시 참고)",
      starter: String.raw`print("*")
# 나머지 줄을 작성하세요
`,
      tests: [ { stdin: "", expected: "*\n**\n***\n****" } ],
      hint: "줄마다 print()를 하나씩 사용한다. 별의 개수가 1개씩 늘어난다.",
      solution: String.raw`print("*")
print("**")
print("***")
print("****")` },
    { id: "c1-4", level: 2, title: "계산 결과 출력하기",
      desc: "쉼표(,)를 사용한 print()로 다음 두 줄을 출력하시오. **계산 결과(숫자)는 직접 쓰지 말고 파이썬이 계산하도록** 수식으로 작성한다.\n- `100 + 250 = 350`\n- `12 * 12 = 144`",
      inputDesc: "없음", outputDesc: "100 + 250 = 350\n12 * 12 = 144",
      starter: String.raw`print("100 + 250 =", 100 + 250)
# 둘째 줄을 같은 방식으로 작성하세요
`,
      tests: [ { stdin: "", expected: "100 + 250 = 350\n12 * 12 = 144" } ],
      hint: "따옴표 안은 글자 그대로, 쉼표 뒤의 수식은 계산 결과가 출력된다. 쉼표 사이에는 공백이 자동으로 들어간다.",
      solution: String.raw`print("100 + 250 =", 100 + 250)
print("12 * 12 =", 12 * 12)` }
  ]
});
