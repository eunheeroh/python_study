registerChapter({
  id: 7,
  title: "문자열 자료형 · 리스트 · 튜플",
  short: "문자열·리스트",
  summary: "여러 글자를 담는 문자열, 여러 값을 하나로 묶는 리스트, 바꿀 수 없는 튜플을 배우고 인덱싱·슬라이싱과 다양한 메서드로 데이터를 다루는 법을 익힙니다.",
  objectives: [
    "문자열 자료형에 대해 이해하고 활용할 수 있다.",
    "리스트를 이해하고 리스트의 인덱싱, 리스트 슬라이싱, 리스트 연산을 이해한다.",
    "리스트 관련 메서드 함수에 대해 이해한다.",
    "튜플을 이해한다."
  ],
  keywords: ["문자열", "삼중따옴표", "len()", "인덱싱", "슬라이싱", "split()", "replace()", "시퀀스", "리스트", "append()", "sort()", "튜플"],
  sections: [
    {
      title: "1. 문자열(String)",
      blocks: [
        { t: "p", text: "**문자열(String)**이란 문자, 단어 등으로 구성된 *문자들의 집합*이다. 큰따옴표(`\"`) 또는 작은따옴표(`'`) 안에 데이터를 넣어 만든다. 여러 줄에 걸친 문자열은 **삼중따옴표**(`\"\"\"` 또는 `'''`)를 사용한다." },
        { t: "h", text: "[소스코드 7-1] 문자열 만들기" },
        { t: "code", code: String.raw`str1 = "Hello"
str2 = 'Python'

str3 = '''Hello
Python
재밌는
코딩'''

print(str1)
print(str2)
print(str3)`, output: "Hello\nPython\nHello\nPython\n재밌는\n코딩",
          note: ["`str3`는 삼중따옴표 덕분에 줄바꿈까지 그대로 저장된다."] },
        { t: "h", text: "문자열 연산하기 (+, *)" },
        { t: "p", text: "`+` 연산자는 두 문자열을 **연결**하고, `*` 연산자는 문자열을 지정한 숫자만큼 **반복**한다." },
        { t: "code", code: String.raw`print("Hello","World")

print("Hello" + "World")

print("Hello" * 5)`, output: "Hello World\nHelloWorld\nHelloHelloHelloHelloHello",
          note: ["print()에서 쉼표(,)로 구분하면 사이에 공백이 들어간다.", "`+`는 공백 없이 그대로 붙인다."] },
        { t: "h", text: "문자열 길이 구하기 — len()" },
        { t: "p", text: "`len()` 함수는 문자열에 포함된 **문자의 개수**를 돌려준다." },
        { t: "code", code: String.raw`a = "HelloHelloHelloHelloHello"
print(len(a))`, output: "25" }
      ]
    },
    {
      title: "2. 문자열의 인덱싱과 슬라이싱",
      blocks: [
        { t: "p", text: "문자열의 각 문자는 대괄호 안에 **인덱스(index, 첨자)**를 써서 꺼낼 수 있다. 파이썬의 인덱스는 **0부터** 시작하며, 뒤에서부터 셀 때는 마이너스(`-`)를 붙인다." },
        { t: "table", head: ["문자", "P", "Y", "T", "H", "O", "N"], rows: [
          ["인덱스", "0", "1", "2", "3", "4", "5"],
          ["음수 인덱스", "-6", "-5", "-4", "-3", "-2", "-1"]
        ] },
        { t: "p", text: "**슬라이싱(Slicing)**은 문자열의 일부분을 잘라내는 기능으로 `문자열[시작:끝]` 형식으로 쓴다. **끝 번호의 문자는 포함되지 않는다.**" },
        { t: "table", head: ["표현", "의미", "\"PYTHON\"의 결과"], rows: [
          ["s[0:4]", "0번부터 3번까지 (4는 미포함)", "PYTH"],
          ["s[4:6]", "4번부터 5번까지", "ON"],
          ["s[0:]", "끝 번호 생략 → 시작 번호부터 끝까지", "PYTHON"],
          ["s[:6]", "시작 번호 생략 → 처음부터 끝 번호 앞까지", "PYTHON"],
          ["s[:]", "둘 다 생략 → 전체", "PYTHON"]
        ] },
        { t: "h", text: "[소스코드 7-3] 문자열 인덱싱과 슬라이싱" },
        { t: "code", code: String.raw`str = "PYTHON"

# 문자열 인덱싱
print(str[0])
print(str[1])
print(str[5])
print(str[-1])
print("-"*50)

# 문자열 슬라이싱
print(str[0:4])
print(str[4:6])
print(str[0:6])
print(str[0:])
print(str[:6])
print(str[:])`, output: "P\nY\nN\nN\n--------------------------------------------------\nPYTH\nON\nPYTHON\nPYTHON\nPYTHON\nPYTHON",
          note: ["`str[-1]`은 마지막 문자 'N'이다.", "`str[0:4]`는 인덱스 0~3까지, 즉 'PYTH'이다."] },
        { t: "tip", text: "교재 예제는 변수 이름으로 `str`을 썼지만, `str`은 형변환 함수 `str()`의 이름이기도 하다. 실제 프로그램에서는 `s`, `text`처럼 다른 이름을 쓰는 편이 안전하다." },
        { t: "warn", text: "인덱스 범위를 벗어나면 **IndexError**가 발생한다. \"PYTHON\"은 인덱스가 5까지이므로 `[6]`은 오류이다." },
        { t: "code", code: String.raw`s = "PYTHON"
print(s[6])`, output: "IndexError: string index out of range" },
        { t: "h", text: "[소스코드 7-4] 슬라이싱으로 날짜와 날씨 분리하기" },
        { t: "code", code: String.raw`a = "20260413Sunny"
date = a[:8]
weather = a[8:]
print(date)
print(weather)`, output: "20260413\nSunny",
          note: ["`a[:8]`은 인덱스 0~7, 총 8글자(날짜)를 잘라낸다.", "`a[8:]`은 인덱스 8부터 끝까지(날씨)를 잘라낸다."] },
        { t: "h", text: "for문으로 문자열의 글자 하나씩 꺼내기" },
        { t: "p", text: "6장에서 리스트의 항목을 for문으로 하나씩 꺼냈듯이, 문자열도 for문에 넣으면 **글자를 하나씩** 꺼낼 수 있다." },
        { t: "code", code: String.raw`for ch in "PYTHON":
    print(ch)`, output: "P\nY\nT\nH\nO\nN",
          note: ["반복할 때마다 변수 `ch`에 'P', 'Y', 'T', ... 가 차례로 대입된다."] }
      ]
    },
    {
      title: "3. 문자열 관련 함수(메서드)",
      blocks: [
        { t: "p", text: "파이썬은 문자열을 다루는 다양한 함수(메서드)를 제공한다. `문자열변수.함수이름()`처럼 변수 뒤에 **점(.)**을 붙여 사용한다." },
        { t: "table", head: ["함수", "설명", "예시 → 결과"], rows: [
          ["count()", "문자 개수 세기", "\"Hello Python\".count('o') → 2"],
          ["find()", "위치 알려주기 (없으면 -1)", "\"Hello Python\".find('o') → 4, .find('A') → -1"],
          ["join()", "문자열 사이에 특정 문자 삽입", "\"/\".join(\"abcd\") → a/b/c/d"],
          ["upper()", "소문자를 대문자로", "\"Hello Python\".upper() → HELLO PYTHON"],
          ["lower()", "대문자를 소문자로", "\"Hello Python\".lower() → hello python"],
          ["lstrip()", "왼쪽 공백 제거", "\"  Hello\".lstrip() → \"Hello\""],
          ["rstrip()", "오른쪽 공백 제거", "\"Hello  \".rstrip() → \"Hello\""],
          ["strip()", "양쪽 공백 제거", "\"  Hello  \".strip() → \"Hello\""],
          ["replace()", "문자열 바꾸기", "\"Hello Python\".replace(\"Python\", \"AI\") → Hello AI"],
          ["split()", "공백 기준으로 나누어 리스트로 반환", "\"Hello Python\".split() → ['Hello', 'Python']"]
        ] },
        { t: "h", text: "[소스코드 7-5] 문자열 관련 함수 활용" },
        { t: "code", code: String.raw`# 문자 개수 세기(count)
a = "Hello Python"
print(a.count('o'))

# 위치 알려주기(find)
b = "Hello Python"
print(b.find('o'))
print(b.find('A'))

# 문자열 삽입(join)
print('/'.join('abcd'))

# 소문자를 대문자로 바꾸기(upper)
c = "Hello Python"
print(c.upper())
# 대문자를 소문자로 바꾸기(lower)
print(c.lower())

# 왼쪽 공백 지우기(lstrip)
d = "   Hello Python"
print(d.lstrip())
# 오른쪽 공백 지우기(rstrip)
e = "Hello Python   "
print(e.rstrip())
# 양쪽 공백 지우기(strip)
f = "   Hello Python   "
print(f.strip())

# 문자열 바꾸기(replace)
g = "Hello Python"
print(g.replace("Python", "AI"))
# 문자열 나누기(split)
h = "Hello Python"
print(h.split())`, output: "2\n4\n-1\na/b/c/d\nHELLO PYTHON\nhello python\nHello Python\nHello Python\nHello Python\nHello AI\n['Hello', 'Python']",
          note: ["`find('o')`는 처음 나오는 'o'의 위치(4)를 알려준다.", "`split()`의 결과는 대괄호로 묶인 **리스트**이다. 리스트는 4절에서 배운다."] },
        { t: "tip", text: "이 함수들은 원래 문자열을 바꾸지 않고 **새 문자열을 만들어 돌려준다.** 결과를 계속 쓰려면 `g = g.replace(\"Python\", \"AI\")`처럼 다시 저장해야 한다." }
      ]
    },
    {
      title: "4. 시퀀스 자료형과 리스트",
      blocks: [
        { t: "p", text: "**시퀀스(Sequence)**는 *순서가 유지되고, 정수로 인덱싱하며, 길이를 가지는* 자료형이다. 대표적인 시퀀스 자료형은 **문자열, 리스트, 튜플**이다." },
        { t: "code", code: String.raw`# 문자열
print("Hello")

# 리스트
print([1, 2, 3, 4, 5])

# 튜플
print((1, 2, 3, 4, 5))`, output: "Hello\n[1, 2, 3, 4, 5]\n(1, 2, 3, 4, 5)", note: ["세 자료형 모두 인덱싱·슬라이싱·len()을 똑같이 쓸 수 있다."] },
        { t: "p", text: "**리스트(list)**는 여러 개의 자료를 하나로 묶어서 처리하는 자료형이다. 항목(item)들을 쉼표(`,`)로 구분하여 **대괄호 `[ ]`** 안에 넣는다. 각 항목에는 0부터 시작하는 인덱스가 붙는다." },
        { t: "p", text: "형식: `리스트명 = [요소1, 요소2, 요소3, ...]`" },
        { t: "code", code: String.raw`a = []                                 # 비어있는 리스트
b = [2, 4, 6, 8, 10]                   # 숫자로만 구성
c = ['dog', 'cat', 'lion', 'tiger']    # 문자열로 구성
D = [1, 2, 3, 'dog', 'cat', 'lion']    # 숫자와 문자열 혼합
E = [1, 2, 3, ['dog', 'cat', 'lion']]  # 리스트 안에 리스트
print(a, b, c)
print(D)
print(E)`, output: "[] [2, 4, 6, 8, 10] ['dog', 'cat', 'lion', 'tiger']\n[1, 2, 3, 'dog', 'cat', 'lion']\n[1, 2, 3, ['dog', 'cat', 'lion']]" },
        { t: "h", text: "[소스코드 7-6] 리스트의 인덱싱과 슬라이싱" },
        { t: "p", text: "리스트도 문자열처럼 인덱싱과 슬라이싱을 쓸 수 있다. `index()` 메서드는 특정 항목이 **몇 번 인덱스에 있는지** 알려준다." },
        { t: "code", code: String.raw`coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
print(coffee_shops)

# 리스트 인덱싱
print(coffee_shops[0])  # 스타벅스
print(coffee_shops[1])  # 이디야 커피
print(coffee_shops[2])  # 투썸플레이스
print(coffee_shops[3])  # 카페베네

# 리스트 슬라이싱
print(coffee_shops[1:5])

# 리스트 인덱스 검색
print(coffee_shops.index('투썸플레이스'))  # 2

# 리스트 뒤에서부터 인덱싱
print(coffee_shops[-1])  # 빽다방`, output: "['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']\n스타벅스\n이디야 커피\n투썸플레이스\n카페베네\n['이디야 커피', '투썸플레이스', '카페베네', '커피빈']\n2\n빽다방",
          note: ["슬라이싱 `[1:5]`의 결과는 인덱스 1~4의 항목을 담은 **새 리스트**이다."] },
        { t: "tip", text: "**in / not in 연산자**: `값 in 리스트`는 리스트(또는 문자열)에 그 값이 있으면 `True`, 없으면 `False`이다. `not in`은 그 반대이다. 예: `'공차' in coffee_shops` → True. if문과 함께 `if 값 in 리스트:`처럼 자주 쓴다." },
        { t: "code", code: String.raw`coffee_shops = ['스타벅스', '공차', '빽다방']
print('공차' in coffee_shops)
print('커피빈' in coffee_shops)
print('커피빈' not in coffee_shops)
print('th' in "Python")`, output: "True\nFalse\nTrue\nTrue",
          note: ["문자열에서는 `'th' in \"Python\"`처럼 글자(또는 글자 묶음)가 들어 있는지 확인한다."] }
      ]
    },
    {
      title: "5. 리스트 관련 메서드와 정렬",
      blocks: [
        { t: "table", head: ["함수/키워드", "하는 일", "예시"], rows: [
          ["len(리스트)", "항목 개수", "len([1, 2, 3]) → 3"],
          ["append(값)", "맨 끝에 항목 추가", "a.append(4)"],
          ["insert(위치, 값)", "지정한 위치에 항목 삽입", "a.insert(1, '탐앤탐스')"],
          ["remove(값)", "**값**을 찾아 삭제", "a.remove('스타벅스')"],
          ["del 리스트[인덱스]", "**인덱스**로 삭제", "del a[0]"],
          ["index(값)", "값의 위치(인덱스) 찾기", "a.index('공차')"],
          ["sort()", "리스트 자체를 오름차순 정렬", "a.sort()"],
          ["sort(reverse=True)", "내림차순 정렬", "a.sort(reverse=True)"],
          ["sorted(리스트)", "정렬된 **새 리스트** 반환 (원본 유지)", "b = sorted(a)"]
        ] },
        { t: "h", text: "[소스코드 7-7] 리스트 항목 추가·삭제" },
        { t: "code", code: String.raw`# len() => 리스트의 길이 출력하기
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
print(coffee_shops)
print("coffee_shops 수=>",len(coffee_shops))  # 출력 결과: 7

# append() => 리스트에 항목 추가하기
coffee_shops.append('엔제리너스')
print("항목 추가=>",coffee_shops)

# insert() => 리스트에서 특정 위치에 항목 추가하기
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
coffee_shops.insert(1, '탐앤탐스')
print("항목 추가=>",coffee_shops)

# remove() => 리스트에서 항목 삭제하기
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
coffee_shops.remove('스타벅스')
print("항목 삭제=>",coffee_shops)

# del => 리스트에서 인덱스로 항목 삭제하기
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
del coffee_shops[0]
print("인덱스로 항목 삭제=>",coffee_shops)`, output: "['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']\ncoffee_shops 수=> 7\n항목 추가=> ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방', '엔제리너스']\n항목 추가=> ['스타벅스', '탐앤탐스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']\n항목 삭제=> ['이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']\n인덱스로 항목 삭제=> ['이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']",
          note: ["`remove()`는 **값**을 기준으로, `del`은 **인덱스**를 기준으로 삭제한다.", "매번 리스트를 새로 만들어서 각 기능의 효과를 따로 확인한다."] },
        { t: "h", text: "[소스코드 7-8] 리스트 정렬" },
        { t: "p", text: "`sort()`는 리스트를 **직접 변경**하고, `sorted()`는 정렬된 **새 리스트를 반환**한다. 내림차순으로 정렬하려면 `reverse=True`를 넣는다." },
        { t: "code", code: String.raw`# sort() 오름차순 정렬
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
print("처음 자료=>",coffee_shops)

coffee_shops.sort()
print("오름차순 정렬=>")
print(coffee_shops)

# 내림차순 정렬
print("내림차순 정렬=>")
coffee_shops = ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']
coffee_shops.sort(reverse=True)
print(coffee_shops)`, output: "처음 자료=> ['스타벅스', '이디야 커피', '투썸플레이스', '카페베네', '커피빈', '공차', '빽다방']\n오름차순 정렬=>\n['공차', '빽다방', '스타벅스', '이디야 커피', '카페베네', '커피빈', '투썸플레이스']\n내림차순 정렬=>\n['투썸플레이스', '커피빈', '카페베네', '이디야 커피', '스타벅스', '빽다방', '공차']",
          note: ["한글은 가나다순으로 정렬된다."] },
        { t: "code", code: String.raw`nums = [3, 1, 2]
new_nums = sorted(nums)
print(nums)
print(new_nums)`, output: "[3, 1, 2]\n[1, 2, 3]",
          note: ["`sorted()`는 원본 `nums`를 바꾸지 않는다."] },
        { t: "warn", text: "`a = a.sort()`처럼 쓰면 안 된다. `sort()`는 리스트를 직접 바꾸고 아무것도 돌려주지 않으므로(`None`) `a`가 사라져 버린다." }
      ]
    },
    {
      title: "6. 리스트 연산",
      blocks: [
        { t: "p", text: "리스트도 문자열처럼 `+`로 **합치고**, `*`로 **반복**할 수 있다." },
        { t: "h", text: "[소스코드 7-9] 리스트 연산" },
        { t: "code", code: String.raw`list1 = [1, 2, 3]
list2 = [4, 5, 6]

result1 = list1 + list2
print(result1)  # 출력 결과: [1, 2, 3, 4, 5, 6]

result2 = list1 * 2
print(result2)  # 출력 결과: [1, 2, 3, 1, 2, 3]`, output: "[1, 2, 3, 4, 5, 6]\n[1, 2, 3, 1, 2, 3]",
          note: ["`list1 * 2`는 각 숫자에 2를 곱하는 것이 아니라 리스트를 **2번 이어 붙인다**."] }
      ]
    },
    {
      title: "7. 튜플(tuple)",
      blocks: [
        { t: "p", text: "**튜플(tuple)**은 **소괄호 `( )`**로 만들며, 소괄호를 생략할 수도 있다. 리스트와 비슷하지만 **한번 만들면 값을 변경할 수 없는 읽기 전용** 자료형이다. 변경되면 안 되는 데이터를 저장할 때 사용한다." },
        { t: "warn", text: "요소가 1개인 튜플은 반드시 요소 뒤에 **쉼표(,)**를 붙여야 한다. `(1)`은 그냥 정수 1이고, `(1,)`이 튜플이다." },
        { t: "h", text: "[소스코드 7-10] 튜플 만들기" },
        { t: "code", code: String.raw`t1 = ()
t2 = (1,)
t3 = (1, 2, 3)
t4 = 1, 2, 3
t5 = ('a', 'b', 'c')

print(t1, t2, t3, t4, t5)`, output: "() (1,) (1, 2, 3) (1, 2, 3) ('a', 'b', 'c')",
          note: ["`t1`은 빈 튜플이다.", "`t4`처럼 소괄호를 생략해도 튜플이 된다."] },
        { t: "p", text: "튜플의 값을 바꾸려 하면 **TypeError**가 발생한다. 변경이 필요하면 리스트를 사용해야 한다." },
        { t: "code", code: String.raw`t3 = (1, 2, 3)
t3[0] = 10`, output: "TypeError: 'tuple' object does not support item assignment" },
        { t: "table", head: ["구분", "리스트(list)", "튜플(tuple)"], rows: [
          ["기호", "[ ]", "( ) (생략 가능)"],
          ["값 변경", "가능", "불가능 (읽기 전용)"],
          ["인덱싱·슬라이싱·len()", "가능", "가능"],
          ["요소 1개", "[1]", "(1,)"]
        ] }
      ]
    },
    {
      title: "8. [실습] 가위바위보 게임",
      blocks: [
        { t: "p", text: "리스트, 반복문, 조건문을 종합적으로 활용한 게임이다. `random.choice(리스트)`로 컴퓨터의 선택을 랜덤으로 정하고, `while True` 반복문으로 게임을 반복한다." },
        { t: "code", code: String.raw`import random

# 1. 선택 옵션 정의
options = ['가위', '바위', '보']

print("가위-바위-보 게임 시작!")
print("선택: 가위 / 바위 / 보")

while True:
    # 2. 사용자 입력
    user = input("당신의 선택: ")
    if user not in options:
        print("잘못된 입력입니다. '가위', '바위', '보' 중에서 선택하세요.")
        continue

    # 3. 컴퓨터 선택
    computer = random.choice(options)
    print(f"컴퓨터의 선택: {computer}")

    # 4. 승패 판단
    if user == computer:
        print("비겼습니다!")
    elif (user == '가위' and computer == '보') or \
         (user == '바위' and computer == '가위') or \
         (user == '보' and computer == '바위'):
        print("당신이 이겼습니다!")
    else:
        print("컴퓨터가 이겼습니다!")

    # 5. 다시 할지 묻기
    again = input("다시 하시겠습니까? (y/n): ")
    if again.lower() != 'y':
        print("게임을 종료합니다. 감사합니다!")
        break`, stdin: "가위\ny\n바위\nn",
          note: [
            "`user not in options`: 입력이 리스트에 없으면 안내 후 `continue`로 다시 입력받는다.",
            "`random.choice(options)`: 리스트에서 하나를 무작위로 고른다. 그래서 실행할 때마다 결과가 다르다.",
            "줄 끝의 `\\`는 긴 조건식을 다음 줄로 이어 쓴다는 표시이다.",
            "`again.lower()`: 'Y'를 입력해도 'y'로 바꿔 비교한다."
          ] }
      ]
    }
  ],
  summaryPoints: [
    "문자열은 따옴표로 만들고, 여러 줄은 삼중따옴표(`'''`, `\"\"\"`)를 쓴다.",
    "문자열·리스트 모두 `+`는 연결, `*`는 반복, `len()`은 길이이다.",
    "인덱스는 0부터 시작하고, `-1`은 마지막 요소이다. 범위를 벗어나면 IndexError.",
    "슬라이싱 `[시작:끝]`에서 끝 번호는 포함되지 않는다.",
    "문자열 메서드: `count`, `find`, `join`, `upper`, `lower`, `strip`, `replace`, `split`.",
    "리스트 메서드: `append`, `insert`, `remove`, `index`, `sort` / 인덱스 삭제는 `del`.",
    "`sort()`는 원본을 정렬, `sorted()`는 정렬된 새 리스트를 반환한다.",
    "튜플은 `( )`로 만드는 변경 불가 자료형이며, 요소 1개면 `(1,)`처럼 쉼표가 필요하다."
  ],
  quiz: [
    { source: "교재", q: "다음 중 파이썬에서 문자열을 만드는 방법으로 올바르지 **않은** 것은?", options: ["str1 = \"Hello\"", "str2 = 'Python'", "str3 = '''여러 줄 문자열'''", "str4 = (Hello)", "str5 = \"\"\"삼중 큰따옴표\"\"\""], answer: 3,
      explain: "파이썬에서 문자열은 따옴표로 감싸야 한다. 소괄호만으로는 문자열을 생성할 수 없다." },
    { source: "교재", q: "문자열 `\"PYTHON\"`에서 `str[2]`의 값은 무엇인가?", options: ["P", "Y", "T", "H", "O"], answer: 2,
      explain: "파이썬 인덱스는 0부터 시작하므로 P[0], Y[1], T[2]이다. 따라서 str[2]는 'T'이다." },
    { source: "교재", q: "다음 코드의 실행 결과로 올바른 것은?", code: String.raw`print("Hello" + "World")`, options: ["Hello World", "HelloWorld", "Hello+World", "\"Hello\"\"World\"", "오류 발생"], answer: 1,
      explain: "+ 연산자는 두 문자열을 공백 없이 연결한다. 콤마로 구분하면 공백이 포함된다." },
    { source: "교재", q: "문자열 `\"PYTHON\"`에서 `str[1:4]`의 결과는?", options: ["PYT", "YTH", "PYTH", "YTHO", "THO"], answer: 1,
      explain: "슬라이싱 str[1:4]는 인덱스 1부터 3까지(4는 미포함) 추출한다. Y(1), T(2), H(3) = 'YTH'" },
    { source: "교재", q: "문자열 `a = \"Hello Python\"`을 `\"Hello AI\"`로 변경하는 올바른 코드는?", options: ["a.change(\"Python\", \"AI\")", "a.replace(\"Python\", \"AI\")", "a.swap(\"Python\", \"AI\")", "a.modify(\"Python\", \"AI\")", "a.update(\"Python\", \"AI\")"], answer: 1,
      explain: "replace() 메서드는 첫 번째 인자를 두 번째 인자로 변경한 새 문자열을 반환한다." },
    { source: "교재", q: "다음 중 리스트에 대한 설명으로 올바르지 **않은** 것은?", options: ["대괄호 []를 사용하여 생성한다.", "인덱스는 0부터 시작한다.", "숫자와 문자열을 함께 담을 수 있다.", "한번 생성하면 값을 변경할 수 없다.", "리스트 안에 리스트를 넣을 수 있다."], answer: 3,
      explain: "리스트는 값을 변경할 수 있는(mutable) 자료형이다. 값을 변경할 수 없는 것은 튜플이다." },
    { source: "교재", q: "리스트 `a = [1, 2, 3]`에서 `a.append(4)` 실행 후 a의 값은?", options: ["[4, 1, 2, 3]", "[1, 2, 3, 4]", "[1, 2, 4, 3]", "[1, 2, 3] [4]", "오류 발생"], answer: 1,
      explain: "append() 메서드는 리스트의 맨 끝에 요소를 추가한다." },
    { source: "교재", q: "다음 중 튜플에 대한 설명으로 올바른 것은?", options: ["대괄호 []를 사용하여 생성한다.", "값을 자유롭게 변경할 수 있다.", "소괄호를 생략할 수 없다.", "1개의 요소만 가질 때 쉼표를 붙여야 한다.", "리스트보다 기능이 더 많다."], answer: 3,
      explain: "튜플에서 요소가 1개일 때는 (1,)처럼 쉼표를 붙여야 한다. 쉼표가 없으면 일반 값으로 인식된다." },
    { source: "교재", q: "다음 코드의 실행 결과는?", code: String.raw`list1 = [1, 2, 3]
print(list1 * 2)`, options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "6", "[1, 2, 3, 2]", "오류 발생"], answer: 1,
      explain: "리스트의 * 연산자는 리스트를 지정한 횟수만큼 반복하여 새 리스트를 만든다." },
    { source: "교재", q: "`len(\"Hello\")`의 결과값은?", options: ["4", "5", "6", "0", "오류 발생"], answer: 1,
      explain: "len() 함수는 문자열의 길이(문자 수)를 반환한다. 'Hello'는 5글자이므로 결과는 5이다." },
    { source: "추가", q: "`\"Hello Python\".find('z')`의 결과는?", options: ["0", "None", "-1", "오류 발생"], answer: 2,
      explain: "find()는 찾는 문자가 없으면 -1을 돌려준다." },
    { source: "추가", q: "`a = ['A', 'B', 'C']`에서 'B'를 삭제하는 코드로 올바르지 **않은** 것은?", options: ["a.remove('B')", "del a[1]", "del a[-2]", "a.remove(1)"], answer: 3,
      explain: "remove()는 인덱스가 아니라 **값**으로 삭제한다. a.remove(1)은 값 1을 찾다가 없어서 ValueError가 발생한다." },
    { source: "추가", q: "다음 코드의 실행 결과는?", code: String.raw`a = [3, 1, 2]
b = sorted(a)
print(a, b)`, options: ["[1, 2, 3] [1, 2, 3]", "[3, 1, 2] [1, 2, 3]", "[3, 1, 2] [3, 2, 1]", "None [1, 2, 3]"], answer: 1,
      explain: "sorted()는 원본을 그대로 두고 정렬된 새 리스트를 반환한다. 원본까지 바꾸는 것은 sort()이다." },
    { source: "추가", q: "`\"a b c\".split()`의 결과는?", options: ["'abc'", "['a b c']", "['a', 'b', 'c']", "('a', 'b', 'c')"], answer: 2,
      explain: "split()은 공백을 기준으로 문자열을 나누어 **리스트**로 돌려준다." }
  ],
  predict: [
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`s = "Hello Python"
print(s[6:])
print(s[-1])
print(len(s))`, answer: "Python\nn\n12",
      explain: "`s[6:]`은 인덱스 6('P')부터 끝까지이다. `s[-1]`은 마지막 문자 'n', 공백도 한 글자이므로 길이는 12이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`a = [3, 1, 2]
a.append(5)
a.sort(reverse=True)
print(a)`, answer: "[5, 3, 2, 1]",
      explain: "append로 5가 끝에 추가되어 [3, 1, 2, 5]가 되고, 내림차순 정렬하면 [5, 3, 2, 1]이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`t = (1,)
x = (1)
print(type(t))
print(type(x))`, answer: "<class 'tuple'>\n<class 'int'>",
      explain: "쉼표가 있어야 튜플이다. `(1)`은 괄호로 감싼 정수 1일 뿐이다." },
    { q: "다음 코드의 실행 결과를 쓰시오.", code: String.raw`print("-".join("abc"))
print("banana".count("a"))
print("  hi  ".strip() + "!")`, answer: "a-b-c\n3\nhi!",
      explain: "join은 글자 사이에 '-'를 넣는다. 'banana'에는 'a'가 3개 있다. strip()은 양쪽 공백을 지운다." }
  ],
  coding: [
    { id: "c7-1", level: 1, title: "단어 분석하기",
      desc: "영어 단어 하나를 입력받아 **글자 수**, **첫 글자**, **마지막 글자**를 차례로 한 줄씩 출력하시오.\n예: `PYTHON` → `길이: 6`, `첫 글자: P`, `마지막 글자: N`",
      inputDesc: "단어 하나 (1글자 이상)", outputDesc: "첫째 줄: 길이: (글자 수)\n둘째 줄: 첫 글자: (첫 글자)\n셋째 줄: 마지막 글자: (마지막 글자)",
      starter: String.raw`word = input("단어: ")
# 여기에 코드를 작성하세요
`,
      tests: [ { stdin: "PYTHON", expected: "길이: 6\n첫 글자: P\n마지막 글자: N" },
               { stdin: "apple", expected: "길이: 5\n첫 글자: a\n마지막 글자: e" },
               { stdin: "A", expected: "길이: 1\n첫 글자: A\n마지막 글자: A" } ],
      hint: "길이는 `len(word)`, 첫 글자는 `word[0]`, 마지막 글자는 음수 인덱스 `word[-1]`을 사용한다.",
      solution: String.raw`word = input("단어: ")
print(f"길이: {len(word)}")
print(f"첫 글자: {word[0]}")
print(f"마지막 글자: {word[-1]}")` },
    { id: "c7-2", level: 1, title: "날짜 문자열 나누기",
      desc: "`20260413`처럼 8자리 날짜 문자열을 입력받아 슬라이싱으로 연·월·일을 잘라 `2026년 04월 13일` 형식으로 출력하시오. (월과 일은 입력 그대로 두 자리로 출력)",
      inputDesc: "8자리 날짜 문자열 (YYYYMMDD)", outputDesc: "YYYY년 MM월 DD일",
      starter: String.raw`date = input("날짜(YYYYMMDD): ")
`,
      tests: [ { stdin: "20260413", expected: "2026년 04월 13일" },
               { stdin: "19991231", expected: "1999년 12월 31일" } ],
      hint: "연도는 `date[:4]`, 월은 `date[4:6]`, 일은 `date[6:]`이다.",
      solution: String.raw`date = input("날짜(YYYYMMDD): ")
print(f"{date[:4]}년 {date[4:6]}월 {date[6:]}일")` },
    { id: "c7-3", level: 2, title: "점수 정렬과 합계",
      desc: "한 줄에 공백으로 구분된 정수 점수들을 입력받아, 정수 리스트로 만든 뒤\n1) 오름차순으로 정렬한 리스트를 `[70, 85, 90]`처럼 출력하고\n2) 둘째 줄에 `최고점: 90, 합계: 245` 형식으로 출력하시오.",
      inputDesc: "공백으로 구분된 정수 점수들 (1개 이상)", outputDesc: "첫째 줄: 오름차순 정렬된 리스트 (예: [70, 85, 90])\n둘째 줄: 최고점: (가장 큰 점수), 합계: (점수의 합)",
      starter: String.raw`words = input("점수들: ").split()
scores = []
# words의 각 항목을 int로 바꿔 scores에 추가하세요
`,
      tests: [ { stdin: "90 70 85", expected: "[70, 85, 90]\n최고점: 90, 합계: 245" },
               { stdin: "100 55 80 75", expected: "[55, 75, 80, 100]\n최고점: 100, 합계: 310" },
               { stdin: "60", expected: "[60]\n최고점: 60, 합계: 60" } ],
      hint: "`for w in words:` 안에서 `scores.append(int(w))`로 정수 리스트를 만든다. 정렬 후에는 마지막 항목 `scores[-1]`이 최고점이다. 합계는 반복문으로 더한다.",
      solution: String.raw`words = input("점수들: ").split()
scores = []
for w in words:
    scores.append(int(w))
scores.sort()
total = 0
for s in scores:
    total = total + s
print(scores)
print(f"최고점: {scores[-1]}, 합계: {total}")` },
    { id: "c7-4", level: 2, title: "출석부에서 이름 지우기",
      desc: "첫째 줄에 공백으로 구분된 이름들을, 둘째 줄에 지울 이름을 입력받는다.\n- 지울 이름이 리스트에 **있으면** 삭제한 뒤 남은 리스트를 `['김철수', '박민수']`처럼 출력하고, 다음 줄에 `남은 인원: 2명`을 출력한다.\n- **없으면** `없는 이름입니다.` 한 줄만 출력한다.",
      inputDesc: "첫째 줄: 공백으로 구분된 이름들\n둘째 줄: 지울 이름", outputDesc: "있으면: 남은 리스트, 다음 줄에 남은 인원: N명\n없으면: 없는 이름입니다.",
      starter: String.raw`names = input("이름들: ").split()
target = input("지울 이름: ")
`,
      tests: [ { stdin: "김철수 이영희 박민수\n이영희", expected: "['김철수', '박민수']\n남은 인원: 2명" },
               { stdin: "김철수 이영희\n최유리", expected: "없는 이름입니다." },
               { stdin: "홍길동\n홍길동", expected: "[]\n남은 인원: 0명" } ],
      hint: "`if target in names:`로 포함 여부를 확인하고, `names.remove(target)`으로 값을 삭제한다. 남은 인원은 `len(names)`.",
      solution: String.raw`names = input("이름들: ").split()
target = input("지울 이름: ")
if target in names:
    names.remove(target)
    print(names)
    print(f"남은 인원: {len(names)}명")
else:
    print("없는 이름입니다.")` },
    { id: "c7-5", level: 2, title: "문장 다듬기",
      desc: "영어 문장 한 줄을 입력받아 다음 두 줄을 출력하시오.\n1) 첫째 줄: 양쪽 공백을 지운 문장에서 소문자 `a`의 개수를 `a의 개수: 3` 형식으로 출력한다. **대소문자를 구분**하므로 대문자 `A`는 세지 않는다.\n2) 둘째 줄: 양쪽 공백을 지운 문장을 모두 대문자로 바꿔 출력한다.",
      inputDesc: "영어 문장 한 줄 (앞뒤에 공백이 있을 수 있음)", outputDesc: "첫째 줄: a의 개수: (소문자 a의 개수)\n둘째 줄: (양쪽 공백을 지운 뒤 대문자로 바꾼 문장)",
      starter: String.raw`text = input("문장: ")
# strip(), count(), upper()를 사용하세요
`,
      tests: [ { stdin: "  I have a banana  ", expected: "a의 개수: 5\nI HAVE A BANANA" },
               { stdin: "An Apple", expected: "a의 개수: 0\nAN APPLE" },
               { stdin: "hello world", expected: "a의 개수: 0\nHELLO WORLD" } ],
      hint: "`text = text.strip()`으로 공백을 지운 결과를 다시 저장한다. 개수는 `text.count('a')`, 대문자는 `text.upper()`.",
      solution: String.raw`text = input("문장: ")
text = text.strip()
print(f"a의 개수: {text.count('a')}")
print(text.upper())` }
  ]
});
