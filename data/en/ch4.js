registerChapterEN({
  id: 4,
  title: "Comparison Operators · Logical Operators · Conditionals · The random Module",
  short: "Conditionals",
  summary: "Learn the operators that compare values and combine multiple conditions, and use if / if-else / if-elif-else statements to control the flow of a program. You will also generate random numbers with the random module and build a few simple games.",
  objectives: [
    "Understand the comparison (relational) operators and use them correctly.",
    "Build compound conditions using the logical operators and, or, and not.",
    "Understand the structure of if, if-else, and if-elif-else statements and write programs with them.",
    "Generate random numbers with the random module and use them in a program.",
    "Write practice programs that combine conditionals with the random module."
  ],
  keywords: ["comparison operators", "==", "!=", "True/False", "bool", "and", "or", "not", "if", "else", "elif", "indentation", "colon (:)", "random", "randint()", "choice()", "time", "list"],
  sections: [
    {
      title: "1. Comparison (Relational) Operators",
      blocks: [
        { t: "p", text: "We use **comparison operators** to check which of two values is larger, or whether they are equal. The result of a comparison is either true (`True`) or false (`False`), and these values belong to the **Boolean (bool)** type. Comparison operators are the key ingredient for writing the conditions used in conditional statements." },
        { t: "table", head: ["Operator", "Usage", "Meaning"], rows: [
          ["==", "x == y", "Is x equal to y?"],
          ["!=", "x != y", "Is x not equal to y?"],
          [">", "x > y", "Is x greater than y?"],
          [">=", "x >= y", "Is x greater than or equal to y?"],
          ["<", "x < y", "Is x less than y?"],
          ["<=", "x <= y", "Is x less than or equal to y?"]
        ] },
        { t: "p", text: "Let's assign 10 to x and 20 to y and try some comparisons. Each result is either `True` or `False`." },
        { t: "code", code: String.raw`x = 10
y = 20
print(x == y)
x = y
print(x == y)
x = 100
y = 200
print(x != y)
print(x >= y)`, output: "False\nTrue\nTrue\nFalse",
          note: ["`x = y` **assigns** the value of y (20) to x. After that, `x == y` is True.", "100 and 200 are different, so `x != y` is True; 100 is not greater than or equal to 200, so `x >= y` is False."] },
        { t: "warn", text: "Be careful not to confuse the assignment operator `=` with the comparison operator `==`. `x = y` stores the value of y in x, while `x == y` **compares** x and y to see whether they are equal." },
        { t: "code", code: String.raw`print(type(3 > 2))`, output: "<class 'bool'>",
          note: ["True and False, the results of a comparison, are data of the Boolean (bool) type."] }
      ]
    },
    {
      title: "2. Logical Operators",
      blocks: [
        { t: "p", text: "**Logical operators** combine several conditions into a single result. Python provides three of them — `and`, `or`, and `not` — which let you express complex conditions concisely." },
        { t: "table", head: ["Operator", "Usage", "Meaning"], rows: [
          ["and", "cond1 and cond2", "True only if **both** cond1 and cond2 are true."],
          ["or", "cond1 or cond2", "True if **at least one** of cond1 and cond2 is true."],
          ["not", "not cond", "Turns True into False and False into True."]
        ] },
        { t: "code", code: String.raw`iq = 120
age = 21
print(age >= 20 and iq > 130)
print(age >= 20 or iq > 130)
print(not (age == 20))`, output: "False\nTrue\nTrue",
          note: ["and: `age>=20` is true but `iq>130` is false, so the whole expression is False.", "or: only one of them needs to be true, so the result is True.", "not: `age == 20` is false, so flipping it gives True."] },
        { t: "tip", text: "It helps to read `and` as \"both,\" `or` as \"at least one,\" and `not` as \"the opposite.\"" }
      ]
    },
    {
      title: "3. The if Statement",
      blocks: [
        { t: "p", text: "A **conditional statement** lets a program run different commands depending on a condition. Python offers three forms of conditional statements." },
        { t: "table", head: ["Statement", "Description"], rows: [
          ["if", "Defines commands to run when a condition is met"],
          ["if ... else ...", "Defines different commands for when the condition is met and when it is not"],
          ["if ... elif ... else", "Defines different commands for several different conditions"]
        ] },
        { t: "h", text: "Basic syntax" },
        { t: "p", text: "The `if` statement is the most basic conditional: it runs its commands only when the condition is true (True). If the condition is false (False), those commands are skipped and the program moves on to the next line." },
        { t: "code", code: String.raw`if condition :
    statement1`, noCheck: true },
        { t: "list", items: [
          "You must put a **colon (`:`)** after the condition.",
          "You may wrap the condition in parentheses, e.g. `if (rain >= 60):`",
          "The statements to run must be **indented** (a Tab or 4 spaces)."
        ] },
        { t: "h", text: "[4-1.py] Deciding based on the weather — bring an umbrella if the chance of rain is 60% or more" },
        { t: "code", code: String.raw`rain = int(input("Chance of rain today (%)? "))

if rain >= 60 :
    print("Take an umbrella with you.")

print("Have a happy day!")`, stdin: "70",
          note: ["Line 1: reads the chance of rain, converts it to an integer, and stores it in rain.", "Lines 3–4: if rain is 60 or more (True), the indented line 4 runs.", "Line 6: this line is outside the if block (no indentation), so it **always** runs, whatever the condition.", "Try running it with 30 as input: the umbrella message disappears and only the last line is printed."] }
      ]
    },
    {
      title: "4. The if ~ else Statement",
      blocks: [
        { t: "p", text: "An `if ~ else` statement runs one set of commands when the condition is true and a different set when it is false. In other words, it handles both cases." },
        { t: "code", code: String.raw`if condition :
    statement-true1
    statement-true2
else :
    statement-false1
    statement-false2`, noCheck: true },
        { t: "p", text: "`else` must also be followed by a colon (`:`), and the statements under it are indented. When you include several statements, indenting them **to the same level** makes them part of the same block." },
        { t: "h", text: "[4-2.py] Recommending clothes based on the temperature" },
        { t: "code", code: String.raw`temp = int(input("What is the current temperature (°C)? "))

if temp >= 20 :
    print("Wear short sleeves.")
else :
    print("Wear long sleeves.")`, stdin: "23",
          note: ["Lines 3–4: if temp is 20 or higher, print the short-sleeves message.", "Lines 5–6: if temp is below 20, print the long-sleeves message."] },
        { t: "h", text: "[4-3.py] Checking scholarship eligibility" },
        { t: "code", code: String.raw`score = int(input("Enter your score=>"))

if score >= 90:
    print("You are eligible for a scholarship.")
    print("Congratulations!")

else:
    print("You are not eligible for a scholarship.")
    print("Try again next semester~")

print('-'*30)
print("Good work today")`, stdin: "80",
          note: ["Lines 3–5: if the score is 90 or higher, print the eligibility and congratulation messages.", "Lines 7–9: if it is below 90, say the student is not eligible and print an encouraging message.", "Lines 11–12: these are outside the if-else block, so they always run. `'-'*30` is the string '-' repeated 30 times."] }
      ]
    },
    {
      title: "5. The if ~ elif ~ else Statement",
      blocks: [
        { t: "p", text: "An `if ~ elif ~ else` statement checks several conditions **in order, from top to bottom**, and runs only the statements of the first condition that is true. `elif` is short for *else if*: it checks the next condition only when the previous ones were false. If none of the conditions are true, the `else` block runs." },
        { t: "code", code: String.raw`if condition1 :
    statement1
elif condition2 :
    statement2
elif condition3 :
    statement3
...
else :
    statementN`, noCheck: true },
        { t: "h", text: "Assigning grades — using nested if ~ else" },
        { t: "p", text: "To sort scores into several ranges, you can nest `if~else` statements (put an if inside another if)." },
        { t: "code", code: String.raw`score = int(input("Enter your test score: "))
if score>=90 :
    print("You did really well on the test. Congratulations.")
else :
    if score>=80 :
        print("You did fairly well on the test. Nice work.")
    else :
        if score>=70 :
            print("The test didn't go so well. Do better next time.")
        else :
            print("That test was a total disaster.")`, stdin: "75" },
        { t: "p", text: "As you can see, nesting makes the indentation deeper and the code harder to read. Using `elif` lets you write the same logic much more concisely." },
        { t: "h", text: "[4-4.py] Assigning grades — using elif" },
        { t: "code", code: String.raw`score = int(input("Enter test score :"))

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
          note: ["90 or above → A, 80 to below 90 → B, 70 to below 80 → C, 60 to below 70 → D", "If none of the conditions above are met (below 60), it prints F.", "Once an earlier condition is true, the elifs below it are not checked, so writing just `elif score >= 80` already means \"80 or more but less than 90.\""] },
        { t: "tip", text: "The textbook's [4-4-1.py] is a version that puts this grading code inside a `while True:` loop so you can enter scores repeatedly. Loops are covered in detail in a later chapter." }
      ]
    },
    {
      title: "6. The random Module",
      blocks: [
        { t: "p", text: "The **random module** is built into Python and is used to generate random numbers. To use it, write `import random` at the top of your program." },
        { t: "h", text: "randint(a, b)" },
        { t: "p", text: "`random.randint(a, b)` picks a random integer between a and b, **including a and b themselves**. Picking a number from 1 to 6 is just like rolling a die." },
        { t: "code", code: String.raw`import random
print(random.randint(1, 6))
print(random.randint(1, 6))`,
          note: ["Each run produces a random number from 1 to 6. Try running it several times."] },
        { t: "h", text: "choice(sequence)" },
        { t: "p", text: "`random.choice()` **picks one value at random** from a list, tuple, string, range, or similar object." },
        { t: "code", code: String.raw`import random
print(random.choice(['TV','smartphone','no prize','gift card']))` },
        { t: "h", text: "The time module (for reference)" },
        { t: "p", text: "The **time module** is a built-in module for working with time. `time.time()` returns the number of **seconds** that have passed since 00:00:00 on January 1, 1970 (UTC, Coordinated Universal Time). By taking the difference between a start time and an end time, you can measure how long a program takes to run. `time.sleep(seconds)` pauses the program for the given amount of time." },
        { t: "code", code: String.raw`import time
start = time.time()
time.sleep(0.5)
end = time.time()
print(f"Elapsed time: {end - start:.2f} seconds")` },
        { t: "h", text: "Lists (for reference)" },
        { t: "p", text: "A **list** is a data type that stores several values in a single variable. It is written inside square brackets (`[ ]`) with the elements separated by commas (`,`). A list can hold many types of values: numbers, strings, even other lists." },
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
      title: "7. Practice Examples",
      blocks: [
        { t: "h", text: "[4-5.py] Number guessing game" },
        { t: "p", text: "In this game, the program picks a random number from 1 to 10 and the user tries to guess it. After each guess, the program says whether the guess is too high, too low, or correct, and it keeps going until the user gets it right, then reports how many tries it took." },
        { t: "code", code: String.raw`import random
import time

# Explain the game and ask the user for their name
print("Welcome to the number guessing game!")
name = input("Please enter your name=> ")

# Get ready before the game starts
print(f"{name}, please wait a moment before the game starts.")
time.sleep(1) # wait for 1 second

print("The game is about to begin. Guess a number from 1 to 10!")
time.sleep(1)

# Generate a random number
secret_number = random.randint(1, 10)
n = 0

while True:
    guess = input("Enter a number: ")
    n += 1

    guess = int(guess)

    # Guessing logic
    if guess < secret_number:
        print("Too low. Try again!")
    elif guess > secret_number:
        print("Too high. Try again!")
    else:
        print(f"Congratulations, {name}! You guessed the number. Tries: {n}")
        break # leave the while loop once the answer is correct

# Message after the game ends
print("The game is over. To play again, restart the program!")`, noCheck: true,
          note: ["Lines 1–2: import the random and time modules.", "`random.randint(1, 10)` creates the secret number between 1 and 10.", "The `while True:` loop keeps asking for input, and if~elif~else compares each guess.", "When the guess is correct, `break` exits the loop. (Loops are covered in detail in the next chapter.)", "Sample run: Alex → enter 5, 'Too high' → enter 3, 'Congratulations, Alex! ... Tries: 2'"] },
        { t: "h", text: "[typing_game.py] Typing game" },
        { t: "p", text: "A simple typing game that uses an if statement, the random module, and the time module. It shows a random word from a word list; if you type it exactly, you move on to the next one. When you have finished all 3 words, it tells you how long you took." },
        { t: "code", code: String.raw`# A simple typing game using if statements, the random module, and the time module

import random
import time

#word list
word = ["coding", "python", "university", "keyboard", "computer", "AI"]

n=1 #question number

name = input("Enter your name=>")

print("Press Enter when you're ready for the typing game~")
input() #wait until the user presses Enter

start = time.time() #record the start time

q = random.choice(word) # pick a random word from the list

while n <= 3: # repeat for 3 questions
    print("*Question=>",n) # show the word to type
    print("Word=>",q)
    answer = input() # get the user's input

    if q == answer: # when the input matches the word
        print("Correct~")
        n = n+1
        q = random.choice(word) #show a new word

    else:
        print("Typo! Try again~")

end = time.time() #record the end time
es = end - start #calculate the actual time taken

print(f"{name}'s typing time: {es:.2f} seconds")`, noCheck: true,
          note: ["Line 7: defines the words to be shown as a list.", "Line 16: records the game's start time with `time.time()`.", "Line 18: `random.choice()` picks one word from the list at random.", "If `q == answer`, it counts as correct and moves to the next question; otherwise it prints a typo message.", "At the end: subtract the start time from the end time to get the time taken, and print it to two decimal places with `:.2f`."] },
        { t: "warn", text: "Both games above use random values and repeated input, so we recommend running them yourself in Python on your own computer (IDLE, etc.)." }
      ]
    }
  ],
  summaryPoints: [
    "The comparison operators `==`, `!=`, `>`, `>=`, `<`, `<=` produce `True` or `False` (type bool).",
    "`=` assigns, `==` checks equality. Don't mix them up!",
    "`and` is True when all conditions are true, `or` when at least one is true. `not` flips True/False.",
    "Put a colon (`:`) after the condition and indent the statements to run! When the indentation ends, so does the block.",
    "`if` (one case) → `if~else` (two cases) → `if~elif~else` (many cases). elif conditions are checked in order from top to bottom.",
    "After `import random`, `random.randint(a, b)` gives an integer from a to b inclusive, and `random.choice(list)` gives one random element.",
    "With `time.time()`, you can measure elapsed time by subtracting the start time from the end time."
  ],
  quiz: [
    { source: "교재", q: "Which of the following is **not** a Python comparison operator?", options: ["==", "!=", ">=", "="], answer: 3,
      explain: "`=` is the assignment operator. The comparison operators are ==, !=, >, >=, <, <=." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`x = 10
y = 20
print(x == y)`, options: ["True", "False", "10", "20", "An error occurs"], answer: 1,
      explain: "x is 10 and y is 20, so x == y is false (False)." },
    { source: "교재", q: "When is the result of the logical operator `and` True?", options: ["When just one of the conditions is true", "When all of the conditions are true", "When all of the conditions are false", "When there is only one condition", "Even when there are no conditions"], answer: 1,
      explain: "The and operator returns True only when all of the conditions are true." },
    { source: "교재", q: "Which symbol is required in an if statement?", options: ["Semicolon (;)", "Colon (:)", "Period (.)", "Comma (,)", "Question mark (?)"], answer: 1,
      explain: "An if condition must always be followed by a colon (:)." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`temp = 25
if temp >= 20:
    print("A")
else:
    print("B")`, options: ["A", "B", "AB", "25", "An error occurs"], answer: 0,
      explain: "temp is 25, which is at least 20, so the condition is true and A is printed." },
    { source: "교재", q: "Which statement about the `elif` keyword is correct?", options: ["It is short for else if", "It must always be used together with else", "It can only appear at the end of a conditional", "Only one can be used per if statement", "It does not need indentation"], answer: 0,
      explain: "elif is short for else if; it checks the next condition when the previous one was false." },
    { source: "교재", q: "What range of values can `randint(1, 6)` from the random module return?", options: ["From 1 to 5 inclusive", "From 1 to 6 inclusive", "From 0 to 6 inclusive", "From 1 up to (but not including) 6", "From 0 to 5 inclusive"], answer: 1,
      explain: "randint(a, b) returns an integer from a to b inclusive, so 1 through 6." },
    { source: "교재", q: "What is the result of `not True`?", options: ["True", "False", "None", "0", "An error occurs"], answer: 1,
      explain: "The not operator turns True into False and False into True." },
    { source: "교재", q: "What does the following code print?", code: String.raw`score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`, options: ["A", "B", "C", "AB", "BC"], answer: 1,
      explain: "score is 85: it is not 90 or above, but it is 80 or above, so B is printed." },
    { source: "교재", q: "What does `random.choice(['apple','banana','grape'])` do?", options: ["Returns the first element of the list", "Returns the last element of the list", "Picks one element of the list at random", "Prints every element of the list", "Sorts the list"], answer: 2,
      explain: "choice() picks one element at random from a sequence and returns it." },
    { source: "추가", q: "If `a = 7`, which of the following is **True**?", options: ["a > 7", "a != 7", "a >= 5 and a < 7", "a < 0 or a % 2 == 1"], answer: 3,
      explain: "`a < 0` is false, but `a % 2 == 1` (7 is odd) is true, so the whole or expression is True. In option 3, `a < 7` is false, so it is False." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`x = 5
if x > 3:
    print("one")
print("two")`, options: ["one", "two", "one and two, on two separate lines", "Nothing is printed"], answer: 2,
      explain: "x > 3 is true, so \"one\" is printed. `print(\"two\")` is not indented, so it is outside the if block and always runs." },
    { source: "추가", q: "What does the following code print when score is 95?", code: String.raw`score = 95
if score >= 60:
    print("D")
elif score >= 90:
    print("A")
else:
    print("F")`, options: ["A", "D", "Both D and A", "F"], answer: 1,
      explain: "if~elif checks from the top and runs **only the first block whose condition is true**. 95 >= 60 is true first, so D is printed. That is why you should order the checks starting from the highest threshold." },
    { source: "추가", q: "Which of the following causes an error (SyntaxError)?", options: ["if x == 1:", "if (x == 1):", "if x = 1:", "if x != 1:"], answer: 2,
      explain: "A condition must use the comparison operator `==`. `=` is assignment, which cannot appear as a condition, so it is a syntax error." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`a = 3
b = 8
print(a < b, a == b, a != b)`, answer: "True False True",
      explain: "3 < 8 is true, 3 == 8 is false, and 3 != 8 is true. When you print values separated by commas, a space is placed between them." },
    { q: "Write the output of the following code.", code: String.raw`age = 17
print(age >= 20 or age < 18)
print(not (age > 10 and age < 15))`, answer: "True\nTrue",
      explain: "`age < 18` is true, so the or expression is True. In `age > 10 and age < 15`, 17 < 15 is false, so it is False, and not flips it to True." },
    { q: "Write the output of the following code.", code: String.raw`n = 14
if n % 2 == 0:
    print("even")
else:
    print("odd")
print("done")`, answer: "even\ndone",
      explain: "14 divided by 2 leaves a remainder of 0, so \"even\" is printed. The last print is outside the if~else, so it always runs." },
    { q: "Write the output of the following code.", code: String.raw`score = 72
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"A score of {score} is a {grade}")`, answer: "A score of 72 is a C",
      explain: "72 is not 90 or above, nor 80 or above, but it is 70 or above, so \"C\" is stored in grade." }
  ],
  coding: [
    { id: "c4-1", level: 1, title: "Even or Odd",
      desc: "Read one integer. Print `It is even.` if it is even, or `It is odd.` if it is odd.",
      inputDesc: "One integer", outputDesc: "It is even. or It is odd.",
      starter: String.raw`n = int(input("Enter an integer: "))
# Write your code here
`,
      tests: [ { stdin: "10", expected: "It is even." }, { stdin: "7", expected: "It is odd." }, { stdin: "0", expected: "It is even." } ],
      hint: "A number is even if its remainder when divided by 2 (`n % 2`) is 0. Use if~else.",
      solution: String.raw`n = int(input("Enter an integer: "))
if n % 2 == 0:
    print("It is even.")
else:
    print("It is odd.")` },
    { id: "c4-2", level: 1, title: "Can You Ride?",
      desc: "Read a height (cm, integer) and an age (integer), in that order. If the height is **140 or more and** the age is **10 or more**, print `You can ride`; otherwise print `You cannot ride`.",
      inputDesc: "Line 1: height (integer)\nLine 2: age (integer)", outputDesc: "You can ride or You cannot ride",
      starter: String.raw`height = int(input("Height: "))
age = int(input("Age: "))
`,
      tests: [ { stdin: "150\n12", expected: "You can ride" }, { stdin: "135\n12", expected: "You cannot ride" }, { stdin: "140\n9", expected: "You cannot ride" }, { stdin: "140\n10", expected: "You can ride" }, { stdin: "160\n10", expected: "You can ride" } ],
      hint: "Both conditions must be met, so use `and`. \"Or more\" means `>=`.",
      solution: String.raw`height = int(input("Height: "))
age = int(input("Age: "))
if height >= 140 and age >= 10:
    print("You can ride")
else:
    print("You cannot ride")` },
    { id: "c4-3", level: 2, title: "Grade Calculator",
      desc: "Read a score (integer) and determine the grade: 90 or above `A`, 80 or above `B`, 70 or above `C`, 60 or above `D`, otherwise `F`. Print it in the format `Score 85: B`.",
      inputDesc: "One score (integer)", outputDesc: "Score (score): (grade)",
      starter: String.raw`score = int(input("Score: "))
`,
      tests: [ { stdin: "95", expected: "Score 95: A" }, { stdin: "90", expected: "Score 90: A" }, { stdin: "85", expected: "Score 85: B" }, { stdin: "80", expected: "Score 80: B" }, { stdin: "70", expected: "Score 70: C" }, { stdin: "60", expected: "Score 60: D" }, { stdin: "42", expected: "Score 42: F" } ],
      hint: "Use if~elif~else to check from the highest threshold (90) downward, store the grade in a variable, and print it with an f-string.",
      solution: String.raw`score = int(input("Score: "))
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
print(f"Score {score}: {grade}")` },
    { id: "c4-4", level: 2, title: "Movie Ticket Price",
      desc: "Read an age (integer) and a number of people (integer), in that order. Determine the price per person and print the total. Price per person: `5000` won if the age is **under 8 or 65 and over**, `8000` won if it is **8 or more but under 20**, and `12000` won otherwise. The output format is `Total price: 24000 won`.",
      inputDesc: "Line 1: age (integer)\nLine 2: number of people (integer)", outputDesc: "Total price: (price per person × people) won",
      starter: String.raw`age = int(input("Age: "))
count = int(input("People: "))
`,
      tests: [ { stdin: "5\n2", expected: "Total price: 10000 won" }, { stdin: "70\n1", expected: "Total price: 5000 won" }, { stdin: "15\n3", expected: "Total price: 24000 won" }, { stdin: "30\n2", expected: "Total price: 24000 won" }, { stdin: "8\n1", expected: "Total price: 8000 won" }, { stdin: "65\n2", expected: "Total price: 10000 won" }, { stdin: "20\n1", expected: "Total price: 12000 won" } ],
      hint: "The first condition can be written `age < 8 or age >= 65`, and the second `elif age < 20`. Store the price in a variable and multiply it by the number of people.",
      solution: String.raw`age = int(input("Age: "))
count = int(input("People: "))
if age < 8 or age >= 65:
    price = 5000
elif age < 20:
    price = 8000
else:
    price = 12000
print(f"Total price: {price * count} won")` },
    { id: "c4-5", level: 2, title: "Login Check",
      desc: "Read a user ID and a password, in that order. If the ID is not `python`, print `Unknown ID`; if the ID is correct but the password is not `1234`, print `Wrong password`; if both are correct, print `Login successful`.",
      inputDesc: "Line 1: user ID\nLine 2: password", outputDesc: "One of: Unknown ID / Wrong password / Login successful",
      starter: String.raw`user_id = input("ID: ")
pw = input("Password: ")
# Write your code here
`,
      tests: [ { stdin: "python\n1234", expected: "Login successful" }, { stdin: "python\n0000", expected: "Wrong password" }, { stdin: "java\n1234", expected: "Unknown ID" } ],
      hint: "input() returns a string, so compare the password with the string `\"1234\"` using `==`. Check the ID first, and only when it is correct, check the password inside it (a nested if). Use `!=` to test for \"not equal.\"",
      solution: String.raw`user_id = input("ID: ")
pw = input("Password: ")
if user_id != "python":
    print("Unknown ID")
else:
    if pw == "1234":
        print("Login successful")
    else:
        print("Wrong password")` }
  ]
});
