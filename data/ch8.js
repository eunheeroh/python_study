registerChapter({
  id: 8,
  title: "함수",
  short: "함수",
  summary: "반복되는 작업을 하나로 묶는 함수를 def로 정의하고 호출하는 법, 매개변수와 인수, return, *args, 지역변수·전역변수와 global, lambda 함수를 배웁니다.",
  objectives: [
    "함수의 개념을 이해하고 내장 함수와 사용자 정의 함수의 차이를 설명할 수 있다.",
    "def 키워드를 사용하여 함수를 정의하고 호출할 수 있다.",
    "함수의 매개변수(parameter)와 인수(argument)의 차이를 설명할 수 있다.",
    "return 문을 활용하여 함수의 결과값을 반환받아 사용할 수 있다.",
    "전역변수와 지역변수의 차이를 이해하고 global 예약어를 적절히 사용할 수 있다."
  ],
  keywords: ["함수", "내장 함수", "사용자 정의 함수", "def", "매개변수", "인수", "return", "*args", "지역변수", "전역변수", "global", "lambda"],
  sections: [
    {
      title: "1. 함수(Function) 이해하기",
      blocks: [
        { t: "p", text: "프로그래밍을 하다 보면 같은 작업을 반복해야 하는 상황이 자주 생긴다. 같은 코드를 여러 번 작성하는 것은 비효율적이고 오류가 나기 쉽다. 이 문제를 해결해 주는 것이 **함수(function)**이다." },
        { t: "p", text: "함수란 *특정 기능을 수행하는 프로그램의 단위*이다. 수학의 함수 f(x) = 2x + 1에 입력값 5를 주면 11이 나오듯, 프로그래밍의 함수도 **입력을 받아 정해진 처리를 거친 뒤 결과를 돌려준다**." },
        { t: "h", text: "내장 함수와 사용자 정의 함수" },
        { t: "table", head: ["종류", "설명", "예"], rows: [
          ["내장 함수 (built-in function)", "파이썬이 기본으로 제공하는 함수. 정의하지 않아도 언제든 호출할 수 있다.", "print(), input(), int(), float(), len(), range()"],
          ["사용자 정의 함수 (user-defined function)", "프로그래머가 `def` 키워드로 직접 만들어 쓰는 함수. 반복 작업을 묶어 두고 필요할 때 호출한다.", "def tell_weather(): ..."]
        ] },
        { t: "h", text: "함수를 사용하면 좋은 점" },
        { t: "list", items: [
          "같은 코드를 여러 번 작성할 필요가 없어 코드가 **간결**해진다.",
          "기능 단위로 분리되어 프로그램을 **이해하고 유지보수**하기 쉽다.",
          "오류 수정이 필요할 때 함수 내부만 고치면 되므로 **디버깅**이 편리하다.",
          "다른 프로그램에서도 같은 함수를 가져다 **재사용**할 수 있다."
        ] }
      ]
    },
    {
      title: "2. 함수를 정의하는 방법",
      blocks: [
        { t: "p", text: "함수는 `def` 키워드로 정의한다. `def`는 define(정의하다)의 줄임말이다. 기본 형식은 다음과 같다." },
        { t: "code", code: String.raw`def 함수명(매개변수1, 매개변수2, ...):
    명령문1
    명령문2
    ...
    return 결과값`, noCheck: true },
        { t: "list", items: [
          "**매개변수(parameter)**는 함수가 외부로부터 전달받는 값을 담는 변수이며, 여러 개일 때는 콤마(`,`)로 구분한다.",
          "함수의 본문은 반드시 **들여쓰기**로 작성해서 어디까지가 함수에 속하는지 구별되게 한다.",
          "`return` 문은 함수의 실행 결과를 **함수를 호출한 곳으로 되돌려 보낸다**.",
          "매개변수와 `return` 문은 반드시 필요한 것은 아니며, 상황에 따라 생략할 수 있다."
        ] },
        { t: "warn", text: "함수는 사용(호출)하는 코드보다 **반드시 먼저 정의**되어 있어야 한다. 파이썬은 코드를 위에서 아래로 읽기 때문에, 아직 정의되지 않은 함수를 호출하면 **NameError**가 발생한다." },
        { t: "code", code: String.raw`hello()          # 아직 정의되지 않은 함수를 호출

def hello():
    print("안녕하세요!")`, output: "NameError: name 'hello' is not defined" },
        { t: "tip", text: "**pass란?** `pass`는 '아무것도 하지 않는다'는 자리표시 명령이다. 함수 본문을 아직 작성하지 않았을 때 비워 두면 오류가 나므로 `pass`를 넣어 둔다. 연습문제 시작 코드에 있는 `pass`는 지우고 그 자리에 코드를 작성하자." },
        { t: "code", code: String.raw`def todo():
    pass  # 나중에 작성할 예정

todo()
print("오류 없이 실행됨")`, output: "오류 없이 실행됨" }
      ]
    },
    {
      title: "3. 매개변수가 없는 함수",
      blocks: [
        { t: "p", text: "가장 단순한 함수는 매개변수가 없는 함수이다. 외부로부터 값을 전달받지 않고 정해진 동작만 수행한다. 다음은 오늘의 날씨를 무작위로 하나 골라 알려주는 함수이다." },
        { t: "h", text: "[소스코드 8-1] 날씨 알려주는 함수" },
        { t: "code", code: String.raw`# 1. 매개변수가 없는 함수

# 함수 정의
def tell_weather():
    import random
    weather_conditions = ["맑음", "비", "눈", "흐림", "안개"]
    today_weather = random.choice(weather_conditions)
    print(f"오늘의 날씨는 {today_weather}! 적절한 옷차림을 선택하세요!")

# 함수 호출
tell_weather()`,
          note: ["괄호 안을 비워 두어 매개변수가 없는 함수임을 나타낸다.", "`random.choice()`는 리스트에서 하나를 무작위로 뽑는다. 실행할 때마다 결과가 달라질 수 있다. (예: 오늘의 날씨는 비! 적절한 옷차림을 선택하세요!)", "호출할 때도 전달할 값이 없으므로 `tell_weather()`처럼 괄호를 비워 둔다."] },
        { t: "tip", text: "같은 동작을 여러 번 실행해야 할 때 그 동작을 함수로 묶어 두면 `tell_weather()` 한 줄로 간단히 호출할 수 있다." }
      ]
    },
    {
      title: "4. 매개변수가 있는 함수",
      blocks: [
        { t: "p", text: "함수가 외부의 값에 따라 다르게 동작하게 하려면 **매개변수**를 선언한다. 다음은 음료 종류를 받아 메뉴를 추천해 주는 함수이다." },
        { t: "h", text: "[소스코드 8-2] 매개변수가 1개인 함수: 카페 메뉴 추천" },
        { t: "code", code: String.raw`# 2. 매개변수 하나 있는 함수: 카페 메뉴 추천

def recommend_cafe_menu(s):
    if s == "커피":
        print("아메리카노를 추천!")
    elif s == "차":
        print("캐모마일 차를 추천!")
    else:
        print("우리 카페의 스페셜 메뉴, 바닐라 라떼를 드셔보세요!")

# 함수 호출 예시
recommend_cafe_menu("커피")`, output: "아메리카노를 추천!",
          note: ["호출할 때 전달한 \"커피\"가 매개변수 `s`에 대입되어 함수가 실행된다.", "`recommend_cafe_menu(\"차\")`처럼 다른 값을 전달하면 다른 결과가 출력된다."] },
        { t: "h", text: "[소스코드 8-3] 매개변수가 2개인 함수" },
        { t: "p", text: "매개변수를 두 개 이상 선언하면 더 다양한 정보를 전달받을 수 있다. 다음은 이름과 도시를 받아 환영 메시지를 만들어 **반환(return)**하는 함수이다." },
        { t: "code", code: String.raw`# 3. 매개변수가 2개인 함수

def create_greeting(name, city):
    return f"안녕하세요, {name}님! {city}에서 오신 것을 환영합니다!"

# 함수 호출 및 결과 출력 예시
user_name = input("이름을 입력해주세요: ")
user_city = input("출신 도시를 입력해주세요: ")

greeting_message = create_greeting(user_name, user_city)
print(greeting_message)`, stdin: "홍길동\n서울",
          note: ["매개변수 `name`, `city`를 콤마로 구분하여 선언한다.", "앞 예제의 print와 달리 `return`으로 값을 돌려주므로, 결과를 변수(`greeting_message`)에 저장해 다시 활용할 수 있다."] }
      ]
    },
    {
      title: "5. 매개변수와 인수",
      blocks: [
        { t: "p", text: "함수를 다룰 때 자주 혼동되는 두 용어가 **매개변수**와 **인수**이다." },
        { t: "list", items: [
          "**매개변수(parameter)**: 함수를 *정의*할 때 괄호 안에 선언하는 변수. 호출될 때 전달된 값을 받아 저장한다.",
          "**인수(argument)**: 함수를 *호출*할 때 실제로 전달하는 값. 이 값이 매개변수에 대입된다."
        ] },
        { t: "h", text: "[소스코드 8-4] 두 정수 사이의 합계 구하기" },
        { t: "code", code: String.raw`# 매개변수 이용

# 함수 선언
def sum(start, stop):
    hap = 0
    for i in range(start, stop+1):
        hap = hap + i
    print(f"{start} ~ {stop}까지의 정수의 합계=>{hap}")

# 함수 호출
sum(1, 10)
sum(1, 100)`, output: "1 ~ 10까지의 정수의 합계=>55\n1 ~ 100까지의 정수의 합계=>5050",
          note: ["`start`, `stop`이 **매개변수**이고, `1, 10`과 `1, 100`이 **인수**이다.", "`range(start, stop+1)`로 써야 stop 값까지 포함된다.", "매개변수는 그대로지만 인수가 달라지면 다른 결과가 나온다."] },
        { t: "warn", text: "`sum`은 원래 파이썬 내장 함수의 이름이다. 같은 이름으로 함수를 정의하면 내장 `sum()`이 가려지므로, 실제 프로그램에서는 `range_sum`처럼 다른 이름을 쓰는 것이 좋다." },
        { t: "tip", text: "한눈에 정리: **매개변수** = 함수 정의의 괄호 안 변수 이름(start, stop) / **인수** = 호출 시 전달하는 실제 값(1, 10). 매개변수는 값을 받는 '빈 상자'와 같다." }
      ]
    },
    {
      title: "6. return을 이용한 결과값 반환",
      blocks: [
        { t: "p", text: "함수 안에서 직접 print()로 출력할 수도 있지만, 함수의 진정한 힘은 **결과값을 돌려주어** 다른 코드가 그 값을 다시 활용하게 하는 데 있다. 이때 `return` 문을 사용한다." },
        { t: "h", text: "[소스코드 8-5] 모음의 개수를 세는 함수" },
        { t: "code", code: String.raw`# 문자열에서 모음의 개수를 세는 함수 정의
def countvowel(string):

    count = 0

    for c in string:
        if c.lower() in ['a', 'e', 'i', 'o', 'u']:
            print("모음 찾기:", c)
            count += 1

    return count

# 사용자로부터 영문 문자열 입력받기
s = input("영문 문자열 입력=>")

# 함수를 호출하여 모음의 개수 계산
n = countvowel(s)

# 계산된 모음의 개수 출력
print(f"모음의 개수는 {n}개")`, stdin: "Every moment is a fresh beginning",
          note: ["`c.lower()`로 소문자로 바꾼 뒤 모음 리스트에 들어 있는지 확인한다.", "반복이 끝난 뒤 `return count`로 개수를 호출한 곳에 돌려준다.", "반환값을 변수 `n`에 저장하면 이후 계산이나 출력에 자유롭게 쓸 수 있다. 위 입력이면 모음은 10개이다."] },
        { t: "tip", text: "**in 연산자**: 리스트나 문자열 같은 컬렉션 안에 특정 값이 들어 있는지 확인한다. 결과는 `True` 또는 `False`이다. 예: `'a' in ['a', 'e']` → True" }
      ]
    },
    {
      title: "7. 여러 조건으로 분기하는 함수",
      blocks: [
        { t: "p", text: "매개변수가 여러 개이면 각 값을 조합해 더 정교한 판단을 할 수 있다. 다음은 음료 종류와 맛 선호도 두 가지를 받아 메뉴를 추천하는 함수로, if문 안에 if문을 넣은 **중첩 조건문** 구조이다." },
        { t: "h", text: "[소스코드 8-6] 음료 종류와 맛에 따른 메뉴 추천" },
        { t: "code", code: String.raw`# 매개변수가 2개인 함수 만들기
# 음료 종류와 맛 선호도에 따라 메뉴 아이템을 추천하는 함수
def recommend_cafe_menu(drink_type, flavor):

    if drink_type == "coffee":       # 음료 타입이 커피인지 확인
        if flavor == "classic":      # 특별한 맛이 선호되지 않으면 아메리카노를 추천
            print("아메리카노를 추천합니다!")

        elif flavor == "vanilla":    # 바닐라 맛이 선호되면 바닐라 라떼를 추천
            print("바닐라 라떼를 추천합니다!")
        else:
            print("특별한 커피를 시도해 보세요!")

    elif drink_type == "tea":        # 음료 타입이 차인지 확인
        if flavor == "mild":         # 부드러운 맛이 선호되면 카모마일 차를 추천
            print("카모마일 차를 추천합니다!")
        elif flavor == "fresh":      # 신선한 맛이 선호되면 녹차를 추천
            print("녹차를 추천합니다!")
        else:                        # 다른 맛이 지정되면 다양한 허브 차를 추천
            print("다양한 허브 차를 시도해 보세요!")
    else:                            # 음료 타입이 커피나 차가 아닐 경우
        print("더 많은 옵션을 위해 전체 메뉴를 탐색하세요!")

# 함수 호출
recommend_cafe_menu("coffee", "vanilla")`, output: "바닐라 라떼를 추천합니다!",
          note: ["drink_type이 \"coffee\"이면 flavor에 따라 커피 메뉴를, \"tea\"이면 차 메뉴를 추천한다.", "둘 다 아니면(예: \"juice\") 전체 메뉴 안내 메시지를 출력한다."] }
      ]
    },
    {
      title: "8. 가변 매개변수(*args)",
      blocks: [
        { t: "p", text: "전달할 인수의 개수가 상황마다 다르면 매개변수 개수를 고정하기 곤란하다. 이럴 때 매개변수 이름 앞에 `*`를 붙이면 **인수 개수에 상관없이 모두 받아낼 수 있다**. 전달된 인수들은 하나의 **튜플**로 묶여 들어온다." },
        { t: "h", text: "[소스코드 8-7] 여러 수를 곱하는 함수" },
        { t: "code", code: String.raw`def multiply(*args):        # (1,2,3) 튜플 자료형 형태
    result = 1
    for arg in args:         # for arg in (1,2,3)
        result *= arg
    return result

print(multiply(1, 2, 3))     # 출력: 6
print(multiply(4, 5))        # 출력: 20
print(multiply(1, 2, 3, 4))  # 출력: 24`, output: "6\n20\n24",
          note: ["곱셈을 누적하므로 `result`를 0이 아닌 **1**로 초기화한다.", "인수를 3개, 2개, 4개로 다르게 전달해도 오류 없이 동작한다."] },
        { t: "tip", text: "`*args`는 관례적인 이름일 뿐이다. `*numbers`, `*values`처럼 자유롭게 지을 수 있다. args는 arguments(인수)의 줄임말이다." }
      ]
    },
    {
      title: "9. 지역변수와 전역변수",
      blocks: [
        { t: "p", text: "변수는 어디에서 선언되었는지에 따라 사용할 수 있는 범위(scope)가 달라진다." },
        { t: "list", items: [
          "**전역변수(Global Variable)**: 함수 바깥에서 선언된 변수. 프로그램 어디에서든(함수 내부 포함) 접근할 수 있다.",
          "**지역변수(Local Variable)**: 함수 내부에서 선언된 변수. 그 함수 안에서만 유효하며, 함수 호출이 끝나면 사라지고 외부에서는 접근할 수 없다."
        ] },
        { t: "h", text: "[소스코드 8-8] 지역변수와 전역변수 비교" },
        { t: "code", code: String.raw`def func1():
    a = 5  # 지역변수
    print("func1()에서의 a값 %d" % a)


def func2():
    print("func2()에서의 a값 %d" % a)

# 전역변수 선언
a = 10

# 메인 코드 부분
func1()
func2()

a = 3
func1()
func2()`, output: "func1()에서의 a값 5\nfunc2()에서의 a값 10\nfunc1()에서의 a값 5\nfunc2()에서의 a값 3",
          note: ["func1()의 `a = 5`는 지역변수로, 바깥의 전역변수 a와는 별개이다. 그래서 항상 5를 출력한다.", "func2()는 지역변수가 없으므로 전역변수 a를 읽는다. 전역변수가 10에서 3으로 바뀌면 func2()의 출력도 바뀐다."] }
      ]
    },
    {
      title: "10. global 예약어",
      blocks: [
        { t: "p", text: "함수 안에서 전역변수를 *읽는 것*은 문제없지만, 값을 *대입*하면 파이썬은 그 변수를 **지역변수**로 취급한다. 함수 안에서 전역변수를 수정하려면 `global` 예약어를 사용해야 한다." },
        { t: "h", text: "[소스코드 8-9-1] global 없이 작성한 경우" },
        { t: "code", code: String.raw`count = 5               # count 변수를 5로 초기화

def increment_count():
    count = 0
    count += 1           # count의 값을 1 증가
    print(count)         # 현재 count의 값을 출력

increment_count()        # increment_count 함수 호출`, output: "1",
          note: ["함수 안에서 `count = 0`으로 대입하는 순간 이 count는 전역변수와 별개인 지역변수가 된다.", "함수 안에서만 0 → 1이 되었고, 외부의 전역변수 count는 여전히 5이다."] },
        { t: "h", text: "[소스코드 8-9-2] global을 사용한 경우" },
        { t: "code", code: String.raw`count = 5               # count 변수를 5로 초기화

def increment_count():
    global count         # 전역 변수 count를 함수 내에서 사용하겠다고 선언

    count += 1           # count의 값을 1 증가
    print(count)         # 현재 count의 값을 출력

increment_count()        # increment_count 함수 호출`, output: "6",
          note: ["`global count`를 선언하면 이후 함수 안의 count는 외부의 전역변수를 뜻한다.", "따라서 전역변수 5가 6으로 바뀐다."] },
        { t: "warn", text: "`global` 없이 함수 안에서 `count += 1`만 쓰면 어떻게 될까? `count += 1`은 count에 값을 **대입**하므로 파이썬은 count를 지역변수로 취급한다. 그런데 그 지역변수에는 아직 값이 없으므로 **UnboundLocalError**가 발생한다. 전역변수를 바꾸려면 `global count`가 꼭 필요하다." },
        { t: "code", code: String.raw`count = 5

def increment_count():
    count += 1           # global 선언 없이 전역변수를 바꾸려고 하면?
    print(count)

increment_count()`, output: "UnboundLocalError: cannot access local variable 'count' where it is not associated with a value" },
        { t: "warn", text: "`global`을 자주 쓰면 프로그램 흐름을 따라가기 어려워진다. 가능하면 `return`으로 값을 반환하여 전역변수를 수정하는 방식을 권장한다. global은 꼭 필요할 때만 신중히 사용하자." }
      ]
    },
    {
      title: "11. lambda(람다) 함수",
      blocks: [
        { t: "p", text: "간단한 함수를 단 한 줄로 표현하는 방법이 `lambda` 예약어이다. def와 같은 역할을 하지만, 이름을 붙이지 않거나 아주 짧은 함수를 만들 때 편리하다." },
        { t: "code", code: String.raw`함수명 = lambda 매개변수1, 매개변수2, ... : 표현식`, noCheck: true },
        { t: "p", text: "다음 두 코드는 기능적으로 완전히 같다." },
        { t: "h", text: "lambda를 사용한 경우" },
        { t: "code", code: String.raw`add = lambda a, b: a+b
result = add(3, 4)
print(result)   # 출력: 7`, output: "7" },
        { t: "h", text: "def를 사용한 경우" },
        { t: "code", code: String.raw`def add(a, b):
    return a+b

result = add(3, 4)
print(result)   # 출력: 7`, output: "7" },
        { t: "p", text: "lambda로 만든 함수는 `return`을 쓰지 않아도 **표현식의 결과값을 자동으로 반환**한다." },
        { t: "tip", text: "lambda는 함수가 매우 단순하고(한 줄로 표현 가능) 일회성으로 쓰일 때 적합하다. 복잡한 로직은 여전히 def로 정의하는 것이 읽기 좋다." }
      ]
    },
    {
      title: "12. 실습: 로또번호 생성 · 점심 추천 함수",
      blocks: [
        { t: "h", text: "[소스코드 8-10] 로또번호 생성 함수" },
        { t: "p", text: "1부터 45까지의 숫자 중 **중복 없이** 6개를 무작위로 뽑아 오름차순으로 정렬한 뒤 반환하는 함수이다." },
        { t: "code", code: String.raw`# 로또 번호 생성기

import random

# 함수 선언
def generate_lotto_numbers():
    # 1부터 45까지의 숫자 중 6개를 중복 없이 랜덤으로 선택하여 리스트에 저장
    lotto_numbers = random.sample(range(1, 46), 6)
    # 선택된 숫자들을 오름차순으로 정렬
    lotto_numbers.sort()
    # 결과 리스트 반환
    return lotto_numbers

# 함수 호출
lotto_numbers = generate_lotto_numbers()
print("추첨된 로또 번호=>", lotto_numbers)`,
          note: ["`random.sample(range(1, 46), 6)`은 1~45 중 6개를 **중복 없이** 골라 리스트로 돌려준다. `choice()`와 달리 중복을 허용하지 않는다.", "`sort()` 메서드로 오름차순 정렬한 뒤 반환한다.", "실행 예: 추첨된 로또 번호=> [3, 6, 13, 16, 42, 43] (실행할 때마다 다름)"] },
        { t: "h", text: "[소스코드 8-11] 점심 추천 함수" },
        { t: "p", text: "식당 종류 리스트에서 무작위로 하나를 골라 반환하는 함수이다." },
        { t: "code", code: String.raw`import random

def recommend_lunch():
    # 식당 리스트
    restaurants = ["한식", "중식", "양식", "일식", "패스트푸드", "분식"]
    # 랜덤으로 하나의 식당 선택
    lunch = random.choice(restaurants)
    # 결과 반환
    return lunch

# 함수 호출
print("오늘 점심추천=>", recommend_lunch())`,
          note: ["함수의 반환값을 바로 print()에 전달하면 호출과 출력을 한 줄로 처리할 수 있다.", "실행 예: 오늘 점심추천=> 양식"] },
        { t: "tip", text: "**도전해 봅시다!** tkinter 모듈로 이 프로그램을 윈도우 프로그램으로 바꿔 보자. 800×500 크기의 창, 녹색 배경에 \"점심 추천 받기\" 버튼을 두고, 버튼을 누를 때마다 추천 메뉴가 화면에 표시되게 한다. `recommend_lunch()` 함수는 그대로 재사용하고 GUI 코드만 추가하면 된다. (tkinter는 이 사이트에서 실행되지 않으므로 내 컴퓨터의 IDLE 등에서 실습하자.)" }
      ]
    },
    {
      title: "13. 이 장에서 사용한 주요 함수 정리",
      blocks: [
        { t: "table", head: ["구분", "이름", "기능"], rows: [
          ["예약어", "def", "함수를 정의할 때 사용"],
          ["예약어", "return", "함수의 결과값을 호출한 곳으로 돌려줌"],
          ["예약어", "global", "함수 내부에서 전역변수를 사용·수정함을 선언"],
          ["예약어", "lambda", "이름 없는 한 줄짜리 함수를 만들 때 사용"],
          ["기호", "*args", "개수가 정해지지 않은 인수를 튜플로 받음"],
          ["모듈 함수", "random.choice()", "리스트에서 무작위로 하나를 선택"],
          ["모듈 함수", "random.sample()", "리스트에서 중복 없이 여러 개를 무작위 선택"],
          ["메서드", "list.sort()", "리스트를 오름차순으로 정렬"],
          ["메서드", "str.lower()", "문자열을 모두 소문자로 변환"],
          ["연산자", "in", "컬렉션(리스트·문자열 등)에 특정 값이 포함되어 있는지 확인"]
        ] }
      ]
    }
  ],
  summaryPoints: [
    "함수는 특정 기능을 수행하는 프로그램의 단위이다. 내장 함수와 사용자 정의 함수가 있다.",
    "`def 함수명(매개변수):`로 정의하고, 본문은 들여쓰기한다. 함수는 호출보다 **먼저** 정의해야 한다.",
    "매개변수 = 정의할 때 괄호 안의 변수 이름, 인수 = 호출할 때 전달하는 실제 값.",
    "`return`은 결과값을 호출한 곳으로 돌려준다. 반환값은 변수에 저장해 다시 활용할 수 있다.",
    "`*args`는 개수가 정해지지 않은 인수를 튜플로 받는다.",
    "함수 안에서 대입한 변수는 지역변수이다. 전역변수를 수정하려면 `global`을 선언한다.",
    "`lambda 매개변수: 표현식`은 한 줄짜리 함수로, 표현식 결과를 자동으로 반환한다."
  ],
  quiz: [
    { source: "교재", q: "함수에 대한 설명으로 옳지 **않은** 것은?", options: ["동일한 처리를 반복할 때 코드 중복을 줄여 준다.", "파이썬이 기본으로 제공하는 함수를 내장 함수라고 한다.", "함수는 호출되는 위치보다 반드시 나중에 정의되어야 한다.", "사용자가 직접 만들어 쓰는 함수를 사용자 정의 함수라고 한다.", "함수는 매개변수와 return 문을 생략할 수도 있다."], answer: 2,
      explain: "함수는 호출하는 코드보다 반드시 먼저 정의되어야 한다. 파이썬은 코드를 위에서 아래로 순서대로 읽기 때문에 아직 정의되지 않은 함수를 호출하면 NameError가 발생한다." },
    { source: "교재", q: "파이썬에서 함수를 정의할 때 사용하는 예약어는?", options: ["function", "define", "func", "def", "lambda"], answer: 3,
      explain: "함수를 정의할 때에는 def 예약어를 사용한다. define의 줄임말로, 뒤에 오는 이름의 함수를 새로 정의한다는 의미이다." },
    { source: "교재", q: "매개변수(parameter)와 인수(argument)에 대한 설명으로 옳은 것은?", options: ["매개변수는 함수 호출 시 전달되는 실제 값이다.", "인수는 함수 정의 시 괄호 안에 선언되는 변수이다.", "매개변수는 함수 정의에서, 인수는 함수 호출에서 사용된다.", "매개변수와 인수는 완전히 같은 용어이다.", "매개변수는 반드시 두 개 이상 있어야 한다."], answer: 2,
      explain: "매개변수는 함수를 정의할 때 괄호 안에 선언하는 변수 이름이고, 인수는 함수를 호출할 때 실제로 전달하는 값이다." },
    { source: "교재", q: "다음 코드의 실행 결과로 옳은 것은?", code: String.raw`def add(a, b):
    return a + b

result = add(3, 5) + add(2, 4)
print(result)`, options: ["8", "6", "14", "35", "오류 발생"], answer: 2,
      explain: "add(3, 5)는 8을, add(2, 4)는 6을 반환한다. 두 반환값의 합 8 + 6 = 14가 result에 저장되어 출력된다." },
    { source: "교재", q: "매개변수 이름 앞에 `*` 기호를 붙이는 이유로 옳은 것은?", options: ["매개변수의 타입을 지정하기 위해", "매개변수의 기본값을 설정하기 위해", "매개변수 개수가 정해지지 않은 경우 여러 인수를 한꺼번에 받기 위해", "전역변수로 선언하기 위해", "매개변수를 문자열로 변환하기 위해"], answer: 2,
      explain: "매개변수 앞에 *를 붙이면(*args) 호출 시 전달되는 인수의 개수에 상관없이 모두 하나의 튜플로 묶어 받을 수 있다." },
    { source: "교재", q: "다음 코드의 실행 결과로 옳은 것은?", code: String.raw`x = 100

def change():
    x = 50
    print(x)

change()
print(x)`, options: ["50 다음 줄에 50", "100 다음 줄에 100", "50 다음 줄에 100", "100 다음 줄에 50", "오류 발생"], answer: 2,
      explain: "함수 안의 x = 50은 지역변수이므로 전역변수 x에는 영향을 주지 않는다. 함수 내부에서는 50, 함수 외부에서는 여전히 전역변수 100이 출력된다." },
    { source: "교재", q: "global 예약어에 대한 설명으로 옳은 것은?", options: ["함수 내부에서만 사용 가능한 지역변수를 선언한다.", "함수 내부에서 전역변수를 사용·수정하겠다는 것을 선언한다.", "전역변수를 삭제한다.", "함수를 전역적으로 실행한다.", "모든 변수를 문자열로 변환한다."], answer: 1,
      explain: "global은 함수 내부에서 전역변수를 단순히 읽는 것이 아니라 수정까지 하고자 할 때 사용한다. 이 예약어가 없으면 함수 내부에서 같은 이름에 값을 대입하는 순간 지역변수가 새로 만들어진다." },
    { source: "교재", q: "다음 lambda 함수의 실행 결과로 옳은 것은?", code: String.raw`square = lambda x: x * x
print(square(5))`, options: ["5", "10", "25", "55", "오류 발생"], answer: 2,
      explain: "lambda x: x * x는 입력값의 제곱을 반환하는 익명 함수이다. square(5)를 호출하면 5 * 5 = 25가 반환되어 출력된다." },
    { source: "교재", q: "1부터 45까지의 수 중 6개를 중복 없이 무작위로 뽑기 위해 빈 칸 (A)에 들어갈 함수로 옳은 것은?", code: String.raw`import random
numbers = random.(A)(range(1, 46), 6)
print(numbers)`, options: ["choice", "random", "sample", "randint", "shuffle"], answer: 2,
      explain: "random.sample(리스트, 개수)은 중복 없이 지정한 개수만큼 무작위로 뽑아 리스트로 반환한다. choice는 한 개만 뽑고, randint는 범위 내 정수 하나만 반환한다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`def greet(name):
    print("안녕,", name)

r = greet("파이")
print(r)`, options: ["안녕, 파이 (두 줄 모두)", "안녕, 파이 다음 줄에 None", "None만 출력", "오류 발생"], answer: 1,
      explain: "greet()는 출력만 하고 return 문이 없으므로 반환값은 None이다. 먼저 \"안녕, 파이\"가 출력되고, 이어서 r에 담긴 None이 출력된다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`def check(n):
    if n > 0:
        return "양수"
    return "양수 아님"
    print("끝")

print(check(3))`, options: ["양수", "양수 다음 줄에 끝", "양수 아님", "끝"], answer: 0,
      explain: "return을 만나면 함수는 그 즉시 끝나고 값을 돌려준다. 따라서 return 아래의 print(\"끝\")은 실행되지 않는다." },
    { source: "추가", q: "`def total(*nums):`로 정의된 함수를 `total(1, 2, 3)`으로 호출했을 때, 함수 안에서 `nums`의 값은?", options: ["1", "[1, 2, 3]", "(1, 2, 3)", "6"], answer: 2,
      explain: "*를 붙인 가변 매개변수는 전달된 인수들을 하나의 **튜플**로 묶어 받는다." },
    { source: "추가", q: "함수 정의 `def area(w, h):`와 호출 `area(3, 4)`에서 **인수**에 해당하는 것은?", options: ["area", "w와 h", "3과 4", "def"], answer: 2,
      explain: "인수는 호출할 때 실제로 전달하는 값(3, 4)이고, w와 h는 그 값을 받는 매개변수이다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`def double(x):
    return x * 2

a = double(3)
b = double(a)
print(a, b)`, answer: "6 12",
      explain: "double(3)은 6을 반환하여 a에 저장된다. double(6)은 12를 반환한다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`n = 1

def f():
    n = 10
    print(n)

f()
print(n)`, answer: "10\n1",
      explain: "함수 안의 n = 10은 지역변수이다. 함수 밖의 전역변수 n은 1 그대로이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`def plus_all(*args):
    total = 0
    for v in args:
        total += v
    return total

print(plus_all(1, 2))
print(plus_all(5, 5, 5, 5))`, answer: "3\n20",
      explain: "*args는 인수 개수에 상관없이 모두 튜플로 받는다. (1, 2)의 합은 3, (5, 5, 5, 5)의 합은 20이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`score = 0

def add_point():
    global score
    score += 5

add_point()
add_point()
print(score)`, answer: "10",
      explain: "global score로 선언했으므로 함수가 전역변수 score를 직접 바꾼다. 두 번 호출하여 0 → 5 → 10이 된다." }
  ],
  coding: [
    { id: "c8-1", level: 1, title: "사각형 넓이 함수",
      desc: "가로와 세로를 매개변수로 받아 사각형의 넓이를 **반환**하는 함수 `area(w, h)`를 완성하시오. 프로그램은 가로와 세로(정수)를 입력받아 `넓이: 12` 형식으로 출력한다.",
      inputDesc: "첫째 줄: 가로(정수)\n둘째 줄: 세로(정수)", outputDesc: "넓이: (가로×세로)",
      starter: String.raw`def area(w, h):
    # 여기에 코드를 작성하세요 (넓이를 return)
    pass

w = int(input())
h = int(input())
print("넓이:", area(w, h))
`,
      tests: [ { stdin: "3\n4", expected: "넓이: 12" }, { stdin: "10\n7", expected: "넓이: 70" }, { stdin: "1\n1", expected: "넓이: 1" } ],
      hint: "함수 본문에 `return w * h`를 쓰면 된다. print가 아니라 return이어야 바깥에서 결과를 출력할 수 있다.",
      solution: String.raw`def area(w, h):
    return w * h

w = int(input())
h = int(input())
print("넓이:", area(w, h))` },
    { id: "c8-2", level: 1, title: "짝수 홀수 판별 함수",
      desc: "정수 하나를 매개변수로 받아 짝수이면 문자열 `\"짝수\"`, 홀수이면 `\"홀수\"`를 반환하는 함수 `even_odd(n)`을 완성하시오. 프로그램은 정수를 입력받아 `7은(는) 홀수` 형식으로 출력한다.",
      inputDesc: "정수 하나", outputDesc: "(정수)은(는) 짝수 또는 (정수)은(는) 홀수",
      starter: String.raw`def even_odd(n):
    # 여기에 코드를 작성하세요
    pass

num = int(input())
print(f"{num}은(는) {even_odd(num)}")
`,
      tests: [ { stdin: "7", expected: "7은(는) 홀수" }, { stdin: "10", expected: "10은(는) 짝수" }, { stdin: "0", expected: "0은(는) 짝수" } ],
      hint: "`n % 2 == 0`이면 짝수이다. if-else 안에서 각각 return한다.",
      solution: String.raw`def even_odd(n):
    if n % 2 == 0:
        return "짝수"
    else:
        return "홀수"

num = int(input())
print(f"{num}은(는) {even_odd(num)}")` },
    { id: "c8-3", level: 2, title: "구간 합계 함수",
      desc: "두 정수 start, stop을 받아 start부터 stop까지(stop 포함) 정수의 합을 **반환**하는 함수 `range_sum(start, stop)`을 완성하시오. 프로그램은 두 정수를 입력받아 `1 ~ 10 합계: 55` 형식으로 출력한다. (start ≤ stop)",
      inputDesc: "첫째 줄: start\n둘째 줄: stop", outputDesc: "start ~ stop 합계: (합)",
      starter: String.raw`def range_sum(start, stop):
    # 여기에 코드를 작성하세요
    pass

a = int(input())
b = int(input())
print(f"{a} ~ {b} 합계: {range_sum(a, b)}")
`,
      tests: [ { stdin: "1\n10", expected: "1 ~ 10 합계: 55" }, { stdin: "1\n100", expected: "1 ~ 100 합계: 5050" }, { stdin: "5\n5", expected: "5 ~ 5 합계: 5" } ],
      hint: "합계 변수를 0으로 시작하고 `for i in range(start, stop+1):`로 더한 뒤, 반복이 끝나면 return한다.",
      solution: String.raw`def range_sum(start, stop):
    hap = 0
    for i in range(start, stop + 1):
        hap = hap + i
    return hap

a = int(input())
b = int(input())
print(f"{a} ~ {b} 합계: {range_sum(a, b)}")` },
    { id: "c8-4", level: 2, title: "모음 개수 세기 함수",
      desc: "영문 문자열을 매개변수로 받아 그 안의 모음(a, e, i, o, u, 대소문자 모두)의 개수를 **반환**하는 함수 `count_vowel(s)`를 완성하시오. 프로그램은 문자열 한 줄을 입력받아 `모음의 개수는 10개` 형식으로 출력한다.",
      inputDesc: "영문 문자열 한 줄", outputDesc: "모음의 개수는 N개",
      starter: String.raw`def count_vowel(s):
    # 여기에 코드를 작성하세요
    pass

text = input()
print(f"모음의 개수는 {count_vowel(text)}개")
`,
      tests: [ { stdin: "Every moment is a fresh beginning", expected: "모음의 개수는 10개" }, { stdin: "Python", expected: "모음의 개수는 1개" }, { stdin: "AEIOU xyz", expected: "모음의 개수는 5개" } ],
      hint: "for문으로 문자 하나씩 꺼내 `c.lower() in \"aeiou\"`인지 확인하고, 맞으면 count를 1 늘린다. 마지막에 count를 return한다.",
      solution: String.raw`def count_vowel(s):
    count = 0
    for c in s:
        if c.lower() in ['a', 'e', 'i', 'o', 'u']:
            count += 1
    return count

text = input()
print(f"모음의 개수는 {count_vowel(text)}개")` },
    { id: "c8-5", level: 2, title: "가변 매개변수로 평균 구하기",
      desc: "점수를 몇 개든 받을 수 있는 가변 매개변수 함수 `average(*scores)`를 완성하시오. 이 함수는 전달된 점수들의 **평균을 반환**한다. 프로그램은 점수 3개를 한 줄에 하나씩 입력받아\n1) 첫째 줄에 세 점수 모두의 평균을\n2) 둘째 줄에 앞의 두 점수만의 평균을\n`평균: 80.0` 형식(소수점 아래 한 자리)으로 출력한다. 출력 코드는 시작 코드에 이미 있으므로 함수만 완성하면 된다.",
      inputDesc: "3줄: 정수 점수 a, b, c", outputDesc: "첫째 줄: 평균: (a, b, c의 평균, 소수점 아래 한 자리)\n둘째 줄: 평균: (a, b의 평균, 소수점 아래 한 자리)",
      starter: String.raw`def average(*scores):
    # 여기에 코드를 작성하세요 (평균을 return)
    pass

a = int(input())
b = int(input())
c = int(input())
print(f"평균: {average(a, b, c):.1f}")
print(f"평균: {average(a, b):.1f}")
`,
      tests: [ { stdin: "90\n80\n70", expected: "평균: 80.0\n평균: 85.0" },
               { stdin: "100\n55\n60", expected: "평균: 71.7\n평균: 77.5" },
               { stdin: "0\n0\n0", expected: "평균: 0.0\n평균: 0.0" } ],
      hint: "`scores`는 튜플이므로 `for s in scores:`로 하나씩 더해 total을 구하고, `return total / len(scores)`로 평균을 돌려준다.",
      solution: String.raw`def average(*scores):
    total = 0
    for s in scores:
        total += s
    return total / len(scores)

a = int(input())
b = int(input())
c = int(input())
print(f"평균: {average(a, b, c):.1f}")
print(f"평균: {average(a, b):.1f}")` }
  ]
});
