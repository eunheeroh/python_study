registerChapterEN({
  id: 9,
  title: "Dictionaries and Functions",
  short: "Dictionaries",
  summary: "Learn about dictionaries, which store data as key–value pairs; practice adding, changing, and deleting items and using keys()/values()/items()/get()/clear(); then combine dictionaries with functions to build an emotion translator and an English–Spanish dictionary.",
  objectives: [
    "Understand the concept and structure of a dictionary.",
    "Learn how to create a dictionary and access its items.",
    "Learn how to add, change, and delete items in a dictionary.",
    "Use the keys(), values(), items(), get(), and clear() functions.",
    "Write practical programs that combine dictionaries and functions."
  ],
  keywords: ["dictionary", "key", "value", "{ }", "del", "keys()", "values()", "items()", "get()", "clear()", "None", "KeyError", "in"],
  sections: [
    {
      title: "1. What Is a Dictionary?",
      blocks: [
        { t: "p", text: "When you look up a word in a dictionary, you find its meaning. Just as a \"word\" and its \"meaning\" are linked as a pair, a Python **dictionary** is a data type made of pairs of **keys** and **values**." },
        { t: "p", text: "Lists and tuples are sequence types that store data by *position (index)*; a dictionary, by contrast, finds values by their *key*. For example, if you store students' names as keys and their phone numbers as values, you can find a phone number instantly just by knowing the name." },
        { t: "h", text: "Features of a dictionary" },
        { t: "list", items: [
          "A dictionary is a data structure made of key–value pairs.",
          "Each key must be **unique**, but values may be repeated.",
          "You create one with curly braces `{ }`, separating each key from its value with a colon (`:`)."
        ] },
        { t: "h", text: "Basic form of a dictionary" },
        { t: "p", text: "`{Key1:Value1, Key2:Value2, Key3:Value3, ...}`" },
        { t: "code", code: String.raw`person = {"name": "Alex", "age": 20, "city": "Seoul"}
print(person)`, output: "{'name': 'Alex', 'age': 20, 'city': 'Seoul'}" },
        { t: "table", head: ["Part", "Contents of the dictionary person"], rows: [
          ["Keys", "\"name\", \"age\", \"city\""],
          ["Values", "\"Alex\", 20, \"Seoul\""]
        ] },
        { t: "tip", text: "**How is a dictionary different from a list?** A list accesses data by position (index), like `[0, 1, 2, ...]`. A dictionary accesses data by meaningful keys, which makes code clearer. Writing `student[\"name\"]` instead of `student[0]` shows at a glance what you mean." },
        { t: "tip", text: "**Does a dictionary have an order?** You can't pull values out of a dictionary by index number, but since Python 3.7 dictionaries remember the **order in which keys were added**. So when you print a dictionary or loop over it with `items()`, the items come out in the order you put them in." }
      ]
    },
    {
      title: "2. Getting Values From a Dictionary",
      blocks: [
        { t: "p", text: "To get a value out of a dictionary, you use square brackets `[ ]` just like with a list. The difference is that you put a **key** inside the brackets instead of a numeric index. Form: `dictionary_name[key]`" },
        { t: "h", text: "[Source Code 9-1] Getting a value from a dictionary" },
        { t: "code", code: String.raw`# Create a dictionary
person = {"name": "Alex", "age": 20, "city": "Seoul"}
print("Data =>", person)

# Get a value from the dictionary
age = person["age"]
print("Age =>", age)`, output: "Data => {'name': 'Alex', 'age': 20, 'city': 'Seoul'}\nAge => 20",
          note: ["`person[\"age\"]` gets the value 20 that belongs to the key \"age\" in the person dictionary."] },
        { t: "h", text: "What happens if a key is repeated?" },
        { t: "p", text: "Keys in a dictionary must be unique. If the same key appears more than once, Python stores **only the last value given** and ignores the rest." },
        { t: "h", text: "[Source Code 9-2] A dictionary with a duplicate key" },
        { t: "code", code: String.raw`# Create a dictionary
person = {"name": "Alex",
          "age": 20,
          "city": "Seoul",
          "name": "Sophie",
          "name": "Mia"}

# Get a value (when a key is not unique)
name = person["name"]
print("name =>", name)`, output: "name => Mia",
          note: ["The key \"name\" appears three times. The first two values are overwritten, and only the last one, \"Mia\", remains."] },
        { t: "warn", text: "Dictionary keys must be unique. If there are duplicate keys, all but one are ignored, so always make sure each key is different." },
        { t: "p", text: "Also note: if you use square brackets to get a key that **isn't in** the dictionary, you get a `KeyError`. (The fix for this is the `get()` function in Section 5.)" },
        { t: "code", code: String.raw`person = {"name": "Alex", "age": 20}
print(person["hp"])`, output: "KeyError: 'hp'" }
      ]
    },
    {
      title: "3. Adding and Deleting Dictionary Items",
      blocks: [
        { t: "p", text: "While a program is running, you can freely add new key–value pairs to a dictionary or delete items you no longer need. This flexibility is what makes dictionaries such a practical data type." },
        { t: "h", text: "Adding a pair" },
        { t: "p", text: "Write `dictionary_name[new_key] = value`. If the key doesn't exist yet, **a new pair is added**; if the key already exists, **its value is changed**." },
        { t: "h", text: "Deleting a pair" },
        { t: "p", text: "Write `del dictionary_name[key]` to delete that key together with its value." },
        { t: "h", text: "[Source Code 9-3] Adding and deleting pairs" },
        { t: "code", code: String.raw`# Create a dictionary
person = {"name": "Alex", "age": 20, "city": "Seoul"}
print("Original data =>", person)

# Add a pair to the dictionary
person['hp'] = '010-1111-2222'
print("After adding a pair =>", person)

# Delete an item from the dictionary
del person['hp']
print("After deleting 'hp' =>", person)`,
          output: "Original data => {'name': 'Alex', 'age': 20, 'city': 'Seoul'}\nAfter adding a pair => {'name': 'Alex', 'age': 20, 'city': 'Seoul', 'hp': '010-1111-2222'}\nAfter deleting 'hp' => {'name': 'Alex', 'age': 20, 'city': 'Seoul'}",
          note: ["`person['hp'] = ...` adds a new key 'hp' with its value.", "`del person['hp']` deletes the key and value we just added."] },
        { t: "tip", text: "**What if you assign to a key that already exists?** Assigning to an existing key, as in `person['age'] = 25`, replaces the old value with the new one. The same syntax handles both \"adding\" and \"changing\"!" },
        { t: "code", code: String.raw`person = {"name": "Alex", "age": 20}
person['age'] = 25
print(person)`, output: "{'name': 'Alex', 'age': 25}" }
      ]
    },
    {
      title: "4. Dictionary Functions",
      blocks: [
        { t: "p", text: "Python provides several functions for working with dictionaries. With them you can get all the keys, all the values, or all the key–value pairs at once." },
        { t: "h", text: "keys() — getting all the keys [Source Code 9-4]" },
        { t: "p", text: "`keys()` returns all the keys in a dictionary. The result is not a list but a `dict_keys` object; if needed, you can turn it into a list with `list()`." },
        { t: "code", code: String.raw`person = {'name': 'Alex',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# Print only the keys
print(person.keys())

print()

# Convert the dict_keys object to a list
print("dict_keys object converted to a list =>")
print(list(person.keys()))`, output: "dict_keys(['name', 'age', 'city', 'hp'])\n\ndict_keys object converted to a list =>\n['name', 'age', 'city', 'hp']" },
        { t: "h", text: "values() — getting all the values [Source Code 9-5]" },
        { t: "p", text: "`values()` returns all the values in a dictionary as a `dict_values` object. This, too, can be converted to a list." },
        { t: "code", code: String.raw`person = {'name': 'Alex',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# Print the values
print(person.values())

print()

# Convert the values to a list
print("dict_values object converted to a list =>")
print(list(person.values()))`, output: "dict_values(['Alex', 25, 'Seoul', '010-1111-2222'])\n\ndict_values object converted to a list =>\n['Alex', 25, 'Seoul', '010-1111-2222']" },
        { t: "h", text: "items() — getting all key–value pairs [Source Code 9-6]" },
        { t: "p", text: "`items()` bundles each key–value pair into a **tuple** such as `('name', 'Alex')` and returns them as a `dict_items` object. It is extremely useful when looping over a dictionary with for." },
        { t: "code", code: String.raw`person = {'name': 'Alex',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# Print all key-value pairs
print(person.items())`, output: "dict_items([('name', 'Alex'), ('age', 25), ('city', 'Seoul'), ('hp', '010-1111-2222')])" },
        { t: "tip", text: "Writing `for key, value in dictionary.items():` splits each tuple so that the key and the value go into two separate variables." },
        { t: "code", code: String.raw`person = {'name': 'Alex', 'age': 25, 'city': 'Seoul'}
for key, value in person.items():
    print(key, ":", value)`, output: "name : Alex\nage : 25\ncity : Seoul" },
        { t: "h", text: "clear() — emptying a dictionary [Source Code 9-7]" },
        { t: "p", text: "`clear()` deletes all key–value pairs at once, leaving an empty dictionary. The dictionary itself doesn't disappear — only its contents are removed." },
        { t: "code", code: String.raw`person = {'name': 'Alex',
          'age': 25,
          'city': 'Seoul',
          'hp': '010-1111-2222'}

# Empty the dictionary with clear()
print(person)
print(person.clear())
print(person)`, output: "{'name': 'Alex', 'age': 25, 'city': 'Seoul', 'hp': '010-1111-2222'}\nNone\n{}",
          note: ["`person.clear()` returns nothing, so `print()` shows None.", "After clear(), person becomes the empty dictionary `{}`."] },
        { t: "tip", text: "**What is None?** None is a special value in Python that means \"nothing.\" When a function has nothing in particular to return, Python automatically returns None." }
      ]
    },
    {
      title: "5. Getting Values Safely With get()",
      blocks: [
        { t: "p", text: "With `dictionary[key]`, using a key that doesn't exist raises an error (KeyError) and stops the program. To avoid this, Python provides the safer `get()` function." },
        { t: "h", text: "Form of get()" },
        { t: "p", text: "`dictionary.get(key, default)`" },
        { t: "list", items: [
          "**key**: the key of the item you want to get.",
          "**default (optional)**: the value to return instead if the key isn't in the dictionary. If you leave it out, **None** is returned."
        ] },
        { t: "code", code: String.raw`fruits = {"apple": "manzana", "banana": "plátano"}
# a key that exists
print(fruits.get("apple"))
# a missing key (no default)
print(fruits.get("orange"))
# a missing key (with a default)
print(fruits.get("orange", "not found"))`, output: "manzana\nNone\nnot found" },
        { t: "table", head: ["Method", "When the key is missing"], rows: [
          ["dictionary[key]", "KeyError → the program stops immediately"],
          ["dictionary.get(key)", "Returns None (or the given default) with no error"]
        ] },
        { t: "tip", text: "When you're not sure whether a key exists, using `get()` is much safer. You can also check first whether a key exists with `key in dictionary` (see Section 7)." }
      ]
    },
    {
      title: "6. [Practice] Building an Emotion Translator",
      blocks: [
        { t: "p", text: "Let's combine a dictionary and a function to build an **emotion translator**: when the user types an emotion (happy, sad, angry, etc.), it prints a matching message." },
        { t: "h", text: "Program design" },
        { t: "list", items: [
          "Create a dictionary with emotion names as keys and response messages as values.",
          "Set up a loop that reads an emotion from the user. Typing 'q' ends the program.",
          "Pass the emotion to a function that looks up the response in the dictionary and prints it.",
          "Use the `get()` function so that emotions not in the dictionary are handled safely."
        ] },
        { t: "h", text: "[Source Code 9-8] Emotion translator" },
        { t: "code", code: String.raw`# Dictionary of responses for each emotion
emotion_response = {
    "happy": "😊 Something good must have happened! Have a happy day!",
    "sad": "😢 Don't be too sad. Time heals all wounds.",
    "angry": "😡 Take a deep breath. Anger is bad for your health!",
    "tired": "😴 Rest is the best medicine. Get to bed early tonight!",
    "bored": "🎨 How about finding a new hobby?",
    "hungry": "🍔 That definitely sounds like a hungry stomach. Go eat something tasty!",
    "excited": "💓 Your heart is racing! Something good is about to happen!"
}

# Function that analyzes an emotion and responds
def analyze_emotion(emotion):
    response = emotion_response.get(emotion)
    if response:
        print(f"[{emotion}] Emotion analysis → {response}")
    else:
        print("🤔 I don't know that emotion. Humans are so complicated...")

# Main loop
print("🎭 Emotion Translator v1.0")
print("Type how you feel right now! (e.g. happy, sad, angry...)")

while True:
    user_emotion = input("Enter an emotion ('q' to quit): ")
    if user_emotion == "q":
        print("👋 Closing the emotion translator. Have a great day!")
        break
    analyze_emotion(user_emotion)`, stdin: "hapy\nhappy\nsad\nq",
          note: [
            "`emotion_response.get(emotion)` returns None if the emotion isn't registered (like the typo \"hapy\" in the sample input).",
            "`if response:` is true when response has a value and false when it is None.",
            "The infinite loop `while True:` exits with `break` when the user types 'q'."
          ] }
      ]
    },
    {
      title: "7. [Practice] Building an English–Spanish Dictionary",
      blocks: [
        { t: "p", text: "Let's combine a dictionary and functions to build an English–Spanish dictionary in which you can **add, delete, update, and search** for words." },
        { t: "h", text: "Program features" },
        { t: "list", items: [
          "① Add a word: add a new English–Spanish word pair to the dictionary.",
          "② Delete a word: remove a particular word from the dictionary.",
          "③ Update a word: replace an existing word's Spanish translation with a new one.",
          "④ Search for a word: find the Spanish translation of a particular English word.",
          "⑤ Quit: end the program."
        ] },
        { t: "h", text: "Key points" },
        { t: "list", items: [
          "`english in dictionary`: a condition that checks whether the entered word is already a **key** in the dictionary (to prevent duplicates).",
          "`dictionary[english] = spanish`: adds a new key–value pair. If the key already exists, this overwrites the value — an \"update.\"",
          "`del dictionary[english]`: deletes that key together with its value.",
          "`input(f\"New Spanish translation (current: {dictionary[english]}): \")`: uses an f-string to show the current translation as well.",
          "Build the menu with `while True:` + `if-elif`, and exit with `break` when the user chooses 5."
        ] },
        { t: "h", text: "[Source Code 9-9] English–Spanish dictionary (full program)" },
        { t: "code", code: String.raw`# Initialize the English-Spanish word dictionary
dictionary = {
    "apple": "manzana",
    "banana": "plátano",
    "orange": "naranja",
    "strawberry": "fresa",
    "grape": "uva"
}

def add_word():
    english = input("English word to add: ")
    if english in dictionary:
        print("That word already exists.")
    else:
        spanish = input("Spanish translation: ")
        dictionary[english] = spanish
        print("The word has been added.")

def delete_word():
    english = input("English word to delete: ")
    if english in dictionary:
        del dictionary[english]
        print("The word has been deleted.")
    else:
        print("That word does not exist.")

def update_word():
    english = input("English word to update: ")
    if english in dictionary:
        new_spanish = input(f"New Spanish translation (current: {dictionary[english]}): ")
        dictionary[english] = new_spanish
        print("The word has been updated.")
    else:
        print("That word does not exist.")

def search_word():
    english = input("English word to search for: ")
    if english in dictionary:
        print(f"{english} : {dictionary[english]}")
    else:
        print("Word not found.")

while True:
    print("\n📖 Dictionary Menu")
    print("1. Add a word")
    print("2. Delete a word")
    print("3. Update a word")
    print("4. Search for a word")
    print("5. Quit")
    choice = input("Choose a menu option (1-5): ")

    if choice == "1":
        add_word()
    elif choice == "2":
        delete_word()
    elif choice == "3":
        update_word()
    elif choice == "4":
        search_word()
    elif choice == "5":
        print("Exiting the program.")
        break
    else:
        print("Please enter a valid menu number.")`, stdin: "1\ncherry\ncereza\n4\ncherry\n3\ngrape\nuvas\n2\nstrawberry\n4\nstrawberry\n5",
          note: [
            "Sample input: add cherry → search for cherry → update grape → delete strawberry → search for strawberry → quit, in that order.",
            "When a function changes the dictionary's contents, as in `dictionary[english] = ...`, the change is reflected in the dictionary outside the function as well."
          ] },
        { t: "tip", text: "**Why are dictionaries and functions such a powerful combination?** The dictionary keeps the *data* organized, and the functions provide the *operations* on that data. Put them together and you get a program in which data and operations are cleanly separated and easy to maintain." },
        { t: "h", text: "Summary of key functions" },
        { t: "table", head: ["Function", "Purpose", "Return value"], rows: [
          ["keys()", "Returns all the keys", "dict_keys object"],
          ["values()", "Returns all the values", "dict_values object"],
          ["items()", "Returns all the key–value pairs", "dict_items object"],
          ["get(key)", "Safely returns the value for a key", "the value, or None"],
          ["clear()", "Deletes every pair in the dictionary", "None (no return value)"]
        ] }
      ]
    }
  ],
  summaryPoints: [
    "A dictionary stores key–value pairs in the form `{key: value, ...}`. Keys are unique; values may repeat.",
    "Get a value with `dictionary[key]`. Using a missing key raises a KeyError.",
    "If the same key appears more than once, only the last value is kept.",
    "`dictionary[key] = value` adds the pair if the key is new and updates it if the key exists. Delete with `del dictionary[key]`.",
    "`keys()`, `values()`, and `items()` return the keys, the values, and (key, value) tuples, respectively; each can be converted with `list()`.",
    "`get(key, default)` returns None (or the default) without an error when the key is missing. `clear()` deletes every pair.",
    "Check whether a key exists with `key in dictionary`, and combine dictionaries with functions to build practical programs."
  ],
  quiz: [
    { source: "교재", q: "Which statement about dictionaries is correct?", options: ["They are created with square brackets [ ].", "They are a data type made of key–value pairs.", "Keys may be duplicated.", "Values must be unique.", "Values can only be retrieved by index number."], answer: 1,
      explain: "A dictionary is a data type made of key–value pairs. It is created with curly braces { }; keys must be unique, but values may be repeated." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`person = {"name": "Kim", "age": 20}
print(person["name"])`, options: ["Kim", "name", "20", "'Kim'", "KeyError"], answer: 0,
      explain: "person[\"name\"] gets the value for the key \"name\". print() shows the content of the string, Kim, without quotation marks." },
    { source: "교재", q: "What happens if you assign a new value to a key that already exists in a dictionary?", options: ["An error occurs.", "A new key is added.", "The old value is overwritten by the new value.", "Nothing changes.", "The two values are combined into a list."], answer: 2,
      explain: "Assigning to an existing key overwrites the old value with the new one. In other words, the same syntax handles both adding and updating." },
    { source: "교재", q: "Which keyword deletes a particular key–value pair from a dictionary?", options: ["remove", "delete", "pop", "del", "clear"], answer: 3,
      explain: "Writing `del dictionary[key]` deletes that key–value pair. remove and delete are not dictionary deletion keywords. You can also delete with the pop() method, as in `d.pop(key)`, but the *keyword* is del." },
    { source: "교재", q: "Which function returns all the keys of a dictionary?", options: ["values()", "items()", "keys()", "get()", "clear()"], answer: 2,
      explain: "keys() returns all the keys, values() returns all the values, and items() returns a collection of (key, value) tuples." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`d = {"a": 1, "b": 2, "a": 3}
print(d["a"])`, options: ["1", "2", "3", "1, 3", "KeyError"], answer: 2,
      explain: "When a key is repeated, the later value overwrites the earlier one. So the final value of \"a\" is 3." },
    { source: "교재", q: "Which function safely gets a value without an error, even for a key that doesn't exist?", options: ["keys()", "values()", "items()", "get()", "clear()"], answer: 3,
      explain: "When the key is missing, get() returns None (or the given default) instead of raising a KeyError, so it is safer than dictionary[key]." },
    { source: "교재", q: "Which best describes what items() returns?", options: ["A list of keys", "A list of values", "A collection of (key, value) tuples", "A string combining keys and values", "None"], answer: 2,
      explain: "items() bundles every key–value pair into a (key, value) tuple and returns them as a dict_items object." },
    { source: "교재", q: "Which function deletes all the items in a dictionary at once?", options: ["del()", "clear()", "remove()", "empty()", "reset()"], answer: 1,
      explain: "clear() deletes all key–value pairs at once, leaving an empty dictionary {}. The dictionary object itself does not disappear." },
    { source: "교재", q: "What is the output of the following code?", code: String.raw`fruits = {"apple": "manzana"}
print(fruits.get("banana"))`, options: ["\"manzana\"", "\"banana\"", "An empty string", "None", "A KeyError occurs"], answer: 3,
      explain: "When the key is missing and no default is given, get() returns None. There is no \"banana\" key, so None is printed." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`score = {"kor": 90, "eng": 80}
print(score.get("math", 0))`, options: ["None", "0", "A KeyError occurs", "math"], answer: 1,
      explain: "There is no \"math\" key, so the default value given as the second argument, 0, is returned." },
    { source: "추가", q: "What is the output of the following code?", code: String.raw`d = {"x": 10, "y": 20}
print("x" in d, 10 in d)`, options: ["True True", "True False", "False True", "False False"], answer: 1,
      explain: "`in` checks a dictionary's **keys**. \"x\" is a key, so True; 10 is only a value, not a key, so False." },
    { source: "추가", q: "After running the following code, what is the value of `len(d)`?", code: String.raw`d = {"a": 1}
d["b"] = 2
d["a"] = 5
del d["b"]`, options: ["0", "1", "2", "3"], answer: 1,
      explain: "Add \"b\" (2 items) → update \"a\" (still 2) → delete \"b\" (1 item). The final d is {'a': 5}." },
    { source: "추가", q: "What error occurs if you use square brackets, as in `d[\"key\"]`, to get a key that isn't in the dictionary?", options: ["IndexError", "KeyError", "TypeError", "ValueError"], answer: 1,
      explain: "Accessing a missing key with square brackets raises a KeyError. An out-of-range list index raises an IndexError." }
  ],
  predict: [
    { q: "Write the output of the following code.", code: String.raw`d = {"apple": 1000, "pear": 2000}
d["kiwi"] = 500
d["apple"] = 1200
print(d)`, answer: "{'apple': 1200, 'pear': 2000, 'kiwi': 500}",
      explain: "\"kiwi\" is a new key, so it is added at the end; \"apple\" already exists, so only its value is changed to 1200." },
    { q: "Write the output of the following code.", code: String.raw`info = {"name": "Lee", "age": 21}
print(list(info.keys()))
print(list(info.values()))`, answer: "['name', 'age']\n['Lee', 21]",
      explain: "keys() returns the keys and values() returns the values; list() converts each to a list." },
    { q: "Write the output of the following code.", code: String.raw`stock = {"pen": 3, "note": 0}
print(stock.get("pen"))
print(stock.get("eraser"))
print(stock.get("eraser", -1))`, answer: "3\nNone\n-1",
      explain: "For an existing key, get() returns its value; for a missing key, None; and when a default is given, that default." },
    { q: "Write the output of the following code.", code: String.raw`price = {"A": 3, "B": 5, "C": 2}
total = 0
for key, value in price.items():
    total = total + value
print(total)`, answer: "10",
      explain: "items() hands over the (key, value) pairs one at a time, and only the values are added: 3 + 5 + 2 = 10" }
  ],
  coding: [
    { id: "c9-1", level: 1, title: "Look Up a Fruit Price",
      desc: "You have a fruit price dictionary `prices = {\"apple\": 1000, \"banana\": 500, \"strawberry\": 3000}`. Read the name of a fruit. If it is in the dictionary, print it in the form `apple: 1000 won`; if not, print `No such fruit.`",
      inputDesc: "One line: a fruit name", outputDesc: "If found: fruit: price won\nIf not found: No such fruit.",
      starter: String.raw`prices = {"apple": 1000, "banana": 500, "strawberry": 3000}
fruit = input("Fruit name: ")
# Write your code here
`,
      tests: [ { stdin: "apple", expected: "apple: 1000 won" }, { stdin: "strawberry", expected: "strawberry: 3000 won" }, { stdin: "watermelon", expected: "No such fruit." } ],
      hint: "Check whether the key exists with `fruit in prices`, or check whether `prices.get(fruit)` is None.",
      solution: String.raw`prices = {"apple": 1000, "banana": 500, "strawberry": 3000}
fruit = input("Fruit name: ")
if fruit in prices:
    print(f"{fruit}: {prices[fruit]} won")
else:
    print("No such fruit.")` },
    { id: "c9-2", level: 2, title: "Counting Words",
      desc: "Read one line containing words separated by spaces. Use a dictionary to count how many times each word appears, then print one line per word in the form `word: count`, **in the order the words first appeared**.",
      inputDesc: "One line of space-separated words", outputDesc: "One line per word: word: count (in order of first appearance)",
      starter: String.raw`sentence = input()
words = sentence.split()
count = {}
# Write your code here
`,
      tests: [ { stdin: "apple banana apple grape apple banana", expected: "apple: 3\nbanana: 2\ngrape: 1" },
               { stdin: "a b c a", expected: "a: 2\nb: 1\nc: 1" },
               { stdin: "hello", expected: "hello: 1" } ],
      hint: "If the word is already a key, add 1 to its value; otherwise add it with `count[word] = 1`. You can also use `count.get(word, 0) + 1`. Dictionaries remember the order in which keys were added, so printing with `for k, v in count.items():` lists the words in order of first appearance.",
      solution: String.raw`sentence = input()
words = sentence.split()
count = {}
for word in words:
    count[word] = count.get(word, 0) + 1
for k, v in count.items():
    print(f"{k}: {v}")` },
    { id: "c9-3", level: 2, title: "Student Grade Report",
      desc: "Read the number of students n, then read n lines of `name score` and store them in a dictionary. Define a function `grade(score)` that takes a score and returns a letter grade (90 or above A, 80 or above B, 70 or above C, otherwise F). Print `name: score points (grade)` in input order, and on the last line print the average with one decimal place, like `Average: 81.3`. (All names are different.)",
      inputDesc: "Line 1: number of students n\nNext n lines: name and score (integer), separated by a space", outputDesc: "n lines: name: score points (grade)\nLast line: Average: (one decimal place)",
      starter: String.raw`def grade(score):
    # Complete the function that returns the grade
    pass

n = int(input())
scores = {}
`,
      tests: [ { stdin: "3\nAlex 95\nSophie 82\nMia 67", expected: "Alex: 95 points (A)\nSophie: 82 points (B)\nMia: 67 points (F)\nAverage: 81.3" },
               { stdin: "2\nKim 70\nLee 90", expected: "Kim: 70 points (C)\nLee: 90 points (A)\nAverage: 80.0" } ],
      hint: "Split each line with `name, s = input().split()` and store it with `scores[name] = int(s)`. For the average, add up the values with a for loop and divide the total by `len(scores)`. (Note: the built-in `sum(scores.values())` also gives the total.) Print with `f\"{avg:.1f}\"`.",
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
    print(f"{name}: {score} points ({grade(score)})")

total = 0
for score in scores.values():
    total += score
avg = total / len(scores)
print(f"Average: {avg:.1f}")` },
    { id: "c9-4", level: 3, title: "A Command-Driven English–Spanish Dictionary",
      desc: "You start with the dictionary `dictionary = {\"apple\": \"manzana\", \"grape\": \"uva\"}`. Read commands one line at a time and process them. When `end` is entered, print the number of words in the dictionary in the form `Word count: N` and stop. It is recommended to handle each command with its own function.\n\n- `add english spanish`: if the English word already exists, print `That word already exists.`; otherwise add it and print `Added`\n- `del english`: if it exists, delete it and print `Deleted`; otherwise print `That word does not exist.`\n- `find english`: if it exists, print `english : spanish` (**one space on each side of the colon**, e.g. `apple : manzana`); otherwise print `Word not found.`",
      inputDesc: "Several lines of commands (the last line is end)", outputDesc: "One result line per command, then Word count: N at the end",
      starter: String.raw`dictionary = {"apple": "manzana", "grape": "uva"}

def add_word(english, spanish):
    pass

def delete_word(english):
    pass

def search_word(english):
    pass

while True:
    cmd = input().split()
    # Write your code here
`,
      tests: [ { stdin: "find apple\nadd cherry cereza\nfind cherry\nadd grape uvas\ndel apple\nfind apple\nend", expected: "apple : manzana\nAdded\ncherry : cereza\nThat word already exists.\nDeleted\nWord not found.\nWord count: 2" },
               { stdin: "del strawberry\nadd strawberry fresa\nadd pear pera\nend", expected: "That word does not exist.\nAdded\nAdded\nWord count: 4" },
               { stdin: "end", expected: "Word count: 2" } ],
      hint: "After `cmd = input().split()`, `cmd[0]` is the command, `cmd[1]` is the English word, and `cmd[2]` is the Spanish word. Check whether a key exists with `in`, and get the word count with `len(dictionary)`.",
      solution: String.raw`dictionary = {"apple": "manzana", "grape": "uva"}

def add_word(english, spanish):
    if english in dictionary:
        print("That word already exists.")
    else:
        dictionary[english] = spanish
        print("Added")

def delete_word(english):
    if english in dictionary:
        del dictionary[english]
        print("Deleted")
    else:
        print("That word does not exist.")

def search_word(english):
    if english in dictionary:
        print(f"{english} : {dictionary[english]}")
    else:
        print("Word not found.")

while True:
    cmd = input().split()
    if cmd[0] == "end":
        print(f"Word count: {len(dictionary)}")
        break
    elif cmd[0] == "add":
        add_word(cmd[1], cmd[2])
    elif cmd[0] == "del":
        delete_word(cmd[1])
    elif cmd[0] == "find":
        search_word(cmd[1])` }
  ]
});
