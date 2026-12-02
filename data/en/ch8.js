registerChapterEN({
  id: 8,
  title: "Functions",
  short: "Functions",
  summary: "Learn how to bundle repeated work into functions: defining them with def and calling them, parameters and arguments, return, *args, local vs. global variables and the global keyword, and lambda functions.",
  objectives: [
    "Understand what a function is and explain the difference between built-in and user-defined functions.",
    "Define and call functions using the def keyword.",
    "Explain the difference between a function's parameters and its arguments.",
    "Use the return statement to send a result back from a function and put it to use.",
    "Understand the difference between global and local variables and use the global keyword appropriately."
  ],
  keywords: ["function", "built-in function", "user-defined function", "def", "parameter", "argument", "return", "*args", "local variable", "global variable", "global", "lambda"],
  sections: [
    {
      title: "1. Understanding Functions",
      blocks: [
        { t: "p", text: "When you write programs, you often need to do the same task over and over. Writing the same code many times is inefficient and invites mistakes. The tool that solves this problem is the **function**." },
        { t: "p", text: "A function is *a unit of a program that performs a specific task*. Just as the math function f(x) = 2x + 1 gives 11 when you feed it 5, a function in programming **takes input, processes it in a fixed way, and gives back a result**." },
        { t: "h", text: "Built-in functions and user-defined functions" },
        { t: "table", head: ["Kind", "Description", "Examples"], rows: [
          ["Built-in function", "A function that Python provides out of the box. You can call it any time without defining it yourself.", "print(), input(), int(), float(), len(), range()"],
          ["User-defined function", "A function the programmer creates with the `def` keyword. You bundle a repeated task into it and call it whenever you need it.", "def tell_weather(): ..."]
        ] },
        { t: "h", text: "Why use functions?" },
        { t: "list", items: [
          "You don't have to write the same code again and again, so your code becomes **shorter and cleaner**.",
          "The program is split into units by task, which makes it easier to **understand and maintain**.",
          "When something needs fixing, you only have to change the inside of the function, which makes **debugging** easier.",
          "Other programs can **reuse** the same function."
        ] }
      ]
    },
    {
      title: "2. How to Define a Function",
      blocks: [
        { t: "p", text: "You define a function with the `def` keyword, short for *define*. The basic form looks like this:" },
        { t: "code", code: String.raw`def function_name(parameter1, parameter2, ...):
    statement1
    statement2
    ...
    return result`, noCheck: true },
        { t: "list", items: [
          "A **parameter** is a variable that holds a value passed into the function from outside. If there are several, separate them with commas (`,`).",
          "The body of the function must be **indented** so that Python can tell exactly which lines belong to the function.",
          "The `return` statement **sends the function's result back to the place where the function was called**.",
          "Parameters and the `return` statement are not required; you can leave them out depending on the situation."
        ] },
        { t: "warn", text: "A function **must be defined before** the code that uses (calls) it. Python reads code from top to bottom, so calling a function that hasn't been defined yet causes a **NameError**." },
        { t: "code", code: String.raw`hello()          # calling a function that is not defined yet

def hello():
    print("Hello!")`, output: "NameError: name 'hello' is not defined" },
        { t: "tip", text: "**What is pass?** `pass` is a placeholder statement that means \"do nothing.\" If you leave a function body empty, you get an error, so you put `pass` there until you write the real code. In the practice problems, delete the `pass` in the starter code and write your code in its place." },
        { t: "code", code: String.raw`def todo():
    pass  # to be written later

todo()
print("Ran without errors")`, output: "Ran without errors" }
      ]
    },
    {
      title: "3. Functions Without Parameters",
      blocks: [
        { t: "p", text: "The simplest kind of function has no parameters. It receives no values from outside and just performs a fixed action. The function below picks today's weather at random and announces it." },
        { t: "h", text: "[Source Code 8-1] A weather-announcing function" },
        { t: "code", code: String.raw`# 1. A function with no parameters

# Define the function
def tell_weather():
    import random
    weather_conditions = ["sunny", "rainy", "snowy", "cloudy", "foggy"]
    today_weather = random.choice(weather_conditions)
    print(f"Today's weather is {today_weather}! Dress accordingly!")

# Call the function
tell_weather()`,
          note: ["Empty parentheses show that the function has no parameters.", "`random.choice()` picks one item from a list at random, so the result may differ every time you run it. (e.g. Today's weather is rainy! Dress accordingly!)", "There is nothing to pass when calling it either, so the parentheses stay empty: `tell_weather()`."] },
        { t: "tip", text: "When you need to run the same action several times, wrap it in a function and you can run it with a single line: `tell_weather()`." }
      ]
    },
    {
      title: "4. Functions With Parameters",
      blocks: [
        { t: "p", text: "To make a function behave differently depending on outside values, declare **parameters**. The function below takes a type of drink and recommends a menu item." },
        { t: "h", text: "[Source Code 8-2] A function with one parameter: café menu recommendation" },
        { t: "code", code: String.raw`# 2. A function with one parameter: cafe menu recommendation

def recommend_cafe_menu(s):
    if s == "coffee":
        print("We recommend an Americano!")
    elif s == "tea":
        print("We recommend chamomile tea!")
    else:
        print("Try our cafe's special: a vanilla latte!")

# Example call
recommend_cafe_menu("coffee")`, output: "We recommend an Americano!",
          note: ["The value \"coffee\" passed in the call is assigned to the parameter `s`, and then the function runs.", "If you pass a different value, as in `recommend_cafe_menu(\"tea\")`, a different result is printed."] },
        { t: "h", text: "[Source Code 8-3] A function with two parameters" },
        { t: "p", text: "Declaring two or more parameters lets a function receive more information. The function below takes a name and a city, builds a welcome message, and **returns** it." },
        { t: "code", code: String.raw`# 3. A function with two parameters

def create_greeting(name, city):
    return f"Hello, {name}! Welcome, visitor from {city}!"

# Call the function and print the result
user_name = input("Enter your name: ")
user_city = input("Enter your hometown: ")

greeting_message = create_greeting(user_name, user_city)
print(greeting_message)`, stdin: "Alex\nSeoul",
          note: ["The parameters `name` and `city` are declared, separated by a comma.", "Unlike the previous example, which used print, this function sends its value back with `return`, so you can store the result in a variable (`greeting_message`) and use it again."] }
      ]
    },
    {
      title: "5. Parameters and Arguments",
      blocks: [
        { t: "p", text: "Two terms that are easily confused when working with functions are **parameter** and **argument**." },
        { t: "list", items: [
          "**Parameter**: a variable declared inside the parentheses when you *define* a function. It receives and stores the value passed in when the function is called.",
          "**Argument**: the actual value you pass when you *call* a function. This value is assigned to the parameter."
        ] },
        { t: "h", text: "[Source Code 8-4] Summing the integers between two numbers" },
        { t: "code", code: String.raw`# Using parameters

# Define the function
def sum(start, stop):
    total = 0
    for i in range(start, stop+1):
        total = total + i
    print(f"Sum of the integers from {start} to {stop} => {total}")

# Call the function
sum(1, 10)
sum(1, 100)`, output: "Sum of the integers from 1 to 10 => 55\nSum of the integers from 1 to 100 => 5050",
          note: ["`start` and `stop` are the **parameters**; `1, 10` and `1, 100` are the **arguments**.", "You must write `range(start, stop+1)` so that the value of stop itself is included.", "The parameters stay the same, but different arguments produce different results."] },
        { t: "warn", text: "`sum` is actually the name of a Python built-in function. Defining your own function with the same name hides the built-in `sum()`, so in real programs it's better to use a different name such as `range_sum`." },
        { t: "tip", text: "In a nutshell: **parameter** = the variable name inside the parentheses of the definition (start, stop) / **argument** = the actual value passed in the call (1, 10). A parameter is like an \"empty box\" waiting to receive a value." }
      ]
    },
    {
      title: "6. Returning Results With return",
      blocks: [
        { t: "p", text: "A function can print things directly with print(), but the real power of functions lies in **handing back a result** so that other code can reuse that value. That's what the `return` statement is for." },
        { t: "h", text: "[Source Code 8-5] A function that counts vowels" },
        { t: "code", code: String.raw`# Define a function that counts the vowels in a string
def countvowel(string):

    count = 0

    for c in string:
        if c.lower() in ['a', 'e', 'i', 'o', 'u']:
            print("Vowel found:", c)
            count += 1

    return count

# Get an English string from the user
s = input("Enter an English string => ")

# Call the function to count the vowels
n = countvowel(s)

# Print the number of vowels
print(f"Number of vowels: {n}")`, stdin: "Every moment is a fresh beginning",
          note: ["`c.lower()` converts the character to lowercase, then we check whether it is in the list of vowels.", "When the loop is done, `return count` sends the count back to where the function was called.", "Storing the return value in the variable `n` lets you use it freely for later calculations or output. For the input above, there are 10 vowels."] },
        { t: "tip", text: "**The in operator** checks whether a particular value is contained in a collection such as a list or a string. The result is `True` or `False`. Example: `'a' in ['a', 'e']` → True" }
      ]
    },
    {
      title: "7. Functions That Branch on Several Conditions",
      blocks: [
        { t: "p", text: "With several parameters, a function can combine the values to make more refined decisions. The function below takes two things — the type of drink and a flavor preference — and recommends a menu item. It uses **nested conditionals**: an if statement inside another if statement." },
        { t: "h", text: "[Source Code 8-6] Menu recommendation by drink type and flavor" },
        { t: "code", code: String.raw`# A function with two parameters
# Recommends a menu item based on drink type and flavor preference
def recommend_cafe_menu(drink_type, flavor):

    if drink_type == "coffee":       # is the drink type coffee?
        if flavor == "classic":      # no special flavor preferred -> Americano
            print("We recommend an Americano!")

        elif flavor == "vanilla":    # vanilla preferred -> vanilla latte
            print("We recommend a vanilla latte!")
        else:
            print("Try one of our specialty coffees!")

    elif drink_type == "tea":        # is the drink type tea?
        if flavor == "mild":         # mild flavor preferred -> chamomile tea
            print("We recommend chamomile tea!")
        elif flavor == "fresh":      # fresh flavor preferred -> green tea
            print("We recommend green tea!")
        else:                        # any other flavor -> various herbal teas
            print("Try one of our many herbal teas!")
    else:                            # neither coffee nor tea
        print("Explore our full menu for more options!")

# Call the function
recommend_cafe_menu("coffee", "vanilla")`, output: "We recommend a vanilla latte!",
          note: ["If drink_type is \"coffee\", it recommends a coffee based on flavor; if it is \"tea\", it recommends a tea.", "If it is neither (e.g. \"juice\"), it prints a message pointing to the full menu."] }
      ]
    },
    {
      title: "8. Variable-Length Parameters (*args)",
      blocks: [
        { t: "p", text: "When the number of arguments varies from call to call, it's awkward to fix the number of parameters. In that case, put a `*` in front of the parameter name, and the function **accepts any number of arguments**. The arguments arrive bundled together as a single **tuple**." },
        { t: "h", text: "[Source Code 8-7] A function that multiplies several numbers" },
        { t: "code", code: String.raw`def multiply(*args):        # arrives as a tuple, e.g. (1, 2, 3)
    result = 1
    for arg in args:         # for arg in (1, 2, 3)
        result *= arg
    return result

print(multiply(1, 2, 3))     # prints: 6
print(multiply(4, 5))        # prints: 20
print(multiply(1, 2, 3, 4))  # prints: 24`, output: "6\n20\n24",
          note: ["Because we are accumulating a product, `result` starts at **1**, not 0.", "It works without errors whether you pass 3, 2, or 4 arguments."] },
        { t: "tip", text: "`*args` is just a conventional name. You can call it whatever you like, such as `*numbers` or `*values`. \"args\" is short for arguments." }
      ]
    },
    {
      title: "9. Local and Global Variables",
      blocks: [
        { t: "p", text: "Where a variable is created determines where it can be used — its **scope**." },
        { t: "list", items: [
          "**Global variable**: a variable created outside any function. It can be accessed anywhere in the program (including inside functions).",
          "**Local variable**: a variable created inside a function. It is valid only within that function; it disappears when the function call ends and cannot be accessed from outside."
        ] },
        { t: "h", text: "[Source Code 8-8] Comparing local and global variables" },
        { t: "code", code: String.raw`def func1():
    a = 5  # local variable
    print("Value of a in func1(): %d" % a)


def func2():
    print("Value of a in func2(): %d" % a)

# Create a global variable
a = 10

# Main code
func1()
func2()

a = 3
func1()
func2()`, output: "Value of a in func1(): 5\nValue of a in func2(): 10\nValue of a in func1(): 5\nValue of a in func2(): 3",
          note: ["The `a = 5` inside func1() is a local variable, separate from the global variable a outside. That's why func1() always prints 5.", "func2() has no local variable, so it reads the global variable a. When the global variable changes from 10 to 3, func2()'s output changes too."] }
      ]
    },
    {
      title: "10. The global Keyword",
      blocks: [
        { t: "p", text: "*Reading* a global variable inside a function is fine, but as soon as you *assign* to it, Python treats that variable as a **local variable**. To modify a global variable inside a function, you must use the `global` keyword." },
        { t: "h", text: "[Source Code 8-9-1] Without global" },
        { t: "code", code: String.raw`count = 5               # initialize count to 5

def increment_count():
    count = 0
    count += 1           # increase count by 1
    print(count)         # print the current value of count

increment_count()        # call increment_count`, output: "1",
          note: ["The moment `count = 0` is assigned inside the function, this count becomes a local variable, separate from the global one.", "It went from 0 to 1 only inside the function; the global variable count outside is still 5."] },
        { t: "h", text: "[Source Code 8-9-2] With global" },
        { t: "code", code: String.raw`count = 5               # initialize count to 5

def increment_count():
    global count         # declare that we will use the global variable count here

    count += 1           # increase count by 1
    print(count)         # print the current value of count

increment_count()        # call increment_count`, output: "6",
          note: ["After `global count` is declared, count inside the function refers to the global variable outside.", "So the global variable changes from 5 to 6."] },
        { t: "warn", text: "What happens if you write only `count += 1` inside the function, without `global`? Since `count += 1` **assigns** a value to count, Python treats count as a local variable. But that local variable doesn't have a value yet, so you get an **UnboundLocalError**. To change a global variable, you really do need `global count`." },
        { t: "code", code: String.raw`count = 5

def increment_count():
    count += 1           # trying to change the global variable without declaring global?
    print(count)

increment_count()`, output: "UnboundLocalError: cannot access local variable 'count' where it is not associated with a value" },
        { t: "warn", text: "Using `global` a lot makes the flow of a program hard to follow. Whenever possible, prefer having the function `return` a value and updating the variable with it. Use global sparingly, only when you truly need it." }
      ]
    },
    {
      title: "11. lambda Functions",
      blocks: [
        { t: "p", text: "The `lambda` keyword lets you write a simple function in a single line. It does the same job as def, but it's handy for functions that don't need a name or are very short." },
        { t: "code", code: String.raw`function_name = lambda parameter1, parameter2, ... : expression`, noCheck: true },
        { t: "p", text: "The following two pieces of code do exactly the same thing." },
        { t: "h", text: "Using lambda" },
        { t: "code", code: String.raw`add = lambda a, b: a+b
result = add(3, 4)
print(result)   # prints: 7`, output: "7" },
        { t: "h", text: "Using def" },
        { t: "code", code: String.raw`def add(a, b):
    return a+b

result = add(3, 4)
print(result)   # prints: 7`, output: "7" },
        { t: "p", text: "A function made with lambda **automatically returns the value of its expression**, without writing `return`." },
        { t: "tip", text: "lambda is a good fit when a function is very simple (it fits on one line) and is used just once. For more complex logic, def is still easier to read." }
      ]
    },
    {
      title: "12. Practice: Lottery Numbers and Lunch Recommendations",
      blocks: [
        { t: "h", text: "[Source Code 8-10] A lottery number generator" },
        { t: "p", text: "This function picks 6 numbers at random from 1 to 45 **with no duplicates**, sorts them in ascending order, and returns them." },
        { t: "code", code: String.raw`# Lottery number generator

import random

# Define the function
def generate_lotto_numbers():
    # Pick 6 distinct random numbers from 1 to 45 and store them in a list
    lotto_numbers = random.sample(range(1, 46), 6)
    # Sort the chosen numbers in ascending order
    lotto_numbers.sort()
    # Return the resulting list
    return lotto_numbers

# Call the function
lotto_numbers = generate_lotto_numbers()
print("Winning lottery numbers =>", lotto_numbers)`,
          note: ["`random.sample(range(1, 46), 6)` picks 6 numbers from 1–45 **without duplicates** and returns them as a list. Unlike `choice()`, it never repeats a value.", "The `sort()` method sorts the list in ascending order before it is returned.", "Sample run: Winning lottery numbers => [3, 6, 13, 16, 42, 43] (different every time)"] },
        { t: "h", text: "[Source Code 8-11] A lunch recommendation function" },
        { t: "p", text: "This function picks one type of restaurant at random from a list and returns it." },
        { t: "code", code: String.raw`import random

def recommend_lunch():
    # list of restaurant types
    restaurants = ["Korean", "Chinese", "Italian", "Japanese", "Fast food", "Mexican"]
    # pick one at random
    lunch = random.choice(restaurants)
    # return the result
    return lunch

# Call the function
print("Today's lunch pick =>", recommend_lunch())`,
          note: ["Passing the function's return value straight to print() lets you call and print in a single line.", "Sample run: Today's lunch pick => Italian"] },
        { t: "tip", text: "**Challenge!** Turn this program into a window application with the tkinter module. Make an 800×500 window with a green background and a \"Get a lunch suggestion\" button; each time the button is clicked, show a recommended menu on the screen. You can reuse `recommend_lunch()` as it is and only add the GUI code. (tkinter doesn't run on this website, so try it in IDLE or another editor on your own computer.)" }
      ]
    },
    {
      title: "13. Summary of Key Functions in This Chapter",
      blocks: [
        { t: "table", head: ["Category", "Name", "Purpose"], rows: [
          ["Keyword", "def", "Defines a function"],
          ["Keyword", "return", "Sends a function's result back to where it was called"],
          ["Keyword", "global", "Declares that a function will use or modify a global variable"],
          ["Keyword", "lambda", "Creates a nameless one-line function"],
          ["Symbol", "*args", "Collects any number of arguments into a tuple"],
          ["Module function", "random.choice()", "Picks one item at random from a list"],
          ["Module function", "random.sample()", "Picks several items at random from a list without duplicates"],
          ["Method", "list.sort()", "Sorts a list in ascending order"],
          ["Method", "str.lower()", "Converts a string to all lowercase"],
          ["Operator", "in", "Checks whether a value is contained in a collection (list, string, etc.)"]
        ] }
      ]
    }
  ],
  summaryPoints: [
    "A function is a unit of a program that performs a specific task. There are built-in functions and user-defined functions.",
    "Define a function with `def function_name(parameters):` and indent its body. A function must be defined **before** it is called.",
    "Parameter = the variable name inside the parentheses of the definition; argument = the actual value passed in the call.",
    "`return` sends a result back to where the function was called. You can store the return value in a variable and reuse it.",
    "`*args` collects any number of arguments into a tuple.",
    "A variable assigned inside a function is local. To modify a global variable, declare it with `global`.",
    "`lambda parameters: expression` is a one-line function that automatically returns the result of its expression."
  ],
  quiz: [
    { source: "교재", q: "Which statement about functions is **NOT** correct?", options: ["They reduce duplicated code when the same processing is repeated.", "Functions that Python provides by default are called built-in functions.", "A function must be defined after the place where it is called.", "Functions that users create themselves are called user-defined functions.", "A function may omit parameters and the return statement."], answer: 2,
      explain: "A function must be defined before the code that calls it. Python reads code from top to bottom, so calling a function that hasn't been defined yet causes a NameError." },
    { source: "교재", q: "Which keyword is used to define a function in Python?", options: ["function", "define", "func", "def", "lambda"], answer: 3,
      explain: "Functions are defined with the def keyword. It's short for define and means \"define a new function with the name that follows.\"" },
    { source: "교재", q: "Which statement about parameters and arguments is correct?", options: ["A parameter is the actual value passed when the function is called.", "An argument is a variable declared inside the parentheses of a function definition.", "Parameters belong to the function definition; arguments belong to the function call.", "Parameter and argument mean exactly the same thing.", "A function must have at least two parameters."], answer: 2,
      explain: "A parameter is the variable name declared in the parentheses when defining a function; an argument is the actual value passed when calling the function." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`def add(a, b):
    return a + b

result = add(3, 5) + add(2, 4)
print(result)`, options: ["8", "6", "14", "35", "An error occurs"], answer: 2,
      explain: "add(3, 5) returns 8 and add(2, 4) returns 6. Their sum, 8 + 6 = 14, is stored in result and printed." },
    { source: "교재", q: "Why would you put a `*` in front of a parameter name?", options: ["To specify the parameter's type", "To give the parameter a default value", "To accept any number of arguments at once when the count isn't fixed", "To declare it as a global variable", "To convert the parameter to a string"], answer: 2,
      explain: "Putting * in front of a parameter (*args) lets the function receive any number of arguments, bundled together into a single tuple." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`x = 100

def change():
    x = 50
    print(x)

change()
print(x)`, options: ["50, then 50 on the next line", "100, then 100 on the next line", "50, then 100 on the next line", "100, then 50 on the next line", "An error occurs"], answer: 2,
      explain: "x = 50 inside the function is a local variable, so it doesn't affect the global variable x. Inside the function 50 is printed; outside, the global value 100 is still printed." },
    { source: "교재", q: "Which statement about the global keyword is correct?", options: ["It declares a local variable usable only inside the function.", "It declares that the function will use and modify a global variable.", "It deletes a global variable.", "It runs a function globally.", "It converts all variables to strings."], answer: 1,
      explain: "global is used when you want to modify a global variable from inside a function, not just read it. Without it, assigning to that name inside the function creates a new local variable." },
    { source: "교재", q: "What does the following lambda function print?", code: String.raw`square = lambda x: x * x
print(square(5))`, options: ["5", "10", "25", "55", "An error occurs"], answer: 2,
      explain: "lambda x: x * x is an anonymous function that returns the square of its input. Calling square(5) returns 5 * 5 = 25, which is printed." },
    { source: "교재", q: "To pick 6 numbers from 1 to 45 at random with no duplicates, which function goes in blank (A)?", code: String.raw`import random
numbers = random.(A)(range(1, 46), 6)
print(numbers)`, options: ["choice", "random", "sample", "randint", "shuffle"], answer: 2,
      explain: "random.sample(list, count) picks the given number of items at random without duplicates and returns them as a list. choice picks only one item, and randint returns a single integer in a range." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`def greet(name):
    print("Hi,", name)

r = greet("Py")
print(r)`, options: ["Hi, Py (on both lines)", "Hi, Py, then None on the next line", "Only None", "An error occurs"], answer: 1,
      explain: "greet() only prints and has no return statement, so its return value is None. First \"Hi, Py\" is printed, then the None stored in r is printed." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`def check(n):
    if n > 0:
        return "positive"
    return "not positive"
    print("done")

print(check(3))`, options: ["positive", "positive, then done on the next line", "not positive", "done"], answer: 0,
      explain: "As soon as a function reaches return, it ends immediately and hands back the value. So print(\"done\") below the return never runs." },
    { source: "추가", q: "A function is defined as `def total(*nums):` and called as `total(1, 2, 3)`. Inside the function, what is the value of `nums`?", options: ["1", "[1, 2, 3]", "(1, 2, 3)", "6"], answer: 2,
      explain: "A variable-length parameter marked with * receives the passed arguments bundled into a single **tuple**." },
    { source: "추가", q: "Given the definition `def area(w, h):` and the call `area(3, 4)`, what are the **arguments**?", options: ["area", "w and h", "3 and 4", "def"], answer: 2,
      explain: "Arguments are the actual values passed in the call (3, 4); w and h are the parameters that receive them." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`def double(x):
    return x * 2

a = double(3)
b = double(a)
print(a, b)`, answer: "6 12",
      explain: "double(3) returns 6, which is stored in a. double(6) returns 12." },
    { q: "Write the output of the following code.", code: String.raw`n = 1

def f():
    n = 10
    print(n)

f()
print(n)`, answer: "10\n1",
      explain: "n = 10 inside the function is a local variable. The global variable n outside the function is still 1." },
    { q: "Write the output of the following code.", code: String.raw`def plus_all(*args):
    total = 0
    for v in args:
        total += v
    return total

print(plus_all(1, 2))
print(plus_all(5, 5, 5, 5))`, answer: "3\n20",
      explain: "*args collects any number of arguments into a tuple. The sum of (1, 2) is 3, and the sum of (5, 5, 5, 5) is 20." },
    { q: "Write the output of the following code.", code: String.raw`score = 0

def add_point():
    global score
    score += 5

add_point()
add_point()
print(score)`, answer: "10",
      explain: "Because of global score, the function changes the global variable score directly. Calling it twice goes 0 → 5 → 10." }
  ],
  coding: [
    { id: "c8-1", level: 1, title: "Rectangle Area Function",
      desc: "Complete the function `area(w, h)`, which takes a width and a height as parameters and **returns** the area of the rectangle. The program reads the width and height (integers) and prints the result in the form `Area: 12`.",
      inputDesc: "Line 1: width (integer)\nLine 2: height (integer)", outputDesc: "Area: (width × height)",
      starter: String.raw`def area(w, h):
    # Write your code here (return the area)
    pass

w = int(input())
h = int(input())
print("Area:", area(w, h))
`,
      tests: [ { stdin: "3\n4", expected: "Area: 12" }, { stdin: "10\n7", expected: "Area: 70" }, { stdin: "1\n1", expected: "Area: 1" } ],
      hint: "Just write `return w * h` in the function body. It has to be return, not print, so that the code outside can print the result.",
      solution: String.raw`def area(w, h):
    return w * h

w = int(input())
h = int(input())
print("Area:", area(w, h))` },
    { id: "c8-2", level: 1, title: "Even or Odd Function",
      desc: "Complete the function `even_odd(n)`, which takes an integer as a parameter and returns the string `\"even\"` if it is even or `\"odd\"` if it is odd. The program reads an integer and prints the result in the form `7 is odd`.",
      inputDesc: "One integer", outputDesc: "(integer) is even  or  (integer) is odd",
      starter: String.raw`def even_odd(n):
    # Write your code here
    pass

num = int(input())
print(f"{num} is {even_odd(num)}")
`,
      tests: [ { stdin: "7", expected: "7 is odd" }, { stdin: "10", expected: "10 is even" }, { stdin: "0", expected: "0 is even" } ],
      hint: "If `n % 2 == 0`, the number is even. Use return inside each branch of an if-else.",
      solution: String.raw`def even_odd(n):
    if n % 2 == 0:
        return "even"
    else:
        return "odd"

num = int(input())
print(f"{num} is {even_odd(num)}")` },
    { id: "c8-3", level: 2, title: "Range Sum Function",
      desc: "Complete the function `range_sum(start, stop)`, which takes two integers start and stop and **returns** the sum of the integers from start to stop (including stop). The program reads two integers and prints the result in the form `Sum of 1 to 10: 55`. (start ≤ stop)",
      inputDesc: "Line 1: start\nLine 2: stop", outputDesc: "Sum of start to stop: (sum)",
      starter: String.raw`def range_sum(start, stop):
    # Write your code here
    pass

a = int(input())
b = int(input())
print(f"Sum of {a} to {b}: {range_sum(a, b)}")
`,
      tests: [ { stdin: "1\n10", expected: "Sum of 1 to 10: 55" }, { stdin: "1\n100", expected: "Sum of 1 to 100: 5050" }, { stdin: "5\n5", expected: "Sum of 5 to 5: 5" } ],
      hint: "Start a total variable at 0, add with `for i in range(start, stop+1):`, and return the total after the loop ends.",
      solution: String.raw`def range_sum(start, stop):
    total = 0
    for i in range(start, stop + 1):
        total = total + i
    return total

a = int(input())
b = int(input())
print(f"Sum of {a} to {b}: {range_sum(a, b)}")` },
    { id: "c8-4", level: 2, title: "Vowel Counting Function",
      desc: "Complete the function `count_vowel(s)`, which takes an English string as a parameter and **returns** the number of vowels (a, e, i, o, u — upper- or lowercase) in it. The program reads one line of text and prints the result in the form `Number of vowels: 10`.",
      inputDesc: "One line of English text", outputDesc: "Number of vowels: N",
      starter: String.raw`def count_vowel(s):
    # Write your code here
    pass

text = input()
print(f"Number of vowels: {count_vowel(text)}")
`,
      tests: [ { stdin: "Every moment is a fresh beginning", expected: "Number of vowels: 10" }, { stdin: "Python", expected: "Number of vowels: 1" }, { stdin: "AEIOU xyz", expected: "Number of vowels: 5" } ],
      hint: "Take the characters one at a time with a for loop, check whether `c.lower() in \"aeiou\"`, and if so increase count by 1. Return count at the end.",
      solution: String.raw`def count_vowel(s):
    count = 0
    for c in s:
        if c.lower() in ['a', 'e', 'i', 'o', 'u']:
            count += 1
    return count

text = input()
print(f"Number of vowels: {count_vowel(text)}")` },
    { id: "c8-5", level: 2, title: "Average With Variable-Length Parameters",
      desc: "Complete the variable-length parameter function `average(*scores)`, which can take any number of scores. The function **returns the average** of the scores passed in. The program reads 3 scores, one per line, and prints\n1) on the first line, the average of all three scores\n2) on the second line, the average of only the first two scores\nin the form `Average: 80.0` (one decimal place). The printing code is already in the starter code, so you only need to complete the function.",
      inputDesc: "3 lines: integer scores a, b, c", outputDesc: "Line 1: Average: (average of a, b, c, one decimal place)\nLine 2: Average: (average of a, b, one decimal place)",
      starter: String.raw`def average(*scores):
    # Write your code here (return the average)
    pass

a = int(input())
b = int(input())
c = int(input())
print(f"Average: {average(a, b, c):.1f}")
print(f"Average: {average(a, b):.1f}")
`,
      tests: [ { stdin: "90\n80\n70", expected: "Average: 80.0\nAverage: 85.0" },
               { stdin: "100\n55\n60", expected: "Average: 71.7\nAverage: 77.5" },
               { stdin: "0\n0\n0", expected: "Average: 0.0\nAverage: 0.0" } ],
      hint: "`scores` is a tuple, so add the values one by one with `for s in scores:` to get total, then return the average with `return total / len(scores)`.",
      solution: String.raw`def average(*scores):
    total = 0
    for s in scores:
        total += s
    return total / len(scores)

a = int(input())
b = int(input())
c = int(input())
print(f"Average: {average(a, b, c):.1f}")
print(f"Average: {average(a, b):.1f}")` }
  ]
});
