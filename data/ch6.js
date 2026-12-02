registerChapter({
  id: 6,
  title: "리스트 · range 함수 · for 반복문",
  short: "for와 range",
  summary: "여러 값을 한 변수에 담는 리스트, 연속된 정수를 만드는 range() 함수, 그리고 정해진 범위를 하나씩 꺼내며 반복하는 for문을 배우고 while문과 비교합니다.",
  objectives: [
    "리스트 자료형의 개념과 생성 방법을 이해한다.",
    "range() 함수의 사용법과 다양한 파라미터 활용법을 익힌다.",
    "for 반복문의 기본 문법과 활용 방법을 학습한다.",
    "while문과 for문의 차이를 이해하고 적절히 사용할 수 있다."
  ],
  keywords: ["while 복습", "리스트", "[ ]", "인덱스", "음수 인덱스", "list()", "range()", "start/stop/step", "len()", "for문", "random.choice()"],
  sections: [
    {
      title: "1. 반복처리를 위한 while 복습",
      blocks: [
        { t: "p", text: "for문을 배우기 전에 while문을 간단히 복습해 보자. **while문**은 조건이 참(True)인 동안 명령문을 반복 실행하는 구문이며, 반복할 명령문은 반드시 **들여쓰기**해야 한다." },
        { t: "code", code: String.raw`while 조건식:
    참일때 반복할 명령문 1
    참일때 반복할 명령문 2
    ...`, noCheck: true },
        { t: "h", text: "[소스코드 6-1] 로그인 시스템" },
        { t: "p", text: "사용자가 올바른 비밀번호를 입력하거나 최대 시도 횟수(3회)를 넘기면 반복이 끝난다." },
        { t: "code", code: String.raw`# 정답 비밀번호 설정
correct_password = "python123"
# 현재 시도 횟수 (초기값 0)
attempts = 0
# 최대 허용 시도 횟수
max_attempts = 3

# 시도 횟수가 최대 횟수 미만인 동안 반복
while attempts < max_attempts:
    user_input = input("비밀번호를 입력하세요: ")
    attempts += 1  # 시도 횟수 1 증가

    if user_input == correct_password:  # 입력값이 정답과 일치하면
        print("로그인 성공!")
        break  # 반복문 종료
    else:
        remaining = max_attempts - attempts  # 남은 기회 계산
        if remaining > 0:
            print(f"틀렸습니다. 남은 기회: {remaining}번")

print("계정이 잠겼습니다!")`, stdin: "123\np123\n234",
          note: [
            "`attempts < max_attempts` 조건이 참인 동안(0, 1, 2회째) 반복한다.",
            "정답을 입력하면 `break`로 반복문을 즉시 빠져나간다.",
            "틀리면 남은 기회(`max_attempts - attempts`)를 계산해 알려 준다. 남은 기회가 0이면 안내 없이 반복이 끝난다."
          ] },
        { t: "warn", text: "마지막 줄 `print(\"계정이 잠겼습니다!\")`는 **반복문 바깥**에 있으므로, 로그인에 성공해 `break`로 빠져나온 경우에도 실행된다. 입력값 칸을 `1234`, `python123`으로 바꿔 실행해 보자. 성공했을 때는 출력되지 않게 하려면 마지막 줄을 `if attempts == max_attempts and user_input != correct_password:` 같은 조건 아래에 두면 된다." }
      ]
    },
    {
      title: "2. 리스트",
      blocks: [
        { t: "p", text: "**리스트(list)**는 여러 개의 값을 하나의 변수에 저장할 수 있는 자료형이다. 서로 관련된 데이터를 묶어서 관리할 때 매우 유용하다." },
        { t: "h", text: "리스트의 값 지정 방식" },
        { t: "p", text: "대괄호 `[ ]` 안에 **쉼표**로 구분하여 여러 항목을 적는다. 숫자, 문자열 등 다양한 자료형의 값을 저장할 수 있다." },
        { t: "code", code: String.raw`scores = [90, 80, 70, 60, 50]
ages = [20, 21, 19, 21, 22]
names = ['kim', 'lee', 'park', 'choi', 'han']
print(scores)
print(names)`, output: "[90, 80, 70, 60, 50]\n['kim', 'lee', 'park', 'choi', 'han']" },
        { t: "h", text: "리스트 인덱스" },
        { t: "p", text: "리스트의 각 항목에는 순서를 나타내는 **인덱스(index)**가 붙는다. 인덱스는 **0부터** 시작하며, **음수 인덱스**를 쓰면 뒤에서부터 접근할 수 있다. `리스트[인덱스]` 형식으로 항목을 꺼낸다." },
        { t: "table", head: ["항목", "\"사과\"", "\"바나나\"", "\"딸기\"", "\"포도\"", "\"수박\""], rows: [
          ["인덱스", "0", "1", "2", "3", "4"],
          ["음수 인덱스", "-5", "-4", "-3", "-2", "-1"]
        ] },
        { t: "code", code: String.raw`fruits = ["사과", "바나나", "딸기", "포도", "수박"]
print(fruits[0])
print(fruits[2])
print(fruits[-1])`, output: "사과\n딸기\n수박",
          note: ["인덱스 0은 첫 번째 항목, 인덱스 -1은 마지막 항목을 가리킨다."] },
        { t: "h", text: "리스트 생성하기" },
        { t: "p", text: "리스트는 대괄호 `[ ]`를 직접 쓰거나 `list()` 함수를 써서 만든다. 빈 리스트와 내용이 있는 리스트 모두 두 방법으로 만들 수 있다." },
        { t: "code", code: String.raw`# 빈 리스트 만들기
a = []
print(a)
a = list()
print(a)

# 내용 있는 리스트 만들기
a = [10, 20, 30]
print(a)
a = list([10, 20, 30])
print(a)`, output: "[]\n[]\n[10, 20, 30]\n[10, 20, 30]" },
        { t: "warn", text: "소괄호 `( )`로 감싼 `(1, 2, 3)`은 리스트가 아니라 **튜플(tuple)**이다. 리스트는 반드시 대괄호 `[ ]`를 사용한다." }
      ]
    },
    {
      title: "3. range 함수",
      blocks: [
        { t: "p", text: "`range()` 함수는 **연속된 정수**를 만들어 주는 함수로, 주로 for 반복문에서 반복 횟수를 지정할 때 사용한다." },
        { t: "h", text: "range 함수의 기본 형태 3가지" },
        { t: "table", head: ["형태", "설명", "예시 → 생성되는 수"], rows: [
          ["range(stop)", "0부터 stop-1까지", "range(5) → 0, 1, 2, 3, 4"],
          ["range(start, stop)", "start부터 stop-1까지", "range(2, 6) → 2, 3, 4, 5"],
          ["range(start, stop, step)", "start부터 stop-1까지 step 간격으로", "range(1, 10, 3) → 1, 4, 7"]
        ] },
        { t: "h", text: "파라미터 설명" },
        { t: "list", items: [
          "**시작값(start)**: 수열이 시작되는 첫 번째 값. 생략하면 0.",
          "**종료값(stop)**: 끝나는 기준 값. 이 값은 결과에 **포함되지 않는다**.",
          "**증가값(step)**: 값이 증가(또는 감소)하는 간격. 생략하면 1. 음수이면 감소한다."
        ] },
        { t: "h", text: "for문에서 range 함수 파라미터 생략하기" },
        { t: "p", text: "다음 두 코드는 동일한 결과를 출력한다. 세 번째 파라미터(증가값)를 생략하면 기본값 1이 적용된다." },
        { t: "code", code: String.raw`for n in range(1, 11, 1):
    print("Count %d" % n)
print("종료합니다.")`, output: "Count 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\n종료합니다." },
        { t: "code", code: String.raw`for n in range(1, 11):
    print("Count %d" % n)
print("종료합니다.")`, output: "Count 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\n종료합니다." },
        { t: "p", text: "첫 번째(시작값)와 세 번째(증가값) 파라미터를 함께 생략하면 시작값 0, 증가값 1이 적용된다. 이때는 **0부터** 시작하므로 출력 결과가 달라진다." },
        { t: "code", code: String.raw`for n in range(11):
    print("Count %d" % n)
print("종료합니다.")`, output: "Count 0\nCount 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\n종료합니다.",
          note: ["`range(11)`은 0부터 10까지 11개의 수를 만든다."] },
        { t: "h", text: "[소스코드 6-2] 수열 만들기" },
        { t: "p", text: "`range()`를 `list()`로 감싸면 만들어진 수들을 리스트로 확인할 수 있다." },
        { t: "code", code: String.raw`# 자연수 수열
natural_numbers = list(range(1, 11))
print("자연수:", natural_numbers)

# 짝수 수열
even_numbers = list(range(2, 21, 2))
print("짝수:", even_numbers)

# 홀수 수열
odd_numbers = list(range(1, 20, 2))
print("홀수:", odd_numbers)

# 역순 수열
reversed_numbers = list(range(10, 0, -1))
print("역순:", reversed_numbers)

# 5의 배수
multiples_of_5 = list(range(5, 51, 5))
print("5의 배수:", multiples_of_5)`, output: "자연수: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n짝수: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]\n홀수: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]\n역순: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]\n5의 배수: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]",
          note: [
            "`range(2, 21, 2)`: 2부터 20까지 2씩 증가 → 짝수",
            "`range(1, 20, 2)`: 1부터 19까지 2씩 증가 → 홀수",
            "`range(10, 0, -1)`: 10부터 1까지 1씩 **감소** (0은 포함되지 않음)",
            "`range(5, 51, 5)`: 5부터 50까지 5씩 증가 → 5의 배수"
          ] },
        { t: "tip", text: "종료값은 포함되지 않으므로 '1부터 10까지'를 원하면 `range(1, 11)`처럼 **끝값 + 1**을 적는다." }
      ]
    },
    {
      title: "4. 리스트 관련 기본 함수 - len()",
      blocks: [
        { t: "p", text: "`len()` 함수는 리스트의 **길이(항목의 개수)**를 알려 준다. 리스트뿐 아니라 문자열, 튜플 등에도 쓸 수 있으며, for문에서 리스트의 길이만큼 반복할 때 자주 활용된다." },
        { t: "code", code: String.raw`print(len([10, 20, 30]))
print(len("python"))`, output: "3\n6" },
        { t: "h", text: "[소스코드 6-3] 피자 나눠먹기" },
        { t: "code", code: String.raw`friends = ["민준", "서현", "지호", "하은", "태양"]
pizza_slices = 8

print("피자 나눠먹기 시작!")

for i in range(len(friends)):
    print(f"{i+1}번째: {friends[i]}에게 피자 조각 드립니다!")

remaining_slices = pizza_slices - len(friends)

print(f"\n남은 피자: {remaining_slices}조각 (내 몫!)")`, output: "피자 나눠먹기 시작!\n1번째: 민준에게 피자 조각 드립니다!\n2번째: 서현에게 피자 조각 드립니다!\n3번째: 지호에게 피자 조각 드립니다!\n4번째: 하은에게 피자 조각 드립니다!\n5번째: 태양에게 피자 조각 드립니다!\n\n남은 피자: 3조각 (내 몫!)",
          note: [
            "`len(friends)`는 5이므로 `range(5)`는 0, 1, 2, 3, 4를 만든다.",
            "`friends[i]`로 인덱스를 통해 각 항목에 접근하고, `i+1`로 1번째부터 표시한다.",
            "`\\n`은 줄바꿈 문자이므로 마지막 출력 앞에 빈 줄이 하나 생긴다.",
            "남은 피자는 8 - 5 = 3조각이다."
          ] }
      ]
    },
    {
      title: "5. for 반복문",
      blocks: [
        { t: "p", text: "**for문**은 정해진 횟수만큼, 또는 묶음(리스트 등)의 요소를 **하나씩 꺼내며** 반복하는 구문이다. while문이 조건에 따라 반복한다면, for문은 반복할 범위가 명확할 때 쓰기 편리하다." },
        { t: "h", text: "for문의 기본 문법" },
        { t: "code", code: String.raw`for 변수 in 반복가능한것:
    반복할 코드`, noCheck: true },
        { t: "list", items: [
          "`in` 뒤에는 리스트, `range()`, 문자열처럼 **값을 하나씩 꺼낼 수 있는 것**이 온다.",
          "꺼낸 값이 차례대로 `변수`에 대입되고, 그때마다 들여쓴 코드가 실행된다.",
          "줄 끝의 콜론(`:`)과 들여쓰기를 잊지 말자."
        ] },
        { t: "h", text: "[소스코드 6-4] 오늘의 메뉴 목록" },
        { t: "code", code: String.raw`menu = ["떡볶이", "치킨", "피자", "라면", "초밥"]

print("오늘의 메뉴 목록")
for food in menu:
    print("☞", food)`, output: "오늘의 메뉴 목록\n☞ 떡볶이\n☞ 치킨\n☞ 피자\n☞ 라면\n☞ 초밥",
          note: ["for문이 menu 리스트의 각 요소를 `food` 변수에 순서대로 대입하며 5번 반복한다."] },
        { t: "h", text: "for문과 range 함수 활용 — [소스코드 6-5] 점심 메뉴 추천" },
        { t: "p", text: "for문을 range 함수와 함께 쓰면 정해진 횟수만큼 반복할 수 있다. 다음은 `random` 모듈의 `choice()` 함수로 리스트에서 메뉴를 무작위로 골라 3번 추천하는 프로그램이다." },
        { t: "code", code: String.raw`import random  # 무작위 선택을 위한 모듈 불러오기

# 점심 메뉴 목록
menu = ["김치찌개", "비빔밥", "돈까스", "라면", "볶음밥",
        "순두부찌개", "제육볶음", "삼겹살", "떡볶이", "냉면",
        "칼국수", "쌀국수", "햄버거", "초밥", "파스타"]

print("오늘 점심 추천 3개!")
print()

# 3번 반복하여 메뉴를 무작위로 추천
for i in range(1, 4, 1):
    recommendation = random.choice(menu)  # 메뉴 목록에서 무작위로 하나 선택
    print(i, "번 추천 →", recommendation)`,
          note: [
            "`range(1, 4, 1)`은 1, 2, 3을 만들어 3번 반복한다.",
            "`random.choice(menu)`는 리스트에서 무작위로 하나를 고른다. 실행할 때마다 결과가 달라진다.",
            "리스트가 길면 쉼표 뒤에서 줄을 바꿔 여러 줄에 나눠 적을 수 있다."
          ] }
      ]
    },
    {
      title: "6. while문과 for문 비교",
      blocks: [
        { t: "p", text: "같은 문제(1부터 10까지의 합)를 while문과 for문으로 각각 작성해 보면 두 반복문의 차이를 알 수 있다." },
        { t: "h", text: "[소스코드 6-6] while문으로 1~10 합계 구하기" },
        { t: "code", code: String.raw`n = 1
sum = 0
while n <= 10:
    sum = sum + n
    n = n + 1
print("합계: ", sum)`, output: "합계:  55",
          note: ["`\"합계: \"` 뒤의 공백과 쉼표가 만드는 공백이 합쳐져 공백이 두 칸 출력된다."] },
        { t: "h", text: "[소스코드 6-7] for문으로 1~10 합계 구하기" },
        { t: "code", code: String.raw`sum = 0
for n in range(1, 11, 1):
    sum += n
print("1부터 10까지 더한 값은 %d 입니다." % sum)`, output: "1부터 10까지 더한 값은 55 입니다." },
        { t: "tip", text: "교재 예제는 변수 이름으로 `sum`을 썼지만, `sum`은 파이썬 내장 함수의 이름이기도 하다. 실제 프로그램에서는 `total`처럼 다른 이름을 쓰는 편이 안전하다. (8장 참고)" },
        { t: "table", head: ["구분", "while문", "for문"], rows: [
          ["반복 기준", "조건이 참인 동안", "정해진 범위(리스트, range)의 값을 하나씩"],
          ["반복 변수 관리", "초기화(`n = 1`)와 증가(`n = n + 1`)를 직접 작성", "range 함수가 자동으로 처리"],
          ["적합한 상황", "조건에 따라 반복할 때 (예: 비밀번호 확인)", "반복 횟수가 명확할 때 (예: 1~10 합계)"]
        ] },
        { t: "tip", text: "while문도 카운터 변수를 쓰면 반복 횟수를 정할 수 있다. 다만 횟수가 정해진 반복은 for문이 더 간결하다." }
      ]
    }
  ],
  summaryPoints: [
    "리스트는 `[값1, 값2, ...]` 또는 `list()`로 만들며, 여러 값을 한 변수에 담는다.",
    "인덱스는 0부터 시작하고, 음수 인덱스 -1은 마지막 항목을 가리킨다.",
    "`range(start, stop, step)`: start부터 stop **직전**까지 step 간격. start 생략 시 0, step 생략 시 1.",
    "`list(range(...))`로 range가 만드는 수를 리스트로 확인할 수 있다.",
    "`len()`은 리스트(문자열)의 항목 개수를 돌려준다. `range(len(리스트))`로 인덱스를 차례로 돌 수 있다.",
    "`for 변수 in 반복가능한것:` — 값을 하나씩 꺼내며 반복한다.",
    "반복 횟수가 명확하면 for문, 조건에 따라 반복하면 while문이 적합하다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 리스트를 생성하는 올바른 방법이 **아닌** 것은?", options: ["a = [1, 2, 3]", "a = list([1, 2, 3])", "a = list()", "a = (1, 2, 3)", "a = []"], answer: 3,
      explain: "소괄호 ()를 사용하면 튜플(tuple)이 생성된다. 리스트는 대괄호 []를 사용한다." },
    { source: "교재", q: "`range(2, 10, 3)`이 생성하는 숫자로 올바른 것은?", options: ["2, 4, 6, 8", "2, 5, 8", "3, 6, 9", "2, 5, 8, 11", "2, 3, 4, 5, 6, 7, 8, 9"], answer: 1,
      explain: "range(2, 10, 3)은 2부터 시작하여 3씩 증가하며 10 미만까지 생성하므로 2, 5, 8이다." },
    { source: "교재", q: "`fruits = [\"사과\", \"바나나\", \"딸기\", \"포도\"]`일 때, `fruits[-2]`의 값은?", options: ["\"사과\"", "\"바나나\"", "\"딸기\"", "\"포도\"", "에러 발생"], answer: 2,
      explain: "음수 인덱스 -2는 뒤에서 두 번째 항목을 가리킨다. 따라서 \"딸기\"가 정답이다." },
    { source: "교재", q: "다음 코드의 출력 결과로 올바른 것은?", code: String.raw`for i in range(3):
    print(i, end=" ")`, options: ["1 2 3", "0 1 2", "0 1 2 3", "1 2", "3"], answer: 1,
      explain: "range(3)은 0, 1, 2를 생성한다. 시작값을 생략하면 0부터 시작한다." },
    { source: "교재", q: "다음 중 for문과 while문에 대한 설명으로 올바르지 **않은** 것은?", options: ["for문은 반복 횟수가 정해져 있을 때 사용하기 편리하다.", "while문은 조건이 참인 동안 반복한다.", "for문에서 range 함수를 사용하면 반복 변수를 자동으로 관리한다.", "while문은 반복 횟수를 정할 수 없다.", "for문은 리스트의 요소를 하나씩 꺼내며 반복할 수 있다."], answer: 3,
      explain: "while문도 카운터 변수를 사용하면 반복 횟수를 정할 수 있다. while문은 조건 기반 반복일 뿐, 횟수 제한이 불가능한 것이 아니다." },
    { source: "추가", q: "`list(range(10, 0, -3))`의 결과는?", options: ["[10, 7, 4, 1]", "[10, 7, 4, 1, -2]", "[10, 7, 4]", "[]"], answer: 0,
      explain: "10부터 3씩 감소하며 0에 도달하기 전까지 만든다: 10, 7, 4, 1. 종료값 0은 포함되지 않는다." },
    { source: "추가", q: "`nums = [5, 10, 15, 20]`일 때 `len(nums)`와 `nums[1]`의 값을 차례로 나타낸 것은?", options: ["4, 5", "4, 10", "3, 10", "20, 5"], answer: 1,
      explain: "항목이 4개이므로 len은 4이고, 인덱스는 0부터 시작하므로 nums[1]은 두 번째 항목인 10이다." },
    { source: "추가", q: "1부터 100까지(100 포함) 반복하려면 빈칸에 들어갈 코드로 알맞은 것은?\n`for i in ____:`", options: ["range(100)", "range(1, 100)", "range(1, 101)", "range(0, 100, 1)"], answer: 2,
      explain: "종료값은 결과에 포함되지 않으므로 100까지 포함하려면 range(1, 101)로 써야 한다." },
    { source: "추가", q: "`a = [\"가\", \"나\", \"다\"]`일 때 `print(a[3])`을 실행하면?", options: ["다", "가", "None", "IndexError 발생"], answer: 3,
      explain: "항목이 3개이면 인덱스는 0, 1, 2까지만 있다. 없는 인덱스 3에 접근하면 IndexError가 발생한다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`for i in range(5, 0, -2):
    print(i)`, answer: "5\n3\n1",
      explain: "5부터 2씩 감소하며 0 직전까지: 5, 3, 1." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print(list(range(3, 15, 4)))`, answer: "[3, 7, 11]",
      explain: "3부터 4씩 증가: 3, 7, 11. 다음 값 15는 종료값이므로 포함되지 않는다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`nums = [4, 8, 2, 6]
print(len(nums), nums[0], nums[-1])`, answer: "4 4 6",
      explain: "항목 수는 4, 첫 항목 nums[0]은 4, 마지막 항목 nums[-1]은 6이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`total = 0
for x in [10, 20, 30]:
    total += x
    print(total)`, answer: "10\n30\n60",
      explain: "print가 for문 안에 들여쓰기되어 있으므로 더할 때마다 누적 합계가 출력된다." }
  ],
  coding: [
    { id: "c6-1", level: 1, title: "구구단 출력하기",
      desc: "정수 단 `n`을 입력받아 구구단 n단을 1부터 9까지 출력하시오. 각 줄은 `3 x 1 = 3` 형식이다.",
      inputDesc: "정수 n 하나", outputDesc: "9줄: n x i = (n*i)  (i는 1~9)",
      starter: String.raw`n = int(input("단 입력: "))
# for문과 range를 사용하세요
`,
      tests: [ { stdin: "3", expected: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27" },
               { stdin: "7", expected: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63" } ],
      hint: "`for i in range(1, 10):`로 1부터 9까지 반복하고 f-문자열로 `f\"{n} x {i} = {n * i}\"`를 출력한다.",
      solution: String.raw`n = int(input("단 입력: "))
for i in range(1, 10):
    print(f"{n} x {i} = {n * i}")` },
    { id: "c6-2", level: 1, title: "1부터 n까지의 합",
      desc: "정수 `n`을 입력받아 1부터 n까지(n 포함) 모든 정수의 합을 `합계: 55` 형식으로 출력하시오. for문과 range를 사용한다.",
      inputDesc: "양의 정수 n 하나", outputDesc: "합계: (1부터 n까지의 합)",
      starter: String.raw`n = int(input())
total = 0
`,
      tests: [ { stdin: "10", expected: "합계: 55" }, { stdin: "100", expected: "합계: 5050" }, { stdin: "1", expected: "합계: 1" } ],
      hint: "n까지 포함하려면 `range(1, n + 1)`을 써야 한다. 반복할 때마다 `total += i`.",
      solution: String.raw`n = int(input())
total = 0
for i in range(1, n + 1):
    total += i
print(f"합계: {total}")` },
    { id: "c6-3", level: 2, title: "3의 배수 개수와 합",
      desc: "정수 `n`을 입력받아 1부터 n까지(n 포함)의 정수 중 **3의 배수**의 개수와 합을 출력하시오.",
      inputDesc: "양의 정수 n 하나", outputDesc: "첫째 줄: 3의 배수 개수: (개수)\n둘째 줄: 3의 배수 합: (합)",
      starter: String.raw`n = int(input())
`,
      tests: [ { stdin: "10", expected: "3의 배수 개수: 3\n3의 배수 합: 18" }, { stdin: "30", expected: "3의 배수 개수: 10\n3의 배수 합: 165" }, { stdin: "2", expected: "3의 배수 개수: 0\n3의 배수 합: 0" } ],
      hint: "`range(3, n + 1, 3)`으로 3의 배수만 만들 수도 있고, `range(1, n + 1)`로 돌면서 `if i % 3 == 0:`으로 골라낼 수도 있다.",
      solution: String.raw`n = int(input())
count = 0
total = 0
for i in range(3, n + 1, 3):
    count += 1
    total += i
print(f"3의 배수 개수: {count}")
print(f"3의 배수 합: {total}")` },
    { id: "c6-4", level: 3, title: "점수 평균과 최고점",
      desc: "학생 수 `n`을 입력받은 뒤, n명의 점수(정수)를 한 줄에 하나씩 입력받아 **평균**(소수점 아래 두 자리)과 **최고점**을 출력하시오. 평균이 나누어떨어져도 `82.00`처럼 소수점 아래 두 자리를 모두 출력한다.",
      inputDesc: "첫째 줄: 학생 수 n (1 이상)\n다음 n줄: 각 학생의 점수(0~100 정수)", outputDesc: "첫째 줄: 평균: (소수점 아래 두 자리까지 표시, 예: 82.00)\n둘째 줄: 최고점: (가장 높은 점수)",
      starter: String.raw`n = int(input())
total = 0
best = 0
`,
      tests: [ { stdin: "3\n89\n70\n80", expected: "평균: 79.67\n최고점: 89" }, { stdin: "5\n60\n95\n72\n88\n95", expected: "평균: 82.00\n최고점: 95" }, { stdin: "1\n0", expected: "평균: 0.00\n최고점: 0" } ],
      hint: "`for i in range(n):` 안에서 점수를 입력받아 total에 더하고, `if score > best:`이면 best를 바꾼다. 평균은 `f\"{avg:.2f}\"`로 출력한다.",
      solution: String.raw`n = int(input())
total = 0
best = 0
for i in range(n):
    score = int(input())
    total += score
    if score > best:
        best = score
avg = total / n
print(f"평균: {avg:.2f}")
print(f"최고점: {best}")` },
    { id: "c6-5", level: 2, title: "과일 리스트 번호 붙이기",
      desc: "리스트 `fruits = [\"사과\", \"바나나\", \"딸기\", \"포도\", \"수박\"]`가 있다. 번호 `n`(1~5)을 입력받아\n1) 첫째 줄에 `3번째 과일: 딸기` 형식으로 n번째 과일을 출력하고\n2) 이어서 for문으로 리스트 전체를 `1. 사과`부터 `5. 수박`까지 한 줄에 하나씩 출력하시오. (번호 뒤에 마침표와 공백 한 칸)",
      inputDesc: "정수 n 하나 (1~5)", outputDesc: "첫째 줄: n번째 과일: (과일 이름)\n다음 5줄: 번호. 과일 이름 (예: 1. 사과)",
      starter: String.raw`fruits = ["사과", "바나나", "딸기", "포도", "수박"]
n = int(input("번호: "))
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "3", expected: "3번째 과일: 딸기\n1. 사과\n2. 바나나\n3. 딸기\n4. 포도\n5. 수박" },
               { stdin: "1", expected: "1번째 과일: 사과\n1. 사과\n2. 바나나\n3. 딸기\n4. 포도\n5. 수박" },
               { stdin: "5", expected: "5번째 과일: 수박\n1. 사과\n2. 바나나\n3. 딸기\n4. 포도\n5. 수박" } ],
      hint: "인덱스는 0부터 시작하므로 n번째 과일은 `fruits[n - 1]`이다. 전체 출력은 `for i in range(len(fruits)):` 안에서 `print(f\"{i + 1}. {fruits[i]}\")`.",
      solution: String.raw`fruits = ["사과", "바나나", "딸기", "포도", "수박"]
n = int(input("번호: "))
print(f"{n}번째 과일: {fruits[n - 1]}")
for i in range(len(fruits)):
    print(f"{i + 1}. {fruits[i]}")` }
  ]
});
