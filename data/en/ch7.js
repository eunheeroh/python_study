registerChapterEN({
  id: 7,
  title: "Strings · Lists · Tuples",
  short: "Strings & Lists",
  summary: "Learn about strings, which hold text; lists, which group many values together; and tuples, which cannot be changed. You'll practice working with data using indexing, slicing, and a variety of methods.",
  objectives: [
    "Understand the string data type and use it.",
    "Understand lists, including list indexing, list slicing, and list operations.",
    "Understand list methods.",
    "Understand tuples."
  ],
  keywords: ["string", "triple quotes", "len()", "indexing", "slicing", "split()", "replace()", "sequence", "list", "append()", "sort()", "tuple"],
  sections: [
    {
      title: "1. Strings",
      blocks: [
        { t: "p", text: "A **string** is *a collection of characters*, such as letters and words. You create one by putting data inside double quotes (`\"`) or single quotes (`'`). For a string that spans several lines, use **triple quotes** (`\"\"\"` or `'''`)." },
        { t: "h", text: "[Source Code 7-1] Creating Strings" },
        { t: "code", code: String.raw`str1 = "Hello"
str2 = 'Python'

str3 = '''Hello
Python
Fun
Coding'''

print(str1)
print(str2)
print(str3)`, output: "Hello\nPython\nHello\nPython\nFun\nCoding",
          note: ["Thanks to the triple quotes, `str3` keeps its line breaks exactly as written."] },
        { t: "h", text: "String Operations (+, *)" },
        { t: "p", text: "The `+` operator **joins** two strings together, and the `*` operator **repeats** a string the given number of times." },
        { t: "code", code: String.raw`print("Hello","World")

print("Hello" + "World")

print("Hello" * 5)`, output: "Hello World\nHelloWorld\nHelloHelloHelloHelloHello",
          note: ["Separating values with a comma (,) in print() puts a space between them.", "`+` joins them directly, with no space."] },
        { t: "h", text: "Finding the Length of a String — len()" },
        { t: "p", text: "The `len()` function returns the **number of characters** in a string." },
        { t: "code", code: String.raw`a = "HelloHelloHelloHelloHello"
print(len(a))`, output: "25" }
      ]
    },
    {
      title: "2. String Indexing and Slicing",
      blocks: [
        { t: "p", text: "You can get each character of a string by writing its **index** (position number) inside square brackets. Python indexes start at **0**, and you add a minus sign (`-`) to count from the end." },
        { t: "table", head: ["Character", "P", "Y", "T", "H", "O", "N"], rows: [
          ["Index", "0", "1", "2", "3", "4", "5"],
          ["Negative index", "-6", "-5", "-4", "-3", "-2", "-1"]
        ] },
        { t: "p", text: "**Slicing** cuts out part of a string, written as `string[start:end]`. **The character at the end position is not included.**" },
        { t: "table", head: ["Expression", "Meaning", "Result for \"PYTHON\""], rows: [
          ["s[0:4]", "Positions 0 through 3 (4 not included)", "PYTH"],
          ["s[4:6]", "Positions 4 through 5", "ON"],
          ["s[0:]", "End omitted → from start to the end of the string", "PYTHON"],
          ["s[:6]", "Start omitted → from the beginning up to before end", "PYTHON"],
          ["s[:]", "Both omitted → the whole string", "PYTHON"]
        ] },
        { t: "h", text: "[Source Code 7-3] String Indexing and Slicing" },
        { t: "code", code: String.raw`str = "PYTHON"

# String indexing
print(str[0])
print(str[1])
print(str[5])
print(str[-1])
print("-"*50)

# String slicing
print(str[0:4])
print(str[4:6])
print(str[0:6])
print(str[0:])
print(str[:6])
print(str[:])`, output: "P\nY\nN\nN\n--------------------------------------------------\nPYTH\nON\nPYTHON\nPYTHON\nPYTHON\nPYTHON",
          note: ["`str[-1]` is the last character, 'N'.", "`str[0:4]` covers indexes 0 to 3, which is 'PYTH'."] },
        { t: "tip", text: "The textbook example uses `str` as a variable name, but `str` is also the name of the type-conversion function `str()`. In real programs it is safer to use a different name, such as `s` or `text`." },
        { t: "warn", text: "Going outside the index range raises an **IndexError**. \"PYTHON\" only has indexes up to 5, so `[6]` is an error." },
        { t: "code", code: String.raw`s = "PYTHON"
print(s[6])`, output: "IndexError: string index out of range" },
        { t: "h", text: "[Source Code 7-4] Splitting a Date and Weather with Slicing" },
        { t: "code", code: String.raw`a = "20260413Sunny"
date = a[:8]
weather = a[8:]
print(date)
print(weather)`, output: "20260413\nSunny",
          note: ["`a[:8]` cuts out indexes 0 to 7, a total of 8 characters (the date).", "`a[8:]` cuts out everything from index 8 to the end (the weather)."] },
        { t: "h", text: "Taking the Characters of a String One by One with for" },
        { t: "p", text: "Just as you took the items of a list one at a time with a for loop in Chapter 6, putting a string in a for loop gives you its **characters one at a time**." },
        { t: "code", code: String.raw`for ch in "PYTHON":
    print(ch)`, output: "P\nY\nT\nH\nO\nN",
          note: ["Each time through the loop, 'P', 'Y', 'T', ... are assigned to the variable `ch` in turn."] }
      ]
    },
    {
      title: "3. String Functions (Methods)",
      blocks: [
        { t: "p", text: "Python provides many functions (methods) for working with strings. You use them by adding a **dot (.)** after the variable, as in `string_variable.function_name()`." },
        { t: "table", head: ["Function", "Description", "Example → Result"], rows: [
          ["count()", "Counts occurrences of a character", "\"Hello Python\".count('o') → 2"],
          ["find()", "Returns the position (-1 if not found)", "\"Hello Python\".find('o') → 4, .find('A') → -1"],
          ["join()", "Inserts a string between characters", "\"/\".join(\"abcd\") → a/b/c/d"],
          ["upper()", "Lowercase to uppercase", "\"Hello Python\".upper() → HELLO PYTHON"],
          ["lower()", "Uppercase to lowercase", "\"Hello Python\".lower() → hello python"],
          ["lstrip()", "Removes spaces on the left", "\"  Hello\".lstrip() → \"Hello\""],
          ["rstrip()", "Removes spaces on the right", "\"Hello  \".rstrip() → \"Hello\""],
          ["strip()", "Removes spaces on both sides", "\"  Hello  \".strip() → \"Hello\""],
          ["replace()", "Replaces part of a string", "\"Hello Python\".replace(\"Python\", \"AI\") → Hello AI"],
          ["split()", "Splits on spaces and returns a list", "\"Hello Python\".split() → ['Hello', 'Python']"]
        ] },
        { t: "h", text: "[Source Code 7-5] Using String Functions" },
        { t: "code", code: String.raw`# Counting characters (count)
a = "Hello Python"
print(a.count('o'))

# Finding a position (find)
b = "Hello Python"
print(b.find('o'))
print(b.find('A'))

# Inserting between characters (join)
print('/'.join('abcd'))

# Lowercase to uppercase (upper)
c = "Hello Python"
print(c.upper())
# Uppercase to lowercase (lower)
print(c.lower())

# Removing spaces on the left (lstrip)
d = "   Hello Python"
print(d.lstrip())
# Removing spaces on the right (rstrip)
e = "Hello Python   "
print(e.rstrip())
# Removing spaces on both sides (strip)
f = "   Hello Python   "
print(f.strip())

# Replacing text (replace)
g = "Hello Python"
print(g.replace("Python", "AI"))
# Splitting a string (split)
h = "Hello Python"
print(h.split())`, output: "2\n4\n-1\na/b/c/d\nHELLO PYTHON\nhello python\nHello Python\nHello Python\nHello Python\nHello AI\n['Hello', 'Python']",
          note: ["`find('o')` tells you the position of the first 'o' (4).", "The result of `split()` is a **list**, wrapped in square brackets. We'll learn about lists in Section 4."] },
        { t: "tip", text: "These functions do not change the original string; they **create and return a new string.** To keep using the result, store it again, as in `g = g.replace(\"Python\", \"AI\")`." }
      ]
    },
    {
      title: "4. Sequence Types and Lists",
      blocks: [
        { t: "p", text: "A **sequence** is a data type that *keeps its order, is indexed by integers, and has a length*. The main sequence types are **strings, lists, and tuples**." },
        { t: "code", code: String.raw`# String
print("Hello")

# List
print([1, 2, 3, 4, 5])

# Tuple
print((1, 2, 3, 4, 5))`, output: "Hello\n[1, 2, 3, 4, 5]\n(1, 2, 3, 4, 5)", note: ["All three types support indexing, slicing, and len() in the same way."] },
        { t: "p", text: "A **list** is a data type that groups several pieces of data together so they can be handled as one. Its items are separated by commas (`,`) and placed inside **square brackets `[ ]`**. Each item has an index starting at 0." },
        { t: "p", text: "Form: `list_name = [element1, element2, element3, ...]`" },
        { t: "code", code: String.raw`a = []                                 # an empty list
b = [2, 4, 6, 8, 10]                   # numbers only
c = ['dog', 'cat', 'lion', 'tiger']    # strings only
D = [1, 2, 3, 'dog', 'cat', 'lion']    # numbers and strings mixed
E = [1, 2, 3, ['dog', 'cat', 'lion']]  # a list inside a list
print(a, b, c)
print(D)
print(E)`, output: "[] [2, 4, 6, 8, 10] ['dog', 'cat', 'lion', 'tiger']\n[1, 2, 3, 'dog', 'cat', 'lion']\n[1, 2, 3, ['dog', 'cat', 'lion']]" },
        { t: "h", text: "[Source Code 7-6] List Indexing and Slicing" },
        { t: "p", text: "Lists support indexing and slicing just like strings. The `index()` method tells you **at which index** a particular item is located." },
        { t: "code", code: String.raw`coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
print(coffee_shops)

# List indexing
print(coffee_shops[0])  # Starbucks
print(coffee_shops[1])  # Ediya Coffee
print(coffee_shops[2])  # Twosome Place
print(coffee_shops[3])  # Caffe Bene

# List slicing
print(coffee_shops[1:5])

# Finding an item's index
print(coffee_shops.index('Twosome Place'))  # 2

# Indexing from the end of the list
print(coffee_shops[-1])  # Blue Bottle`, output: "['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']\nStarbucks\nEdiya Coffee\nTwosome Place\nCaffe Bene\n['Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean']\n2\nBlue Bottle",
          note: ["The result of slicing `[1:5]` is a **new list** containing the items at indexes 1 to 4."] },
        { t: "tip", text: "**The in / not in operators**: `value in my_list` is `True` if the list (or string) contains that value, and `False` if not. `not in` is the opposite. Example: `'Gong Cha' in coffee_shops` → True. They are often used with if statements, as in `if value in my_list:`." },
        { t: "code", code: String.raw`coffee_shops = ['Starbucks', 'Gong Cha', 'Blue Bottle']
print('Gong Cha' in coffee_shops)
print('Coffee Bean' in coffee_shops)
print('Coffee Bean' not in coffee_shops)
print('th' in "Python")`, output: "True\nFalse\nTrue\nTrue",
          note: ["For strings, `'th' in \"Python\"` checks whether a character (or group of characters) is contained in the string."] }
      ]
    },
    {
      title: "5. List Methods and Sorting",
      blocks: [
        { t: "table", head: ["Function/Keyword", "What it does", "Example"], rows: [
          ["len(list)", "Number of items", "len([1, 2, 3]) → 3"],
          ["append(value)", "Adds an item at the end", "a.append(4)"],
          ["insert(position, value)", "Inserts an item at the given position", "a.insert(1, 'Tom N Toms')"],
          ["remove(value)", "Finds a **value** and deletes it", "a.remove('Starbucks')"],
          ["del list[index]", "Deletes by **index**", "del a[0]"],
          ["index(value)", "Finds the position (index) of a value", "a.index('Gong Cha')"],
          ["sort()", "Sorts the list itself in ascending order", "a.sort()"],
          ["sort(reverse=True)", "Sorts in descending order", "a.sort(reverse=True)"],
          ["sorted(list)", "Returns a sorted **new list** (original unchanged)", "b = sorted(a)"]
        ] },
        { t: "h", text: "[Source Code 7-7] Adding and Deleting List Items" },
        { t: "code", code: String.raw`# len() => print the length of the list
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
print(coffee_shops)
print("Number of coffee_shops =>",len(coffee_shops))  # Output: 7

# append() => add an item to the list
coffee_shops.append('Angel-in-us')
print("Item added =>",coffee_shops)

# insert() => add an item at a specific position
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
coffee_shops.insert(1, 'Tom N Toms')
print("Item added =>",coffee_shops)

# remove() => delete an item from the list
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
coffee_shops.remove('Starbucks')
print("Item deleted =>",coffee_shops)

# del => delete an item by its index
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
del coffee_shops[0]
print("Item deleted by index =>",coffee_shops)`, output: "['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']\nNumber of coffee_shops => 7\nItem added => ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle', 'Angel-in-us']\nItem added => ['Starbucks', 'Tom N Toms', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']\nItem deleted => ['Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']\nItem deleted by index => ['Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']",
          note: ["`remove()` deletes based on a **value**, while `del` deletes based on an **index**.", "The list is recreated each time so you can see the effect of each feature separately."] },
        { t: "h", text: "[Source Code 7-8] Sorting a List" },
        { t: "p", text: "`sort()` **changes the list directly**, while `sorted()` **returns a new sorted list**. To sort in descending order, add `reverse=True`." },
        { t: "code", code: String.raw`# sort() in ascending order
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
print("Original data =>",coffee_shops)

coffee_shops.sort()
print("Ascending order =>")
print(coffee_shops)

# Descending order
print("Descending order =>")
coffee_shops = ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']
coffee_shops.sort(reverse=True)
print(coffee_shops)`, output: "Original data => ['Starbucks', 'Ediya Coffee', 'Twosome Place', 'Caffe Bene', 'Coffee Bean', 'Gong Cha', 'Blue Bottle']\nAscending order =>\n['Blue Bottle', 'Caffe Bene', 'Coffee Bean', 'Ediya Coffee', 'Gong Cha', 'Starbucks', 'Twosome Place']\nDescending order =>\n['Twosome Place', 'Starbucks', 'Gong Cha', 'Ediya Coffee', 'Coffee Bean', 'Caffe Bene', 'Blue Bottle']",
          note: ["Strings are sorted in alphabetical order. (Note that all uppercase letters come before lowercase letters, so 'Zebra' sorts before 'apple'.)"] },
        { t: "code", code: String.raw`nums = [3, 1, 2]
new_nums = sorted(nums)
print(nums)
print(new_nums)`, output: "[3, 1, 2]\n[1, 2, 3]",
          note: ["`sorted()` does not change the original `nums`."] },
        { t: "warn", text: "Don't write `a = a.sort()`. `sort()` changes the list directly and returns nothing (`None`), so your list `a` would be lost." }
      ]
    },
    {
      title: "6. List Operations",
      blocks: [
        { t: "p", text: "Like strings, lists can be **joined** with `+` and **repeated** with `*`." },
        { t: "h", text: "[Source Code 7-9] List Operations" },
        { t: "code", code: String.raw`list1 = [1, 2, 3]
list2 = [4, 5, 6]

result1 = list1 + list2
print(result1)  # Output: [1, 2, 3, 4, 5, 6]

result2 = list1 * 2
print(result2)  # Output: [1, 2, 3, 1, 2, 3]`, output: "[1, 2, 3, 4, 5, 6]\n[1, 2, 3, 1, 2, 3]",
          note: ["`list1 * 2` does not multiply each number by 2; it **joins the list to itself twice**."] }
      ]
    },
    {
      title: "7. Tuples",
      blocks: [
        { t: "p", text: "A **tuple** is created with **parentheses `( )`**, though the parentheses can be omitted. It is similar to a list, but it is a **read-only** data type: **once created, its values cannot be changed**. Use it to store data that must not change." },
        { t: "warn", text: "A tuple with only one element must have a **comma (,)** after the element. `(1)` is just the integer 1, while `(1,)` is a tuple." },
        { t: "h", text: "[Source Code 7-10] Creating Tuples" },
        { t: "code", code: String.raw`t1 = ()
t2 = (1,)
t3 = (1, 2, 3)
t4 = 1, 2, 3
t5 = ('a', 'b', 'c')

print(t1, t2, t3, t4, t5)`, output: "() (1,) (1, 2, 3) (1, 2, 3) ('a', 'b', 'c')",
          note: ["`t1` is an empty tuple.", "As with `t4`, you get a tuple even without parentheses."] },
        { t: "p", text: "Trying to change a value in a tuple raises a **TypeError**. If you need to make changes, use a list instead." },
        { t: "code", code: String.raw`t3 = (1, 2, 3)
t3[0] = 10`, output: "TypeError: 'tuple' object does not support item assignment" },
        { t: "table", head: ["Aspect", "List", "Tuple"], rows: [
          ["Symbol", "[ ]", "( ) (can be omitted)"],
          ["Changing values", "Allowed", "Not allowed (read-only)"],
          ["Indexing, slicing, len()", "Supported", "Supported"],
          ["One element", "[1]", "(1,)"]
        ] }
      ]
    },
    {
      title: "8. [Practice] Rock-Paper-Scissors Game",
      blocks: [
        { t: "p", text: "This game brings together lists, loops, and conditionals. `random.choice(list)` makes the computer's choice at random, and a `while True` loop keeps the game going." },
        { t: "code", code: String.raw`import random

# 1. Define the options
options = ['scissors', 'rock', 'paper']

print("Rock-Paper-Scissors game start!")
print("Choose: scissors / rock / paper")

while True:
    # 2. Get the user's choice
    user = input("Your choice: ")
    if user not in options:
        print("Invalid input. Please choose 'scissors', 'rock', or 'paper'.")
        continue

    # 3. Computer's choice
    computer = random.choice(options)
    print(f"Computer's choice: {computer}")

    # 4. Decide the winner
    if user == computer:
        print("It's a tie!")
    elif (user == 'scissors' and computer == 'paper') or \
         (user == 'rock' and computer == 'scissors') or \
         (user == 'paper' and computer == 'rock'):
        print("You win!")
    else:
        print("The computer wins!")

    # 5. Ask whether to play again
    again = input("Play again? (y/n): ")
    if again.lower() != 'y':
        print("Game over. Thanks for playing!")
        break`, stdin: "scissors\ny\nrock\nn",
          note: [
            "`user not in options`: if the input is not in the list, the program shows a message and uses `continue` to ask again.",
            "`random.choice(options)`: picks one item from the list at random, so the result is different every time you run it.",
            "The `\\` at the end of a line means a long condition continues on the next line.",
            "`again.lower()`: even if you type 'Y', it is converted to 'y' before comparing."
          ] }
      ]
    }
  ],
  summaryPoints: [
    "Strings are made with quotes; for multiple lines, use triple quotes (`'''`, `\"\"\"`).",
    "For both strings and lists, `+` joins, `*` repeats, and `len()` gives the length.",
    "Indexes start at 0, and `-1` is the last element. Going out of range raises an IndexError.",
    "In slicing `[start:end]`, the end position is not included.",
    "String methods: `count`, `find`, `join`, `upper`, `lower`, `strip`, `replace`, `split`.",
    "List methods: `append`, `insert`, `remove`, `index`, `sort` / delete by index with `del`.",
    "`sort()` sorts the original list; `sorted()` returns a new sorted list.",
    "A tuple is an unchangeable data type made with `( )`; with one element, it needs a comma, as in `(1,)`."
  ],
  quiz: [
    { source: "교재", q: "Which of the following is **not** a correct way to create a string in Python?", options: ["str1 = \"Hello\"", "str2 = 'Python'", "str3 = '''multi-line string'''", "str4 = (Hello)", "str5 = \"\"\"triple double quotes\"\"\""], answer: 3,
      explain: "In Python, strings must be wrapped in quotes. Parentheses alone cannot create a string." },
    { source: "교재", q: "For the string `\"PYTHON\"`, what is `str[2]`?", options: ["P", "Y", "T", "H", "O"], answer: 2,
      explain: "Python indexes start at 0, so P is [0], Y is [1], and T is [2]. Therefore str[2] is 'T'." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`print("Hello" + "World")`, options: ["Hello World", "HelloWorld", "Hello+World", "\"Hello\"\"World\"", "An error occurs"], answer: 1,
      explain: "The + operator joins two strings with no space. Separating them with a comma would include a space." },
    { source: "교재", q: "For the string `\"PYTHON\"`, what is the result of `str[1:4]`?", options: ["PYT", "YTH", "PYTH", "YTHO", "THO"], answer: 1,
      explain: "The slice str[1:4] takes indexes 1 through 3 (4 is not included): Y(1), T(2), H(3) = 'YTH'." },
    { source: "교재", q: "Which code correctly changes the string `a = \"Hello Python\"` into `\"Hello AI\"`?", options: ["a.change(\"Python\", \"AI\")", "a.replace(\"Python\", \"AI\")", "a.swap(\"Python\", \"AI\")", "a.modify(\"Python\", \"AI\")", "a.update(\"Python\", \"AI\")"], answer: 1,
      explain: "The replace() method returns a new string in which the first argument is replaced by the second." },
    { source: "교재", q: "Which of the following statements about lists is **not** correct?", options: ["They are created with square brackets [].", "Indexes start at 0.", "They can hold numbers and strings together.", "Once created, their values cannot be changed.", "A list can contain another list."], answer: 3,
      explain: "Lists are a mutable data type, meaning their values can be changed. Tuples are the type whose values cannot be changed." },
    { source: "교재", q: "For the list `a = [1, 2, 3]`, what is the value of a after running `a.append(4)`?", options: ["[4, 1, 2, 3]", "[1, 2, 3, 4]", "[1, 2, 4, 3]", "[1, 2, 3] [4]", "An error occurs"], answer: 1,
      explain: "The append() method adds an element to the end of the list." },
    { source: "교재", q: "Which of the following statements about tuples is correct?", options: ["They are created with square brackets [].", "Their values can be changed freely.", "The parentheses cannot be omitted.", "A tuple with one element needs a comma.", "They have more features than lists."], answer: 3,
      explain: "A tuple with one element needs a comma, as in (1,). Without the comma, it is treated as an ordinary value." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`list1 = [1, 2, 3]
print(list1 * 2)`, options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "6", "[1, 2, 3, 2]", "An error occurs"], answer: 1,
      explain: "The * operator on a list creates a new list by repeating the list the given number of times." },
    { source: "교재", q: "What is the result of `len(\"Hello\")`?", options: ["4", "5", "6", "0", "An error occurs"], answer: 1,
      explain: "The len() function returns the length (number of characters) of a string. 'Hello' has 5 characters, so the result is 5." },
    { source: "추가", q: "What is the result of `\"Hello Python\".find('z')`?", options: ["0", "None", "-1", "An error occurs"], answer: 2,
      explain: "find() returns -1 when the character is not found." },
    { source: "추가", q: "For `a = ['A', 'B', 'C']`, which code does **not** correctly delete 'B'?", options: ["a.remove('B')", "del a[1]", "del a[-2]", "a.remove(1)"], answer: 3,
      explain: "remove() deletes by **value**, not by index. a.remove(1) looks for the value 1, can't find it, and raises a ValueError." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`a = [3, 1, 2]
b = sorted(a)
print(a, b)`, options: ["[1, 2, 3] [1, 2, 3]", "[3, 1, 2] [1, 2, 3]", "[3, 1, 2] [3, 2, 1]", "None [1, 2, 3]"], answer: 1,
      explain: "sorted() leaves the original unchanged and returns a new sorted list. sort() is the one that changes the original." },
    { source: "추가", q: "What is the result of `\"a b c\".split()`?", options: ["'abc'", "['a b c']", "['a', 'b', 'c']", "('a', 'b', 'c')"], answer: 2,
      explain: "split() divides the string at spaces and returns a **list**." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`s = "Hello Python"
print(s[6:])
print(s[-1])
print(len(s))`, answer: "Python\nn\n12",
      explain: "`s[6:]` runs from index 6 ('P') to the end. `s[-1]` is the last character, 'n'. The space also counts as a character, so the length is 12." },
    { q: "Write the output of the following code.", code: String.raw`a = [3, 1, 2]
a.append(5)
a.sort(reverse=True)
print(a)`, answer: "[5, 3, 2, 1]",
      explain: "append adds 5 to the end, giving [3, 1, 2, 5]; sorting in descending order gives [5, 3, 2, 1]." },
    { q: "Write the output of the following code.", code: String.raw`t = (1,)
x = (1)
print(type(t))
print(type(x))`, answer: "<class 'tuple'>\n<class 'int'>",
      explain: "A comma is what makes a tuple. `(1)` is just the integer 1 inside parentheses." },
    { q: "Write the output of the following code.", code: String.raw`print("-".join("abc"))
print("banana".count("a"))
print("  hi  ".strip() + "!")`, answer: "a-b-c\n3\nhi!",
      explain: "join puts '-' between the characters. 'banana' contains 3 'a's. strip() removes the spaces on both sides." }
  ],
  coding: [
    { id: "c7-1", level: 1, title: "Analyzing a Word",
      desc: "Read one English word and print its **length**, **first letter**, and **last letter**, each on its own line.\nExample: `PYTHON` → `Length: 6`, `First letter: P`, `Last letter: N`",
      inputDesc: "One word (at least 1 letter)", outputDesc: "Line 1: Length: (number of letters)\nLine 2: First letter: (first letter)\nLine 3: Last letter: (last letter)",
      starter: String.raw`word = input("Word: ")
# Write your code here
`,
      tests: [ { stdin: "PYTHON", expected: "Length: 6\nFirst letter: P\nLast letter: N" },
               { stdin: "apple", expected: "Length: 5\nFirst letter: a\nLast letter: e" },
               { stdin: "A", expected: "Length: 1\nFirst letter: A\nLast letter: A" } ],
      hint: "Use `len(word)` for the length, `word[0]` for the first letter, and the negative index `word[-1]` for the last letter.",
      solution: String.raw`word = input("Word: ")
print(f"Length: {len(word)}")
print(f"First letter: {word[0]}")
print(f"Last letter: {word[-1]}")` },
    { id: "c7-2", level: 1, title: "Splitting a Date String",
      desc: "Read an 8-digit date string such as `20260413`, use slicing to cut out the year, month, and day, and print them in the form `2026-04-13`. (Print the month and day as two digits, just as they were entered.)",
      inputDesc: "An 8-digit date string (YYYYMMDD)", outputDesc: "YYYY-MM-DD",
      starter: String.raw`date = input("Date (YYYYMMDD): ")
`,
      tests: [ { stdin: "20260413", expected: "2026-04-13" },
               { stdin: "19991231", expected: "1999-12-31" } ],
      hint: "The year is `date[:4]`, the month is `date[4:6]`, and the day is `date[6:]`.",
      solution: String.raw`date = input("Date (YYYYMMDD): ")
print(f"{date[:4]}-{date[4:6]}-{date[6:]}")` },
    { id: "c7-3", level: 2, title: "Sorting and Summing Scores",
      desc: "Read integer scores separated by spaces on one line, turn them into a list of integers, and then\n1) print the list sorted in ascending order, like `[70, 85, 90]`, and\n2) on the second line, print `Highest: 90, Total: 245`.",
      inputDesc: "Integer scores separated by spaces (at least 1)", outputDesc: "Line 1: the list sorted in ascending order (e.g., [70, 85, 90])\nLine 2: Highest: (largest score), Total: (sum of scores)",
      starter: String.raw`words = input("Scores: ").split()
scores = []
# Convert each item in words to int and add it to scores
`,
      tests: [ { stdin: "90 70 85", expected: "[70, 85, 90]\nHighest: 90, Total: 245" },
               { stdin: "100 55 80 75", expected: "[55, 75, 80, 100]\nHighest: 100, Total: 310" },
               { stdin: "60", expected: "[60]\nHighest: 60, Total: 60" } ],
      hint: "Inside `for w in words:`, build the integer list with `scores.append(int(w))`. After sorting, the last item `scores[-1]` is the highest score. Add up the total with a loop.",
      solution: String.raw`words = input("Scores: ").split()
scores = []
for w in words:
    scores.append(int(w))
scores.sort()
total = 0
for s in scores:
    total = total + s
print(scores)
print(f"Highest: {scores[-1]}, Total: {total}")` },
    { id: "c7-4", level: 2, title: "Removing a Name from the Roster",
      desc: "On the first line, read names separated by spaces; on the second line, read the name to remove.\n- If the name **is** in the list, remove it, print the remaining list like `['Alice', 'Chloe']`, and on the next line print `People left: 2`.\n- If it **is not**, print just one line: `Name not found.`",
      inputDesc: "Line 1: names separated by spaces\nLine 2: the name to remove", outputDesc: "If found: the remaining list, then People left: N on the next line\nIf not found: Name not found.",
      starter: String.raw`names = input("Names: ").split()
target = input("Name to remove: ")
`,
      tests: [ { stdin: "Alice Brian Chloe\nBrian", expected: "['Alice', 'Chloe']\nPeople left: 2" },
               { stdin: "Alice Brian\nDiana", expected: "Name not found." },
               { stdin: "Ethan\nEthan", expected: "[]\nPeople left: 0" } ],
      hint: "Check whether it is included with `if target in names:`, and delete the value with `names.remove(target)`. The number of people left is `len(names)`.",
      solution: String.raw`names = input("Names: ").split()
target = input("Name to remove: ")
if target in names:
    names.remove(target)
    print(names)
    print(f"People left: {len(names)}")
else:
    print("Name not found.")` },
    { id: "c7-5", level: 2, title: "Tidying Up a Sentence",
      desc: "Read one line of English text and print the following two lines.\n1) Line 1: after removing spaces from both ends, print the number of lowercase `a`s in the form `Number of a: 3`. The count is **case-sensitive**, so uppercase `A` is not counted.\n2) Line 2: print the trimmed sentence converted entirely to uppercase.",
      inputDesc: "One line of English text (may have spaces at the start or end)", outputDesc: "Line 1: Number of a: (count of lowercase a)\nLine 2: (the sentence trimmed and converted to uppercase)",
      starter: String.raw`text = input("Sentence: ")
# Use strip(), count(), and upper()
`,
      tests: [ { stdin: "  I have a banana  ", expected: "Number of a: 5\nI HAVE A BANANA" },
               { stdin: "An Apple", expected: "Number of a: 0\nAN APPLE" },
               { stdin: "hello world", expected: "Number of a: 0\nHELLO WORLD" } ],
      hint: "Remove the spaces and store the result back with `text = text.strip()`. Count with `text.count('a')`, and convert to uppercase with `text.upper()`.",
      solution: String.raw`text = input("Sentence: ")
text = text.strip()
print(f"Number of a: {text.count('a')}")
print(text.upper())` }
  ]
});
