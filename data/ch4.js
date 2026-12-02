registerChapter({
  id: 4,
  title: "비교 연산자 · 논리 연산자 · 조건문 · random 모듈",
  short: "조건문",
  summary: "값을 비교하고 여러 조건을 조합하는 연산자를 익히고, if / if~else / if~elif~else 조건문으로 프로그램의 흐름을 제어합니다. random 모듈로 난수를 만들어 간단한 게임도 만들어 봅니다.",
  objectives: [
    "비교 연산자(관계 연산자)의 종류와 사용법을 이해하고 활용할 수 있다.",
    "논리 연산자(and, or, not)를 이용하여 복합 조건을 구성할 수 있다.",
    "if, if~else, if~elif~else 조건문의 구조를 이해하고 프로그래밍할 수 있다.",
    "random 모듈을 활용하여 난수를 생성하고 프로그램에 적용할 수 있다.",
    "조건문과 random 모듈을 결합한 실습 프로그램을 작성할 수 있다."
  ],
  keywords: ["비교 연산자", "==", "!=", "True/False", "bool", "and", "or", "not", "if", "else", "elif", "들여쓰기", "콜론(:)", "random", "randint()", "choice()", "time", "리스트"],
  sections: [
    {
      title: "1. 비교 연산자(관계 연산자)",
      blocks: [
        { t: "p", text: "두 값의 크기를 비교하거나 같은지 판단할 때 **비교 연산자**를 사용한다. 비교 결과는 참(`True`) 또는 거짓(`False`)이며, 이 값은 **Boolean(불리언, bool)** 타입이다. 비교 연산자는 조건문의 조건식을 만드는 핵심 요소이다." },
        { t: "table", head: ["비교 연산자", "사용 방식", "의미"], rows: [
          ["==", "x == y", "x와 y의 값이 같은가?"],
          ["!=", "x != y", "x와 y의 값이 같지 않은가?"],
          [">", "x > y", "x값이 y값보다 큰가?"],
          [">=", "x >= y", "x값이 y값보다 크거나 같은가? (이상인가?)"],
          ["<", "x < y", "x값이 y값보다 작은가?"],
          ["<=", "x <= y", "x값이 y값보다 작거나 같은가? (이하인가?)"]
        ] },
        { t: "p", text: "변수 x에 10, y에 20을 대입한 후 비교 연산을 해 보자. 결과로 `True` 또는 `False`가 나온다." },
        { t: "code", code: String.raw`x = 10
y = 20
print(x == y)
x = y
print(x == y)
x = 100
y = 200
print(x != y)
print(x >= y)`, output: "False\nTrue\nTrue\nFalse",
          note: ["`x = y`는 y의 값(20)을 x에 **대입**한다. 그 뒤 `x == y`는 True가 된다.", "100과 200은 다르므로 `x != y`는 True, 100은 200 이상이 아니므로 `x >= y`는 False이다."] },
        { t: "warn", text: "대입 연산자 `=`와 비교 연산자 `==`를 혼동하지 않도록 주의한다. `x = y`는 y의 값을 x에 대입하는 것이고, `x == y`는 x와 y의 값이 같은지 **비교**하는 것이다." },
        { t: "code", code: String.raw`print(type(3 > 2))`, output: "<class 'bool'>",
          note: ["비교 연산의 결과인 True와 False는 Boolean(bool) 타입의 데이터이다."] }
      ]
    },
    {
      title: "2. 논리 연산자",
      blocks: [
        { t: "p", text: "**논리 연산자**는 여러 개의 조건을 조합하여 하나의 결과를 만들 때 사용한다. 파이썬은 `and`, `or`, `not` 세 가지를 제공하며, 복잡한 조건식을 간결하게 표현할 수 있다." },
        { t: "table", head: ["논리 연산자", "사용 방식", "의미"], rows: [
          ["and", "조건1 and 조건2", "조건1, 조건2가 **모두** 만족하면 참(True)이다."],
          ["or", "조건1 or 조건2", "조건1, 조건2 둘 중 **하나라도** 만족하면 참(True)이다."],
          ["not", "not 조건", "조건이 참(True)이면 거짓(False)이 되고, 거짓이면 참이 된다."]
        ] },
        { t: "code", code: String.raw`iq = 120
age = 21
print(age >= 20 and iq > 130)
print(age >= 20 or iq > 130)
print(not (age == 20))`, output: "False\nTrue\nTrue",
          note: ["and: `age>=20`은 참이지만 `iq>130`은 거짓이므로 전체가 False이다.", "or: 둘 중 하나만 참이면 되므로 True이다.", "not: `age == 20`이 거짓이므로 이를 뒤집어 True가 된다."] },
        { t: "tip", text: "`and`는 '그리고(모두)', `or`는 '또는(하나라도)', `not`은 '반대로'라고 읽으면 이해하기 쉽다." }
      ]
    },
    {
      title: "3. if 조건문",
      blocks: [
        { t: "p", text: "**조건문**은 특정 조건에 따라 실행할 명령을 다르게 지정하는 구문이다. 파이썬은 세 가지 형태의 조건문을 제공한다." },
        { t: "table", head: ["조건문", "설명"], rows: [
          ["if", "조건이 맞는 경우 실행할 명령을 정의"],
          ["if ... else ...", "조건에 맞는 경우와 맞지 않는 경우에 대하여 다른 명령을 정의"],
          ["if ... elif ... else", "여러 가지 조건에 따라 다른 명령을 정의"]
        ] },
        { t: "h", text: "기본 문법" },
        { t: "p", text: "`if` 조건문은 가장 기본적인 조건문으로, 조건이 참(True)일 때만 명령문을 실행한다. 조건이 거짓(False)이면 명령문을 건너뛰고 다음 코드로 넘어간다." },
        { t: "code", code: String.raw`if 조건식 :
    명령문1`, noCheck: true },
        { t: "list", items: [
          "조건식 뒤에 **콜론(`:`)**을 반드시 붙여야 한다.",
          "조건식에 괄호를 사용할 수 있다. 예: `if (rain >= 60):`",
          "실행할 명령문은 반드시 **들여쓰기**(Tab 또는 공백 4칸)를 해야 한다."
        ] },
        { t: "h", text: "[4-1.py] 날씨에 따른 판단 — 비 올 확률이 60% 이상이면 우산 챙기기" },
        { t: "code", code: String.raw`rain = int(input("오늘 비올 확률은? "))

if rain >= 60 :
    print("우산을 챙겨 가세요.")

print("오늘도 행복한 하루 되세요")`, stdin: "70",
          note: ["1행: 비 올 확률을 입력받아 정수로 변환해 rain에 저장한다.", "3~4행: rain이 60 이상이면(참) 들여쓰기된 4행을 실행한다.", "6행: if 블록 바깥(들여쓰기 없음)이므로 조건과 관계없이 **항상** 실행된다.", "입력값을 30으로 바꿔 실행해 보면 우산 메시지 없이 마지막 줄만 출력된다."] }
      ]
    },
    {
      title: "4. if ~ else 조건문",
      blocks: [
        { t: "p", text: "`if ~ else` 조건문은 조건이 참일 때와 거짓일 때 각각 다른 명령을 실행한다. 즉, 두 가지 경우를 모두 처리할 수 있다." },
        { t: "code", code: String.raw`if 조건식 :
    명령문-참1
    명령문-참2
else :
    명령문-거짓1
    명령문-거짓2`, noCheck: true },
        { t: "p", text: "`else` 뒤에도 반드시 콜론(`:`)을 붙이며, 실행할 명령문은 들여쓰기를 한다. 여러 명령문을 넣을 때는 **같은 수준으로** 들여쓰기하면 같은 블록이 된다." },
        { t: "h", text: "[4-2.py] 기온에 따른 옷 추천" },
        { t: "code", code: String.raw`temp = int(input("현재 기온은 몇 도? "))

if temp >= 20 :
    print("반팔 옷을 입으세요.")
else :
    print("긴팔 옷을 입으세요.")`, stdin: "23",
          note: ["3~4행: temp가 20 이상이면 반팔 옷 메시지를 출력한다.", "5~6행: temp가 20 미만이면 긴팔 옷 메시지를 출력한다."] },
        { t: "h", text: "[4-3.py] 장학금 대상자 판별" },
        { t: "code", code: String.raw`score = int(input("점수를 입력=>"))

if score >= 90:
    print("장학금 대상자입니다.")
    print("축하합니다.")

else:
    print("장학금 대상자가 아닙니다.")
    print("다음 학기에 도전~")

print('-'*30)
print("수고하셨습니다")`, stdin: "80",
          note: ["3~5행: 90 이상이면 대상자 메시지와 축하 메시지를 출력한다.", "7~9행: 90 미만이면 대상자가 아님을 알리고 격려 메시지를 출력한다.", "11~12행: if~else 블록 바깥이므로 항상 실행된다. `'-'*30`은 '-'를 30번 반복한 문자열이다."] }
      ]
    },
    {
      title: "5. if ~ elif ~ else 조건문",
      blocks: [
        { t: "p", text: "`if ~ elif ~ else` 조건문은 여러 조건을 **위에서부터 순서대로** 검사하여, 처음으로 참이 되는 조건의 명령문만 실행한다. `elif`는 *else if*의 줄임말로, 앞의 조건이 거짓일 때 다음 조건을 검사한다. 어떤 조건에도 해당하지 않으면 `else` 블록이 실행된다." },
        { t: "code", code: String.raw`if 조건식1 :
    명령문1
elif 조건식2 :
    명령문2
elif 조건식3 :
    명령문3
...
else :
    명령문N`, noCheck: true },
        { t: "h", text: "학점 매기기 — if ~ else 중첩 사용" },
        { t: "p", text: "여러 구간의 점수를 판별하기 위해 `if~else`를 중첩(if 안에 또 if)할 수 있다." },
        { t: "code", code: String.raw`score = int(input("시험 점수를 입력하세요: "))
if score>=90 :
    print("시험을 아주 잘 봤군요. 축하해요.")
else :
    if score>=80 :
        print("시험을 괜찮게 봤군요. 수고했어요.")
    else :
        if score>=70 :
            print("시험을 좀 못봤군요. 다음에는 잘 봐요.")
        else :
            print("완전히 망했군요.")`, stdin: "75" },
        { t: "p", text: "위 코드처럼 중첩하면 들여쓰기가 깊어지고 코드가 복잡해진다. 이럴 때 `elif`를 사용하면 훨씬 간결하게 작성할 수 있다." },
        { t: "h", text: "[4-4.py] 학점 매기기 — elif 사용" },
        { t: "code", code: String.raw`score = int(input("시험점수 입력 :"))

if score >= 90 :
    print("A")

elif score >= 80 :
    print("B")

elif score >= 70:
    print("C")

elif score>= 60:
    print("D")

else:
    print("F")`, stdin: "90",
          note: ["90점 이상 → A, 80점 이상 90점 미만 → B, 70점 이상 80점 미만 → C, 60점 이상 70점 미만 → D", "위의 어떤 조건에도 해당하지 않으면(60점 미만) F를 출력한다.", "앞 조건이 참이면 아래 elif는 검사하지 않으므로 `elif score >= 80`만 써도 '80 이상 90 미만'이라는 뜻이 된다."] },
        { t: "tip", text: "교재의 [4-4-1.py]는 `while True:` 반복문 안에 학점 매기기 코드를 넣어 여러 번 점수를 입력받도록 만든 버전이다. 반복문은 이후 장에서 자세히 다룬다." }
      ]
    },
    {
      title: "6. random 모듈",
      blocks: [
        { t: "p", text: "**random 모듈**은 파이썬에 기본으로 내장된 모듈로, 난수(무작위 수)를 만들 때 사용한다. 사용하려면 프로그램 상단에 `import random`을 작성하여 불러와야 한다." },
        { t: "h", text: "randint(a, b)" },
        { t: "p", text: "`random.randint(a, b)`는 a와 b 사이의 정수를 랜덤하게 추출한다. **a와 b 값도 포함**된다. 1부터 6 사이를 뽑으면 주사위를 던지는 것과 같다." },
        { t: "code", code: String.raw`import random
print(random.randint(1, 6))
print(random.randint(1, 6))`,
          note: ["실행할 때마다 1~6 중 하나가 무작위로 나온다. 여러 번 실행해 보자."] },
        { t: "h", text: "choice(시퀀스)" },
        { t: "p", text: "`random.choice()`는 리스트, 튜플, 문자열, range 등의 객체에서 **하나의 값을 무작위로 선택**한다." },
        { t: "code", code: String.raw`import random
print(random.choice(['TV','스마트폰','짱','상품권']))` },
        { t: "h", text: "time 모듈 (참고)" },
        { t: "p", text: "**time 모듈**은 시간을 다루는 내장 모듈이다. `time.time()`은 1970년 1월 1일 0시 0분 0초(UTC, 협정 세계시 기준) 이후 경과한 시간을 **초 단위**로 돌려준다. 시작 시각과 끝 시각의 차이를 구하면 프로그램의 실행 시간을 측정할 수 있다. `time.sleep(초)`는 지정한 시간만큼 잠시 멈춘다." },
        { t: "code", code: String.raw`import time
start = time.time()
time.sleep(0.5)
end = time.time()
print(f"걸린 시간: {end - start:.2f}초")` },
        { t: "h", text: "리스트 (참고)" },
        { t: "p", text: "**리스트**는 여러 개의 값을 하나의 변수에 저장하는 자료형이다. 대괄호(`[ ]`)로 감싸고 각 요소는 쉼표(`,`)로 구분한다. 숫자, 문자열, 다른 리스트 등 다양한 타입을 넣을 수 있다." },
        { t: "code", code: String.raw`a = []
b = [1, 2, 3, 4, 5]
c = ['one', 'two', 'too', 'short']
d = [1, 2, 'one', 'two']
e = [1, 2, ['one', 'two']]
print(b)
print(e)`, output: "[1, 2, 3, 4, 5]\n[1, 2, ['one', 'two']]" }
      ]
    },
    {
      title: "7. 실습 예제",
      blocks: [
        { t: "h", text: "[4-5.py] 숫자 맞추기 게임" },
        { t: "p", text: "1부터 10 사이의 무작위 숫자를 만들고, 사용자가 맞히도록 하는 게임이다. 입력한 숫자가 비밀 숫자보다 높은지, 낮은지, 맞는지를 알려 주며, 정답을 맞힐 때까지 반복한 뒤 시도 횟수를 알려 준다." },
        { t: "code", code: String.raw`import random
import time

# 게임 설명 및 사용자로부터 이름 입력 받기
print("숫자 맞추기 게임에 오신 것을 환영합니다!")
name = input("이름을 입력해주세요=> ")

# 게임 시작 전 준비
print(f"{name}님, 게임을 시작하기 전에 잠시 대기해주세요.")
time.sleep(1) # 1초 동안 대기

print("게임이 곧 시작됩니다. 1부터 10 사이의 숫자를 맞춰보세요!")
time.sleep(1)

# 무작위 숫자 생성
secret_number = random.randint(1, 10)
n = 0

while True:
    guess = input("숫자를 입력하세요: ")
    n += 1

    guess = int(guess)

    # 숫자 맞추기 로직
    if guess < secret_number:
        print("너무 낮습니다. 다시 시도하세요!")
    elif guess > secret_number:
        print("너무 높습니다. 다시 시도하세요!")
    else:
        print(f"축하합니다, {name}님! 숫자를 맞추셨습니다. 시도 횟수: {n}")
        break # 정답을 맞추면 while 루프 탈출

# 게임 종료 후 메시지
print("게임이 끝났습니다. 다시 플레이하고 싶으시면 프로그램을 다시 시작하세요!")`, noCheck: true,
          note: ["1~2행: random 모듈과 time 모듈을 불러온다.", "`random.randint(1, 10)`으로 1~10 사이의 비밀 숫자를 만든다.", "`while True:` 반복문으로 입력을 계속 받고, if~elif~else로 비교한다.", "정답이면 `break`로 반복문을 빠져나온다. (반복문은 다음 장에서 자세히 배운다.)", "실행 예: 홍길동 → 5 입력 '너무 높습니다' → 3 입력 '축하합니다, 홍길동님! ... 시도 횟수: 2'"] },
        { t: "h", text: "[타자게임.py] 타자 게임" },
        { t: "p", text: "if 조건문, random 모듈, time 모듈을 이용한 간단한 타자 게임이다. 단어 리스트에서 무작위로 단어를 출제하고, 정확히 입력하면 다음 문제로 넘어간다. 3문제를 모두 맞히면 걸린 시간을 알려 준다." },
        { t: "code", code: String.raw`# if조건문, random모듈, time모듈을 이용한 간단한 타자 게임

import random
import time

#단어 리스트
word = ["코딩기초", "파이썬", "대학교", "python", "computer", "AI"]

n=1 #문제번호

name = input("이름을 입력하세요=>")

print("타자 게임 준비되면 Enter~")
input() #사용자가 엔터키를 누를 때까지 기다림

start = time.time() #시작 시간을 기록

q = random.choice(word) # 단어 리스트에서 랜덤하게 단어 뽑기

while n <= 3: # 문제를 3번 반복합니다.
    print("*문제=>",n) # 입력할 단어 보여주기
    print("단어=>",q)
    answer = input() # 사용자 입력 받기

    if q == answer: # 문제와 입력이 같을 때
        print("정답~")
        n = n+1
        q = random.choice(word) #새로운 단어 보여주기

    else:
        print("오타입니다. 다시 도전하세요~")

end = time.time() #끝난 시간 기록
es = end - start #실제로 걸린 시간 계산

print(f"{name}님의 타자 시간: {es:.2f}초")`, noCheck: true,
          note: ["7행: 출제할 단어들을 리스트로 정의한다.", "16행: `time.time()`으로 게임 시작 시간을 기록한다.", "18행: `random.choice()`로 리스트에서 무작위로 단어 하나를 고른다.", "`q == answer`이면 정답 처리 후 다음 문제로, 아니면 오타 메시지를 출력한다.", "마지막: 종료 시간에서 시작 시간을 빼서 걸린 시간을 계산하고 `:.2f`로 소수 둘째 자리까지 출력한다."] },
        { t: "warn", text: "위 두 게임은 무작위 값과 반복 입력을 사용하므로 내 컴퓨터의 파이썬(IDLE 등)에서 직접 실행해 보는 것을 권장한다." }
      ]
    }
  ],
  summaryPoints: [
    "비교 연산자 `==`, `!=`, `>`, `>=`, `<`, `<=`의 결과는 `True` 또는 `False`(bool 타입)이다.",
    "`=`는 대입, `==`는 같은지 비교. 헷갈리지 말자!",
    "`and`는 모두 참일 때, `or`는 하나라도 참일 때 True. `not`은 참/거짓을 뒤집는다.",
    "조건식 뒤에는 콜론(`:`), 실행할 명령문은 들여쓰기! 들여쓰기가 끝나면 블록도 끝난다.",
    "`if`(한 가지) → `if~else`(두 가지) → `if~elif~else`(여러 가지). elif는 위에서부터 순서대로 검사한다.",
    "`import random` 후 `random.randint(a, b)`는 a 이상 b 이하 정수, `random.choice(리스트)`는 무작위 요소 하나.",
    "`time.time()`으로 시작·종료 시각의 차이를 구해 걸린 시간을 잴 수 있다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 파이썬의 비교 연산자가 **아닌** 것은?", options: ["==", "!=", ">=", "="], answer: 3,
      explain: "`=`는 대입 연산자이다. 비교 연산자는 ==, !=, >, >=, <, <= 이다." },
    { source: "교재", q: "다음 코드의 실행 결과는?", code: String.raw`x = 10
y = 20
print(x == y)`, options: ["True", "False", "10", "20", "오류 발생"], answer: 1,
      explain: "x는 10, y는 20이므로 x == y는 거짓(False)이다." },
    { source: "교재", q: "논리 연산자 `and`의 결과가 True가 되려면?", options: ["조건 중 하나만 참이면 된다", "모든 조건이 참이어야 한다", "모든 조건이 거짓이어야 한다", "조건이 하나만 있어야 한다", "조건이 없어도 된다"], answer: 1,
      explain: "and 연산자는 모든 조건이 참이어야 True를 반환한다." },
    { source: "교재", q: "if 조건문에서 반드시 사용해야 하는 기호는?", options: ["세미콜론(;)", "콜론(:)", "마침표(.)", "쉼표(,)", "물음표(?)"], answer: 1,
      explain: "if의 조건식 뒤에는 반드시 콜론(:)을 붙여야 한다." },
    { source: "교재", q: "다음 코드의 실행 결과는?", code: String.raw`temp = 25
if temp >= 20:
    print("A")
else:
    print("B")`, options: ["A", "B", "AB", "25", "오류 발생"], answer: 0,
      explain: "temp가 25로 20 이상이므로 조건이 참이어서 A가 출력된다." },
    { source: "교재", q: "`elif` 키워드에 대한 설명으로 옳은 것은?", options: ["else if의 줄임말이다", "반드시 else와 함께 사용해야 한다", "조건문의 마지막에만 올 수 있다", "하나의 if문에 하나만 사용할 수 있다", "들여쓰기를 하지 않아도 된다"], answer: 0,
      explain: "elif는 else if의 줄임말로, 앞 조건이 거짓일 때 다음 조건을 검사한다." },
    { source: "교재", q: "random 모듈의 `randint(1, 6)`이 반환할 수 있는 값의 범위는?", options: ["1 이상 5 이하", "1 이상 6 이하", "0 이상 6 이하", "1 이상 6 미만", "0 이상 5 이하"], answer: 1,
      explain: "randint(a, b)는 a 이상 b 이하의 정수를 반환하므로 1~6이다." },
    { source: "교재", q: "다음 중 `not True`의 결과는?", options: ["True", "False", "None", "0", "오류 발생"], answer: 1,
      explain: "not 연산자는 True를 False로, False를 True로 뒤집는다." },
    { source: "교재", q: "다음 코드에서 출력되는 값은?", code: String.raw`score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`, options: ["A", "B", "C", "AB", "BC"], answer: 1,
      explain: "score가 85이므로 90 이상은 아니지만 80 이상이므로 B가 출력된다." },
    { source: "교재", q: "`random.choice(['사과','바나나','포도'])`의 역할은?", options: ["리스트의 첫 번째 요소를 반환한다", "리스트의 마지막 요소를 반환한다", "리스트에서 무작위로 하나의 요소를 선택한다", "리스트의 모든 요소를 출력한다", "리스트를 정렬한다"], answer: 2,
      explain: "choice()는 시퀀스에서 무작위로 하나의 요소를 선택하여 반환한다." },
    { source: "추가", q: "`a = 7`일 때 다음 중 결과가 **True**인 것은?", options: ["a > 7", "a != 7", "a >= 5 and a < 7", "a < 0 or a % 2 == 1"], answer: 3,
      explain: "`a < 0`은 거짓이지만 `a % 2 == 1`(7은 홀수)이 참이므로 or 전체가 True이다. `a < 7`은 거짓이라 ③은 False이다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`x = 5
if x > 3:
    print("하나")
print("둘")`, options: ["하나", "둘", "하나와 둘이 두 줄로 출력된다", "아무것도 출력되지 않는다"], answer: 2,
      explain: "x > 3이 참이므로 \"하나\"가 출력되고, `print(\"둘\")`은 들여쓰기가 없어 if 블록 밖이므로 항상 실행된다." },
    { source: "추가", q: "다음 코드에서 score가 95일 때 출력되는 것은?", code: String.raw`score = 95
if score >= 60:
    print("D")
elif score >= 90:
    print("A")
else:
    print("F")`, options: ["A", "D", "D와 A 둘 다", "F"], answer: 1,
      explain: "if~elif는 위에서부터 검사해 **처음 참이 되는 블록 하나만** 실행한다. 95 >= 60이 먼저 참이므로 D가 출력된다. 그래서 큰 기준부터 검사하도록 순서를 정해야 한다." },
    { source: "추가", q: "다음 중 오류(SyntaxError)가 발생하는 코드는?", options: ["if x == 1:", "if (x == 1):", "if x = 1:", "if x != 1:"], answer: 2,
      explain: "조건식에는 비교 연산자 `==`를 써야 한다. `=`는 대입이므로 조건 자리에 올 수 없어 문법 오류가 난다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`a = 3
b = 8
print(a < b, a == b, a != b)`, answer: "True False True",
      explain: "3 < 8은 참, 3 == 8은 거짓, 3 != 8은 참이다. 쉼표로 출력하면 사이에 공백이 들어간다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`age = 17
print(age >= 20 or age < 18)
print(not (age > 10 and age < 15))`, answer: "True\nTrue",
      explain: "`age < 18`이 참이므로 or 결과는 True. `age > 10 and age < 15`는 17 < 15가 거짓이라 False이고, not으로 뒤집으면 True이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`n = 14
if n % 2 == 0:
    print("짝수")
else:
    print("홀수")
print("끝")`, answer: "짝수\n끝",
      explain: "14를 2로 나눈 나머지는 0이므로 \"짝수\"가 출력되고, 마지막 print는 if~else 밖이므로 항상 실행된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`score = 72
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"{score}점은 {grade}학점")`, answer: "72점은 C학점",
      explain: "72는 90 이상도, 80 이상도 아니지만 70 이상이므로 grade에 \"C\"가 저장된다." }
  ],
  coding: [
    { id: "c4-1", level: 1, title: "짝수 홀수 판별",
      desc: "정수 하나를 입력받아 짝수이면 `짝수입니다.`, 홀수이면 `홀수입니다.`를 출력하시오.",
      inputDesc: "정수 하나", outputDesc: "짝수입니다. 또는 홀수입니다.",
      starter: String.raw`n = int(input("정수 입력: "))
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "10", expected: "짝수입니다." }, { stdin: "7", expected: "홀수입니다." }, { stdin: "0", expected: "짝수입니다." } ],
      hint: "2로 나눈 나머지(`n % 2`)가 0이면 짝수이다. if~else를 사용한다.",
      solution: String.raw`n = int(input("정수 입력: "))
if n % 2 == 0:
    print("짝수입니다.")
else:
    print("홀수입니다.")` },
    { id: "c4-2", level: 1, title: "놀이기구 탑승 가능 여부",
      desc: "키(cm, 정수)와 나이(정수)를 차례로 입력받아, 키가 **140 이상이고** 나이가 **10 이상**이면 `탑승 가능`, 그렇지 않으면 `탑승 불가`를 출력하시오.",
      inputDesc: "첫째 줄: 키(정수)\n둘째 줄: 나이(정수)", outputDesc: "탑승 가능 또는 탑승 불가",
      starter: String.raw`height = int(input("키: "))
age = int(input("나이: "))
`,
      tests: [ { stdin: "150\n12", expected: "탑승 가능" }, { stdin: "135\n12", expected: "탑승 불가" }, { stdin: "140\n9", expected: "탑승 불가" }, { stdin: "140\n10", expected: "탑승 가능" }, { stdin: "160\n10", expected: "탑승 가능" } ],
      hint: "두 조건을 모두 만족해야 하므로 `and`를 사용한다. '이상'은 `>=`이다.",
      solution: String.raw`height = int(input("키: "))
age = int(input("나이: "))
if height >= 140 and age >= 10:
    print("탑승 가능")
else:
    print("탑승 불가")` },
    { id: "c4-3", level: 2, title: "학점 계산기",
      desc: "점수(정수)를 입력받아 90 이상 `A`, 80 이상 `B`, 70 이상 `C`, 60 이상 `D`, 그 외 `F`를 구하여 `85점: B` 형식으로 출력하시오.",
      inputDesc: "점수(정수) 하나", outputDesc: "(점수)점: (학점)",
      starter: String.raw`score = int(input("점수: "))
`,
      tests: [ { stdin: "95", expected: "95점: A" }, { stdin: "90", expected: "90점: A" }, { stdin: "85", expected: "85점: B" }, { stdin: "80", expected: "80점: B" }, { stdin: "70", expected: "70점: C" }, { stdin: "60", expected: "60점: D" }, { stdin: "42", expected: "42점: F" } ],
      hint: "if~elif~else로 큰 기준(90)부터 차례로 검사해 학점을 변수에 저장한 뒤 f-문자열로 출력한다.",
      solution: String.raw`score = int(input("점수: "))
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"
print(f"{score}점: {grade}")` },
    { id: "c4-4", level: 2, title: "영화 관람료 계산",
      desc: "나이(정수)와 관람 인원(정수)을 차례로 입력받아 1인 요금을 정하고 총 관람료를 출력하시오. 1인 요금: 나이가 **8 미만 또는 65 이상**이면 `5000`원, **8 이상 20 미만**이면 `8000`원, 그 외에는 `12000`원. 출력 형식은 `총 관람료: 24000원`이다.",
      inputDesc: "첫째 줄: 나이(정수)\n둘째 줄: 인원(정수)", outputDesc: "총 관람료: (1인 요금 × 인원)원",
      starter: String.raw`age = int(input("나이: "))
count = int(input("인원: "))
`,
      tests: [ { stdin: "5\n2", expected: "총 관람료: 10000원" }, { stdin: "70\n1", expected: "총 관람료: 5000원" }, { stdin: "15\n3", expected: "총 관람료: 24000원" }, { stdin: "30\n2", expected: "총 관람료: 24000원" }, { stdin: "8\n1", expected: "총 관람료: 8000원" }, { stdin: "65\n2", expected: "총 관람료: 10000원" }, { stdin: "20\n1", expected: "총 관람료: 12000원" } ],
      hint: "첫 조건은 `age < 8 or age >= 65`, 두 번째는 `elif age < 20`으로 쓸 수 있다. 요금을 변수에 저장한 뒤 인원과 곱한다.",
      solution: String.raw`age = int(input("나이: "))
count = int(input("인원: "))
if age < 8 or age >= 65:
    price = 5000
elif age < 20:
    price = 8000
else:
    price = 12000
print(f"총 관람료: {price * count}원")` },
    { id: "c4-5", level: 2, title: "로그인 확인",
      desc: "아이디와 비밀번호를 차례로 입력받는다. 아이디가 `python`이 아니면 `없는 아이디`, 아이디는 맞지만 비밀번호가 `1234`가 아니면 `비밀번호 오류`, 둘 다 맞으면 `로그인 성공`을 출력하시오.",
      inputDesc: "첫째 줄: 아이디\n둘째 줄: 비밀번호", outputDesc: "없는 아이디 / 비밀번호 오류 / 로그인 성공 중 하나",
      starter: String.raw`user_id = input("아이디: ")
pw = input("비밀번호: ")
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "python\n1234", expected: "로그인 성공" }, { stdin: "python\n0000", expected: "비밀번호 오류" }, { stdin: "java\n1234", expected: "없는 아이디" } ],
      hint: "input()은 문자열을 돌려주므로 비밀번호도 문자열 `\"1234\"`와 `==`로 비교한다. 아이디를 먼저 검사하고, 아이디가 맞을 때 그 안에서(중첩 if) 비밀번호를 검사한다. `!=`를 쓰면 '같지 않다'를 검사할 수 있다.",
      solution: String.raw`user_id = input("아이디: ")
pw = input("비밀번호: ")
if user_id != "python":
    print("없는 아이디")
else:
    if pw == "1234":
        print("로그인 성공")
    else:
        print("비밀번호 오류")` }
  ]
});
