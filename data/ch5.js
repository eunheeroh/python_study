registerChapter({
  id: 5,
  title: "while / break / continue",
  short: "while 반복문",
  summary: "조건이 참인 동안 같은 작업을 되풀이하는 while문과, 반복의 흐름을 바꾸는 break·continue를 배우고 이를 활용해 덧셈·뺄셈 문제 프로그램을 만듭니다.",
  objectives: [
    "while문의 기본 구조와 동작 원리를 이해하고 활용할 수 있다.",
    "break와 continue의 역할을 설명하고 프로그램에 적용할 수 있다."
  ],
  keywords: ["반복문(loop)", "while", "조건식", "들여쓰기", "무한 반복", "while True", "break", "continue", "end=' '", "random.randint()"],
  sections: [
    {
      title: "1. 반복처리를 위한 while문",
      blocks: [
        { t: "p", text: "프로그래밍에서 같은 작업을 여러 번 되풀이해야 할 때 **반복문(loop)**을 사용한다. 파이썬의 대표적인 반복문은 `while`문과 `for`문이며, 이 장에서는 `while`문을 배운다." },
        { t: "p", text: "`while`문은 **조건식이 참(True)인 동안** 지정된 명령문을 반복 실행한다. 조건식이 거짓(False)이 되면 반복을 멈추고 while문 다음 코드로 이동한다." },
        { t: "h", text: "while문의 기본 구조" },
        { t: "code", code: String.raw`while 조건식:
    참일 때 반복할 명령문 1
    참일 때 반복할 명령문 2
    ...`, noCheck: true },
        { t: "list", items: [
          "반복할 명령문은 반드시 **들여쓰기(indentation)**하여 작성한다.",
          "들여쓰기가 되어 있지 않은 코드는 while문의 반복 대상에 포함되지 않는다.",
          "실행 흐름: 조건식 검사 → 참이면 들여쓰기된 명령문 실행 → 다시 조건식 검사 → … → 거짓이 되면 반복을 끝내고 while문 다음 코드 실행"
        ] },
        { t: "h", text: "[소스코드 5-1] 1부터 4까지 출력하기" },
        { t: "code", code: String.raw`i = 1
while i < 5:
    print(i)
    i += 1

print("끝")`, output: "1\n2\n3\n4\n끝",
          note: [
            "1번째 줄: 반복 횟수를 제어할 변수 i를 1로 초기화한다.",
            "2번째 줄: i가 5보다 작은 동안 반복한다. i가 5가 되면 멈춘다.",
            "4번째 줄: i를 1씩 증가시킨다. 이 줄이 없으면 i는 항상 1이므로 무한 반복에 빠진다.",
            "6번째 줄: 들여쓰기가 없으므로 while문 밖의 코드이다. 반복이 끝난 뒤 한 번 실행된다."
          ] },
        { t: "warn", text: "while문 안에서 반복 변수의 값을 바꾸지 않으면 조건식이 항상 참이 되어 **무한 반복(infinite loop)**에 빠진다. 반복문 안에서 조건식의 결과가 변할 수 있도록 반드시 코드를 작성해야 한다." },
        { t: "tip", text: "`i += 1`은 `i = i + 1`을 줄여 쓴 것이다. 마찬가지로 `i -= 1`은 `i = i - 1`이다." }
      ]
    },
    {
      title: "2. break문",
      blocks: [
        { t: "p", text: "`break`문은 반복문 안에서 사용하며, 실행되는 순간 **조건식과 관계없이 즉시 반복을 종료**한다. 주로 특정 조건을 만족했을 때 반복을 멈추고 싶을 때 쓴다." },
        { t: "p", text: "while문의 조건이 아직 참이어도 반복을 강제로 중단시키며, break가 실행되면 while문 바로 다음 코드로 실행 흐름이 이동한다." },
        { t: "h", text: "[소스코드 5-2] 7에서 반복 멈추기" },
        { t: "code", code: String.raw`i = 1
while i < 20:
    print(i)
    if i == 7:
        break
    i += 1`, output: "1\n2\n3\n4\n5\n6\n7",
          note: [
            "2번째 줄: 조건만 보면 1부터 19까지 출력되어야 한다.",
            "4~5번째 줄: i가 7이 되면 break가 실행되어 while문을 즉시 빠져나간다. 그래서 1~7까지만 출력된다.",
            "6번째 줄: break가 실행된 회차에는 이 줄이 실행되지 않는다."
          ] },
        { t: "tip", text: "`break`는 자신을 감싸고 있는 **가장 가까운 반복문 하나만** 종료한다. 반복문 안에 반복문이 있는(중첩 반복문) 경우 이 점에 유의하자." }
      ]
    },
    {
      title: "3. continue문",
      blocks: [
        { t: "p", text: "`continue`문은 반복문 안에서 사용하며, 실행되는 순간 continue **아래의 나머지 코드를 건너뛰고** 다시 while문의 조건식 검사로 돌아간다." },
        { t: "p", text: "break와 달리 반복 자체를 끝내지 않고 **현재 회차만 건너뛴다**. 특정 조건에서 일부 코드의 실행만 생략하고 반복은 계속 진행하고 싶을 때 쓴다." },
        { t: "h", text: "[소스코드 5-3] 3의 배수 자리에 ★ 출력하기" },
        { t: "code", code: String.raw`i = 0
while i < 21:
    i += 1
    if i % 3 == 0:
        print("★", end=' ')
        continue
    print(i, end=' ')`, output: "1 2 ★ 4 5 ★ 7 8 ★ 10 11 ★ 13 14 ★ 16 17 ★ 19 20 ★",
          note: [
            "4~6번째 줄: i가 3의 배수이면 ★을 출력하고 continue를 실행한다. 그러면 7번째 줄을 건너뛰고 2번째 줄 조건식 검사로 돌아간다.",
            "7번째 줄: i가 3의 배수가 아닐 때만 실행된다."
          ] },
        { t: "tip", text: "`print(..., end=' ')`는 출력 끝에 줄바꿈 대신 공백을 넣어서 **같은 줄에 이어서** 출력되게 하는 옵션이다." }
      ]
    },
    {
      title: "4. break와 continue 비교",
      blocks: [
        { t: "p", text: "break와 continue는 모두 반복문의 흐름을 제어하는 키워드이지만 동작 방식이 다르다." },
        { t: "table", head: ["구분", "break", "continue"], rows: [
          ["기능", "반복문을 즉시 종료한다.", "현재 반복 회차를 건너뛴다."],
          ["반복 지속", "반복 자체를 종료한다.", "반복은 계속된다."],
          ["실행 흐름", "while문 다음 코드로 이동한다.", "while문의 조건식 검사로 되돌아간다."],
          ["사용 예", "특정 값을 찾으면 종료", "특정 값만 건너뛰고 나머지 처리"]
        ] }
      ]
    },
    {
      title: "5. 실습: 덧셈 연산 문제 프로그램",
      blocks: [
        { t: "p", text: "while문과 조건문을 함께 쓰면 간단한 게임이나 퀴즈 프로그램을 만들 수 있다. 1~10 사이의 랜덤한 두 수를 더하는 문제를 내는 프로그램을 만들어 보자." },
        { t: "h", text: "프로그램 조건" },
        { t: "list", items: [
          "1~10까지 랜덤하게 숫자를 제공한다.",
          "정답이면 \"정답\"을 출력하고 점수 10점을 추가한다.",
          "오답이면 \"오답\"을 출력하고 남은 기회를 표시한다.",
          "3번의 기회를 모두 사용하면 게임이 종료된다.",
          "종료 후 이름과 점수를 출력한다."
        ] },
        { t: "h", text: "[소스코드 5-5] 덧셈 문제 게임" },
        { t: "code", code: String.raw`import random
cnt = 3          # 기회제공 초기 값
score = 0
print("문제풀이를 시작하려면 Enter키를 치세요")
input()
name = input("이름입력=>")
while True:
    x = random.randint(1, 10)
    y = random.randint(1, 10)

    print(f"{x} + {y} = ", end="")

    answer = int(input())   # 사용자 입력받기

    if answer == x + y:
        print("정답")
        score = score + 10
    else:
        print("오답, 남은 기회 %d" % (cnt - 1))
        cnt = cnt - 1
        if cnt == 0:
            break
print(name, "님의 점수는=>", score)`, stdin: "\n홍길동\n7\n12\n1\n1\n1",
          note: [
            "1번째 줄: 랜덤 숫자를 만들기 위해 random 모듈을 불러온다.",
            "2~3번째 줄: 기회(cnt)를 3, 점수(score)를 0으로 초기화한다.",
            "`while True`는 조건식이 항상 참이므로 무한 반복을 만든다. **break를 만나야만** 종료된다.",
            "`random.randint(1, 10)`은 1 이상 10 이하의 랜덤 정수를 만든다.",
            "오답이면 기회를 1 줄이고, 기회가 0이 되면 break로 반복을 끝낸다.",
            "마지막 줄: 게임 종료 후 이름과 최종 점수를 출력한다."
          ] },
        { t: "tip", text: "문제가 랜덤으로 나오므로 실행할 때마다 결과가 다르다. 입력값 칸에는 첫 줄(Enter용 빈 줄), 이름, 답들을 차례로 적는다." }
      ]
    },
    {
      title: "6. 실습: 뺄셈 연산 문제 프로그램",
      blocks: [
        { t: "p", text: "덧셈 프로그램을 응용해 뺄셈 문제 프로그램을 만들어 보자. 음수가 나오지 않도록 **큰 수에서 작은 수를 빼야** 하므로, 두 수의 크기를 비교해 자리를 바꾸는 처리가 필요하다." },
        { t: "h", text: "[소스코드 5-6] 뺄셈 문제 게임" },
        { t: "code", code: String.raw`import random

# 초기 설정
chance = 3    # 기회
score = 0     # 점수

print("뺄셈 문제를 풀 준비가 되면 Enter키를 누르세요.")
input()
name = input("이름을 입력하세요: ")

while chance > 0:
    a = random.randint(1, 10)
    b = random.randint(1, 10)

    # 뺄셈이므로 a가 b보다 크거나 같도록 조정
    if a < b:
        a, b = b, a

    print(f"{a} - {b} = ", end="")

    user_answer = int(input())   # 사용자의 답 입력 받기

    if user_answer == a - b:
        print("정답입니다.")
        score += 10              # 점수 증가
    else:
        chance -= 1              # 남은 기회 감소
        print(f"틀렸습니다. 남은 기회: {chance}")

# 게임 종료 후 점수 출력
print(f"{name}님의 최종 점수는 {score}점입니다.")`, stdin: "\n홍길동\n4\n0\n10\n10\n10",
          note: [
            "`while chance > 0`은 기회가 남아 있는 동안 반복한다. 덧셈 프로그램의 `while True` + break와 달리 **조건에 의해 자연스럽게 종료**되는 방식이다.",
            "`a, b = b, a`로 두 변수의 값을 간단히 서로 교환할 수 있다."
          ] }
      ]
    },
    {
      title: "7. 참고: 실행 시각화 도구와 AI 활용",
      blocks: [
        { t: "h", text: "Python Tutor" },
        { t: "p", text: "**Python Tutor**(https://pythontutor.com)는 코드가 실행되는 과정을 단계별로 시각화해 주는 웹 도구이다. 변수의 변화, 실행 순서, 메모리 상태를 한눈에 볼 수 있어 반복문의 동작 원리를 이해하는 데 매우 유용하다." },
        { t: "list", items: [
          "코드를 입력하고 **Visualize Execution** 버튼을 클릭한다.",
          "**Next / Prev** 버튼으로 한 줄씩 실행 과정을 따라간다.",
          "while문의 조건 검사, 변수 값 변화, break/continue의 동작을 직접 확인해 보자."
        ] },
        { t: "h", text: "숭실대 AI 활용" },
        { t: "p", text: "숭실대학교 AI 활용 사이트(ssu.factchat.bot)에서 다양한 AI 모델을 사용할 수 있다. 이 장에서 만든 코드를 AI에게 전달해 GUI(그래픽 사용자 인터페이스) 버전으로 바꿔 보는 실습을 할 수 있다." },
        { t: "list", items: [
          "AI 모델(예: Claude Sonnet)을 선택한다.",
          "프롬프트 입력란에 \"Tkinter 사용 아래 코드 GUI로 변경\"이라고 쓰고 본인의 코드를 붙여넣는다.",
          "AI가 생성한 파일을 다운로드하여 VS Code에서 실행한다."
        ] }
      ]
    }
  ],
  summaryPoints: [
    "`while 조건식:` — 조건식이 참인 동안 들여쓰기된 명령문을 반복한다.",
    "반복 변수를 바꾸지 않으면 조건이 계속 참이 되어 **무한 반복**에 빠진다.",
    "`break` — 조건과 관계없이 반복을 즉시 종료하고 while문 다음 코드로 이동한다.",
    "`continue` — 아래 코드를 건너뛰고 조건식 검사로 돌아가 다음 회차를 진행한다.",
    "`while True:`는 무한 반복이므로 반드시 break로 빠져나갈 조건을 만들어야 한다.",
    "`print(..., end=' ')`로 줄바꿈 없이 같은 줄에 이어서 출력할 수 있다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 while문에 대한 설명으로 올바른 것은?", options: [
        "while문은 조건이 거짓일 때 반복을 실행한다.",
        "while문의 반복 대상 코드는 들여쓰기 없이 작성한다.",
        "while문은 조건이 참인 동안 명령문을 반복 실행한다.",
        "while문은 반드시 for문과 함께 사용해야 한다.",
        "while문의 조건식에는 비교 연산자를 사용할 수 없다."], answer: 2,
      explain: "while문은 조건식이 참(True)인 동안 들여쓰기된 명령문을 반복 실행한다. 조건이 거짓이 되면 반복을 멈추고 다음 코드로 넘어간다. 반복 대상 코드는 반드시 들여쓰기해야 한다." },
    { source: "교재", q: "다음 코드의 실행결과로 올바른 것은?", code: String.raw`i = 1
while i <= 3:
    print(i, end=' ')
    i += 1`, options: ["1 2 3 4", "1 2 3", "0 1 2 3", "1 2", "무한 반복"], answer: 1,
      explain: "i는 1부터 1씩 증가한다. i <= 3 조건에 의해 i가 1, 2, 3일 때 출력되고, i가 4가 되면 조건이 거짓이 되어 반복이 끝난다. 따라서 1 2 3이다." },
    { source: "교재", q: "break문에 대한 설명으로 올바르지 **않은** 것은?", options: [
        "break는 반복문 안에서 사용된다.",
        "break가 실행되면 while문의 반복이 즉시 종료된다.",
        "break는 while문의 조건이 참이어도 반복을 중단한다.",
        "break는 현재 회차만 건너뛰고 다음 반복을 진행한다.",
        "break가 실행되면 while문 다음 코드로 이동한다."], answer: 3,
      explain: "④번은 continue의 설명이다. break는 현재 회차를 건너뛰는 것이 아니라 반복문 전체를 즉시 종료한다." },
    { source: "교재", q: "다음 코드의 실행결과로 올바른 것은?", code: String.raw`i = 0
while i < 5:
    i += 1
    if i == 3:
        continue
    print(i, end=' ')`, options: ["1 2 3 4 5", "1 2 4 5", "1 2", "0 1 2 4 5", "1 2 3"], answer: 1,
      explain: "i가 1, 2, 3, 4, 5 순서로 변한다. i가 3일 때 continue가 실행되어 print(i)를 건너뛴다. 따라서 3을 제외한 1 2 4 5가 출력된다." },
    { source: "교재", q: "다음 코드의 실행결과가 10, 8, 6(한 줄에 하나씩)일 때, 6번째 줄 빈칸에 들어갈 코드는?", code: String.raw`i = 10
while i > 0:
    print(i)
    i -= 2
    if i == 4:
        ________`, options: ["continue", "pass", "break", "return", "exit"], answer: 2,
      explain: "i가 10에서 시작해 2씩 감소한다. 10 → 8 → 6 → 4로 변하며, i가 4가 되었을 때 break가 실행되면 반복이 종료된다. 따라서 10, 8, 6만 출력되고 4는 출력되지 않는다." },
    { source: "추가", q: "다음 코드를 실행하면 어떻게 되는가?", code: String.raw`i = 1
while i < 5:
    print(i)
print("끝")`, options: ["1 2 3 4가 출력되고 끝이 출력된다.", "1이 끝없이 출력된다(무한 반복).", "아무것도 출력되지 않는다.", "끝만 출력된다."], answer: 1,
      explain: "반복문 안에서 i를 증가시키지 않으므로 i < 5가 계속 참이다. 1이 끝없이 출력되는 무한 반복에 빠진다." },
    { source: "추가", q: "`while True:`로 시작하는 반복문에 대한 설명으로 올바른 것은?", options: [
        "한 번만 실행되고 끝난다.", "조건식이 항상 참이므로 break를 만나야 종료된다.", "문법 오류가 발생한다.", "continue를 만나면 반복이 종료된다."], answer: 1,
      explain: "`while True`는 조건이 항상 참인 무한 반복이다. 반복을 끝내려면 내부에서 break가 실행되어야 한다. continue는 다음 회차로 넘어갈 뿐 종료하지 않는다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`a = 3
b = 8
if a < b:
    a, b = b, a
print(a, b)`, options: ["3 8", "8 3", "8 8", "3 3"], answer: 1,
      explain: "`a, b = b, a`는 두 변수의 값을 서로 교환한다. a < b가 참이므로 교환되어 8 3이 출력된다." },
    { source: "추가", q: "`print(i, end=' ')`에서 `end=' '`의 역할은?", options: [
        "출력을 끝낸다.", "출력 끝에 줄바꿈 대신 공백을 넣어 같은 줄에 이어서 출력한다.", "i 앞에 공백을 넣는다.", "반복문을 종료한다."], answer: 1,
      explain: "print()는 기본적으로 출력 후 줄을 바꾼다. end=' '를 주면 줄바꿈 대신 공백이 붙어 다음 출력이 같은 줄에 이어진다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`i = 1
while i <= 10:
    print(i)
    i *= 2`, answer: "1\n2\n4\n8",
      explain: "i가 1 → 2 → 4 → 8 → 16으로 2배씩 커진다. 16이 되면 i <= 10이 거짓이 되어 반복이 끝난다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`i = 0
while i < 6:
    i += 1
    if i % 2 == 0:
        continue
    print(i, end=' ')`, answer: "1 3 5",
      explain: "i가 짝수일 때는 continue로 print를 건너뛰므로 홀수 1, 3, 5만 같은 줄에 출력된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`n = 0
total = 0
while True:
    n += 1
    total += n
    if total > 10:
        break
print(n, total)`, answer: "5 15",
      explain: "total은 1, 3, 6, 10, 15로 늘어난다. 15가 되어 10을 넘는 순간(n=5) break로 빠져나온다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`i = 5
while i > 0:
    i -= 2
    print(i)`, answer: "3\n1\n-1",
      explain: "i가 5 → 3 → 1 → -1로 줄어든다. 감소 후에 출력하므로 -1까지 출력되고, 그 다음 조건 i > 0이 거짓이 되어 끝난다." }
  ],
  coding: [
    { id: "c5-1", level: 1, title: "1부터 n까지의 합",
      desc: "정수 n을 입력받아 **while문**으로 1부터 n까지의 합을 구해 `합계: 55` 형식으로 출력하시오.",
      inputDesc: "정수 n (1 이상)", outputDesc: "합계: (1부터 n까지의 합)",
      starter: String.raw`n = int(input())
i = 1
total = 0
# 여기에 while문을 작성하세요
`,
      tests: [ { stdin: "10", expected: "합계: 55" }, { stdin: "100", expected: "합계: 5050" }, { stdin: "1", expected: "합계: 1" } ],
      hint: "`while i <= n:` 안에서 `total += i`를 하고 `i += 1`로 i를 증가시킨다. 출력은 반복이 끝난 뒤(들여쓰기 없이) 한 번만 한다.",
      solution: String.raw`n = int(input())
i = 1
total = 0
while i <= n:
    total += i
    i += 1
print(f"합계: {total}")` },
    { id: "c5-2", level: 1, title: "카운트다운",
      desc: "정수 n을 입력받아 n부터 1까지 한 줄에 하나씩 출력한 뒤, 마지막 줄에 `발사!`를 출력하시오.",
      inputDesc: "정수 n (1 이상)", outputDesc: "n, n-1, …, 1을 한 줄에 하나씩 출력하고 마지막 줄에 발사!",
      starter: String.raw`n = int(input())
`,
      tests: [ { stdin: "3", expected: "3\n2\n1\n발사!" }, { stdin: "5", expected: "5\n4\n3\n2\n1\n발사!" } ],
      hint: "`while n > 0:` 안에서 n을 출력하고 `n -= 1`로 1씩 줄인다.",
      solution: String.raw`n = int(input())
while n > 0:
    print(n)
    n -= 1
print("발사!")` },
    { id: "c5-3", level: 2, title: "0이 나올 때까지 양수만 더하기",
      desc: "정수를 한 줄에 하나씩 계속 입력받다가 **0이 입력되면 입력을 멈춘다**. 입력된 수 중 **음수는 건너뛰고(continue)** 양수만 더해, 더한 수의 개수와 합계를 출력하시오. (`while True`와 `break`, `continue`를 사용해 보자.)",
      inputDesc: "정수가 한 줄에 하나씩 주어지며, 마지막 줄은 0", outputDesc: "첫째 줄: 개수: (더한 양수의 개수)\n둘째 줄: 합계: (양수의 합)",
      starter: String.raw`count = 0
total = 0
while True:
    num = int(input())
    # 여기에 코드를 작성하세요

print(f"개수: {count}")
print(f"합계: {total}")
`,
      tests: [ { stdin: "10\n-5\n20\n30\n0", expected: "개수: 3\n합계: 60" },
               { stdin: "-1\n-2\n0", expected: "개수: 0\n합계: 0" },
               { stdin: "7\n0", expected: "개수: 1\n합계: 7" } ],
      hint: "먼저 `if num == 0: break`로 종료를 검사하고, `if num < 0: continue`로 음수를 건너뛴 뒤 count와 total을 늘린다.",
      solution: String.raw`count = 0
total = 0
while True:
    num = int(input())
    if num == 0:
        break
    if num < 0:
        continue
    count += 1
    total += num

print(f"개수: {count}")
print(f"합계: {total}")` },
    { id: "c5-4", level: 2, title: "업다운 숫자 맞히기",
      desc: "첫째 줄에 정답 숫자가 주어지고, 둘째 줄부터 추측한 숫자가 한 줄에 하나씩 주어진다. 추측할 때마다 정답보다 작으면 `UP`, 크면 `DOWN`을 출력하고, 맞히면 `정답! N번 만에 맞혔습니다.`를 출력한 뒤 반복을 끝내시오. (N은 추측한 횟수)",
      inputDesc: "첫째 줄: 정답 숫자\n둘째 줄부터: 추측한 숫자 (반드시 언젠가 정답이 입력됨)", outputDesc: "추측마다 UP 또는 DOWN, 맞히면 정답! N번 만에 맞혔습니다.",
      starter: String.raw`secret = int(input())
count = 0
while True:
    guess = int(input())
    # 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "37\n50\n25\n37", expected: "DOWN\nUP\n정답! 3번 만에 맞혔습니다." },
               { stdin: "8\n8", expected: "정답! 1번 만에 맞혔습니다." },
               { stdin: "60\n10\n20\n90\n70\n60", expected: "UP\nUP\nDOWN\nDOWN\n정답! 5번 만에 맞혔습니다." } ],
      hint: "입력을 받을 때마다 `count += 1`을 한다. `if guess < secret` → UP, `elif guess > secret` → DOWN, `else` → 정답 출력 후 `break`.",
      solution: String.raw`secret = int(input())
count = 0
while True:
    guess = int(input())
    count += 1
    if guess < secret:
        print("UP")
    elif guess > secret:
        print("DOWN")
    else:
        print(f"정답! {count}번 만에 맞혔습니다.")
        break` },
    { id: "c5-5", level: 1, title: "3의 배수 한 줄에 출력하기",
      desc: "정수 n을 입력받아 1부터 n까지의 수 중 **3의 배수만** 한 줄에 공백으로 구분해 출력하시오. (**while문**과 `print(..., end=\" \")`를 사용해 보자.) 3의 배수가 하나도 없으면 아무것도 출력하지 않는다.",
      inputDesc: "정수 n (1 이상)", outputDesc: "3의 배수를 한 줄에 공백으로 구분하여 출력 (예: 3 6 9)",
      starter: String.raw`n = int(input())
i = 1
# 여기에 while문을 작성하세요
`,
      tests: [ { stdin: "10", expected: "3 6 9" }, { stdin: "15", expected: "3 6 9 12 15" }, { stdin: "2", expected: "" } ],
      hint: "`while i <= n:` 안에서 `if i % 3 == 0:`이면 `print(i, end=\" \")`로 출력하고, 조건과 관계없이 `i += 1`로 i를 증가시킨다. 줄 끝에 남는 공백은 채점에 영향을 주지 않는다.",
      solution: String.raw`n = int(input())
i = 1
while i <= n:
    if i % 3 == 0:
        print(i, end=" ")
    i += 1` }
  ]
});
