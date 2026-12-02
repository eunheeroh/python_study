registerChapter({
  id: 9,
  title: "딕셔너리와 함수 활용",
  short: "딕셔너리",
  summary: "키(Key)와 값(Value)의 쌍으로 데이터를 저장하는 딕셔너리를 배우고, 요소의 추가·수정·삭제와 keys()/values()/items()/get()/clear() 함수를 익힌 뒤 함수와 결합해 감정 번역기와 한-영 사전을 만듭니다.",
  objectives: [
    "딕셔너리의 개념과 구조를 이해한다.",
    "딕셔너리를 생성하고 요소에 접근하는 방법을 익힌다.",
    "딕셔너리에 요소를 추가·수정·삭제하는 방법을 배운다.",
    "keys(), values(), items(), get(), clear() 함수를 활용한다.",
    "딕셔너리와 함수를 결합한 실용 프로그램을 작성할 수 있다."
  ],
  keywords: ["딕셔너리", "키(Key)", "값(Value)", "{ }", "del", "keys()", "values()", "items()", "get()", "clear()", "None", "KeyError", "in"],
  sections: [
    {
      title: "1. 딕셔너리란 무엇인가?",
      blocks: [
        { t: "p", text: "국어사전에서 단어를 찾으면 그 단어의 뜻을 확인할 수 있다. 이처럼 '단어'와 '뜻'이 한 쌍으로 연결되어 있듯이, 파이썬의 **딕셔너리(Dictionary)**는 **키(Key)**와 **값(Value)**이 쌍을 이루는 자료형이다." },
        { t: "p", text: "리스트나 튜플이 *순서(인덱스)*를 기반으로 데이터를 저장하는 순차형 자료구조라면, 딕셔너리는 *키*를 통해 값을 찾아내는 자료구조이다. 예를 들어 학생 이름을 키로, 전화번호를 값으로 저장하면 이름만 알면 전화번호를 바로 찾을 수 있다." },
        { t: "h", text: "딕셔너리의 특징" },
        { t: "list", items: [
          "딕셔너리는 키(key)와 값(value)의 쌍으로 이루어진 데이터 구조이다.",
          "각각의 키는 **유일(Unique)**해야 하며, 값은 중복이 가능하다.",
          "중괄호 `{ }`를 사용하여 생성하며, 키와 값은 콜론(`:`)으로 구분한다."
        ] },
        { t: "h", text: "딕셔너리의 기본 형식" },
        { t: "p", text: "`{Key1:Value1, Key2:Value2, Key3:Value3, ...}`" },
        { t: "code", code: String.raw`person = {"name": "홍길동", "age": 20, "city": "Seoul"}
print(person)`, output: "{'name': '홍길동', 'age': 20, 'city': 'Seoul'}" },
        { t: "table", head: ["구분", "딕셔너리 person의 내용"], rows: [
          ["Key (키)", "\"name\", \"age\", \"city\""],
          ["Value (값)", "\"홍길동\", 20, \"Seoul\""]
        ] },
        { t: "tip", text: "**리스트와 딕셔너리, 무엇이 다를까?** 리스트는 `[0, 1, 2, ...]`처럼 순서(인덱스)로 데이터에 접근한다. 딕셔너리는 의미 있는 키로 접근하므로 코드의 의미가 더 명확해진다. `student[0]` 대신 `student[\"name\"]`이라고 쓰면 무엇을 뜻하는지 한눈에 보인다." },
        { t: "tip", text: "**딕셔너리에도 순서가 있을까?** 딕셔너리는 인덱스 번호로 값을 꺼낼 수는 없지만, 파이썬 3.7부터는 키를 **추가한 순서**를 기억한다. 그래서 딕셔너리를 출력하거나 `items()`로 반복하면 처음 넣은 순서대로 나온다." }
      ]
    },
    {
      title: "2. 딕셔너리에서 값 가져오기",
      blocks: [
        { t: "p", text: "딕셔너리의 값을 꺼낼 때도 리스트처럼 대괄호 `[ ]`를 사용한다. 단, 대괄호 안에 숫자 인덱스가 아니라 **키(Key)**를 넣는다. 형식: `딕셔너리이름[Key]`" },
        { t: "h", text: "[소스코드 9-1] 딕셔너리의 값 꺼내오기" },
        { t: "code", code: String.raw`# 딕셔너리 만들기
person = {"name": "홍길동", "age": 20, "city": "Seoul"}
print("자료=>", person)

# 딕셔너리에서 값 가져오기
age = person["age"]
print("나이=>", age)`, output: "자료=> {'name': '홍길동', 'age': 20, 'city': 'Seoul'}\n나이=> 20",
          note: ["`person[\"age\"]`는 person 딕셔너리에서 \"age\" 키에 해당하는 값 20을 꺼내온다."] },
        { t: "h", text: "키가 중복되면 어떻게 될까?" },
        { t: "p", text: "딕셔너리에서 키는 반드시 유일해야 한다. 같은 키가 여러 번 등장하면 파이썬은 **가장 마지막에 입력된 값만** 저장하고 나머지는 무시한다." },
        { t: "h", text: "[소스코드 9-2] 키가 중복된 딕셔너리" },
        { t: "code", code: String.raw`# 딕셔너리 만들기
person = {"name": "홍길동",
          "age": 20,
          "city": "Seoul",
          "name": "김수지",
          "name": "박지아"}

# 딕셔너리에서 값 가져오기(키 값이 유일하지 않을 경우)
name = person["name"]
print("name=>", name)`, output: "name=> 박지아",
          note: ["\"name\" 키가 세 번 등장한다. 앞의 두 값은 덮어써지고 마지막 \"박지아\"만 남는다."] },
        { t: "warn", text: "딕셔너리의 Key는 고유한 값이어야 한다. 중복되는 Key가 있으면 하나를 제외한 나머지는 모두 무시되므로, Key는 반드시 서로 다른 값으로 만들어야 한다." },
        { t: "p", text: "참고로, 딕셔너리에 **없는 키**를 대괄호로 꺼내려 하면 `KeyError`가 발생한다. (이 문제의 해결책은 5절의 `get()` 함수이다.)" },
        { t: "code", code: String.raw`person = {"name": "홍길동", "age": 20}
print(person["hp"])`, output: "KeyError: 'hp'" }
      ]
    },
    {
      title: "3. 딕셔너리 요소 추가와 삭제",
      blocks: [
        { t: "p", text: "딕셔너리는 프로그램이 실행되는 중에도 자유롭게 새로운 키-값 쌍을 추가하거나 필요 없는 항목을 삭제할 수 있다. 이 점이 딕셔너리를 매우 실용적인 자료형으로 만들어 준다." },
        { t: "h", text: "쌍 추가하기" },
        { t: "p", text: "`딕셔너리이름[새로운키] = 값` 형식으로 작성한다. 존재하지 않는 키를 쓰면 **새로운 쌍이 추가**되고, 이미 존재하는 키를 쓰면 **값이 수정**된다." },
        { t: "h", text: "쌍 삭제하기" },
        { t: "p", text: "`del 딕셔너리이름[키]` 형식으로 작성하면 해당 키와 값이 함께 삭제된다." },
        { t: "h", text: "[소스코드 9-3] 쌍 추가와 삭제" },
        { t: "code", code: String.raw`# 딕셔너리 만들기
person = {"name": "홍길동", "age": 20, "city": "Seoul"}
print("최초 자료=>", person)

# 딕셔너리에 쌍 추가
person['hp'] = '010-1111-2222'
print("딕셔너리에 쌍 추가후 자료=>", person)

# 딕셔너리 요소 삭제하기
del person['hp']
print("딕셔너리에 'hp' 삭제 후 결과 >", person)`,
          output: "최초 자료=> {'name': '홍길동', 'age': 20, 'city': 'Seoul'}\n딕셔너리에 쌍 추가후 자료=> {'name': '홍길동', 'age': 20, 'city': 'Seoul', 'hp': '010-1111-2222'}\n딕셔너리에 'hp' 삭제 후 결과 > {'name': '홍길동', 'age': 20, 'city': 'Seoul'}",
          note: ["`person['hp'] = ...`로 새로운 키 'hp'와 값을 추가한다.", "`del person['hp']`로 방금 추가한 키와 값을 삭제한다."] },
        { t: "tip", text: "**이미 있는 키에 값을 대입하면?** `person['age'] = 25`처럼 이미 존재하는 키에 값을 대입하면 기존 값이 새 값으로 바뀐다. 같은 문법으로 '추가'와 '수정'을 모두 할 수 있다!" },
        { t: "code", code: String.raw`person = {"name": "홍길동", "age": 20}
person['age'] = 25
print(person)`, output: "{'name': '홍길동', 'age': 25}" }
      ]
    },
    {
      title: "4. 딕셔너리 관련 함수",
      blocks: [
        { t: "p", text: "파이썬은 딕셔너리를 다루기 위한 여러 함수를 제공한다. 이를 활용하면 모든 키, 모든 값, 또는 키-값 쌍을 한꺼번에 얻을 수 있다." },
        { t: "h", text: "keys() — 모든 키 가져오기 [소스코드 9-4]" },
        { t: "p", text: "`keys()`는 딕셔너리의 모든 키를 반환한다. 결과는 리스트가 아닌 `dict_keys` 객체이며, 필요하면 `list()`로 리스트로 변환할 수 있다." },
        { t: "code", code: String.raw`person = {'name': '홍길동',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# 키 값만 출력하기
print(person.keys())

print()

# dict_keys 객체를 리스트로 변환
print("dict_keys 객체를 리스트로 변환=>")
print(list(person.keys()))`, output: "dict_keys(['name', 'age', 'city', 'hp'])\n\ndict_keys 객체를 리스트로 변환=>\n['name', 'age', 'city', 'hp']" },
        { t: "h", text: "values() — 모든 값 가져오기 [소스코드 9-5]" },
        { t: "p", text: "`values()`는 딕셔너리의 모든 값을 `dict_values` 객체로 반환한다. 역시 리스트로 변환하여 활용할 수 있다." },
        { t: "code", code: String.raw`person = {'name': '홍길동',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# Values 출력하기
print(person.values())

print()

# Values 리스트로 변환
print("dict_values 객체를 리스트로 변환=>")
print(list(person.values()))`, output: "dict_values(['홍길동', 25, 'Seoul', '010-1111-2222'])\n\ndict_values 객체를 리스트로 변환=>\n['홍길동', 25, 'Seoul', '010-1111-2222']" },
        { t: "h", text: "items() — 키·값 쌍 모두 가져오기 [소스코드 9-6]" },
        { t: "p", text: "`items()`는 모든 키-값 쌍을 `('name', '홍길동')`과 같은 **튜플** 형태로 묶어 `dict_items` 객체로 반환한다. 딕셔너리를 for 반복문으로 순회할 때 매우 유용하다." },
        { t: "code", code: String.raw`person = {'name': '홍길동',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# 키-값 쌍 모두 출력하기
print(person.items())`, output: "dict_items([('name', '홍길동'), ('age', 25), ('city', 'Seoul'), ('hp', '010-1111-2222')])" },
        { t: "tip", text: "`for key, value in 딕셔너리.items():`처럼 쓰면 각 튜플의 키와 값을 두 변수에 나누어 받을 수 있다." },
        { t: "code", code: String.raw`person = {'name': '홍길동', 'age': 25, 'city': 'Seoul'}
for key, value in person.items():
    print(key, ":", value)`, output: "name : 홍길동\nage : 25\ncity : Seoul" },
        { t: "h", text: "clear() — 딕셔너리 비우기 [소스코드 9-7]" },
        { t: "p", text: "`clear()`는 딕셔너리 안의 모든 키-값 쌍을 한꺼번에 삭제하여 빈 딕셔너리로 만든다. 딕셔너리 자체가 없어지는 것이 아니라 내용만 비워진다." },
        { t: "code", code: String.raw`person = {'name': '홍길동',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# clear() 함수로 딕셔너리 비우기
print(person)
print(person.clear())
print(person)`, output: "{'name': '홍길동', 'age': 25, 'city': 'Seoul', 'hp': '010-1111-2222'}\nNone\n{}",
          note: ["`person.clear()`는 아무것도 반환하지 않으므로 `print()` 결과로 None이 출력된다.", "clear() 후 person은 빈 딕셔너리 `{}`가 된다."] },
        { t: "tip", text: "**None이란?** None은 파이썬에서 '아무것도 없음'을 나타내는 특별한 값이다. 함수가 특별히 반환할 값이 없으면 파이썬은 자동으로 None을 반환한다." }
      ]
    },
    {
      title: "5. get() 함수로 안전하게 값 꺼내기",
      blocks: [
        { t: "p", text: "`딕셔너리[키]` 방식은 존재하지 않는 키를 넣으면 오류(KeyError)를 일으키며 프로그램이 멈춘다. 이를 방지하기 위해 파이썬은 안전한 `get()` 함수를 제공한다." },
        { t: "h", text: "get() 함수의 형식" },
        { t: "p", text: "`딕셔너리.get(키, 기본값)`" },
        { t: "list", items: [
          "**키** : 가져오고 싶은 항목의 key이다.",
          "**기본값 (선택)** : key가 딕셔너리에 없을 때 대신 반환할 값이다. 생략하면 **None**이 반환된다."
        ] },
        { t: "code", code: String.raw`fruits = {"apple": "사과", "banana": "바나나"}
# 존재하는 키
print(fruits.get("apple"))
# 없는 키 (기본값 없음)
print(fruits.get("orange"))
# 없는 키 (기본값 지정)
print(fruits.get("orange", "없음"))`, output: "사과\nNone\n없음" },
        { t: "table", head: ["방식", "키가 없을 때"], rows: [
          ["딕셔너리[key]", "KeyError 발생 → 프로그램이 즉시 멈춤"],
          ["딕셔너리.get(key)", "오류 없이 None(또는 지정한 기본값) 반환"]
        ] },
        { t: "tip", text: "키가 있는지 없는지 확신할 수 없을 때는 `get()` 함수를 사용하는 것이 훨씬 안전하다. 또한 `키 in 딕셔너리`로 키가 있는지 먼저 확인할 수도 있다(7절 참고)." }
      ]
    },
    {
      title: "6. [실습] 감정 번역기 만들기",
      blocks: [
        { t: "p", text: "딕셔너리와 함수를 결합하여, 사용자가 감정(행복, 슬픔, 화남 등)을 입력하면 그에 맞는 메시지를 출력하는 **감정 번역기**를 만들어 보자." },
        { t: "h", text: "프로그램 설계" },
        { t: "list", items: [
          "감정 이름을 키로, 반응 메시지를 값으로 하는 딕셔너리를 만든다.",
          "사용자로부터 감정을 입력받는 반복문을 구성한다. 'q'를 입력하면 종료한다.",
          "입력받은 감정을 함수에 전달하여 딕셔너리에서 반응 메시지를 찾아 출력한다.",
          "딕셔너리에 없는 감정이 입력되면 안전하게 처리하기 위해 `get()` 함수를 사용한다."
        ] },
        { t: "h", text: "[소스코드 9-8] 감정 번역기" },
        { t: "code", code: String.raw`# 감정에 따른 반응 딕셔너리
emotion_response = {
    "행복": "😊 좋은 일이 있었나 보네요! 오늘 하루도 행복하세요!",
    "슬픔": "😢 너무 슬퍼하지 마세요. 시간이 약이에요.",
    "화남": "😡 깊은 숨을 쉬어보세요. 화는 건강에 안 좋아요!",
    "피곤": "😴 푹 쉬는 게 최고예요. 오늘은 일찍 자요!",
    "심심": "🎨 새로운 취미를 찾아보는 건 어때요?",
    "배고픔": "🍔 이건 분명 배가 고픈 소리예요. 맛있는 거 드세요!",
    "설렘": "💓 심장이 콩닥콩닥! 좋은 일이 생기겠네요!"
}

# 감정을 분석하고 반응하는 함수
def analyze_emotion(emotion):
    response = emotion_response.get(emotion)
    if response:
        print(f"[{emotion}] 감정 분석 결과 → {response}")
    else:
        print("🤔 알 수 없는 감정이에요. 인간은 참 복잡하군요...")

# 메인 루프
print("🎭 감정 번역기 v1.0")
print("당신의 현재 감정을 입력하세요! (예: 행복, 슬픔, 화남...)")

while True:
    user_emotion = input("감정 입력 (종료하려면 'q'): ")
    if user_emotion == "q":
        print("👋 감정 번역기를 종료합니다. 좋은 하루 보내세요!")
        break
    analyze_emotion(user_emotion)`, stdin: "gpdqhr\n행복\n슬픔\nq",
          note: [
            "`emotion_response.get(emotion)`은 등록되지 않은 감정이면 None을 반환한다.",
            "`if response:`는 response에 값이 있으면 참, None이면 거짓이 된다.",
            "`while True:` 무한 반복문은 사용자가 'q'를 입력하면 `break`로 빠져나온다."
          ] }
      ]
    },
    {
      title: "7. [실습] 한-영 번역 사전 만들기",
      blocks: [
        { t: "p", text: "딕셔너리와 함수를 결합하여 단어를 **추가, 삭제, 수정, 검색**할 수 있는 한-영 번역 사전을 만들어 보자." },
        { t: "h", text: "프로그램 기능" },
        { t: "list", items: [
          "① 단어 추가 : 새로운 한글-영어 단어 쌍을 사전에 추가한다.",
          "② 단어 삭제 : 사전에서 특정 단어를 제거한다.",
          "③ 단어 수정 : 기존 단어의 영어 번역을 새 번역으로 바꾼다.",
          "④ 단어 검색 : 특정 한글 단어의 영어 번역을 찾는다.",
          "⑤ 종료 : 프로그램을 종료한다."
        ] },
        { t: "h", text: "주요 포인트" },
        { t: "list", items: [
          "`korean in dictionary` : 입력받은 단어가 이미 사전의 **키**로 있는지 확인하는 조건식이다(중복 방지).",
          "`dictionary[korean] = english` : 새 키-값 쌍 추가. 이미 있는 키라면 값을 덮어쓰는 '수정'이 된다.",
          "`del dictionary[korean]` : 해당 키와 값을 함께 삭제한다.",
          "`input(f\"새 영어 번역 (기존: {dictionary[korean]}): \")` : f-문자열로 기존 번역을 함께 보여 준다.",
          "`while True:` + `if-elif`로 메뉴를 만들고, 5를 선택하면 `break`로 종료한다."
        ] },
        { t: "h", text: "[소스코드 9-9] 한-영 번역 사전 (전체)" },
        { t: "code", code: String.raw`# 한-영 단어 사전 초기화
dictionary = {
    "사과": "apple",
    "바나나": "banana",
    "오렌지": "orange",
    "딸기": "strawberry",
    "포도": "grape"
}

def add_word():
    korean = input("추가할 한글 단어: ")
    if korean in dictionary:
        print("이미 존재하는 단어입니다.")
    else:
        english = input("영어 번역: ")
        dictionary[korean] = english
        print("단어가 추가되었습니다.")

def delete_word():
    korean = input("삭제할 한글 단어: ")
    if korean in dictionary:
        del dictionary[korean]
        print("단어가 삭제되었습니다.")
    else:
        print("존재하지 않는 단어입니다.")

def update_word():
    korean = input("수정할 한글 단어: ")
    if korean in dictionary:
        new_english = input(f"새 영어 번역 (기존: {dictionary[korean]}): ")
        dictionary[korean] = new_english
        print("단어가 수정되었습니다.")
    else:
        print("존재하지 않는 단어입니다.")

def search_word():
    korean = input("검색할 한글 단어: ")
    if korean in dictionary:
        print(f"{korean} : {dictionary[korean]}")
    else:
        print("단어를 찾을 수 없습니다.")

while True:
    print("\n📖 단어 사전 메뉴")
    print("1. 단어 추가")
    print("2. 단어 삭제")
    print("3. 단어 수정")
    print("4. 단어 검색")
    print("5. 종료")
    choice = input("메뉴 선택 (1~5): ")

    if choice == "1":
        add_word()
    elif choice == "2":
        delete_word()
    elif choice == "3":
        update_word()
    elif choice == "4":
        search_word()
    elif choice == "5":
        print("프로그램을 종료합니다.")
        break
    else:
        print("올바른 메뉴 번호를 입력하세요.")`, stdin: "1\n수박\nwatermelon\n4\n수박\n3\n포도\ngrapes\n2\n딸기\n4\n딸기\n5",
          note: [
            "입력값 예시: 수박 추가 → 수박 검색 → 포도 수정 → 딸기 삭제 → 딸기 검색 → 종료 순서로 실행된다.",
            "함수 안에서 `dictionary[korean] = ...`처럼 딕셔너리의 내용을 바꾸면, 함수 밖의 dictionary에도 그대로 반영된다."
          ] },
        { t: "tip", text: "**딕셔너리와 함수의 조합, 왜 강력할까?** 딕셔너리는 '데이터'를 체계적으로 보관하고, 함수는 그 데이터를 다루는 '기능'을 담당한다. 둘을 결합하면 데이터와 기능이 깔끔하게 분리된, 유지보수하기 쉬운 프로그램이 완성된다." },
        { t: "h", text: "주요 함수 정리" },
        { t: "table", head: ["함수", "기능", "반환 값"], rows: [
          ["keys()", "모든 키를 반환", "dict_keys 객체"],
          ["values()", "모든 값을 반환", "dict_values 객체"],
          ["items()", "모든 키-값 쌍을 반환", "dict_items 객체"],
          ["get(key)", "키에 해당하는 값을 안전하게 반환", "값 또는 None"],
          ["clear()", "딕셔너리의 모든 쌍 삭제", "None (반환값 없음)"]
        ] }
      ]
    }
  ],
  summaryPoints: [
    "딕셔너리는 `{키: 값, ...}` 형태로 키와 값의 쌍을 저장한다. 키는 유일, 값은 중복 가능.",
    "`딕셔너리[키]`로 값을 꺼낸다. 없는 키를 쓰면 KeyError가 발생한다.",
    "같은 키가 중복되면 마지막 값만 남는다.",
    "`딕셔너리[키] = 값` : 없는 키면 추가, 있는 키면 수정. `del 딕셔너리[키]`로 삭제.",
    "`keys()`, `values()`, `items()`는 각각 키, 값, (키, 값) 튜플들을 돌려주며 `list()`로 변환할 수 있다.",
    "`get(키, 기본값)`은 키가 없어도 오류 없이 None(또는 기본값)을 돌려준다. `clear()`는 모든 쌍을 지운다.",
    "`키 in 딕셔너리`로 키의 존재 여부를 확인하고, 함수와 결합해 실용 프로그램을 만든다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 딕셔너리에 대한 설명으로 옳은 것은?", options: ["대괄호 [ ]를 사용하여 생성한다.", "키와 값의 쌍으로 이루어진 자료형이다.", "키는 중복될 수 있다.", "값은 반드시 유일해야 한다.", "인덱스 번호로만 값을 꺼낼 수 있다."], answer: 1,
      explain: "딕셔너리는 키(Key)와 값(Value)의 쌍으로 이루어진 자료형이다. 중괄호 { }를 사용해 생성하며, 키는 유일해야 하지만 값은 중복이 허용된다." },
    { source: "교재", q: "다음 코드의 실행 결과로 옳은 것은?", code: String.raw`person = {"name": "Kim", "age": 20}
print(person["name"])`, options: ["Kim", "name", "20", "'Kim'", "KeyError"], answer: 0,
      explain: "person[\"name\"]은 \"name\" 키에 해당하는 값을 가져온다. print()는 따옴표 없이 문자열의 내용인 Kim을 출력한다." },
    { source: "교재", q: "딕셔너리에 이미 존재하는 키에 새로운 값을 대입하면 어떻게 되는가?", options: ["오류가 발생한다.", "새로운 키가 추가된다.", "기존 값이 새로운 값으로 덮어쓰기 된다.", "아무런 변화가 없다.", "두 값이 리스트로 합쳐진다."], answer: 2,
      explain: "이미 존재하는 키에 값을 대입하면 기존 값이 새 값으로 덮어쓰기 된다. 즉, 동일한 문법으로 '추가'와 '수정'이 모두 가능하다." },
    { source: "교재", q: "딕셔너리에서 특정 키-값 쌍을 삭제할 때 사용하는 키워드는?", options: ["remove", "delete", "pop", "del", "clear"], answer: 3,
      explain: "`del 딕셔너리[키]` 형식으로 작성하면 해당 키-값 쌍이 삭제된다. remove나 delete는 딕셔너리 삭제 키워드가 아니다. pop()은 `d.pop(키)`처럼 메서드로 삭제할 수도 있지만, '키워드'는 del이다." },
    { source: "교재", q: "딕셔너리의 모든 키를 반환하는 함수는?", options: ["values()", "items()", "keys()", "get()", "clear()"], answer: 2,
      explain: "keys()는 모든 키를, values()는 모든 값을, items()는 (키, 값) 튜플의 모음을 반환한다." },
    { source: "교재", q: "다음 코드의 실행 결과로 옳은 것은?", code: String.raw`d = {"a": 1, "b": 2, "a": 3}
print(d["a"])`, options: ["1", "2", "3", "1, 3", "KeyError"], answer: 2,
      explain: "키가 중복되면 나중에 등록된 값이 이전 값을 덮어쓴다. 따라서 \"a\"의 최종 값은 3이다." },
    { source: "교재", q: "딕셔너리에서 존재하지 않는 키에 대해 오류 없이 안전하게 값을 가져오는 함수는?", options: ["keys()", "values()", "items()", "get()", "clear()"], answer: 3,
      explain: "get()은 키가 없을 경우 KeyError 대신 None(또는 지정한 기본값)을 반환하므로 딕셔너리[키] 방식보다 안전하다." },
    { source: "교재", q: "다음 중 items() 함수가 반환하는 형태로 가장 적절한 것은?", options: ["키들의 리스트", "값들의 리스트", "(키, 값) 튜플들의 모음", "키와 값을 합친 문자열", "None"], answer: 2,
      explain: "items()는 모든 키-값 쌍을 (key, value) 형태의 튜플들로 묶어 dict_items 객체로 반환한다." },
    { source: "교재", q: "딕셔너리의 모든 항목을 한꺼번에 삭제하는 함수는?", options: ["del()", "clear()", "remove()", "empty()", "reset()"], answer: 1,
      explain: "clear()는 모든 키-값 쌍을 한 번에 삭제하여 빈 딕셔너리 {}로 만든다. 딕셔너리 객체 자체는 사라지지 않는다." },
    { source: "교재", q: "다음 코드의 실행 결과로 옳은 것은?", code: String.raw`fruits = {"apple": "사과"}
print(fruits.get("banana"))`, options: ["\"사과\"", "\"banana\"", "빈 문자열", "None", "KeyError 발생"], answer: 3,
      explain: "get()은 키가 없고 기본값도 지정하지 않으면 None을 반환한다. \"banana\" 키가 없으므로 None이 출력된다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`score = {"kor": 90, "eng": 80}
print(score.get("math", 0))`, options: ["None", "0", "KeyError 발생", "math"], answer: 1,
      explain: "\"math\" 키가 없으므로 두 번째 인자로 지정한 기본값 0이 반환된다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`d = {"x": 10, "y": 20}
print("x" in d, 10 in d)`, options: ["True True", "True False", "False True", "False False"], answer: 1,
      explain: "`in`은 딕셔너리의 **키**를 검사한다. \"x\"는 키이므로 True, 10은 값일 뿐 키가 아니므로 False이다." },
    { source: "추가", q: "다음 코드 실행 후 `len(d)`의 값은?", code: String.raw`d = {"a": 1}
d["b"] = 2
d["a"] = 5
del d["b"]`, options: ["0", "1", "2", "3"], answer: 1,
      explain: "\"b\" 추가(2개) → \"a\" 수정(여전히 2개) → \"b\" 삭제(1개). 최종 d는 {'a': 5}이다." },
    { source: "추가", q: "딕셔너리에서 존재하지 않는 키를 `d[\"key\"]`처럼 대괄호로 꺼내면 발생하는 오류는?", options: ["IndexError", "KeyError", "TypeError", "ValueError"], answer: 1,
      explain: "딕셔너리에 없는 키에 대괄호로 접근하면 KeyError가 발생한다. 리스트의 범위를 벗어난 인덱스는 IndexError이다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`d = {"사과": 1000, "배": 2000}
d["귤"] = 500
d["사과"] = 1200
print(d)`, answer: "{'사과': 1200, '배': 2000, '귤': 500}",
      explain: "\"귤\"은 새 키이므로 맨 뒤에 추가되고, \"사과\"는 이미 있는 키이므로 값만 1200으로 수정된다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`info = {"name": "Lee", "age": 21}
print(list(info.keys()))
print(list(info.values()))`, answer: "['name', 'age']\n['Lee', 21]",
      explain: "keys()는 키들을, values()는 값들을 돌려주며 list()로 리스트로 바꿨다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`stock = {"pen": 3, "note": 0}
print(stock.get("pen"))
print(stock.get("eraser"))
print(stock.get("eraser", -1))`, answer: "3\nNone\n-1",
      explain: "있는 키는 값을, 없는 키는 None을, 기본값을 준 경우 그 기본값을 돌려준다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`price = {"A": 3, "B": 5, "C": 2}
total = 0
for key, value in price.items():
    total = total + value
print(total)`, answer: "10",
      explain: "items()로 (키, 값) 쌍을 하나씩 꺼내 값만 더한다. 3 + 5 + 2 = 10" }
  ],
  coding: [
    { id: "c9-1", level: 1, title: "과일 가격 찾기",
      desc: "과일 가격 딕셔너리 `prices = {\"사과\": 1000, \"바나나\": 500, \"딸기\": 3000}`가 있다. 과일 이름을 하나 입력받아, 딕셔너리에 있으면 `사과: 1000원` 형식으로 출력하고, 없으면 `없는 과일입니다.`를 출력하시오.",
      inputDesc: "과일 이름 한 줄", outputDesc: "있으면: 과일이름: 가격원\n없으면: 없는 과일입니다.",
      starter: String.raw`prices = {"사과": 1000, "바나나": 500, "딸기": 3000}
fruit = input("과일 이름: ")
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "사과", expected: "사과: 1000원" }, { stdin: "딸기", expected: "딸기: 3000원" }, { stdin: "수박", expected: "없는 과일입니다." } ],
      hint: "`fruit in prices`로 키가 있는지 확인하거나, `prices.get(fruit)`가 None인지 확인한다.",
      solution: String.raw`prices = {"사과": 1000, "바나나": 500, "딸기": 3000}
fruit = input("과일 이름: ")
if fruit in prices:
    print(f"{fruit}: {prices[fruit]}원")
else:
    print("없는 과일입니다.")` },
    { id: "c9-2", level: 2, title: "단어 개수 세기",
      desc: "공백으로 구분된 단어들로 이루어진 문장을 한 줄 입력받아, 각 단어가 몇 번 나왔는지 딕셔너리로 센 뒤 **처음 등장한 순서대로** `단어: 횟수` 형식으로 한 줄씩 출력하시오.",
      inputDesc: "공백으로 구분된 단어들 한 줄", outputDesc: "단어마다 한 줄씩: 단어: 횟수 (처음 등장한 순서)",
      starter: String.raw`sentence = input()
words = sentence.split()
count = {}
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "사과 바나나 사과 포도 사과 바나나", expected: "사과: 3\n바나나: 2\n포도: 1" },
               { stdin: "a b c a", expected: "a: 2\nb: 1\nc: 1" },
               { stdin: "hello", expected: "hello: 1" } ],
      hint: "단어가 이미 키로 있으면 값에 1을 더하고, 없으면 `count[word] = 1`로 추가한다. `count.get(word, 0) + 1`을 써도 된다. 딕셔너리는 키를 추가한 순서를 기억하므로 `for k, v in count.items():`로 출력하면 처음 등장한 순서대로 나온다.",
      solution: String.raw`sentence = input()
words = sentence.split()
count = {}
for word in words:
    count[word] = count.get(word, 0) + 1
for k, v in count.items():
    print(f"{k}: {v}")` },
    { id: "c9-3", level: 2, title: "학생 성적표 만들기",
      desc: "학생 수 n을 입력받고, 이어서 n줄에 걸쳐 `이름 점수`를 입력받아 딕셔너리에 저장하시오. 점수를 받아 등급을 돌려주는 함수 `grade(score)`를 정의하여(90 이상 A, 80 이상 B, 70 이상 C, 그 외 F), 입력 순서대로 `이름: 점수점 (등급)`을 출력하고, 마지막 줄에 `평균: 81.3`처럼 소수점 아래 한 자리까지 출력하시오. (이름은 서로 다르다)",
      inputDesc: "첫째 줄: 학생 수 n\n다음 n줄: 이름 점수(정수), 공백으로 구분", outputDesc: "n줄: 이름: 점수점 (등급)\n마지막 줄: 평균: (소수점 첫째 자리)",
      starter: String.raw`def grade(score):
    # 등급을 돌려주는 함수를 완성하세요
    pass

n = int(input())
scores = {}
`,
      tests: [ { stdin: "3\n홍길동 95\n김수지 82\n박지아 67", expected: "홍길동: 95점 (A)\n김수지: 82점 (B)\n박지아: 67점 (F)\n평균: 81.3" },
               { stdin: "2\nKim 70\nLee 90", expected: "Kim: 70점 (C)\nLee: 90점 (A)\n평균: 80.0" } ],
      hint: "`name, s = input().split()`으로 나누고 `scores[name] = int(s)`로 저장한다. 평균은 for문으로 값들을 더한 합계를 `len(scores)`로 나눈다. (참고: 내장 함수 `sum(scores.values())`로도 합계를 구할 수 있다) 출력은 `f\"{avg:.1f}\"`.",
      solution: String.raw`def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "F"

n = int(input())
scores = {}
for i in range(n):
    name, s = input().split()
    scores[name] = int(s)

for name, score in scores.items():
    print(f"{name}: {score}점 ({grade(score)})")

total = 0
for score in scores.values():
    total += score
avg = total / len(scores)
print(f"평균: {avg:.1f}")` },
    { id: "c9-4", level: 3, title: "명령어로 움직이는 한-영 사전",
      desc: "초기 사전 `dictionary = {\"사과\": \"apple\", \"포도\": \"grape\"}`가 있다. 명령을 한 줄씩 입력받아 처리하고, `end`가 입력되면 마지막으로 사전의 단어 수를 `단어 수: N` 형식으로 출력하고 종료하시오. 각 명령은 함수로 만들어 처리하는 것을 권장한다.\n\n- `add 한글 영어` : 한글 단어가 이미 있으면 `이미 존재하는 단어입니다.`, 없으면 추가하고 `추가 완료`\n- `del 한글` : 있으면 삭제하고 `삭제 완료`, 없으면 `존재하지 않는 단어입니다.`\n- `find 한글` : 있으면 `한글 : 영어` (**콜론 앞뒤에 공백 한 칸**, 예: `사과 : apple`), 없으면 `단어를 찾을 수 없습니다.`",
      inputDesc: "여러 줄의 명령 (마지막 줄은 end)", outputDesc: "명령마다 결과 한 줄, 마지막에 단어 수: N",
      starter: String.raw`dictionary = {"사과": "apple", "포도": "grape"}

def add_word(korean, english):
    pass

def delete_word(korean):
    pass

def search_word(korean):
    pass

while True:
    cmd = input().split()
    # 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "find 사과\nadd 수박 watermelon\nfind 수박\nadd 포도 grapes\ndel 사과\nfind 사과\nend", expected: "사과 : apple\n추가 완료\n수박 : watermelon\n이미 존재하는 단어입니다.\n삭제 완료\n단어를 찾을 수 없습니다.\n단어 수: 2" },
               { stdin: "del 딸기\nadd 딸기 strawberry\nadd 배 pear\nend", expected: "존재하지 않는 단어입니다.\n추가 완료\n추가 완료\n단어 수: 4" },
               { stdin: "end", expected: "단어 수: 2" } ],
      hint: "`cmd = input().split()`으로 나누면 `cmd[0]`이 명령, `cmd[1]`이 한글, `cmd[2]`가 영어이다. 키 존재 여부는 `in`으로, 단어 수는 `len(dictionary)`로 구한다.",
      solution: String.raw`dictionary = {"사과": "apple", "포도": "grape"}

def add_word(korean, english):
    if korean in dictionary:
        print("이미 존재하는 단어입니다.")
    else:
        dictionary[korean] = english
        print("추가 완료")

def delete_word(korean):
    if korean in dictionary:
        del dictionary[korean]
        print("삭제 완료")
    else:
        print("존재하지 않는 단어입니다.")

def search_word(korean):
    if korean in dictionary:
        print(f"{korean} : {dictionary[korean]}")
    else:
        print("단어를 찾을 수 없습니다.")

while True:
    cmd = input().split()
    if cmd[0] == "end":
        print(f"단어 수: {len(dictionary)}")
        break
    elif cmd[0] == "add":
        add_word(cmd[1], cmd[2])
    elif cmd[0] == "del":
        delete_word(cmd[1])
    elif cmd[0] == "find":
        search_word(cmd[1])` }
  ]
});
