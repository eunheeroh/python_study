registerChapter({
  id: 3,
  title: "입출력과 모듈",
  short: "입출력과 모듈",
  summary: "print()의 다양한 출력 방식과 sep, end 파라미터, 이스케이프 시퀀스로 출력 형식을 다루고, time·winsound 모듈과 복합 대입 연산자를 배웁니다.",
  objectives: [
    "print() 함수의 다양한 출력 방식을 활용할 수 있다.",
    "sep, end 파라미터를 이용하여 출력 형식을 제어할 수 있다.",
    "time 모듈을 활용하여 프로그램의 실행 흐름을 제어할 수 있다.",
    "winsound 모듈을 이용하여 소리를 출력할 수 있다.",
    "복합 대입연산자의 개념과 활용 방법을 이해할 수 있다."
  ],
  keywords: ["input()", "print()", "% 포매팅", "f-string", "이스케이프 시퀀스", "end", "sep", "모듈", "import", "time.sleep()", "winsound.Beep()", "복합 대입 연산자"],
  sections: [
    {
      title: "1. input() 함수",
      blocks: [
        { t: "p", text: "`input()` 함수는 사용자로부터 키보드로 입력을 받는 파이썬의 내장 함수이다. 사용자가 입력한 값을 **항상 문자열(str)** 형태로 돌려주므로, 숫자 연산이 필요하면 반드시 형변환 함수로 적절한 자료형으로 바꿔야 한다." },
        { t: "table", head: ["코드", "의미"], rows: [
          ["user_input = input()", "문자열로 입력받기"],
          ["user_input = int(input())", "정수로 변환하여 입력받기"],
          ["user_input = float(input())", "실수로 변환하여 입력받기"]
        ] },
        { t: "code", code: String.raw`a = input()
b = int(input())
c = float(input())
print(type(a), type(b), type(c))`, stdin: "100\n100\n100",
          note: ["똑같이 100을 입력해도 변환 함수에 따라 str, int, float으로 자료형이 달라진다."] }
      ]
    },
    {
      title: "2. print() 함수",
      blocks: [
        { t: "p", text: "`print()` 함수는 파이썬에서 가장 기본적인 출력 함수이다. 문자열, 숫자, 변수, 수식 등 다양한 데이터를 화면에 출력할 수 있다." },
        { t: "table", head: ["기술 방법", "설명"], rows: [
          ["print(\"문자열\")", "문자열을 그대로 출력한다."],
          ["print(숫자)", "숫자 값을 출력한다."],
          ["print(변수명)", "변수에 저장된 값을 출력한다."],
          ["print(수식)", "수식의 계산 결과를 출력한다."],
          ["print(\"문자열\", 변수명, 값, 수식, ...)", "여러 값을 공백으로 구분하여 출력한다."],
          ["print(\"%양식문자\" % 변수)", "% 포매팅을 이용하여 값을 출력한다."],
          ["print(f\"문자열 {변수} 문자열\")", "f-string을 이용하여 값을 출력한다."]
        ] },
        { t: "h", text: "[소스코드 3-1] 다양한 print() 사용법" },
        { t: "code", code: String.raw`intID = 20231854
nKor, nEng = 90, 85
print("숭실이")
print(intID)
print((nKor+nEng)/2)
print("숭실이", intID, 90, nKor+nEng)
print("%s(%d)의 국어점수: %.2f"%("숭실이", intID, 90))`,
          output: "숭실이\n20231854\n87.5\n숭실이 20231854 90 175\n숭실이(20231854)의 국어점수: 90.00",
          note: [
            "2행: `nKor, nEng = 90, 85`처럼 여러 변수에 한 번에 값을 대입할 수 있다.",
            "5행: 수식 `(nKor+nEng)/2`의 계산 결과 87.5가 출력된다.",
            "6행: 콤마로 구분한 여러 값은 사이에 공백이 들어가 함께 출력된다.",
            "7행: `%s`(문자열), `%d`(정수), `%.2f`(실수, 소수 둘째 자리)에 값이 차례로 들어간다."
          ] }
      ]
    },
    {
      title: "3. 문자열 포매팅",
      blocks: [
        { t: "p", text: "**문자열 포매팅**이란 문자열 안에 어떤 값을 삽입하는 방법이다. `%` 기호를 이용하여 출력 형식을 지정하며, 서식은 데이터의 종류에 따라 다르게 표기한다." },
        { t: "table", head: ["포매팅 코드", "설명"], rows: [
          ["%d", "정수형 숫자를 출력한다."],
          ["%s", "문자열을 출력한다."],
          ["%f", "실수형 숫자를 출력한다."],
          ["%.2f", "소수점 둘째 자리까지 표현한다. (2는 자릿수)"]
        ] },
        { t: "tip", text: "`round()`는 끝자리 0을 표시하지 않으므로(예: `round(855.298, 2)` → 855.3) 자릿수를 맞춰 출력할 때는 `%.2f`를 쓴다." },
        { t: "h", text: "f-string 포매팅" },
        { t: "p", text: "문자열 앞에 `f`를 붙이고, 이전에 만든 변수를 중괄호 `{}` 안에 넣으면 그 값이 들어간다. 중괄호 안에서 `+`, `-` 같은 **수식도 사용할 수 있어** 매우 편리하다." },
        { t: "h", text: "[소스코드 3-2] 문자열 연결, 콤마, f-string 비교" },
        { t: "code", code: String.raw`name = input("이름 입력=>")

print("안녕"+name)
print("안녕", name)
print(f"안녕 {name}")

age = 20
print(f"2025년 나이는 {age}살 입니다.")
print(f"10년 후에 {age + 10}살이 됩니다.")`, stdin: "박지수",
          note: [
            "`\"안녕\"+name`: 문자열 연결(+)은 공백 없이 바로 이어 붙인다 → 안녕박지수",
            "`\"안녕\", name`: 콤마로 구분하면 공백이 자동으로 들어간다 → 안녕 박지수",
            "`{age + 10}`: f-string 중괄호 안에서 수식 연산이 가능하다 → 30"
          ] }
      ]
    },
    {
      title: "4. 이스케이프 시퀀스",
      blocks: [
        { t: "p", text: "파이썬에서는 역슬래시(`\\`)를 이용하여 특별한 의미를 가진 문자를 표현할 수 있다. 이를 **이스케이프 시퀀스(escape sequence)**라고 하며, 줄바꿈·탭·따옴표 등을 문자열 안에서 쓸 때 활용한다." },
        { t: "table", head: ["특수문자", "표현 내용", "비고"], rows: [
          ["\\n", "새로운 줄", "Enter 키를 누른 것과 같은 줄바꿈 효과"],
          ["\\t", "탭", "Tab 키를 누른 효과 (여러 칸 띄움)"],
          ["\\'", "작은따옴표", "' 자체를 출력함"],
          ["\\\"", "큰따옴표", "\" 자체를 출력함"],
          ["\\\\", "\\ 문자", "\\ 자체를 출력함"]
        ] },
        { t: "code", code: String.raw`print("첫째 줄\n둘째 줄")
print("이름\t나이")
print('I\'m a student')
print("그가 \"안녕\"이라고 말했다")
print("C:\\python")`,
          output: "첫째 줄\n둘째 줄\n이름\t나이\nI'm a student\n그가 \"안녕\"이라고 말했다\nC:\\python" },
        { t: "tip", text: "역슬래시(`\\`) 기호는 한글 폰트에서 원화(`₩`) 기호로 보일 수 있다. 모양만 다를 뿐 기능은 같다." }
      ]
    },
    {
      title: "5. end와 sep 파라미터",
      blocks: [
        { t: "h", text: "end 파라미터" },
        { t: "p", text: "`print()`는 기본적으로 출력 후 줄바꿈(`\\n`)을 한다. `end` 파라미터를 쓰면 출력 끝에 붙일 문자를 바꿀 수 있어, 여러 `print()`의 출력을 한 줄로 이어 붙이거나 원하는 문자를 끝에 붙일 수 있다." },
        { t: "h", text: "[소스코드] end.py" },
        { t: "code", code: String.raw`# 코드1: 기본 줄바꿈
print("안녕")
print("하세요")

# 코드 2: 공백으로 연결
print("안녕", end=" ")
print("하세요")

# 코드 3: 바로 이어 붙임
print("안녕", end="")
print("하세요")

# 코드 4: 원하는 문자 붙이기
print("로딩중", end="...")`, output: "안녕\n하세요\n안녕 하세요\n안녕하세요\n로딩중...",
          note: [
            "`end=\" \"`: 줄바꿈 대신 공백이 붙어 다음 출력이 같은 줄에 이어진다.",
            "`end=\"\"`: 아무것도 붙지 않아 바로 이어서 출력된다.",
            "`end=\"...\"`: 출력 끝에 ...이 붙는다."
          ] },
        { t: "h", text: "sep 파라미터" },
        { t: "p", text: "`sep` 파라미터는 여러 값을 출력할 때 **값과 값 사이에 넣을 구분자**를 지정한다. 기본값은 공백(`\" \"`)이며, 원하는 문자열로 바꿀 수 있다." },
        { t: "h", text: "[소스코드] sep.py" },
        { t: "code", code: String.raw`print("A", "B", "C")
print("A", "B", "C", sep="-")
print("A", "B", "C", sep="")
print(2025, 3, 16, sep="/")
print("010", "1234", "5678", sep="-")`, output: "A B C\nA-B-C\nABC\n2025/3/16\n010-1234-5678",
          note: [
            "1행: 기본 구분자는 공백이므로 A B C로 출력된다.",
            "4행: `sep=\"/\"`로 날짜 형식처럼 출력할 수 있다.",
            "5행: 전화번호 형식처럼 하이픈으로 연결할 수 있다."
          ] },
        { t: "tip", text: "`sep`와 `end`는 함께 쓸 수도 있다. 예: `print(1, 2, 3, sep=\", \", end=\"!\\n\")` → `1, 2, 3!`" }
      ]
    },
    {
      title: "6. 모듈과 import",
      blocks: [
        { t: "p", text: "**모듈(module)**이란 유용한 함수들을 모아 놓은 파이썬 파일(.py)이다. 이미 만들어진 기능을 가져다 쓰므로 시간을 절약하고 오류를 줄일 수 있으며, 기능별로 코드를 깔끔하게 관리할 수 있다." },
        { t: "tip", text: "비유하면 **모듈은 공구 상자**, **함수는 개별 도구**이다. 공구 상자에서 필요한 도구를 꺼내 쓰듯, 모듈에서 필요한 함수를 가져와 사용한다." },
        { t: "h", text: "모듈 사용법: import" },
        { t: "table", head: ["방법", "형식", "함수 사용"], rows: [
          ["모듈 전체 가져오기", "import 모듈명", "모듈명.함수명()"],
          ["특정 함수만 가져오기", "from 모듈명 import 함수명", "함수명()"],
          ["별칭 붙여서 가져오기", "import 모듈명 as 별칭", "별칭.함수명()"]
        ] },
        { t: "code", code: String.raw`# 방법 1: 모듈 전체 가져오기
import time
time.sleep(1)

# 방법 2: 특정 함수만 가져오기
from time import sleep
sleep(1)

# 방법 3: 별칭 붙여서 가져오기
import time as t
t.sleep(1)`, output: "", note: ["세 방법 모두 1초씩 멈출 뿐 화면에 출력하는 내용은 없다."] }
      ]
    },
    {
      title: "7. time 모듈과 winsound 모듈",
      blocks: [
        { t: "h", text: "time 모듈" },
        { t: "p", text: "`time` 모듈은 시간과 관련된 기능을 제공하는 표준 라이브러리이다. 그중 `time.sleep(초)`는 프로그램을 지정한 시간(**초 단위**) 동안 정지시킨다. 출력 사이에 간격을 두어 내용을 순서대로 보여줄 때 활용한다." },
        { t: "h", text: "[소스코드 3-3] time 모듈을 사용한 자기소개" },
        { t: "code", code: String.raw`# time 모듈을 사용한 자기소개
import time

print("안녕 만나서 반가워")
time.sleep(1)
print("내 이름은 박수지라고 해")
time.sleep(1)
print("나는 요즘 파이썬 공부하고 있어")`, output: "안녕 만나서 반가워\n내 이름은 박수지라고 해\n나는 요즘 파이썬 공부하고 있어",
          note: ["`time.sleep(1)` 때문에 각 문장 사이에 1초의 간격이 생긴다."] },
        { t: "h", text: "winsound 모듈 (Windows 전용)" },
        { t: "p", text: "`winsound` 모듈은 **Windows 운영 체제에서만** 사용할 수 있으며, 컴퓨터 스피커로 소리를 출력한다. `winsound.Beep(주파수, 지속시간)` 형식으로 쓰며, 주파수는 **Hz**, 지속시간은 **밀리초(ms)** 단위이다." },
        { t: "h", text: "[소스코드 3-4] 소리를 곁들인 자기소개" },
        { t: "code", code: String.raw`# 모듈을 사용한 자기소개
import time
import winsound

print("안녕 만나서 반가워")
winsound.Beep(600, 500)
time.sleep(1)
print("내 이름은 박수지라고 해")
winsound.Beep(600, 500)
time.sleep(1)
print("나는 요즘 파이썬 공부하고 있어")
winsound.Beep(600, 500)`, noCheck: true,
          note: ["`winsound.Beep(600, 500)`은 600Hz 소리를 500밀리초(0.5초) 동안 재생한다."] },
        { t: "warn", text: "winsound 모듈은 Windows에서만 동작한다. macOS나 Linux(그리고 이 사이트의 실행 환경)에서는 오류가 나므로, 다른 방법(예: pygame 모듈)을 사용해야 한다. 이 예제는 Windows PC의 파이썬에서 직접 실행해 보자." }
      ]
    },
    {
      title: "8. 복합 대입 연산자",
      blocks: [
        { t: "p", text: "**복합 대입 연산자**(compound assignment operator)는 산술 연산과 대입을 한 번에 수행하는 연산자이다. 예를 들어 `x += 3`은 `x = x + 3`과 같은 의미이다. 파이썬 공식 문서에서는 *augmented assignment statements*라고 부른다." },
        { t: "table", head: ["복합 대입 연산자", "활용 코드", "코드 의미"], rows: [
          ["+=", "x += a", "x = x + a"],
          ["-=", "x -= a", "x = x - a"],
          ["*=", "x *= a", "x = x * a"],
          ["/=", "x /= a", "x = x / a"],
          ["//=", "x //= a", "x = x // a"],
          ["%=", "x %= a", "x = x % a"],
          ["**=", "x **= a", "x = x ** a"]
        ] },
        { t: "code", code: String.raw`x = 5
x += 3
print(x)
x *= 2
print(x)
x //= 3
print(x)
x **= 2
print(x)`, output: "8\n16\n5\n25",
          note: ["x = 5에서 `x += 3`을 실행하면 x = 5 + 3이 되어 8이 된다.", "변수의 값을 갱신하는 코드를 더 간결하게 쓸 수 있다."] }
      ]
    },
    {
      title: "9. 실습 문제",
      blocks: [
        { t: "h", text: "실습 1: 원의 넓이 구하기" },
        { t: "p", text: "원의 반지름을 실수로 입력받아 넓이(π × r²)를 계산해 출력한다. 소수점 입력이 가능하도록 `float()`를 사용한다." },
        { t: "code", code: String.raw`radius = float(input("원의 반지름을 입력하세요: "))
pi = 3.141592
area = radius ** 2 * pi
print("반지름이", radius, "인 원의 넓이를 계산합니다.")
print("원의 넓이는", area, "입니다.")
print("자료형 :", type(radius))`, stdin: "16.5",
          note: ["16.5를 입력하면 넓이는 855.2984220000001처럼 출력된다. 실수 계산은 끝자리에 아주 작은 오차가 생길 수 있다.", "원의 둘레(2πr)도 `2 * pi * radius`로 구해 출력해 보자."] },
        { t: "h", text: "실습 2: 거리 변환 (km → miles)" },
        { t: "p", text: "변환 기준은 1km = 0.621371 miles (반대로 1 mile = 1.60934 km)이다." },
        { t: "code", code: String.raw`kmDist = float(input("킬로미터 단위 거리 입력: "))
milesDist = kmDist * 0.621371
print("입력값: ", kmDist, "km")
print("변환값: ", milesDist, "miles")`, stdin: "42.195",
          note: ["42.195를 입력하면 변환값은 26.218749345 miles이다."] },
        { t: "h", text: "실습 3: 키에 적정한 몸무게" },
        { t: "p", text: "적정 몸무게는 (키 - 100) × 0.9, 과체중 위험 기준은 적정 몸무게 × 1.2, 저체중 위험 기준은 적정 몸무게 × 0.8로 계산한다. 파이썬은 **한글 변수명**도 사용할 수 있다." },
        { t: "code", code: String.raw`키 = float(input("키가 몇 cm에요? "))

표준몸무게 = (키 - 100) * 0.9
print("당신의 신장:", 키)
print("적정 몸무게:", 표준몸무게)

과체중기준 = 표준몸무게 * 1.2
저체중기준 = 표준몸무게 * 0.8
print("과체중 위험 기준:", 과체중기준)
print("저체중 위험 기준:", 저체중기준)`, stdin: "163" },
        { t: "h", text: "도전 문제: 간단한 수학식" },
        { t: "p", text: "수학 공식 y = x² + (b/a)x + (b/2a)²를 파이썬으로 작성한다. 분수는 `/`, 거듭제곱은 `**`를 쓰고, 연산 순서를 정확히 지정하기 위해 **괄호**를 적절히 사용해야 한다." },
        { t: "code", code: String.raw`a = 5
b = 3
x = 7
y = x**2 + (b/a)*x + (b/(2*a))**2
print(y)`, output: "53.290000000000006",
          note: ["`(b/(2*a))**2`에서 2a는 반드시 `(2*a)`로 묶어야 한다. `b/2*a`라고 쓰면 (b/2)×a가 되어 전혀 다른 값이 된다."] },
        { t: "h", text: "팀별 문제: 거스름돈 구하기" },
        { t: "p", text: "지불할 돈과 커피 가격을 입력받아 거스름돈을 1000원, 500원, 100원, 50원, 10원 단위로 나누어 출력한다. 몫(`//`)으로 개수를 구하고, 나머지(`%=`)로 남은 금액을 갱신한다." },
        { t: "code", code: String.raw`# input()을 사용해서 지불할 돈과 커피값 입력하기
money = int(input("지불할 돈 입력:"))
price = int(input("커피 값 :"))

# 거스름돈 계산하기
change = money - price

# 단위별 개수 계산하기
c1000 = change//1000
change %= 1000

c500 = change//500
change %= 500

c100 = change//100
change %= 100

c50 = change//50
change %= 50

c10 = change//10

print(f"거스름돈은 {money - price}원 입니다")
print("1000원 지폐의 수 =>", c1000)
print("500원 동전의 수 =>", c500)
print("100원 동전의 수 =>", c100)
print("50원 동전의 수 =>", c50)
print("10원 동전의 수 =>", c10)`, stdin: "10000\n2830",
          note: ["`change//1000`은 1000원 지폐의 개수(7)를 구한다.", "`change %= 1000`은 1000원 지폐로 주고 남은 금액(170)을 change에 다시 저장한다."] }
      ]
    }
  ],
  summaryPoints: [
    "`input()`은 항상 문자열을 돌려준다 → `int(input())`, `float(input())`로 변환한다.",
    "`print()`는 문자열·숫자·변수·수식을 출력하며, 콤마로 나열하면 공백으로 구분된다.",
    "`%d`, `%s`, `%f`, `%.2f` 포매팅과 f-string `f\"{변수}\"`로 값을 문자열 안에 넣는다.",
    "이스케이프 시퀀스: `\\n` 줄바꿈, `\\t` 탭, `\\'` `\\\"` 따옴표, `\\\\` 역슬래시.",
    "`end`는 출력 끝에 붙일 문자(기본 `\\n`), `sep`는 값 사이 구분자(기본 공백)를 지정한다.",
    "모듈은 함수 모음 파일이다: `import 모듈`, `from 모듈 import 함수`, `import 모듈 as 별칭`.",
    "`time.sleep(초)`는 프로그램을 잠시 멈추고, `winsound.Beep(Hz, ms)`는 소리를 낸다(Windows 전용).",
    "복합 대입 연산자 `x += a`는 `x = x + a`와 같다 (`-=`, `*=`, `/=`, `//=`, `%=`, `**=`)."
  ],
  quiz: [
    { source: "교재", q: "`input()` 함수의 반환값은 어떤 자료형인가?", options: ["int", "float", "str", "bool", "list"], answer: 2,
      explain: "input() 함수는 항상 문자열(str) 형태로 값을 반환한다." },
    { source: "교재", q: "다음 코드의 출력 결과는?", code: String.raw`print("Hello", end="!")`, options: ["Hello", "Hello!", "Hello !", "!Hello", "Hello\\n!"], answer: 1,
      explain: "`end=\"!\"`는 출력 끝에 줄바꿈 대신 !를 붙인다." },
    { source: "교재", q: "다음 코드의 출력 결과는?", code: String.raw`print("A", "B", "C", sep="-")`, options: ["A B C", "A-B-C", "ABC", "A, B, C", "A-B-C-"], answer: 1,
      explain: "`sep=\"-\"`는 값과 값 사이에만 하이픈을 구분자로 삽입한다. 끝에는 붙지 않는다." },
    { source: "교재", q: "`time.sleep(2)`의 역할은 무엇인가?", options: ["2분 동안 대기", "2초 동안 프로그램 정지", "2밀리초 동안 대기", "현재 시간 출력", "타이머 설정"], answer: 1,
      explain: "time.sleep()은 초 단위로 프로그램을 정지시킨다." },
    { source: "교재", q: "`x = 10`일 때, `x += 5`를 실행한 후 x의 값은?", options: ["5", "10", "15", "50", "105"], answer: 2,
      explain: "`x += 5`는 `x = x + 5`와 같으므로 10 + 5 = 15이다." },
    { source: "교재", q: "`int(input())`의 역할로 올바른 것은?", options: ["문자열을 실수로 변환", "사용자 입력을 정수로 변환", "정수를 문자열로 변환", "입력 없이 정수 생성", "실수를 정수로 변환"], answer: 1,
      explain: "input()으로 입력받은 문자열을 int()로 정수형으로 변환한다." },
    { source: "교재", q: "다음 중 모듈을 올바르게 가져오는 방법이 **아닌** 것은?", options: ["import time", "from time import sleep", "import time as t", "include time", "from time import *"], answer: 3,
      explain: "파이썬에서는 include가 아닌 import 키워드를 사용한다." },
    { source: "교재", q: "`winsound.Beep(600, 500)`에서 600과 500의 의미는?", options: ["600초, 500Hz", "600Hz, 500밀리초", "600밀리초, 500Hz", "600dB, 500초", "600Hz, 500초"], answer: 1,
      explain: "첫 번째 인자는 주파수(Hz), 두 번째 인자는 지속시간(ms)이다." },
    { source: "교재", q: "다음 코드의 출력 결과는?", code: String.raw`print("%s는 %d살입니다." % ("홍길동", 20))`, options: ["%s는 %d살입니다.", "홍길동는 20살입니다.", "홍길동은 20살입니다.", "홍길동 20", "오류 발생"], answer: 1,
      explain: "%s에 \"홍길동\", %d에 20이 그대로 대입되어 \"홍길동는 20살입니다.\"가 출력된다. 파이썬은 조사를 자동으로 고쳐 주지 않는다." },
    { source: "교재", q: "`x = 20`일 때, `x %= 3`을 실행한 후 x의 값은?", options: ["6", "7", "2", "20", "60"], answer: 2,
      explain: "`x %= 3`은 `x = x % 3`과 같으므로 20 % 3 = 2(나머지)이다." },
    { source: "추가", q: "다음 코드의 출력 결과는?", code: String.raw`print("안녕", end="")
print("하세요")`, options: ["안녕 하세요", "안녕하세요", "안녕과 하세요가 두 줄로 출력", "안녕\"\"하세요"], answer: 1,
      explain: "`end=\"\"`이면 줄바꿈 없이 아무것도 붙지 않으므로 다음 출력이 바로 이어진다." },
    { source: "추가", q: "문자열 안에서 **탭(Tab)** 효과를 내는 이스케이프 시퀀스는?", options: ["\\n", "\\t", "\\\\", "\\'"], answer: 1,
      explain: "`\\t`는 탭, `\\n`은 줄바꿈, `\\\\`는 역슬래시, `\\'`는 작은따옴표를 출력한다." },
    { source: "추가", q: "`from time import sleep`으로 가져왔을 때, 2초 동안 멈추는 올바른 코드는?", options: ["time.sleep(2)", "sleep(2)", "time(2)", "import sleep(2)"], answer: 1,
      explain: "from 모듈 import 함수 방식으로 가져오면 모듈명 없이 함수명만으로 바로 사용한다." },
    { source: "추가", q: "다음 코드의 출력 결과는?", code: String.raw`name = "파이"
print("안녕" + name, f"안녕 {name}")`, options: ["안녕파이 안녕 파이", "안녕 파이 안녕 파이", "안녕파이안녕 파이", "안녕+파이 안녕 {name}"], answer: 0,
      explain: "`+` 연결은 공백 없이 붙고, 콤마로 나열한 두 값 사이에는 공백이 하나 들어간다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print(2025, 12, 25, sep=".")
print("a", "b", sep="", end="!\n")`, answer: "2025.12.25\nab!",
      explain: "sep는 값 사이 구분자, end는 끝에 붙는 문자이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("1", end=" ")
print("2", end="-")
print("3")`, answer: "1 2-3",
      explain: "end 덕분에 세 print의 출력이 한 줄로 이어지고, 마지막 print가 줄을 바꾼다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`n = 10
n += 4
n //= 3
n *= 2
print(n)`, answer: "8",
      explain: "10 + 4 = 14 → 14 // 3 = 4 → 4 × 2 = 8" },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("A\nB")
print("%d점, %.1f%s" % (90, 4.27, "학점"))`, answer: "A\nB\n90점, 4.3학점",
      explain: "`\\n`은 줄바꿈이다. `%.1f`는 소수 첫째 자리까지 표시하므로 4.27은 반올림되어 4.3으로 출력된다." }
  ],
  coding: [
    { id: "c3-1", level: 1, title: "날짜 형식으로 출력하기",
      desc: "연, 월, 일(정수)을 차례로 입력받아 `sep` 파라미터를 사용해 `2025/3/16` 형식으로 출력하시오.",
      inputDesc: "첫째 줄: 연\n둘째 줄: 월\n셋째 줄: 일", outputDesc: "연/월/일 (예: 2025/3/16)",
      starter: String.raw`year = int(input())
month = int(input())
day = int(input())
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "2025\n3\n16", expected: "2025/3/16" }, { stdin: "2026\n12\n2", expected: "2026/12/2" } ],
      hint: "`print(a, b, c, sep=\"/\")`처럼 sep에 구분자를 지정한다.",
      solution: String.raw`year = int(input())
month = int(input())
day = int(input())
print(year, month, day, sep="/")` },
    { id: "c3-2", level: 1, title: "원의 넓이와 둘레",
      desc: "원의 반지름(실수)을 입력받아 넓이와 둘레를 **소수점 둘째 자리까지** 출력하시오. 원주율은 `pi = 3.141592`를 사용한다. (넓이 = pi × r², 둘레 = 2 × pi × r) **반드시 소수점 둘째 자리까지 0을 포함해 표시**한다 (예: 855.30). `%.2f`를 사용하자.",
      inputDesc: "반지름(실수) 하나", outputDesc: "첫째 줄: 넓이: (소수 둘째 자리)\n둘째 줄: 둘레: (소수 둘째 자리)",
      starter: String.raw`radius = float(input())
pi = 3.141592
`,
      tests: [ { stdin: "16.5", expected: "넓이: 855.30\n둘레: 103.67" }, { stdin: "1", expected: "넓이: 3.14\n둘레: 6.28" }, { stdin: "10", expected: "넓이: 314.16\n둘레: 62.83" } ],
      hint: "`\"넓이: %.2f\" % area` 또는 `f\"넓이: {area:.2f}\"`를 사용한다.",
      solution: String.raw`radius = float(input())
pi = 3.141592
area = radius ** 2 * pi
round_len = 2 * pi * radius
print("넓이: %.2f" % area)
print("둘레: %.2f" % round_len)` },
    { id: "c3-3", level: 2, title: "통장 잔액 계산",
      desc: "처음 잔액, 입금액, 출금액(모두 정수)을 차례로 입력받는다. **복합 대입 연산자**(`+=`, `-=`)로 잔액을 갱신하면서, 입금 후와 출금 후의 잔액을 출력하시오.",
      inputDesc: "첫째 줄: 처음 잔액\n둘째 줄: 입금액\n셋째 줄: 출금액", outputDesc: "첫째 줄: 입금 후 잔액: (금액)원\n둘째 줄: 출금 후 잔액: (금액)원",
      starter: String.raw`balance = int(input())
deposit = int(input())
withdraw = int(input())
`,
      tests: [ { stdin: "10000\n5000\n3000", expected: "입금 후 잔액: 15000원\n출금 후 잔액: 12000원" }, { stdin: "0\n2500\n2500", expected: "입금 후 잔액: 2500원\n출금 후 잔액: 0원" } ],
      hint: "`balance += deposit`으로 입금, `balance -= withdraw`로 출금을 처리하고 각각 바로 출력한다.",
      solution: String.raw`balance = int(input())
deposit = int(input())
withdraw = int(input())
balance += deposit
print(f"입금 후 잔액: {balance}원")
balance -= withdraw
print(f"출금 후 잔액: {balance}원")` },
    { id: "c3-4", level: 3, title: "지폐로 나누기",
      desc: "금액(정수)을 입력받아 50000원, 10000원, 5000원, 1000원권 지폐가 각각 몇 장 필요한지와 남는 금액을 출력하시오. 큰 지폐부터 최대한 많이 사용한다.",
      inputDesc: "금액(정수) 하나", outputDesc: "50000원: N장\n10000원: N장\n5000원: N장\n1000원: N장\n남은 금액: N원",
      starter: String.raw`money = int(input())
`,
      tests: [ { stdin: "78500", expected: "50000원: 1장\n10000원: 2장\n5000원: 1장\n1000원: 3장\n남은 금액: 500원" },
               { stdin: "123456", expected: "50000원: 2장\n10000원: 2장\n5000원: 0장\n1000원: 3장\n남은 금액: 456원" },
               { stdin: "900", expected: "50000원: 0장\n10000원: 0장\n5000원: 0장\n1000원: 0장\n남은 금액: 900원" } ],
      hint: "거스름돈 구하기 실습처럼 `개수 = money // 단위`로 개수를 구하고 `money %= 단위`로 남은 금액을 갱신한다.",
      solution: String.raw`money = int(input())
b50000 = money // 50000
money %= 50000
b10000 = money // 10000
money %= 10000
b5000 = money // 5000
money %= 5000
b1000 = money // 1000
money %= 1000
print(f"50000원: {b50000}장")
print(f"10000원: {b10000}장")
print(f"5000원: {b5000}장")
print(f"1000원: {b1000}장")
print(f"남은 금액: {money}원")` },
    { id: "c3-5", level: 1, title: "end로 한 줄에 출력하기",
      desc: "이름과 학과를 차례로 입력받아, `print()`를 **두 번** 사용하되 첫 번째 print의 `end` 파라미터를 이용해 `홍길동 / 경영학과` 형식으로 한 줄에 출력하시오.",
      inputDesc: "첫째 줄: 이름\n둘째 줄: 학과", outputDesc: "이름 / 학과",
      starter: String.raw`name = input()
major = input()
print(name)
print(major)
`,
      tests: [ { stdin: "홍길동\n경영학과", expected: "홍길동 / 경영학과" }, { stdin: "김파이\n국문학과", expected: "김파이 / 국문학과" } ],
      hint: "첫 번째 print에 `end=\" / \"`를 지정하면 줄바꿈 대신 ` / `가 붙어 다음 출력이 같은 줄에 이어진다.",
      solution: String.raw`name = input()
major = input()
print(name, end=" / ")
print(major)` }
  ]
});
