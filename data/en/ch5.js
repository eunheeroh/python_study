registerChapterEN({
  id: 5,
  title: "while / break / continue",
  short: "while Loops",
  summary: "Learn the while statement, which repeats a task as long as a condition is true, and break and continue, which change the flow of a loop. Then use them to build addition and subtraction quiz programs.",
  objectives: [
    "Understand the basic structure and behavior of the while statement and use it in programs.",
    "Explain what break and continue do and apply them in programs."
  ],
  keywords: ["loop", "while", "condition", "indentation", "infinite loop", "while True", "break", "continue", "end=' '", "random.randint()"],
  sections: [
    {
      title: "1. The while Statement for Repetition",
      blocks: [
        { t: "p", text: "In programming, when you need to do the same task many times, you use a **loop**. Python's two main loops are the `while` statement and the `for` statement; in this chapter we learn `while`." },
        { t: "p", text: "A `while` statement repeats its statements **as long as the condition is true (True)**. When the condition becomes false (False), the loop stops and execution moves on to the code after the while statement." },
        { t: "h", text: "Basic structure of a while statement" },
        { t: "code", code: String.raw`while condition:
    statement 1 to repeat while true
    statement 2 to repeat while true
    ...`, noCheck: true },
        { t: "list", items: [
          "The statements to repeat must be written with **indentation**.",
          "Code that is not indented is not part of the while loop.",
          "Flow of execution: check the condition → if true, run the indented statements → check the condition again → … → once it is false, end the loop and run the code after the while statement"
        ] },
        { t: "h", text: "[Source 5-1] Printing 1 through 4" },
        { t: "code", code: String.raw`i = 1
while i < 5:
    print(i)
    i += 1

print("Done")`, output: "1\n2\n3\n4\nDone",
          note: [
            "Line 1: initialize i, the variable that controls the number of repetitions, to 1.",
            "Line 2: repeat while i is less than 5. When i reaches 5, the loop stops.",
            "Line 4: increase i by 1. Without this line, i would stay 1 forever and the loop would never end.",
            "Line 6: it is not indented, so it is outside the while loop. It runs once after the loop finishes."
          ] },
        { t: "warn", text: "If you never change the loop variable inside a while loop, the condition stays true forever and you get an **infinite loop**. Always make sure the code inside the loop can change the result of the condition." },
        { t: "tip", text: "`i += 1` is shorthand for `i = i + 1`. Likewise, `i -= 1` means `i = i - 1`." }
      ]
    },
    {
      title: "2. The break Statement",
      blocks: [
        { t: "p", text: "The `break` statement is used inside a loop, and the moment it runs, it **ends the loop immediately, regardless of the condition**. It is typically used to stop a loop once some particular condition is met." },
        { t: "p", text: "It forcibly stops the loop even if the while condition is still true; once break runs, execution jumps to the code right after the while statement." },
        { t: "h", text: "[Source 5-2] Stopping the loop at 7" },
        { t: "code", code: String.raw`i = 1
while i < 20:
    print(i)
    if i == 7:
        break
    i += 1`, output: "1\n2\n3\n4\n5\n6\n7",
          note: [
            "Line 2: judging by the condition alone, it should print 1 through 19.",
            "Lines 4–5: when i becomes 7, break runs and the program exits the while loop immediately. So only 1–7 are printed.",
            "Line 6: in the round where break runs, this line is never reached."
          ] },
        { t: "tip", text: "`break` ends only **the single innermost loop** that contains it. Keep this in mind when you have a loop inside another loop (nested loops)." }
      ]
    },
    {
      title: "3. The continue Statement",
      blocks: [
        { t: "p", text: "The `continue` statement is used inside a loop. The moment it runs, it **skips the rest of the code below it** and goes back to checking the while condition." },
        { t: "p", text: "Unlike break, it does not end the loop — it **skips only the current round**. Use it when you want to skip part of the code under certain conditions while still continuing the loop." },
        { t: "h", text: "[Source 5-3] Printing ★ in place of multiples of 3" },
        { t: "code", code: String.raw`i = 0
while i < 21:
    i += 1
    if i % 3 == 0:
        print("★", end=' ')
        continue
    print(i, end=' ')`, output: "1 2 ★ 4 5 ★ 7 8 ★ 10 11 ★ 13 14 ★ 16 17 ★ 19 20 ★",
          note: [
            "Lines 4–6: if i is a multiple of 3, print ★ and run continue. Line 7 is then skipped and execution returns to the condition check on line 2.",
            "Line 7: runs only when i is not a multiple of 3."
          ] },
        { t: "tip", text: "`print(..., end=' ')` puts a space instead of a newline at the end of the output, so the next output **continues on the same line**." }
      ]
    },
    {
      title: "4. Comparing break and continue",
      blocks: [
        { t: "p", text: "break and continue are both keywords that control the flow of a loop, but they behave differently." },
        { t: "table", head: ["", "break", "continue"], rows: [
          ["What it does", "Ends the loop immediately.", "Skips the current round of the loop."],
          ["Does the loop go on?", "No, the loop itself ends.", "Yes, the loop keeps going."],
          ["Where execution goes", "To the code after the while statement.", "Back to the while condition check."],
          ["Example use", "Stop once a certain value is found", "Skip certain values and process the rest"]
        ] }
      ]
    },
    {
      title: "5. Practice: An Addition Quiz Program",
      blocks: [
        { t: "p", text: "By combining while and if statements, you can build simple games and quiz programs. Let's make a program that asks you to add two random numbers between 1 and 10." },
        { t: "h", text: "Program requirements" },
        { t: "list", items: [
          "Provide random numbers from 1 to 10.",
          "If the answer is correct, print \"Correct\" and add 10 points.",
          "If the answer is wrong, print \"Wrong\" and show the remaining chances.",
          "The game ends when all 3 chances are used up.",
          "After the game ends, print the player's name and score."
        ] },
        { t: "h", text: "[Source 5-5] Addition quiz game" },
        { t: "code", code: String.raw`import random
cnt = 3          # initial number of chances
score = 0
print("Press Enter to start the quiz")
input()
name = input("Enter your name=>")
while True:
    x = random.randint(1, 10)
    y = random.randint(1, 10)

    print(f"{x} + {y} = ", end="")

    answer = int(input())   # get the user's answer

    if answer == x + y:
        print("Correct")
        score = score + 10
    else:
        print("Wrong, chances left %d" % (cnt - 1))
        cnt = cnt - 1
        if cnt == 0:
            break
print(name, "- your score is =>", score)`, stdin: "\nAlex\n7\n12\n1\n1\n1",
          note: [
            "Line 1: import the random module so we can generate random numbers.",
            "Lines 2–3: initialize the chances (cnt) to 3 and the score to 0.",
            "`while True` has a condition that is always true, so it creates an infinite loop. It ends **only when it reaches break**.",
            "`random.randint(1, 10)` produces a random integer from 1 to 10 inclusive.",
            "On a wrong answer, one chance is used up; when the chances reach 0, break ends the loop.",
            "Last line: after the game ends, print the name and final score."
          ] },
        { t: "tip", text: "The problems are random, so the result is different every time you run it. In the input box, enter the lines in order: an empty first line (for Enter), your name, then your answers." }
      ]
    },
    {
      title: "6. Practice: A Subtraction Quiz Program",
      blocks: [
        { t: "p", text: "Let's adapt the addition program into a subtraction quiz. To avoid negative answers, we must **always subtract the smaller number from the larger one**, so we need to compare the two numbers and swap them if necessary." },
        { t: "h", text: "[Source 5-6] Subtraction quiz game" },
        { t: "code", code: String.raw`import random

# Initial settings
chance = 3    # chances
score = 0     # score

print("Press Enter when you're ready to solve subtraction problems.")
input()
name = input("Enter your name: ")

while chance > 0:
    a = random.randint(1, 10)
    b = random.randint(1, 10)

    # Since this is subtraction, make sure a is greater than or equal to b
    if a < b:
        a, b = b, a

    print(f"{a} - {b} = ", end="")

    user_answer = int(input())   # get the user's answer

    if user_answer == a - b:
        print("Correct!")
        score += 10              # increase the score
    else:
        chance -= 1              # decrease the remaining chances
        print(f"Wrong. Chances left: {chance}")

# Print the score after the game ends
print(f"{name}, your final score is {score} points.")`, stdin: "\nAlex\n4\n0\n10\n10\n10",
          note: [
            "`while chance > 0` repeats as long as there are chances left. Unlike the addition program's `while True` + break, this loop **ends naturally through its condition**.",
            "`a, b = b, a` is a simple way to swap the values of two variables."
          ] }
      ]
    },
    {
      title: "7. For Reference: Visualization Tools and Using AI",
      blocks: [
        { t: "h", text: "Python Tutor" },
        { t: "p", text: "**Python Tutor** (https://pythontutor.com) is a web tool that visualizes how code runs, step by step. You can see changes in variables, the order of execution, and the state of memory at a glance, which makes it extremely useful for understanding how loops work." },
        { t: "list", items: [
          "Enter your code and click the **Visualize Execution** button.",
          "Use the **Next / Prev** buttons to follow the execution one line at a time.",
          "Watch the while condition checks, the changing variable values, and how break/continue behave."
        ] },
        { t: "h", text: "Using AI tools" },
        { t: "p", text: "Your university may provide access to various AI models (for example, Soongsil University's AI site, ssu.factchat.bot). As a practice exercise, you can give the code from this chapter to an AI and have it converted into a GUI (graphical user interface) version." },
        { t: "list", items: [
          "Choose an AI model (e.g., Claude Sonnet).",
          "In the prompt box, write \"Convert the code below to a GUI using Tkinter\" and paste your code.",
          "Download the file the AI generates and run it in VS Code."
        ] }
      ]
    }
  ],
  summaryPoints: [
    "`while condition:` — repeats the indented statements as long as the condition is true.",
    "If you never change the loop variable, the condition stays true and you get an **infinite loop**.",
    "`break` — ends the loop immediately, regardless of the condition, and moves to the code after the while statement.",
    "`continue` — skips the code below it and returns to the condition check for the next round.",
    "`while True:` is an infinite loop, so you must always provide a condition that exits it with break.",
    "`print(..., end=' ')` lets you keep printing on the same line without a line break."
  ],
  quiz: [
    { source: "교재", q: "Which of the following statements about while is correct?", options: [
        "A while loop repeats while its condition is false.",
        "The code repeated by a while loop is written without indentation.",
        "A while loop repeats its statements as long as the condition is true.",
        "A while loop must always be used together with a for loop.",
        "Comparison operators cannot be used in a while condition."], answer: 2,
      explain: "A while loop repeats its indented statements as long as the condition is true (True). When the condition becomes false, the loop stops and moves on to the next code. The repeated code must be indented." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`i = 1
while i <= 3:
    print(i, end=' ')
    i += 1`, options: ["1 2 3 4", "1 2 3", "0 1 2 3", "1 2", "Infinite loop"], answer: 1,
      explain: "i starts at 1 and increases by 1. Because of the condition i <= 3, it prints when i is 1, 2, and 3; when i becomes 4 the condition is false and the loop ends. So the output is 1 2 3." },
    { source: "교재", q: "Which statement about break is **incorrect**?", options: [
        "break is used inside a loop.",
        "When break runs, the while loop ends immediately.",
        "break stops the loop even if the while condition is true.",
        "break skips only the current round and continues with the next one.",
        "When break runs, execution moves to the code after the while statement."], answer: 3,
      explain: "Option 4 describes continue. break does not skip the current round; it ends the entire loop immediately." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`i = 0
while i < 5:
    i += 1
    if i == 3:
        continue
    print(i, end=' ')`, options: ["1 2 3 4 5", "1 2 4 5", "1 2", "0 1 2 4 5", "1 2 3"], answer: 1,
      explain: "i takes the values 1, 2, 3, 4, 5 in turn. When i is 3, continue runs and print(i) is skipped. So everything except 3 is printed: 1 2 4 5." },
    { source: "교재", q: "If the output of the following code is 10, 8, 6 (one per line), what goes in the blank on line 6?", code: String.raw`i = 10
while i > 0:
    print(i)
    i -= 2
    if i == 4:
        ________`, options: ["continue", "pass", "break", "return", "exit"], answer: 2,
      explain: "i starts at 10 and decreases by 2: 10 → 8 → 6 → 4. When i becomes 4, running break ends the loop. So only 10, 8, and 6 are printed, and 4 is not." },
    { source: "추가", q: "What happens when you run the following code?", code: String.raw`i = 1
while i < 5:
    print(i)
print("Done")`, options: ["1 2 3 4 are printed, then Done.", "1 is printed endlessly (infinite loop).", "Nothing is printed.", "Only Done is printed."], answer: 1,
      explain: "i is never increased inside the loop, so i < 5 stays true. The program falls into an infinite loop, printing 1 forever." },
    { source: "추가", q: "Which statement about a loop that starts with `while True:` is correct?", options: [
        "It runs only once and ends.", "Its condition is always true, so it ends only when it reaches break.", "It causes a syntax error.", "The loop ends when it reaches continue."], answer: 1,
      explain: "`while True` is an infinite loop whose condition is always true. To end it, a break must run inside it. continue just moves on to the next round; it does not end the loop." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`a = 3
b = 8
if a < b:
    a, b = b, a
print(a, b)`, options: ["3 8", "8 3", "8 8", "3 3"], answer: 1,
      explain: "`a, b = b, a` swaps the values of the two variables. Since a < b is true, they are swapped and 8 3 is printed." },
    { source: "추가", q: "In `print(i, end=' ')`, what does `end=' '` do?", options: [
        "It ends the output.", "It puts a space instead of a newline at the end, so the next output continues on the same line.", "It puts a space before i.", "It ends the loop."], answer: 1,
      explain: "By default, print() moves to a new line after printing. With end=' ', a space is added instead of a newline, so the next output continues on the same line." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`i = 1
while i <= 10:
    print(i)
    i *= 2`, answer: "1\n2\n4\n8",
      explain: "i doubles each time: 1 → 2 → 4 → 8 → 16. When it reaches 16, i <= 10 is false and the loop ends." },
    { q: "Write the output of the following code.", code: String.raw`i = 0
while i < 6:
    i += 1
    if i % 2 == 0:
        continue
    print(i, end=' ')`, answer: "1 3 5",
      explain: "When i is even, continue skips the print, so only the odd numbers 1, 3, 5 are printed on the same line." },
    { q: "Write the output of the following code.", code: String.raw`n = 0
total = 0
while True:
    n += 1
    total += n
    if total > 10:
        break
print(n, total)`, answer: "5 15",
      explain: "total grows as 1, 3, 6, 10, 15. The moment it becomes 15 and exceeds 10 (n=5), break exits the loop." },
    { q: "Write the output of the following code.", code: String.raw`i = 5
while i > 0:
    i -= 2
    print(i)`, answer: "3\n1\n-1",
      explain: "i decreases 5 → 3 → 1 → -1. Because it prints after decreasing, -1 is printed too; then the condition i > 0 is false and the loop ends." }
  ],
  coding: [
    { id: "c5-1", level: 1, title: "Sum from 1 to n",
      desc: "Read an integer n and use a **while loop** to compute the sum from 1 to n. Print it in the format `Total: 55`.",
      inputDesc: "An integer n (1 or more)", outputDesc: "Total: (sum from 1 to n)",
      starter: String.raw`n = int(input())
i = 1
total = 0
# Write your while loop here
`,
      tests: [ { stdin: "10", expected: "Total: 55" }, { stdin: "100", expected: "Total: 5050" }, { stdin: "1", expected: "Total: 1" } ],
      hint: "Inside `while i <= n:`, do `total += i` and increase i with `i += 1`. Print only once, after the loop ends (without indentation).",
      solution: String.raw`n = int(input())
i = 1
total = 0
while i <= n:
    total += i
    i += 1
print(f"Total: {total}")` },
    { id: "c5-2", level: 1, title: "Countdown",
      desc: "Read an integer n, print the numbers from n down to 1, one per line, and then print `Liftoff!` on the last line.",
      inputDesc: "An integer n (1 or more)", outputDesc: "n, n-1, …, 1, one per line, followed by Liftoff! on the last line",
      starter: String.raw`n = int(input())
`,
      tests: [ { stdin: "3", expected: "3\n2\n1\nLiftoff!" }, { stdin: "5", expected: "5\n4\n3\n2\n1\nLiftoff!" } ],
      hint: "Inside `while n > 0:`, print n and decrease it by 1 with `n -= 1`.",
      solution: String.raw`n = int(input())
while n > 0:
    print(n)
    n -= 1
print("Liftoff!")` },
    { id: "c5-3", level: 2, title: "Add Positive Numbers Until 0",
      desc: "Keep reading integers, one per line, and **stop reading when 0 is entered**. **Skip negative numbers (continue)** and add up only the positive ones, then print how many numbers were added and their total. (Try using `while True`, `break`, and `continue`.)",
      inputDesc: "Integers, one per line; the last line is 0", outputDesc: "Line 1: Count: (number of positive numbers added)\nLine 2: Total: (sum of the positive numbers)",
      starter: String.raw`count = 0
total = 0
while True:
    num = int(input())
    # Write your code here

print(f"Count: {count}")
print(f"Total: {total}")
`,
      tests: [ { stdin: "10\n-5\n20\n30\n0", expected: "Count: 3\nTotal: 60" },
               { stdin: "-1\n-2\n0", expected: "Count: 0\nTotal: 0" },
               { stdin: "7\n0", expected: "Count: 1\nTotal: 7" } ],
      hint: "First check for the end with `if num == 0: break`, skip negatives with `if num < 0: continue`, and then increase count and total.",
      solution: String.raw`count = 0
total = 0
while True:
    num = int(input())
    if num == 0:
        break
    if num < 0:
        continue
    count += 1
    total += num

print(f"Count: {count}")
print(f"Total: {total}")` },
    { id: "c5-4", level: 2, title: "Up-Down Number Guessing",
      desc: "The first line gives the secret number, and each following line gives a guess. For each guess, print `UP` if it is smaller than the secret number or `DOWN` if it is larger. When the guess is correct, print `Correct! Number of tries: N` and end the loop. (N is the number of guesses made.)",
      inputDesc: "Line 1: the secret number\nFrom line 2: the guesses (the correct number is always entered eventually)", outputDesc: "UP or DOWN for each guess; when correct, Correct! Number of tries: N",
      starter: String.raw`secret = int(input())
count = 0
while True:
    guess = int(input())
    # Write your code here
`,
      tests: [ { stdin: "37\n50\n25\n37", expected: "DOWN\nUP\nCorrect! Number of tries: 3" },
               { stdin: "8\n8", expected: "Correct! Number of tries: 1" },
               { stdin: "60\n10\n20\n90\n70\n60", expected: "UP\nUP\nDOWN\nDOWN\nCorrect! Number of tries: 5" } ],
      hint: "Do `count += 1` each time you read a guess. `if guess < secret` → UP, `elif guess > secret` → DOWN, `else` → print the success message and `break`.",
      solution: String.raw`secret = int(input())
count = 0
while True:
    guess = int(input())
    count += 1
    if guess < secret:
        print("UP")
    elif guess > secret:
        print("DOWN")
    else:
        print(f"Correct! Number of tries: {count}")
        break` },
    { id: "c5-5", level: 1, title: "Multiples of 3 on One Line",
      desc: "Read an integer n and print **only the multiples of 3** from 1 to n on one line, separated by spaces. (Try using a **while loop** and `print(..., end=\" \")`.) If there are no multiples of 3, print nothing.",
      inputDesc: "An integer n (1 or more)", outputDesc: "The multiples of 3 on one line, separated by spaces (e.g., 3 6 9)",
      starter: String.raw`n = int(input())
i = 1
# Write your while loop here
`,
      tests: [ { stdin: "10", expected: "3 6 9" }, { stdin: "15", expected: "3 6 9 12 15" }, { stdin: "2", expected: "" } ],
      hint: "Inside `while i <= n:`, if `i % 3 == 0:` print with `print(i, end=\" \")`, and increase i with `i += 1` regardless of the condition. A trailing space at the end of the line does not affect grading.",
      solution: String.raw`n = int(input())
i = 1
while i <= n:
    if i % 3 == 0:
        print(i, end=" ")
    i += 1` }
  ]
});
