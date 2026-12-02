registerChapterEN({
  id: 6,
  title: "Lists · The range Function · for Loops",
  short: "for and range",
  summary: "Learn about lists, which hold many values in one variable; the range() function, which produces a sequence of integers; and the for loop, which repeats by taking items one at a time from a fixed range. We also compare for loops with while loops.",
  objectives: [
    "Understand what a list is and how to create one.",
    "Learn how to use the range() function and its different parameters.",
    "Learn the basic syntax of the for loop and how to use it.",
    "Understand the difference between while and for loops and choose the right one."
  ],
  keywords: ["while review", "list", "[ ]", "index", "negative index", "list()", "range()", "start/stop/step", "len()", "for loop", "random.choice()"],
  sections: [
    {
      title: "1. Reviewing while for Repetition",
      blocks: [
        { t: "p", text: "Before we learn the for loop, let's briefly review the while loop. A **while loop** repeats its statements as long as a condition is true (True), and the statements to repeat must be **indented**." },
        { t: "code", code: String.raw`while condition:
    statement 1 to repeat while true
    statement 2 to repeat while true
    ...`, noCheck: true },
        { t: "h", text: "[Source Code 6-1] Login System" },
        { t: "p", text: "The loop ends when the user enters the correct password or uses up the maximum number of attempts (3)." },
        { t: "code", code: String.raw`# Set the correct password
correct_password = "python123"
# Current number of attempts (starts at 0)
attempts = 0
# Maximum number of attempts allowed
max_attempts = 3

# Repeat while attempts is less than the maximum
while attempts < max_attempts:
    user_input = input("Enter your password: ")
    attempts += 1  # increase the attempt count by 1

    if user_input == correct_password:  # if the input matches the password
        print("Login successful!")
        break  # exit the loop
    else:
        remaining = max_attempts - attempts  # calculate remaining chances
        if remaining > 0:
            print(f"Wrong password. Attempts left: {remaining}")

print("Your account has been locked!")`, stdin: "123\np123\n234",
          note: [
            "The loop repeats while `attempts < max_attempts` is true (on attempts 0, 1, and 2).",
            "If the correct password is entered, `break` exits the loop immediately.",
            "On a wrong guess, it calculates and shows the remaining chances (`max_attempts - attempts`). When no chances remain, the loop simply ends without that message."
          ] },
        { t: "warn", text: "The last line, `print(\"Your account has been locked!\")`, is **outside the loop**, so it runs even when the login succeeds and `break` exits the loop. Try changing the input to `1234` and `python123` and run it again. To keep it from printing after a successful login, put the last line under a condition such as `if attempts == max_attempts and user_input != correct_password:`." }
      ]
    },
    {
      title: "2. Lists",
      blocks: [
        { t: "p", text: "A **list** is a data type that stores multiple values in a single variable. It is very useful for keeping related data together." },
        { t: "h", text: "How to Write List Values" },
        { t: "p", text: "Write the items inside square brackets `[ ]`, separated by **commas**. A list can hold values of many types, such as numbers and strings." },
        { t: "code", code: String.raw`scores = [90, 80, 70, 60, 50]
ages = [20, 21, 19, 21, 22]
names = ['kim', 'lee', 'park', 'choi', 'han']
print(scores)
print(names)`, output: "[90, 80, 70, 60, 50]\n['kim', 'lee', 'park', 'choi', 'han']" },
        { t: "h", text: "List Indexes" },
        { t: "p", text: "Each item in a list has an **index** that shows its position. Indexes start at **0**, and **negative indexes** let you count from the end. You get an item with the form `list[index]`." },
        { t: "table", head: ["Item", "\"apple\"", "\"banana\"", "\"strawberry\"", "\"grape\"", "\"watermelon\""], rows: [
          ["Index", "0", "1", "2", "3", "4"],
          ["Negative index", "-5", "-4", "-3", "-2", "-1"]
        ] },
        { t: "code", code: String.raw`fruits = ["apple", "banana", "strawberry", "grape", "watermelon"]
print(fruits[0])
print(fruits[2])
print(fruits[-1])`, output: "apple\nstrawberry\nwatermelon",
          note: ["Index 0 refers to the first item, and index -1 refers to the last item."] },
        { t: "h", text: "Creating Lists" },
        { t: "p", text: "You can create a list by writing square brackets `[ ]` directly or by using the `list()` function. Both methods work for empty lists and for lists with items." },
        { t: "code", code: String.raw`# Creating an empty list
a = []
print(a)
a = list()
print(a)

# Creating a list with items
a = [10, 20, 30]
print(a)
a = list([10, 20, 30])
print(a)`, output: "[]\n[]\n[10, 20, 30]\n[10, 20, 30]" },
        { t: "warn", text: "`(1, 2, 3)`, wrapped in parentheses `( )`, is not a list but a **tuple**. Lists always use square brackets `[ ]`." }
      ]
    },
    {
      title: "3. The range Function",
      blocks: [
        { t: "p", text: "The `range()` function produces a **sequence of consecutive integers**. It is mainly used in for loops to set how many times to repeat." },
        { t: "h", text: "Three Basic Forms of range" },
        { t: "table", head: ["Form", "Description", "Example → numbers produced"], rows: [
          ["range(stop)", "From 0 to stop-1", "range(5) → 0, 1, 2, 3, 4"],
          ["range(start, stop)", "From start to stop-1", "range(2, 6) → 2, 3, 4, 5"],
          ["range(start, stop, step)", "From start to stop-1, counting by step", "range(1, 10, 3) → 1, 4, 7"]
        ] },
        { t: "h", text: "The Parameters" },
        { t: "list", items: [
          "**start**: the first value of the sequence. If omitted, it is 0.",
          "**stop**: the value where the sequence ends. This value is **not included** in the result.",
          "**step**: the amount by which the value increases (or decreases). If omitted, it is 1. A negative step counts down."
        ] },
        { t: "h", text: "Omitting range Parameters in a for Loop" },
        { t: "p", text: "The two pieces of code below print the same result. If you omit the third parameter (step), the default value 1 is used." },
        { t: "code", code: String.raw`for n in range(1, 11, 1):
    print("Count %d" % n)
print("Done.")`, output: "Count 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\nDone." },
        { t: "code", code: String.raw`for n in range(1, 11):
    print("Count %d" % n)
print("Done.")`, output: "Count 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\nDone." },
        { t: "p", text: "If you omit both the first (start) and third (step) parameters, start is 0 and step is 1. Because the count now begins at **0**, the output is different." },
        { t: "code", code: String.raw`for n in range(11):
    print("Count %d" % n)
print("Done.")`, output: "Count 0\nCount 1\nCount 2\nCount 3\nCount 4\nCount 5\nCount 6\nCount 7\nCount 8\nCount 9\nCount 10\nDone.",
          note: ["`range(11)` produces 11 numbers, from 0 to 10."] },
        { t: "h", text: "[Source Code 6-2] Making Number Sequences" },
        { t: "p", text: "Wrapping `range()` in `list()` lets you see the numbers it produces as a list." },
        { t: "code", code: String.raw`# Natural numbers
natural_numbers = list(range(1, 11))
print("Natural numbers:", natural_numbers)

# Even numbers
even_numbers = list(range(2, 21, 2))
print("Even numbers:", even_numbers)

# Odd numbers
odd_numbers = list(range(1, 20, 2))
print("Odd numbers:", odd_numbers)

# Reverse order
reversed_numbers = list(range(10, 0, -1))
print("Reversed:", reversed_numbers)

# Multiples of 5
multiples_of_5 = list(range(5, 51, 5))
print("Multiples of 5:", multiples_of_5)`, output: "Natural numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nEven numbers: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]\nOdd numbers: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]\nReversed: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]\nMultiples of 5: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]",
          note: [
            "`range(2, 21, 2)`: from 2 to 20, counting by 2 → even numbers",
            "`range(1, 20, 2)`: from 1 to 19, counting by 2 → odd numbers",
            "`range(10, 0, -1)`: from 10 down to 1, **decreasing** by 1 (0 is not included)",
            "`range(5, 51, 5)`: from 5 to 50, counting by 5 → multiples of 5"
          ] },
        { t: "tip", text: "Because the stop value is not included, if you want \"1 through 10\" you write **the last value + 1**, as in `range(1, 11)`." }
      ]
    },
    {
      title: "4. A Basic List Function - len()",
      blocks: [
        { t: "p", text: "The `len()` function tells you the **length (number of items)** of a list. It also works on strings, tuples, and more, and it is often used in for loops to repeat once for each item in a list." },
        { t: "code", code: String.raw`print(len([10, 20, 30]))
print(len("python"))`, output: "3\n6" },
        { t: "h", text: "[Source Code 6-3] Sharing a Pizza" },
        { t: "code", code: String.raw`friends = ["Alex", "Bella", "Chris", "Dana", "Ethan"]
pizza_slices = 8

print("Let's share the pizza!")

for i in range(len(friends)):
    print(f"#{i+1}: Here's a slice for {friends[i]}!")

remaining_slices = pizza_slices - len(friends)

print(f"\nPizza left: {remaining_slices} slices (all mine!)")`, output: "Let's share the pizza!\n#1: Here's a slice for Alex!\n#2: Here's a slice for Bella!\n#3: Here's a slice for Chris!\n#4: Here's a slice for Dana!\n#5: Here's a slice for Ethan!\n\nPizza left: 3 slices (all mine!)",
          note: [
            "`len(friends)` is 5, so `range(5)` produces 0, 1, 2, 3, 4.",
            "`friends[i]` accesses each item through its index, and `i+1` makes the numbering start at 1.",
            "`\\n` is the newline character, so a blank line appears before the last line of output.",
            "The pizza left over is 8 - 5 = 3 slices."
          ] }
      ]
    },
    {
      title: "5. The for Loop",
      blocks: [
        { t: "p", text: "A **for loop** repeats a fixed number of times, or repeats by **taking items one at a time** from a collection (such as a list). While a while loop repeats based on a condition, a for loop is convenient when the range to repeat over is clear." },
        { t: "h", text: "Basic Syntax of the for Loop" },
        { t: "code", code: String.raw`for variable in iterable:
    code to repeat`, noCheck: true },
        { t: "list", items: [
          "After `in` comes **something you can take values from one at a time**, such as a list, `range()`, or a string.",
          "Each value taken out is assigned to `variable` in turn, and the indented code runs each time.",
          "Don't forget the colon (`:`) at the end of the line and the indentation."
        ] },
        { t: "h", text: "[Source Code 6-4] Today's Menu" },
        { t: "code", code: String.raw`menu = ["Tteokbokki", "Fried chicken", "Pizza", "Ramen", "Sushi"]

print("Today's menu")
for food in menu:
    print("☞", food)`, output: "Today's menu\n☞ Tteokbokki\n☞ Fried chicken\n☞ Pizza\n☞ Ramen\n☞ Sushi",
          note: ["The for loop assigns each element of the menu list to the variable `food` in order, repeating 5 times."] },
        { t: "h", text: "Using for with range — [Source Code 6-5] Lunch Recommendations" },
        { t: "p", text: "Combining a for loop with the range function lets you repeat a set number of times. The program below uses the `choice()` function from the `random` module to pick a random item from a list, recommending a menu 3 times." },
        { t: "code", code: String.raw`import random  # import the module for random selection

# Lunch menu list
menu = ["Kimchi stew", "Bibimbap", "Pork cutlet", "Ramen", "Fried rice",
        "Soft tofu stew", "Spicy pork", "Pork belly", "Tteokbokki", "Cold noodles",
        "Knife-cut noodles", "Pho", "Hamburger", "Sushi", "Pasta"]

print("Top 3 lunch picks for today!")
print()

# Repeat 3 times, recommending a random menu each time
for i in range(1, 4, 1):
    recommendation = random.choice(menu)  # pick one item at random from the menu
    print("Pick", i, "→", recommendation)`,
          note: [
            "`range(1, 4, 1)` produces 1, 2, 3, so the loop repeats 3 times.",
            "`random.choice(menu)` picks one item from the list at random. The result changes every time you run it.",
            "If a list is long, you can break it across several lines after the commas."
          ] }
      ]
    },
    {
      title: "6. Comparing while and for Loops",
      blocks: [
        { t: "p", text: "Writing the same task (the sum of 1 through 10) with both a while loop and a for loop shows how the two loops differ." },
        { t: "h", text: "[Source Code 6-6] Sum of 1 to 10 with a while Loop" },
        { t: "code", code: String.raw`n = 1
sum = 0
while n <= 10:
    sum = sum + n
    n = n + 1
print("Total: ", sum)`, output: "Total:  55",
          note: ["The space after `\"Total: \"` plus the space added by the comma produce two spaces in the output."] },
        { t: "h", text: "[Source Code 6-7] Sum of 1 to 10 with a for Loop" },
        { t: "code", code: String.raw`sum = 0
for n in range(1, 11, 1):
    sum += n
print("The sum of 1 through 10 is %d." % sum)`, output: "The sum of 1 through 10 is 55." },
        { t: "tip", text: "The textbook example uses `sum` as a variable name, but `sum` is also the name of a Python built-in function. In real programs it is safer to use a different name, such as `total`. (See Chapter 8.)" },
        { t: "table", head: ["Aspect", "while loop", "for loop"], rows: [
          ["Repeats", "As long as a condition is true", "Over each value in a fixed range (list, range)"],
          ["Loop variable", "You write the setup (`n = 1`) and update (`n = n + 1`) yourself", "Handled automatically by range"],
          ["Best for", "Repeating based on a condition (e.g., checking a password)", "A clear number of repetitions (e.g., sum of 1 to 10)"]
        ] },
        { t: "tip", text: "A while loop can also repeat a set number of times if you use a counter variable. Still, for repetitions with a fixed count, a for loop is more concise." }
      ]
    }
  ],
  summaryPoints: [
    "A list is created with `[value1, value2, ...]` or `list()`, and holds multiple values in one variable.",
    "Indexes start at 0, and the negative index -1 refers to the last item.",
    "`range(start, stop, step)`: from start up to **just before** stop, counting by step. start defaults to 0 and step defaults to 1.",
    "Use `list(range(...))` to see the numbers a range produces as a list.",
    "`len()` returns the number of items in a list (or string). `range(len(my_list))` lets you go through the indexes in order.",
    "`for variable in iterable:` — repeats by taking values one at a time.",
    "Use a for loop when the number of repetitions is clear, and a while loop when repeating based on a condition."
  ],
  quiz: [
    { source: "교재", q: "Which of the following is **not** a correct way to create a list?", options: ["a = [1, 2, 3]", "a = list([1, 2, 3])", "a = list()", "a = (1, 2, 3)", "a = []"], answer: 3,
      explain: "Using parentheses () creates a tuple. Lists use square brackets []." },
    { source: "교재", q: "Which numbers does `range(2, 10, 3)` produce?", options: ["2, 4, 6, 8", "2, 5, 8", "3, 6, 9", "2, 5, 8, 11", "2, 3, 4, 5, 6, 7, 8, 9"], answer: 1,
      explain: "range(2, 10, 3) starts at 2 and increases by 3 while staying below 10, so it produces 2, 5, 8." },
    { source: "교재", q: "If `fruits = [\"apple\", \"banana\", \"strawberry\", \"grape\"]`, what is `fruits[-2]`?", options: ["\"apple\"", "\"banana\"", "\"strawberry\"", "\"grape\"", "An error occurs"], answer: 2,
      explain: "The negative index -2 refers to the second item from the end, so the answer is \"strawberry\"." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`for i in range(3):
    print(i, end=" ")`, options: ["1 2 3", "0 1 2", "0 1 2 3", "1 2", "3"], answer: 1,
      explain: "range(3) produces 0, 1, 2. When the start value is omitted, it begins at 0." },
    { source: "교재", q: "Which of the following statements about for and while loops is **not** correct?", options: ["A for loop is convenient when the number of repetitions is fixed.", "A while loop repeats as long as its condition is true.", "Using range in a for loop manages the loop variable automatically.", "A while loop cannot repeat a fixed number of times.", "A for loop can repeat by taking the elements of a list one at a time."], answer: 3,
      explain: "A while loop can repeat a fixed number of times by using a counter variable. It is condition-based, but that doesn't mean it can't limit the number of repetitions." },
    { source: "추가", q: "What is the result of `list(range(10, 0, -3))`?", options: ["[10, 7, 4, 1]", "[10, 7, 4, 1, -2]", "[10, 7, 4]", "[]"], answer: 0,
      explain: "It starts at 10 and decreases by 3 until just before reaching 0: 10, 7, 4, 1. The stop value 0 is not included." },
    { source: "추가", q: "If `nums = [5, 10, 15, 20]`, what are `len(nums)` and `nums[1]`, in that order?", options: ["4, 5", "4, 10", "3, 10", "20, 5"], answer: 1,
      explain: "There are 4 items, so len is 4. Indexes start at 0, so nums[1] is the second item, 10." },
    { source: "추가", q: "To repeat from 1 to 100 (including 100), what should go in the blank?\n`for i in ____:`", options: ["range(100)", "range(1, 100)", "range(1, 101)", "range(0, 100, 1)"], answer: 2,
      explain: "The stop value is not included, so to include 100 you must write range(1, 101)." },
    { source: "추가", q: "If `a = [\"x\", \"y\", \"z\"]`, what happens when you run `print(a[3])`?", options: ["z", "x", "None", "An IndexError occurs"], answer: 3,
      explain: "A list with 3 items only has indexes 0, 1, and 2. Accessing the nonexistent index 3 raises an IndexError." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`for i in range(5, 0, -2):
    print(i)`, answer: "5\n3\n1",
      explain: "Starting at 5 and decreasing by 2 until just before 0: 5, 3, 1." },
    { q: "Write the output of the following code.", code: String.raw`print(list(range(3, 15, 4)))`, answer: "[3, 7, 11]",
      explain: "Starting at 3 and increasing by 4: 3, 7, 11. The next value, 15, is the stop value, so it is not included." },
    { q: "Write the output of the following code.", code: String.raw`nums = [4, 8, 2, 6]
print(len(nums), nums[0], nums[-1])`, answer: "4 4 6",
      explain: "There are 4 items, the first item nums[0] is 4, and the last item nums[-1] is 6." },
    { q: "Write the output of the following code.", code: String.raw`total = 0
for x in [10, 20, 30]:
    total += x
    print(total)`, answer: "10\n30\n60",
      explain: "The print is indented inside the for loop, so the running total is printed after each addition." }
  ],
  coding: [
    { id: "c6-1", level: 1, title: "Multiplication Table",
      desc: "Read an integer `n` and print the multiplication table for n, from 1 to 9. Each line has the form `3 x 1 = 3`.",
      inputDesc: "One integer n", outputDesc: "9 lines: n x i = (n*i)  (i from 1 to 9)",
      starter: String.raw`n = int(input("Enter a number: "))
# Use a for loop and range
`,
      tests: [ { stdin: "3", expected: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27" },
               { stdin: "7", expected: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63" } ],
      hint: "Repeat from 1 to 9 with `for i in range(1, 10):` and print `f\"{n} x {i} = {n * i}\"` using an f-string.",
      solution: String.raw`n = int(input("Enter a number: "))
for i in range(1, 10):
    print(f"{n} x {i} = {n * i}")` },
    { id: "c6-2", level: 1, title: "Sum from 1 to n",
      desc: "Read an integer `n` and print the sum of all integers from 1 to n (including n) in the form `Total: 55`. Use a for loop and range.",
      inputDesc: "One positive integer n", outputDesc: "Total: (sum of 1 to n)",
      starter: String.raw`n = int(input())
total = 0
`,
      tests: [ { stdin: "10", expected: "Total: 55" }, { stdin: "100", expected: "Total: 5050" }, { stdin: "1", expected: "Total: 1" } ],
      hint: "To include n, you need `range(1, n + 1)`. Each time through the loop, do `total += i`.",
      solution: String.raw`n = int(input())
total = 0
for i in range(1, n + 1):
    total += i
print(f"Total: {total}")` },
    { id: "c6-3", level: 2, title: "Count and Sum of Multiples of 3",
      desc: "Read an integer `n` and print how many of the integers from 1 to n (including n) are **multiples of 3**, and their sum.",
      inputDesc: "One positive integer n", outputDesc: "Line 1: Multiples of 3 count: (count)\nLine 2: Multiples of 3 sum: (sum)",
      starter: String.raw`n = int(input())
`,
      tests: [ { stdin: "10", expected: "Multiples of 3 count: 3\nMultiples of 3 sum: 18" }, { stdin: "30", expected: "Multiples of 3 count: 10\nMultiples of 3 sum: 165" }, { stdin: "2", expected: "Multiples of 3 count: 0\nMultiples of 3 sum: 0" } ],
      hint: "You can generate only the multiples of 3 with `range(3, n + 1, 3)`, or loop over `range(1, n + 1)` and pick them out with `if i % 3 == 0:`.",
      solution: String.raw`n = int(input())
count = 0
total = 0
for i in range(3, n + 1, 3):
    count += 1
    total += i
print(f"Multiples of 3 count: {count}")
print(f"Multiples of 3 sum: {total}")` },
    { id: "c6-4", level: 3, title: "Average and Highest Score",
      desc: "Read the number of students `n`, then read n scores (integers), one per line, and print the **average** (to two decimal places) and the **highest score**. Even if the average divides evenly, print both decimal places, as in `82.00`.",
      inputDesc: "Line 1: number of students n (at least 1)\nNext n lines: each student's score (integer from 0 to 100)", outputDesc: "Line 1: Average: (shown to two decimal places, e.g., 82.00)\nLine 2: Highest: (the highest score)",
      starter: String.raw`n = int(input())
total = 0
best = 0
`,
      tests: [ { stdin: "3\n89\n70\n80", expected: "Average: 79.67\nHighest: 89" }, { stdin: "5\n60\n95\n72\n88\n95", expected: "Average: 82.00\nHighest: 95" }, { stdin: "1\n0", expected: "Average: 0.00\nHighest: 0" } ],
      hint: "Inside `for i in range(n):`, read a score and add it to total; `if score > best:`, update best. Print the average with `f\"{avg:.2f}\"`.",
      solution: String.raw`n = int(input())
total = 0
best = 0
for i in range(n):
    score = int(input())
    total += score
    if score > best:
        best = score
avg = total / n
print(f"Average: {avg:.2f}")
print(f"Highest: {best}")` },
    { id: "c6-5", level: 2, title: "Numbering a Fruit List",
      desc: "You have the list `fruits = [\"apple\", \"banana\", \"strawberry\", \"grape\", \"watermelon\"]`. Read a number `n` (1 to 5), then\n1) on the first line, print the n-th fruit in the form `Fruit #3: strawberry`, and\n2) then use a for loop to print the whole list, one per line, from `1. apple` to `5. watermelon`. (A period and one space after each number.)",
      inputDesc: "One integer n (1 to 5)", outputDesc: "Line 1: Fruit #n: (fruit name)\nNext 5 lines: number. fruit name (e.g., 1. apple)",
      starter: String.raw`fruits = ["apple", "banana", "strawberry", "grape", "watermelon"]
n = int(input("Number: "))
# Write your code here
`,
      tests: [ { stdin: "3", expected: "Fruit #3: strawberry\n1. apple\n2. banana\n3. strawberry\n4. grape\n5. watermelon" },
               { stdin: "1", expected: "Fruit #1: apple\n1. apple\n2. banana\n3. strawberry\n4. grape\n5. watermelon" },
               { stdin: "5", expected: "Fruit #5: watermelon\n1. apple\n2. banana\n3. strawberry\n4. grape\n5. watermelon" } ],
      hint: "Indexes start at 0, so the n-th fruit is `fruits[n - 1]`. To print the whole list, use `print(f\"{i + 1}. {fruits[i]}\")` inside `for i in range(len(fruits)):`.",
      solution: String.raw`fruits = ["apple", "banana", "strawberry", "grape", "watermelon"]
n = int(input("Number: "))
print(f"Fruit #{n}: {fruits[n - 1]}")
for i in range(len(fruits)):
    print(f"{i + 1}. {fruits[i]}")` }
  ]
});
