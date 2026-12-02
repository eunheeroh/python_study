registerChapterEN({
  id: 3,
  title: "Input/Output and Modules",
  short: "I/O & Modules",
  summary: "Control output formatting with the many ways of using print(), the sep and end parameters, and escape sequences. Then learn the time and winsound modules and compound assignment operators.",
  objectives: [
    "Use the print() function in a variety of ways.",
    "Control output formatting with the sep and end parameters.",
    "Control the flow of a program's execution with the time module.",
    "Play sounds with the winsound module.",
    "Understand what compound assignment operators are and how to use them."
  ],
  keywords: ["input()", "print()", "% formatting", "f-string", "escape sequence", "end", "sep", "module", "import", "time.sleep()", "winsound.Beep()", "compound assignment operator"],
  sections: [
    {
      title: "1. The input() Function",
      blocks: [
        { t: "p", text: "The `input()` function is a Python built-in function that reads input from the user's keyboard. It always returns the value the user typed **as a string (str)**, so if you need to do math with it, you must convert it to the right data type with a conversion function." },
        { t: "table", head: ["Code", "Meaning"], rows: [
          ["user_input = input()", "Read input as a string"],
          ["user_input = int(input())", "Read input and convert it to an integer"],
          ["user_input = float(input())", "Read input and convert it to a float"]
        ] },
        { t: "code", code: String.raw`a = input()
b = int(input())
c = float(input())
print(type(a), type(b), type(c))`, stdin: "100\n100\n100",
          note: ["Even though you type 100 each time, the data type becomes str, int, or float depending on the conversion function."] }
      ]
    },
    {
      title: "2. The print() Function",
      blocks: [
        { t: "p", text: "The `print()` function is Python's most basic output function. It can display many kinds of data on screen: strings, numbers, variables, expressions, and more." },
        { t: "table", head: ["How to write it", "Description"], rows: [
          ["print(\"string\")", "Prints the string as is."],
          ["print(number)", "Prints a numeric value."],
          ["print(variable)", "Prints the value stored in the variable."],
          ["print(expression)", "Prints the result of the expression."],
          ["print(\"string\", variable, value, expression, ...)", "Prints several values separated by spaces."],
          ["print(\"%format\" % variable)", "Prints values using % formatting."],
          ["print(f\"text {variable} text\")", "Prints values using an f-string."]
        ] },
        { t: "h", text: "[Source Code 3-1] Different Ways to Use print()" },
        { t: "code", code: String.raw`intID = 20231854
nKor, nEng = 90, 85
print("Sam")
print(intID)
print((nKor+nEng)/2)
print("Sam", intID, 90, nKor+nEng)
print("%s(%d)'s Korean score: %.2f"%("Sam", intID, 90))`,
          output: "Sam\n20231854\n87.5\nSam 20231854 90 175\nSam(20231854)'s Korean score: 90.00",
          note: [
            "Line 2: As in `nKor, nEng = 90, 85`, you can assign values to several variables at once.",
            "Line 5: The result of the expression `(nKor+nEng)/2`, 87.5, is printed.",
            "Line 6: Multiple values separated by commas are printed together with spaces in between.",
            "Line 7: Values are filled into `%s` (string), `%d` (integer), and `%.2f` (float, two decimal places) in order."
          ] }
      ]
    },
    {
      title: "3. String Formatting",
      blocks: [
        { t: "p", text: "**String formatting** is a way of inserting values into a string. With the `%` symbol you specify the output format, and the format code depends on the kind of data." },
        { t: "table", head: ["Format code", "Description"], rows: [
          ["%d", "Prints an integer."],
          ["%s", "Prints a string."],
          ["%f", "Prints a floating-point number."],
          ["%.2f", "Shows up to two decimal places. (2 is the number of digits)"]
        ] },
        { t: "tip", text: "`round()` does not show trailing zeros (e.g. `round(855.298, 2)` → 855.3), so use `%.2f` when you need a fixed number of decimal places." },
        { t: "h", text: "f-String Formatting" },
        { t: "p", text: "Put `f` in front of a string and place a previously created variable inside braces `{}`, and its value is filled in. You can **even use expressions** such as `+` and `-` inside the braces, which makes f-strings very convenient." },
        { t: "h", text: "[Source Code 3-2] Comparing Concatenation, Commas, and f-Strings" },
        { t: "code", code: String.raw`name = input("Enter your name=>")

print("Hi"+name)
print("Hi", name)
print(f"Hi {name}")

age = 20
print(f"In 2025, I am {age} years old.")
print(f"In 10 years I will be {age + 10}.")`, stdin: "Jisu",
          note: [
            "`\"Hi\"+name`: string concatenation (+) joins the strings directly with no space → HiJisu",
            "`\"Hi\", name`: separating with a comma inserts a space automatically → Hi Jisu",
            "`{age + 10}`: you can calculate expressions inside f-string braces → 30"
          ] }
      ]
    },
    {
      title: "4. Escape Sequences",
      blocks: [
        { t: "p", text: "In Python, you can use a backslash (`\\`) to represent characters with special meanings. These are called **escape sequences**, and you use them to put line breaks, tabs, quotes, and the like inside a string." },
        { t: "table", head: ["Escape", "Represents", "Notes"], rows: [
          ["\\n", "New line", "Line break, like pressing Enter"],
          ["\\t", "Tab", "Like pressing Tab (skips several spaces)"],
          ["\\'", "Single quote", "Prints ' itself"],
          ["\\\"", "Double quote", "Prints \" itself"],
          ["\\\\", "Backslash", "Prints \\ itself"]
        ] },
        { t: "code", code: String.raw`print("Line one\nLine two")
print("Name\tAge")
print('I\'m a student')
print("He said \"hello\"")
print("C:\\python")`,
          output: "Line one\nLine two\nName\tAge\nI'm a student\nHe said \"hello\"\nC:\\python" },
        { t: "tip", text: "With some fonts (for example, Korean or Japanese fonts), the backslash (`\\`) may be displayed as a currency symbol such as `₩` or `¥`. Only the appearance differs; it works exactly the same." }
      ]
    },
    {
      title: "5. The end and sep Parameters",
      blocks: [
        { t: "h", text: "The end parameter" },
        { t: "p", text: "By default, `print()` adds a line break (`\\n`) after its output. The `end` parameter lets you change what is added at the end, so you can join the output of several `print()` calls on one line or attach any character you like." },
        { t: "h", text: "[Source Code] end.py" },
        { t: "code", code: String.raw`# Code 1: default line break
print("Good")
print("morning")

# Code 2: join with a space
print("Good", end=" ")
print("morning")

# Code 3: join directly
print("Good", end="")
print("morning")

# Code 4: attach any characters
print("Loading", end="...")`, output: "Good\nmorning\nGood morning\nGoodmorning\nLoading...",
          note: [
            "`end=\" \"`: a space is added instead of a line break, so the next output continues on the same line.",
            "`end=\"\"`: nothing is added, so the next output follows immediately.",
            "`end=\"...\"`: ... is added at the end of the output."
          ] },
        { t: "h", text: "The sep parameter" },
        { t: "p", text: "The `sep` parameter sets the **separator inserted between values** when you print several of them. The default is a space (`\" \"`), and you can change it to any string." },
        { t: "h", text: "[Source Code] sep.py" },
        { t: "code", code: String.raw`print("A", "B", "C")
print("A", "B", "C", sep="-")
print("A", "B", "C", sep="")
print(2025, 3, 16, sep="/")
print("010", "1234", "5678", sep="-")`, output: "A B C\nA-B-C\nABC\n2025/3/16\n010-1234-5678",
          note: [
            "Line 1: The default separator is a space, so A B C is printed.",
            "Line 4: With `sep=\"/\"` you can print in a date format.",
            "Line 5: You can join parts with hyphens, like a phone number."
          ] },
        { t: "tip", text: "You can use `sep` and `end` together. Example: `print(1, 2, 3, sep=\", \", end=\"!\\n\")` → `1, 2, 3!`" }
      ]
    },
    {
      title: "6. Modules and import",
      blocks: [
        { t: "p", text: "A **module** is a Python file (.py) containing a collection of useful functions. Because you reuse features that have already been built, modules save time and reduce errors, and they help keep code neatly organized by purpose." },
        { t: "tip", text: "Think of it this way: **a module is a toolbox** and **a function is an individual tool**. Just as you take the tool you need out of a toolbox, you take the function you need from a module." },
        { t: "h", text: "Using modules: import" },
        { t: "table", head: ["Approach", "Syntax", "Calling a function"], rows: [
          ["Import the whole module", "import module_name", "module_name.function_name()"],
          ["Import specific functions only", "from module_name import function_name", "function_name()"],
          ["Import with an alias", "import module_name as alias", "alias.function_name()"]
        ] },
        { t: "code", code: String.raw`# Approach 1: import the whole module
import time
time.sleep(1)

# Approach 2: import a specific function only
from time import sleep
sleep(1)

# Approach 3: import with an alias
import time as t
t.sleep(1)`, output: "", note: ["All three approaches just pause for 1 second each; nothing is printed on screen."] }
      ]
    },
    {
      title: "7. The time and winsound Modules",
      blocks: [
        { t: "h", text: "The time module" },
        { t: "p", text: "The `time` module is part of the standard library and provides time-related features. Among them, `time.sleep(seconds)` pauses the program for the given time (**in seconds**). It is useful for spacing out output so that content appears one piece at a time." },
        { t: "h", text: "[Source Code 3-3] A Self-Introduction Using the time Module" },
        { t: "code", code: String.raw`# A self-introduction using the time module
import time

print("Hi, nice to meet you")
time.sleep(1)
print("My name is Suji Park")
time.sleep(1)
print("These days I'm studying Python")`, output: "Hi, nice to meet you\nMy name is Suji Park\nThese days I'm studying Python",
          note: ["Because of `time.sleep(1)`, there is a 1-second gap between sentences."] },
        { t: "h", text: "The winsound module (Windows only)" },
        { t: "p", text: "The `winsound` module is available **only on the Windows operating system** and plays sounds through the computer's speaker. It is written as `winsound.Beep(frequency, duration)`, where the frequency is in **Hz** and the duration is in **milliseconds (ms)**." },
        { t: "h", text: "[Source Code 3-4] A Self-Introduction with Sound" },
        { t: "code", code: String.raw`# A self-introduction using modules
import time
import winsound

print("Hi, nice to meet you")
winsound.Beep(600, 500)
time.sleep(1)
print("My name is Suji Park")
winsound.Beep(600, 500)
time.sleep(1)
print("These days I'm studying Python")
winsound.Beep(600, 500)`, noCheck: true,
          note: ["`winsound.Beep(600, 500)` plays a 600 Hz tone for 500 milliseconds (0.5 seconds)."] },
        { t: "warn", text: "The winsound module works only on Windows. On macOS or Linux (and in this site's runtime environment) it causes an error, so you need another approach (e.g. the pygame module). Try this example directly in Python on a Windows PC." }
      ]
    },
    {
      title: "8. Compound Assignment Operators",
      blocks: [
        { t: "p", text: "A **compound assignment operator** performs an arithmetic operation and an assignment in a single step. For example, `x += 3` means the same as `x = x + 3`. The official Python documentation calls these *augmented assignment statements*." },
        { t: "table", head: ["Operator", "Usage", "Meaning"], rows: [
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
          note: ["Starting from x = 5, running `x += 3` gives x = 5 + 3, which is 8.", "They let you write code that updates a variable's value more concisely."] }
      ]
    },
    {
      title: "9. Practice Problems",
      blocks: [
        { t: "h", text: "Practice 1: Area of a Circle" },
        { t: "p", text: "Read the radius of a circle as a decimal number and calculate and print its area (π × r²). Use `float()` so that decimal input is allowed." },
        { t: "code", code: String.raw`radius = float(input("Enter the radius of the circle: "))
pi = 3.141592
area = radius ** 2 * pi
print("Calculating the area of a circle with radius", radius)
print("The area of the circle is", area)
print("Data type :", type(radius))`, stdin: "16.5",
          note: ["If you enter 16.5, the area is printed as 855.2984220000001. Floating-point calculations can have a tiny error in the last digits.", "Try also calculating and printing the circumference (2πr) with `2 * pi * radius`."] },
        { t: "h", text: "Practice 2: Distance Conversion (km → miles)" },
        { t: "p", text: "The conversion rate is 1 km = 0.621371 miles (conversely, 1 mile = 1.60934 km)." },
        { t: "code", code: String.raw`kmDist = float(input("Enter a distance in kilometers: "))
milesDist = kmDist * 0.621371
print("Input: ", kmDist, "km")
print("Converted: ", milesDist, "miles")`, stdin: "42.195",
          note: ["If you enter 42.195, the converted value is 26.218749345 miles."] },
        { t: "h", text: "Practice 3: Healthy Weight for Your Height" },
        { t: "p", text: "The ideal weight is (height - 100) × 0.9, the overweight risk threshold is ideal weight × 1.2, and the underweight risk threshold is ideal weight × 0.8. (Python even allows variable names written in non-English letters, but clear English names like `height` are the common choice.)" },
        { t: "code", code: String.raw`height = float(input("How tall are you in cm? "))

ideal_weight = (height - 100) * 0.9
print("Your height:", height)
print("Ideal weight:", ideal_weight)

over_limit = ideal_weight * 1.2
under_limit = ideal_weight * 0.8
print("Overweight risk threshold:", over_limit)
print("Underweight risk threshold:", under_limit)`, stdin: "163" },
        { t: "h", text: "Challenge: A Simple Math Formula" },
        { t: "p", text: "Write the formula y = x² + (b/a)x + (b/2a)² in Python. Use `/` for fractions and `**` for powers, and use **parentheses** carefully to get the order of operations exactly right." },
        { t: "code", code: String.raw`a = 5
b = 3
x = 7
y = x**2 + (b/a)*x + (b/(2*a))**2
print(y)`, output: "53.290000000000006",
          note: ["In `(b/(2*a))**2`, 2a must be grouped as `(2*a)`. Writing `b/2*a` means (b/2)×a, which gives a completely different value."] },
        { t: "h", text: "Team Problem: Making Change" },
        { t: "p", text: "Read the amount paid and the price of a coffee, then break the change down into 1000-, 500-, 100-, 50-, and 10-won units. Find each count with the quotient (`//`) and update the remaining amount with the remainder (`%=`)." },
        { t: "code", code: String.raw`# Use input() to read the amount paid and the coffee price
money = int(input("Amount paid:"))
price = int(input("Coffee price :"))

# Calculate the change
change = money - price

# Count each unit
c1000 = change//1000
change %= 1000

c500 = change//500
change %= 500

c100 = change//100
change %= 100

c50 = change//50
change %= 50

c10 = change//10

print(f"Your change is {money - price} won")
print("Number of 1000-won bills =>", c1000)
print("Number of 500-won coins =>", c500)
print("Number of 100-won coins =>", c100)
print("Number of 50-won coins =>", c50)
print("Number of 10-won coins =>", c10)`, stdin: "10000\n2830",
          note: ["`change//1000` finds the number of 1000-won bills (7).", "`change %= 1000` stores the amount left after paying with 1000-won bills (170) back into change."] }
      ]
    }
  ],
  summaryPoints: [
    "`input()` always returns a string → convert it with `int(input())` or `float(input())`.",
    "`print()` displays strings, numbers, variables, and expressions; values listed with commas are separated by spaces.",
    "Put values inside strings with the `%d`, `%s`, `%f`, `%.2f` format codes and with f-strings `f\"{variable}\"`.",
    "Escape sequences: `\\n` new line, `\\t` tab, `\\'` `\\\"` quotes, `\\\\` backslash.",
    "`end` sets what is added at the end of the output (default `\\n`); `sep` sets the separator between values (default a space).",
    "A module is a file of functions: `import module`, `from module import function`, `import module as alias`.",
    "`time.sleep(seconds)` pauses the program briefly, and `winsound.Beep(Hz, ms)` plays a sound (Windows only).",
    "The compound assignment operator `x += a` is the same as `x = x + a` (also `-=`, `*=`, `/=`, `//=`, `%=`, `**=`)."
  ],
  quiz: [
    { source: "교재", q: "What data type does the `input()` function return?", options: ["int", "float", "str", "bool", "list"], answer: 2,
      explain: "The input() function always returns its value as a string (str)." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`print("Hello", end="!")`, options: ["Hello", "Hello!", "Hello !", "!Hello", "Hello\\n!"], answer: 1,
      explain: "`end=\"!\"` attaches ! at the end of the output instead of a line break." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`print("A", "B", "C", sep="-")`, options: ["A B C", "A-B-C", "ABC", "A, B, C", "A-B-C-"], answer: 1,
      explain: "`sep=\"-\"` inserts a hyphen as the separator only between values. Nothing is added at the end." },
    { source: "교재", q: "What does `time.sleep(2)` do?", options: ["Waits for 2 minutes", "Pauses the program for 2 seconds", "Waits for 2 milliseconds", "Prints the current time", "Sets a timer"], answer: 1,
      explain: "time.sleep() pauses the program for the given number of seconds." },
    { source: "교재", q: "If `x = 10`, what is the value of x after running `x += 5`?", options: ["5", "10", "15", "50", "105"], answer: 2,
      explain: "`x += 5` is the same as `x = x + 5`, so 10 + 5 = 15." },
    { source: "교재", q: "Which correctly describes what `int(input())` does?", options: ["Converts a string to a float", "Converts the user's input to an integer", "Converts an integer to a string", "Creates an integer without input", "Converts a float to an integer"], answer: 1,
      explain: "int() converts the string read by input() into an integer." },
    { source: "교재", q: "Which of the following is **not** a correct way to import a module?", options: ["import time", "from time import sleep", "import time as t", "include time", "from time import *"], answer: 3,
      explain: "Python uses the import keyword, not include." },
    { source: "교재", q: "In `winsound.Beep(600, 500)`, what do 600 and 500 mean?", options: ["600 seconds, 500 Hz", "600 Hz, 500 milliseconds", "600 milliseconds, 500 Hz", "600 dB, 500 seconds", "600 Hz, 500 seconds"], answer: 1,
      explain: "The first argument is the frequency (Hz) and the second is the duration (ms)." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`print("%s is %d year old." % ("Alex", 20))`, options: ["%s is %d year old.", "Alex is 20 year old.", "Alex is 20 years old.", "Alex 20", "Error"], answer: 1,
      explain: "\"Alex\" goes into %s and 20 goes into %d exactly as written, so \"Alex is 20 year old.\" is printed. Python does not fix grammar such as plurals for you." },
    { source: "교재", q: "If `x = 20`, what is the value of x after running `x %= 3`?", options: ["6", "7", "2", "20", "60"], answer: 2,
      explain: "`x %= 3` is the same as `x = x % 3`, so 20 % 3 = 2 (the remainder)." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`print("Good", end="")
print("morning")`, options: ["Good morning", "Goodmorning", "Good and morning printed on two lines", "Good\"\"morning"], answer: 1,
      explain: "With `end=\"\"`, nothing is added (no line break), so the next output follows immediately." },
    { source: "추가", q: "Which escape sequence produces a **tab** inside a string?", options: ["\\n", "\\t", "\\\\", "\\'"], answer: 1,
      explain: "`\\t` is a tab, `\\n` is a line break, `\\\\` prints a backslash, and `\\'` prints a single quote." },
    { source: "추가", q: "After `from time import sleep`, which code correctly pauses for 2 seconds?", options: ["time.sleep(2)", "sleep(2)", "time(2)", "import sleep(2)"], answer: 1,
      explain: "When you import with from module import function, you call the function by its name alone, without the module name." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`name = "Py"
print("Hi" + name, f"Hi {name}")`, options: ["HiPy Hi Py", "Hi Py Hi Py", "HiPyHi Py", "Hi+Py Hi {name}"], answer: 0,
      explain: "`+` joins with no space, and a single space goes between the two values listed with a comma." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`print(2025, 12, 25, sep=".")
print("a", "b", sep="", end="!\n")`, answer: "2025.12.25\nab!",
      explain: "sep is the separator between values; end is what is added at the end." },
    { q: "Write the output of the following code.", code: String.raw`print("1", end=" ")
print("2", end="-")
print("3")`, answer: "1 2-3",
      explain: "Thanks to end, the output of the three print calls continues on one line, and the last print ends the line." },
    { q: "Write the output of the following code.", code: String.raw`n = 10
n += 4
n //= 3
n *= 2
print(n)`, answer: "8",
      explain: "10 + 4 = 14 → 14 // 3 = 4 → 4 × 2 = 8" },
    { q: "Write the output of the following code.", code: String.raw`print("A\nB")
print("%d points, %.1f%s" % (90, 4.27, " GPA"))`, answer: "A\nB\n90 points, 4.3 GPA",
      explain: "`\\n` is a line break. `%.1f` shows one decimal place, so 4.27 is rounded and printed as 4.3." }
  ],
  coding: [
    { id: "c3-1", level: 1, title: "Print a Date",
      desc: "Read a year, month, and day (integers) in that order and print them in the format `2025/3/16` using the `sep` parameter.",
      inputDesc: "Line 1: year\nLine 2: month\nLine 3: day", outputDesc: "year/month/day (e.g. 2025/3/16)",
      starter: String.raw`year = int(input())
month = int(input())
day = int(input())
# Write your code here
`,
      tests: [ { stdin: "2025\n3\n16", expected: "2025/3/16" }, { stdin: "2026\n12\n2", expected: "2026/12/2" } ],
      hint: "Specify the separator with sep, as in `print(a, b, c, sep=\"/\")`.",
      solution: String.raw`year = int(input())
month = int(input())
day = int(input())
print(year, month, day, sep="/")` },
    { id: "c3-2", level: 1, title: "Area and Circumference of a Circle",
      desc: "Read the radius of a circle (a decimal number) and print its area and circumference **to two decimal places**. Use `pi = 3.141592`. (area = pi × r², circumference = 2 × pi × r) **Always show two decimal places, including zeros** (e.g. 855.30). Use `%.2f`.",
      inputDesc: "One radius (decimal number)", outputDesc: "Line 1: Area: (two decimal places)\nLine 2: Circumference: (two decimal places)",
      starter: String.raw`radius = float(input())
pi = 3.141592
`,
      tests: [ { stdin: "16.5", expected: "Area: 855.30\nCircumference: 103.67" }, { stdin: "1", expected: "Area: 3.14\nCircumference: 6.28" }, { stdin: "10", expected: "Area: 314.16\nCircumference: 62.83" } ],
      hint: "Use `\"Area: %.2f\" % area` or `f\"Area: {area:.2f}\"`.",
      solution: String.raw`radius = float(input())
pi = 3.141592
area = radius ** 2 * pi
round_len = 2 * pi * radius
print("Area: %.2f" % area)
print("Circumference: %.2f" % round_len)` },
    { id: "c3-3", level: 2, title: "Bank Balance",
      desc: "Read the starting balance, a deposit, and a withdrawal (all integers) in that order. Update the balance with **compound assignment operators** (`+=`, `-=`) and print the balance after the deposit and after the withdrawal.",
      inputDesc: "Line 1: starting balance\nLine 2: deposit\nLine 3: withdrawal", outputDesc: "Line 1: Balance after deposit: (amount) won\nLine 2: Balance after withdrawal: (amount) won",
      starter: String.raw`balance = int(input())
deposit = int(input())
withdraw = int(input())
`,
      tests: [ { stdin: "10000\n5000\n3000", expected: "Balance after deposit: 15000 won\nBalance after withdrawal: 12000 won" }, { stdin: "0\n2500\n2500", expected: "Balance after deposit: 2500 won\nBalance after withdrawal: 0 won" } ],
      hint: "Handle the deposit with `balance += deposit` and the withdrawal with `balance -= withdraw`, printing right after each.",
      solution: String.raw`balance = int(input())
deposit = int(input())
withdraw = int(input())
balance += deposit
print(f"Balance after deposit: {balance} won")
balance -= withdraw
print(f"Balance after withdrawal: {balance} won")` },
    { id: "c3-4", level: 3, title: "Breaking Into Bills",
      desc: "Read an amount (integer) and print how many 50000-, 10000-, 5000-, and 1000-won bills are needed, plus the amount left over. Use as many large bills as possible first.",
      inputDesc: "One amount (integer)", outputDesc: "50000 won bills: N\n10000 won bills: N\n5000 won bills: N\n1000 won bills: N\nRemaining: N won",
      starter: String.raw`money = int(input())
`,
      tests: [ { stdin: "78500", expected: "50000 won bills: 1\n10000 won bills: 2\n5000 won bills: 1\n1000 won bills: 3\nRemaining: 500 won" },
               { stdin: "123456", expected: "50000 won bills: 2\n10000 won bills: 2\n5000 won bills: 0\n1000 won bills: 3\nRemaining: 456 won" },
               { stdin: "900", expected: "50000 won bills: 0\n10000 won bills: 0\n5000 won bills: 0\n1000 won bills: 0\nRemaining: 900 won" } ],
      hint: "As in the making-change practice, find the count with `count = money // unit` and update the remaining amount with `money %= unit`.",
      solution: String.raw`money = int(input())
b50000 = money // 50000
money %= 50000
b10000 = money // 10000
money %= 10000
b5000 = money // 5000
money %= 5000
b1000 = money // 1000
money %= 1000
print(f"50000 won bills: {b50000}")
print(f"10000 won bills: {b10000}")
print(f"5000 won bills: {b5000}")
print(f"1000 won bills: {b1000}")
print(f"Remaining: {money} won")` },
    { id: "c3-5", level: 1, title: "One Line with end",
      desc: "Read a name and a major in that order. Use `print()` **twice**, using the `end` parameter of the first print, to output them on one line in the format `Alex / Business`.",
      inputDesc: "Line 1: name\nLine 2: major", outputDesc: "name / major",
      starter: String.raw`name = input()
major = input()
print(name)
print(major)
`,
      tests: [ { stdin: "Alex\nBusiness", expected: "Alex / Business" }, { stdin: "Jamie\nKorean Literature", expected: "Jamie / Korean Literature" } ],
      hint: "If you set `end=\" / \"` on the first print, ` / ` is added instead of a line break, and the next output continues on the same line.",
      solution: String.raw`name = input()
major = input()
print(name, end=" / ")
print(major)` }
  ]
});
