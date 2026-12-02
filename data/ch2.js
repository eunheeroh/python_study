registerChapter({
  id: 2,
  title: "변수 · 자료형 · 산술연산자 · 입출력",
  short: "변수와 자료형",
  summary: "데이터를 담는 그릇인 변수, 데이터의 종류인 자료형, 계산을 위한 산술연산자, 그리고 input()/print()로 사용자와 대화하는 법을 배웁니다.",
  objectives: [
    "변수와 자료형(int, float, str)에 대해 이해한다.",
    "산술연산자(+, -, *, /, //, %, **)를 사용해 계산할 수 있다.",
    "input()으로 입력받고 print(), f-문자열, % 포매팅으로 출력할 수 있다."
  ],
  keywords: ["변수", "대입(=)", "int", "float", "str", "type()", "형변환", "//", "%", "input()", "f-문자열"],
  sections: [
    {
      title: "1. 변수",
      blocks: [
        { t: "p", text: "**변수(Variable)**란 데이터를 저장하기 위한 *이름이 붙은 저장소*이다. 프로그램이 실행되는 동안 필요한 값을 기억하기 위해 사용한다." },
        { t: "p", text: "파이썬에서는 `변수명 = 값` 형식으로 변수를 만든다. 등호 `=`는 수학의 '같다'가 아니라 **오른쪽 값을 왼쪽 변수에 대입(저장)한다**는 뜻이다." },
        { t: "code", code: String.raw`x = 10
y = 20.0
name = "홍길동"
print(x, y, name)`, output: "10 20.0 홍길동" },
        { t: "h", text: "변수명 작성 규칙" },
        { t: "list", items: [
          "첫 글자는 문자(영문자·한글 등) 또는 언더바(`_`)로 시작한다. 숫자로 시작할 수 없다. (보통은 영문자를 사용한다.)",
          "공백과 특수문자(`$`, `-` 등)를 넣을 수 없다.",
          "예약어(`False`, `if`, `for` 등)는 변수명으로 쓸 수 없다.",
          "대소문자를 구분한다. `Name`과 `name`은 서로 다른 변수이다."
        ] },
        { t: "table", head: ["유효한 변수명", "유효하지 않은 변수명", "이유"], rows: [
          ["number", "7number", "숫자로 시작"],
          ["_number", "my number", "공백 포함"],
          ["my_number", "money$", "특수문자 포함"],
          ["Data", "False", "예약어"]
        ] },
        { t: "tip", text: "파이썬 예약어 목록은 `import keyword; print(keyword.kwlist)`로 확인할 수 있다." },
        { t: "code", code: String.raw`import keyword
print(keyword.kwlist)` }
      ]
    },
    {
      title: "2. 자료형(Data Type)",
      blocks: [
        { t: "p", text: "**자료형**이란 데이터의 종류이다. 파이썬은 값을 대입하면 자료형이 자동으로 결정되므로 따로 지정할 필요가 없다." },
        { t: "table", head: ["자료형", "설명", "예시"], rows: [
          ["int (정수형)", "소수점이 없는 숫자", "-10, 0, 42"],
          ["float (실수형)", "소수점이 있는 숫자", "-1.0, 0.0, 3.14"],
          ["str (문자열형)", "따옴표로 감싼 문자들", "\"홍길동\", '010-1111-2222'"]
        ] },
        { t: "warn", text: "문자열은 시작과 끝의 따옴표 종류가 같아야 한다. `\"홍길동'`처럼 섞어 쓰면 오류가 발생한다." },
        { t: "h", text: "[실습 2-1] type()으로 자료형 확인하기" },
        { t: "code", code: String.raw`# 변수 만들기
age = 20
name = "홍길동"
point = 300.0
hp = "010-1111-2222"

# 자료형 확인하기
print(type(age))
print(type(name))
print(type(point))
print(type(hp))`, output: "<class 'int'>\n<class 'str'>\n<class 'float'>\n<class 'str'>",
          note: ["`hp`는 숫자처럼 보이지만 따옴표로 감쌌으므로 str이다."] },
        { t: "h", text: "정수와 문자열은 다르다" },
        { t: "p", text: "정수 `5`는 계산 가능한 숫자이고, 문자열 `\"5\"`는 글자이다. 둘을 `+`로 더하면 **TypeError**가 발생한다." },
        { t: "code", code: String.raw`print(5 + "5")`, output: "TypeError: unsupported operand type(s) for +: 'int' and 'str'" }
      ]
    },
    {
      title: "3. 자료형 변환",
      blocks: [
        { t: "p", text: "서로 다른 자료형을 함께 계산하려면 `int()`, `float()`, `str()` 함수로 자료형을 변환한다." },
        { t: "table", head: ["함수", "하는 일", "예시 → 결과"], rows: [
          ["int()", "정수로 변환 (소수점 이하 버림)", "int(5.7) → 5, int(\"5\") → 5"],
          ["float()", "실수로 변환", "float(5) → 5.0, float(\"5.0\") → 5.0"],
          ["str()", "문자열로 변환", "str(5) → '5'"]
        ] },
        { t: "warn", text: "`int(\"5.0\")`처럼 실수 모양의 문자열을 바로 정수로 바꾸면 **ValueError**가 발생한다." },
        { t: "h", text: "[실습 2-2] 자료형 변환하기" },
        { t: "code", code: String.raw`a = 5
b = 10
c = "200"
d = "300"

print(a + b)
print(float(a + b))
print(b + int(c))
print(str(b) + c)
print(c + d)`, output: "15\n15.0\n210\n10200\n200300",
          note: ["문자열끼리 `+` 하면 **연결**된다: \"200\" + \"300\" → \"200300\"", "`int(c)`로 바꾸면 숫자 덧셈이 된다: 10 + 200 → 210"] },
        { t: "h", text: "문자열 반복: 문자열 * 정수" },
        { t: "p", text: "문자열에 정수를 곱하면 문자열이 그 횟수만큼 **반복**된다." },
        { t: "code", code: String.raw`print("ab" * 3)`, output: "ababab" }
      ]
    },
    {
      title: "4. 산술 연산자",
      blocks: [
        { t: "p", text: "산술 연산자는 숫자 계산을 수행하는 기호이다." },
        { t: "table", head: ["연산자", "뜻", "예시", "결과"], rows: [
          ["+", "더하기", "5 + 2", "7"],
          ["-", "빼기", "5 - 2", "3"],
          ["*", "곱하기", "5 * 2", "10"],
          ["/", "나누기 (실수 결과)", "5 / 2", "2.5"],
          ["//", "나누기 (정수 몫)", "5 // 2", "2"],
          ["%", "나머지", "5 % 2", "1"],
          ["**", "거듭제곱", "5 ** 2", "25"],
          ["( )", "괄호 안 먼저 계산", "2 * (5 + 3)", "16"]
        ] },
        { t: "tip", text: "`/`는 항상 실수(float)를, `//`는 정수 몫을 돌려준다. `%`는 짝수/홀수 판별(`n % 2`)에 자주 쓰인다." },
        { t: "code", code: String.raw`print(5 + 2, 5 - 2, 5 * 2)
print(5 / 2, 5 // 2, 5 % 2)
print(5 ** 2, 2 * (5 + 3))`, output: "7 3 10\n2.5 2 1\n25 16" }
      ]
    },
    {
      title: "5. 입력과 출력",
      blocks: [
        { t: "h", text: "input() — 입력받기" },
        { t: "p", text: "`input(\"안내 메시지\")`는 사용자가 입력한 값을 **항상 문자열(str)**로 돌려준다. 숫자로 계산하려면 `int()`나 `float()`로 변환해야 한다." },
        { t: "code", code: String.raw`n = int(input("정수 입력: "))
f = float(input("실수 입력: "))
print(n + 1, f * 2)`, stdin: "7\n1.5" },
        { t: "tip", text: "이 사이트에서 input()이 들어간 코드를 실행할 때는 코드 아래 **입력값** 칸에 한 줄에 하나씩 값을 적어 두면 차례대로 입력된다." },
        { t: "h", text: "print() — 출력하기" },
        { t: "p", text: "쉼표(`,`)로 여러 값을 나열하면 사이에 공백이 자동으로 들어간다. `+`로 연결하는 방식은 문자열끼리만 가능하다." },
        { t: "h", text: "f-문자열 포매팅" },
        { t: "p", text: "문자열 앞에 `f`를 붙이고 `{ }` 안에 변수나 수식을 넣으면 값이 자동으로 들어간다." },
        { t: "code", code: String.raw`name = input("what is your name?")
print("Nice to meet you, " + name)

age = 20
print(f"나이는 {age}살 입니다.")
print(f"10년 후에 {age + 10}살이 됩니다.")`, stdin: "홍길동" },
        { t: "h", text: "% 문자열 포매팅" },
        { t: "table", head: ["코드", "설명"], rows: [
          ["%d", "정수"], ["%s", "문자열"], ["%f", "실수"], ["%.2f", "소수점 둘째 자리까지"]
        ] },
        { t: "code", code: String.raw`print("나는 커피 %d잔을 마셨다." % 7)
print("%s은 빅데이터 분석에 사용된다." % "파이썬")
print("소수점 표현하기 %f" % 3.14)
print("소수 둘째 자리까지 표현하기 %.2f" % 3.141592)`, output: "나는 커피 7잔을 마셨다.\n파이썬은 빅데이터 분석에 사용된다.\n소수점 표현하기 3.140000\n소수 둘째 자리까지 표현하기 3.14" }
      ]
    },
    {
      title: "6. 종합 실습",
      blocks: [
        { t: "h", text: "[실습 2-3] 커피 주문 프로그램" },
        { t: "code", code: String.raw`coffee = int(input("커피값 입력=>"))
count = int(input("주문 수량=>"))

total = coffee * count

print("총금액:", total)`, stdin: "3000\n5" },
        { t: "h", text: "[실습 2-4] 평균 점수 계산 프로그램" },
        { t: "code", code: String.raw`python_score = int(input("python점수를 입력: "))
c_score = int(input("c 점수를 입력: "))
java_score = int(input("java 점수를 입력: "))

total_score = python_score + c_score + java_score
average_score = total_score / 3

print("당신의 평균 점수는", average_score)
print("당신의 평균 점수는 %.2f" % average_score)`, stdin: "89\n70\n80",
          note: ["`%.2f`를 쓰면 79.66666... 대신 79.67처럼 깔끔하게 출력된다."] }
      ]
    }
  ],
  summaryPoints: [
    "`변수 = 값` : 오른쪽 값을 왼쪽 변수에 저장한다.",
    "자료형은 값에 따라 자동 결정된다: int / float / str. `type()`으로 확인한다.",
    "`int()`, `float()`, `str()`로 자료형을 바꾼다.",
    "`/`는 실수 나눗셈, `//`는 몫, `%`는 나머지, `**`는 거듭제곱.",
    "`input()`은 항상 문자열을 돌려준다 → 숫자 계산 전 반드시 형변환!",
    "f-문자열 `f\"{변수}\"`로 값을 문자열 안에 쉽게 넣는다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 파이썬에서 유효한 변수명이 **아닌** 것은?", options: ["my_name", "_count", "3score", "total_sum", "Data"], answer: 2,
      explain: "변수명은 숫자로 시작할 수 없다." },
    { source: "교재", q: "`x = 10`일 때, `type(x)`의 결과로 올바른 것은?", options: ["<class 'float'>", "<class 'str'>", "<class 'int'>", "<class 'bool'>", "<class 'list'>"], answer: 2,
      explain: "10은 소수점이 없는 정수이므로 int이다. 10.0이었다면 float이 된다." },
    { source: "교재", q: "다음 코드의 실행 결과로 올바른 것은?", code: String.raw`print(17 // 5)`, options: ["3.4", "3", "2", "3.0", "4"], answer: 1,
      explain: "`//`는 정수 몫을 구한다. 17 ÷ 5의 몫은 3, 나머지는 2이다. `/`였다면 3.4가 출력된다." },
    { source: "교재", q: "다음 코드의 실행 결과로 올바른 것은?", code: String.raw`a = "10"
b = "20"
print(a + b)`, options: ["30", "1020", "TypeError 발생", "10 20", "\"1020\" (따옴표 포함)"], answer: 1,
      explain: "a와 b가 모두 문자열이므로 `+`는 문자열 연결을 한다. print는 따옴표 없이 1020을 출력한다." },
    { source: "교재", q: "다음 중 `input()` 함수에 대한 설명으로 올바르지 **않은** 것은?", options: ["사용자로부터 데이터를 입력받는 함수이다.", "괄호 안에 안내 메시지를 넣을 수 있다.", "입력받은 데이터는 항상 문자열(str) 형태로 반환된다.", "입력받은 데이터는 자동으로 정수(int)로 변환된다.", "숫자를 입력받으려면 int() 또는 float()로 변환해야 한다."], answer: 3,
      explain: "input()은 항상 문자열을 돌려준다. 숫자로 쓰려면 int()나 float()로 직접 변환해야 한다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`print(int(7.9))`, options: ["8", "7", "7.9", "ValueError 발생"], answer: 1,
      explain: "int()는 반올림이 아니라 소수점 이하를 **버린다**. 따라서 7이 된다." },
    { source: "추가", q: "다음 중 **오류가 발생하는** 코드는?", options: ["int(\"15\")", "float(\"3.5\")", "int(\"3.5\")", "str(3.5)"], answer: 2,
      explain: "실수 모양의 문자열 \"3.5\"는 int()로 바로 바꿀 수 없어 ValueError가 발생한다. int(float(\"3.5\"))처럼 두 단계로 바꿔야 한다." },
    { source: "추가", q: "`print(f\"합계: {3 + 4}\")`의 실행 결과는?", options: ["합계: {3 + 4}", "합계: 3 + 4", "합계: 7", "f합계: 7"], answer: 2,
      explain: "f-문자열의 중괄호 안 수식은 계산된 결과로 바뀐다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print(10 / 4)
print(10 // 4)
print(10 % 4)`, answer: "2.5\n2\n2",
      explain: "`/`는 실수 나눗셈(2.5), `//`는 몫(2), `%`는 나머지(2)이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`a = "3"
b = 4
print(a * b)`, answer: "3333",
      explain: "문자열 × 정수는 문자열을 그 횟수만큼 반복한다. \"3\"을 4번 반복하여 3333이 된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`x = 7
x = x + 3
print(x, x ** 2)`, answer: "10 100",
      explain: "x에 7+3=10이 다시 저장된다. 쉼표로 출력하면 사이에 공백이 들어간다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("%.1f" % 2.345)
print("%d개" % 12)`, answer: "2.3\n12개",
      explain: "`%.1f`는 소수 첫째 자리까지 표시한다. `%d`에는 정수가 들어간다." }
  ],
  coding: [
    { id: "c2-1", level: 1, title: "자기소개 출력하기",
      desc: "이름과 나이를 차례로 입력받아 `안녕하세요, 홍길동님! 내년에는 21살이 됩니다.` 형식으로 출력하시오. (나이는 1을 더해서 출력)",
      inputDesc: "첫째 줄: 이름\n둘째 줄: 나이(정수)", outputDesc: "안녕하세요, 이름님! 내년에는 (나이+1)살이 됩니다.",
      starter: String.raw`name = input("이름: ")
age = input("나이: ")
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "홍길동\n20", expected: "안녕하세요, 홍길동님! 내년에는 21살이 됩니다." },
               { stdin: "김파이\n19", expected: "안녕하세요, 김파이님! 내년에는 20살이 됩니다." } ],
      hint: "input()은 문자열을 돌려준다. 나이에 1을 더하려면 int()로 바꿔야 한다. 쉼표(,)로 나열하면 값 사이에 공백이 자동으로 들어가 형식이 달라질 수 있다. f-문자열을 쓰면 형식을 정확히 맞출 수 있다.",
      solution: String.raw`name = input("이름: ")
age = int(input("나이: "))
print(f"안녕하세요, {name}님! 내년에는 {age + 1}살이 됩니다.")` },
    { id: "c2-2", level: 1, title: "몫과 나머지",
      desc: "두 정수 a, b를 입력받아 a를 b로 나눈 **몫**과 **나머지**를 `몫: 3, 나머지: 2` 형식으로 출력하시오.",
      inputDesc: "첫째 줄: a\n둘째 줄: b", outputDesc: "몫: (a//b), 나머지: (a%b)",
      starter: String.raw`a = int(input())
b = int(input())
`,
      tests: [ { stdin: "17\n5", expected: "몫: 3, 나머지: 2" }, { stdin: "100\n7", expected: "몫: 14, 나머지: 2" }, { stdin: "8\n4", expected: "몫: 2, 나머지: 0" } ],
      hint: "몫은 `//`, 나머지는 `%` 연산자를 사용한다. 쉼표(,)로 나열하면 값 사이에 공백이 자동으로 들어가 형식이 달라질 수 있다. f-문자열을 쓰면 형식을 정확히 맞출 수 있다.",
      solution: String.raw`a = int(input())
b = int(input())
print(f"몫: {a // b}, 나머지: {a % b}")` },
    { id: "c2-3", level: 2, title: "평균 점수 계산기",
      desc: "세 과목 점수(정수)를 입력받아 총점과 평균을 출력하시오. 평균은 **소수점 둘째 자리까지** 출력한다. (예: 90.00처럼 끝자리 0도 표시)",
      inputDesc: "세 줄에 걸쳐 점수 3개", outputDesc: "첫째 줄: 총점: (합계)\n둘째 줄: 평균: (소수점 둘째 자리)",
      starter: String.raw`kor = int(input())
eng = int(input())
math = int(input())
`,
      tests: [ { stdin: "89\n70\n80", expected: "총점: 239\n평균: 79.67" }, { stdin: "100\n100\n95", expected: "총점: 295\n평균: 98.33" }, { stdin: "90\n90\n90", expected: "총점: 270\n평균: 90.00" } ],
      hint: "`\"평균: %.2f\" % avg` 또는 `f\"평균: {avg:.2f}\"`를 사용한다.",
      solution: String.raw`kor = int(input())
eng = int(input())
math = int(input())
total = kor + eng + math
avg = total / 3
print("총점:", total)
print("평균: %.2f" % avg)` },
    { id: "c2-4", level: 2, title: "초를 분과 초로 바꾸기",
      desc: "초(정수)를 입력받아 `N분 M초` 형식으로 출력하시오. 예: 125 → `2분 5초`",
      inputDesc: "초(정수) 하나", outputDesc: "N분 M초",
      starter: String.raw`sec = int(input())
`,
      tests: [ { stdin: "125", expected: "2분 5초" }, { stdin: "3600", expected: "60분 0초" }, { stdin: "59", expected: "0분 59초" } ],
      hint: "1분 = 60초. 분은 `sec // 60`, 남은 초는 `sec % 60`.",
      solution: String.raw`sec = int(input())
print(f"{sec // 60}분 {sec % 60}초")` }
  ]
});
