registerChapterEN({
  id: 2,
  title: "Variables · Data Types · Arithmetic Operators · Input/Output",
  short: "Variables & Types",
  summary: "Learn about variables (containers for data), data types (kinds of data), arithmetic operators for calculation, and how to talk with the user through input() and print().",
  objectives: [
    "Understand variables and the data types int, float, and str.",
    "Perform calculations with the arithmetic operators (+, -, *, /, //, %, **).",
    "Read input with input() and display output with print(), f-strings, and % formatting."
  ],
  keywords: ["variable", "assignment (=)", "int", "float", "str", "type()", "type conversion", "//", "%", "input()", "f-string"],
  sections: [
    {
      title: "1. Variables",
      blocks: [
        { t: "p", text: "A **variable** is a *named storage location* for data. Programs use variables to remember the values they need while they run." },
        { t: "p", text: "In Python you create a variable with the form `name = value`. The equals sign `=` does not mean 'is equal to' as in math; it means **assign (store) the value on the right into the variable on the left**." },
        { t: "code", code: String.raw`x = 10
y = 20.0
name = "Alex"
print(x, y, name)`, output: "10 20.0 Alex" },
        { t: "h", text: "Rules for Variable Names" },
        { t: "list", items: [
          "The first character must be a letter (English or another alphabet) or an underscore (`_`). A name cannot start with a digit. (In practice, English letters are the norm.)",
          "Spaces and special characters (such as `$` or `-`) are not allowed.",
          "Reserved keywords (`False`, `if`, `for`, etc.) cannot be used as variable names.",
          "Names are case-sensitive: `Name` and `name` are two different variables."
        ] },
        { t: "table", head: ["Valid name", "Invalid name", "Reason"], rows: [
          ["number", "7number", "Starts with a digit"],
          ["_number", "my number", "Contains a space"],
          ["my_number", "money$", "Contains a special character"],
          ["Data", "False", "Reserved keyword"]
        ] },
        { t: "tip", text: "You can see the full list of Python keywords with `import keyword; print(keyword.kwlist)`." },
        { t: "code", code: String.raw`import keyword
print(keyword.kwlist)` }
      ]
    },
    {
      title: "2. Data Types",
      blocks: [
        { t: "p", text: "A **data type** is the kind of a piece of data. In Python, the data type is determined automatically when you assign a value, so you don't need to declare it." },
        { t: "table", head: ["Data type", "Description", "Examples"], rows: [
          ["int (integer)", "Numbers without a decimal point", "-10, 0, 42"],
          ["float (floating point)", "Numbers with a decimal point", "-1.0, 0.0, 3.14"],
          ["str (string)", "Characters wrapped in quotes", "\"Alex\", '010-1111-2222'"]
        ] },
        { t: "warn", text: "A string must start and end with the same kind of quote. Mixing them, as in `\"Alex'`, causes an error." },
        { t: "h", text: "[Practice 2-1] Checking Data Types with type()" },
        { t: "code", code: String.raw`# Create variables
age = 20
name = "Alex"
point = 300.0
hp = "010-1111-2222"

# Check data types
print(type(age))
print(type(name))
print(type(point))
print(type(hp))`, output: "<class 'int'>\n<class 'str'>\n<class 'float'>\n<class 'str'>",
          note: ["`hp` (a phone number) looks like a number, but it is wrapped in quotes, so it is a str."] },
        { t: "h", text: "Integers and Strings Are Different" },
        { t: "p", text: "The integer `5` is a number you can calculate with, while the string `\"5\"` is text. Adding the two with `+` causes a **TypeError**." },
        { t: "code", code: String.raw`print(5 + "5")`, output: "TypeError: unsupported operand type(s) for +: 'int' and 'str'" }
      ]
    },
    {
      title: "3. Type Conversion",
      blocks: [
        { t: "p", text: "To calculate with values of different types, convert them with the `int()`, `float()`, and `str()` functions." },
        { t: "table", head: ["Function", "What it does", "Example → Result"], rows: [
          ["int()", "Converts to an integer (drops the decimal part)", "int(5.7) → 5, int(\"5\") → 5"],
          ["float()", "Converts to a floating-point number", "float(5) → 5.0, float(\"5.0\") → 5.0"],
          ["str()", "Converts to a string", "str(5) → '5'"]
        ] },
        { t: "warn", text: "Converting a decimal-looking string straight to an integer, as in `int(\"5.0\")`, causes a **ValueError**." },
        { t: "h", text: "[Practice 2-2] Converting Data Types" },
        { t: "code", code: String.raw`a = 5
b = 10
c = "200"
d = "300"

print(a + b)
print(float(a + b))
print(b + int(c))
print(str(b) + c)
print(c + d)`, output: "15\n15.0\n210\n10200\n200300",
          note: ["Using `+` on two strings **concatenates** them: \"200\" + \"300\" → \"200300\"", "Converting with `int(c)` makes it numeric addition: 10 + 200 → 210"] },
        { t: "h", text: "Repeating Strings: string * integer" },
        { t: "p", text: "Multiplying a string by an integer **repeats** the string that many times." },
        { t: "code", code: String.raw`print("ab" * 3)`, output: "ababab" }
      ]
    },
    {
      title: "4. Arithmetic Operators",
      blocks: [
        { t: "p", text: "Arithmetic operators are symbols that perform numeric calculations." },
        { t: "table", head: ["Operator", "Meaning", "Example", "Result"], rows: [
          ["+", "Addition", "5 + 2", "7"],
          ["-", "Subtraction", "5 - 2", "3"],
          ["*", "Multiplication", "5 * 2", "10"],
          ["/", "Division (float result)", "5 / 2", "2.5"],
          ["//", "Floor division (integer quotient)", "5 // 2", "2"],
          ["%", "Remainder (modulo)", "5 % 2", "1"],
          ["**", "Exponent (power)", "5 ** 2", "25"],
          ["( )", "Evaluate inside parentheses first", "2 * (5 + 3)", "16"]
        ] },
        { t: "tip", text: "`/` always returns a float, while `//` returns the integer quotient. `%` is often used to test for even/odd numbers (`n % 2`)." },
        { t: "code", code: String.raw`print(5 + 2, 5 - 2, 5 * 2)
print(5 / 2, 5 // 2, 5 % 2)
print(5 ** 2, 2 * (5 + 3))`, output: "7 3 10\n2.5 2 1\n25 16" }
      ]
    },
    {
      title: "5. Input and Output",
      blocks: [
        { t: "h", text: "input() — Getting Input" },
        { t: "p", text: "`input(\"prompt message\")` returns whatever the user types **always as a string (str)**. To calculate with it as a number, you must convert it with `int()` or `float()`." },
        { t: "code", code: String.raw`n = int(input("Enter an integer: "))
f = float(input("Enter a decimal number: "))
print(n + 1, f * 2)`, stdin: "7\n1.5" },
        { t: "tip", text: "When you run code containing input() on this site, write values in the **Input** box below the code, one per line, and they will be fed in order." },
        { t: "h", text: "print() — Displaying Output" },
        { t: "p", text: "When you list several values with commas (`,`), a space is inserted between them automatically. Joining with `+` works only between strings." },
        { t: "h", text: "f-String Formatting" },
        { t: "p", text: "Put `f` in front of a string and place variables or expressions inside `{ }`, and their values are filled in automatically." },
        { t: "code", code: String.raw`name = input("what is your name?")
print("Nice to meet you, " + name)

age = 20
print(f"I am {age} years old.")
print(f"In 10 years I will be {age + 10}.")`, stdin: "Alex" },
        { t: "h", text: "% String Formatting" },
        { t: "table", head: ["Code", "Description"], rows: [
          ["%d", "Integer"], ["%s", "String"], ["%f", "Floating-point number"], ["%.2f", "Up to two decimal places"]
        ] },
        { t: "code", code: String.raw`print("I drank %d cups of coffee." % 7)
print("%s is used for big data analysis." % "Python")
print("Showing decimals %f" % 3.14)
print("Showing two decimal places %.2f" % 3.141592)`, output: "I drank 7 cups of coffee.\nPython is used for big data analysis.\nShowing decimals 3.140000\nShowing two decimal places 3.14" }
      ]
    },
    {
      title: "6. Putting It All Together",
      blocks: [
        { t: "h", text: "[Practice 2-3] Coffee Order Program" },
        { t: "code", code: String.raw`coffee = int(input("Coffee price=>"))
count = int(input("Quantity=>"))

total = coffee * count

print("Total:", total)`, stdin: "3000\n5" },
        { t: "h", text: "[Practice 2-4] Average Score Program" },
        { t: "code", code: String.raw`python_score = int(input("Enter your Python score: "))
c_score = int(input("Enter your C score: "))
java_score = int(input("Enter your Java score: "))

total_score = python_score + c_score + java_score
average_score = total_score / 3

print("Your average score is", average_score)
print("Your average score is %.2f" % average_score)`, stdin: "89\n70\n80",
          note: ["Using `%.2f` prints a tidy 79.67 instead of 79.66666...."] }
      ]
    }
  ],
  summaryPoints: [
    "`variable = value`: stores the value on the right in the variable on the left.",
    "The data type is determined automatically by the value: int / float / str. Check it with `type()`.",
    "Change data types with `int()`, `float()`, and `str()`.",
    "`/` is float division, `//` is the quotient, `%` is the remainder, and `**` is the power.",
    "`input()` always returns a string → always convert it before doing math!",
    "Use f-strings `f\"{variable}\"` to put values inside a string easily."
  ],
  quiz: [
    { source: "교재", q: "Which of the following is **not** a valid Python variable name?", options: ["my_name", "_count", "3score", "total_sum", "Data"], answer: 2,
      explain: "A variable name cannot start with a digit." },
    { source: "교재", q: "If `x = 10`, what is the result of `type(x)`?", options: ["<class 'float'>", "<class 'str'>", "<class 'int'>", "<class 'bool'>", "<class 'list'>"], answer: 2,
      explain: "10 is a whole number with no decimal point, so it is an int. If it were 10.0, it would be a float." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`print(17 // 5)`, options: ["3.4", "3", "2", "3.0", "4"], answer: 1,
      explain: "`//` gives the integer quotient. 17 ÷ 5 has quotient 3 and remainder 2. With `/`, 3.4 would be printed." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`a = "10"
b = "20"
print(a + b)`, options: ["30", "1020", "TypeError", "10 20", "\"1020\" (with quotes)"], answer: 1,
      explain: "Both a and b are strings, so `+` concatenates them. print shows 1020 without quotes." },
    { source: "교재", q: "Which statement about the `input()` function is **incorrect**?", options: ["It is a function that gets data from the user.", "You can put a prompt message inside the parentheses.", "The input data is always returned as a string (str).", "The input data is automatically converted to an integer (int).", "To read a number, you must convert it with int() or float()."], answer: 3,
      explain: "input() always returns a string. To use it as a number, you must convert it yourself with int() or float()." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`print(int(7.9))`, options: ["8", "7", "7.9", "ValueError"], answer: 1,
      explain: "int() does not round; it **drops** the decimal part. So the result is 7." },
    { source: "추가", q: "Which of the following **causes an error**?", options: ["int(\"15\")", "float(\"3.5\")", "int(\"3.5\")", "str(3.5)"], answer: 2,
      explain: "The decimal-looking string \"3.5\" cannot be converted directly with int(), so a ValueError occurs. Convert in two steps instead: int(float(\"3.5\"))." },
    { source: "추가", q: "What does `print(f\"Total: {3 + 4}\")` output?", options: ["Total: {3 + 4}", "Total: 3 + 4", "Total: 7", "fTotal: 7"], answer: 2,
      explain: "An expression inside the braces of an f-string is replaced by its calculated result." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`print(10 / 4)
print(10 // 4)
print(10 % 4)`, answer: "2.5\n2\n2",
      explain: "`/` is float division (2.5), `//` is the quotient (2), and `%` is the remainder (2)." },
    { q: "Write the output of the following code.", code: String.raw`a = "3"
b = 4
print(a * b)`, answer: "3333",
      explain: "String × integer repeats the string that many times. \"3\" repeated 4 times gives 3333." },
    { q: "Write the output of the following code.", code: String.raw`x = 7
x = x + 3
print(x, x ** 2)`, answer: "10 100",
      explain: "7 + 3 = 10 is stored back into x. Printing with a comma puts a space between the values." },
    { q: "Write the output of the following code.", code: String.raw`print("%.1f" % 2.345)
print("%d items" % 12)`, answer: "2.3\n12 items",
      explain: "`%.1f` shows one decimal place. `%d` takes an integer." }
  ],
  coding: [
    { id: "c2-1", level: 1, title: "Introduce Yourself",
      desc: "Read a name and an age, in that order, and print them in the format `Hello, Alex! Next year you will be 21.` (Add 1 to the age when printing.)",
      inputDesc: "Line 1: name\nLine 2: age (integer)", outputDesc: "Hello, name! Next year you will be (age+1).",
      starter: String.raw`name = input("Name: ")
age = input("Age: ")
# Write your code here
`,
      tests: [ { stdin: "Alex\n20", expected: "Hello, Alex! Next year you will be 21." },
               { stdin: "Jamie\n19", expected: "Hello, Jamie! Next year you will be 20." } ],
      hint: "input() returns a string. To add 1 to the age, convert it with int(). Listing values with commas (,) automatically inserts spaces between them, which can break the format. An f-string lets you match the format exactly.",
      solution: String.raw`name = input("Name: ")
age = int(input("Age: "))
print(f"Hello, {name}! Next year you will be {age + 1}.")` },
    { id: "c2-2", level: 1, title: "Quotient and Remainder",
      desc: "Read two integers a and b, and print the **quotient** and **remainder** of a divided by b in the format `Quotient: 3, Remainder: 2`.",
      inputDesc: "Line 1: a\nLine 2: b", outputDesc: "Quotient: (a//b), Remainder: (a%b)",
      starter: String.raw`a = int(input())
b = int(input())
`,
      tests: [ { stdin: "17\n5", expected: "Quotient: 3, Remainder: 2" }, { stdin: "100\n7", expected: "Quotient: 14, Remainder: 2" }, { stdin: "8\n4", expected: "Quotient: 2, Remainder: 0" } ],
      hint: "Use the `//` operator for the quotient and `%` for the remainder. Listing values with commas (,) automatically inserts spaces between them, which can break the format. An f-string lets you match the format exactly.",
      solution: String.raw`a = int(input())
b = int(input())
print(f"Quotient: {a // b}, Remainder: {a % b}")` },
    { id: "c2-3", level: 2, title: "Average Score Calculator",
      desc: "Read three subject scores (integers) and print the total and the average. Print the average **to two decimal places** (show trailing zeros too, e.g. 90.00).",
      inputDesc: "Three scores, one per line", outputDesc: "Line 1: Total: (sum)\nLine 2: Average: (two decimal places)",
      starter: String.raw`kor = int(input())
eng = int(input())
math = int(input())
`,
      tests: [ { stdin: "89\n70\n80", expected: "Total: 239\nAverage: 79.67" }, { stdin: "100\n100\n95", expected: "Total: 295\nAverage: 98.33" }, { stdin: "90\n90\n90", expected: "Total: 270\nAverage: 90.00" } ],
      hint: "Use `\"Average: %.2f\" % avg` or `f\"Average: {avg:.2f}\"`.",
      solution: String.raw`kor = int(input())
eng = int(input())
math = int(input())
total = kor + eng + math
avg = total / 3
print("Total:", total)
print("Average: %.2f" % avg)` },
    { id: "c2-4", level: 2, title: "Seconds to Minutes and Seconds",
      desc: "Read a number of seconds (integer) and print it in the format `N min M sec`. Example: 125 → `2 min 5 sec`",
      inputDesc: "One integer (seconds)", outputDesc: "N min M sec",
      starter: String.raw`sec = int(input())
`,
      tests: [ { stdin: "125", expected: "2 min 5 sec" }, { stdin: "3600", expected: "60 min 0 sec" }, { stdin: "59", expected: "0 min 59 sec" } ],
      hint: "1 minute = 60 seconds. Minutes are `sec // 60` and the leftover seconds are `sec % 60`.",
      solution: String.raw`sec = int(input())
print(f"{sec // 60} min {sec % 60} sec")` }
  ]
});
