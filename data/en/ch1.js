registerChapterEN({
  id: 1,
  title: "Setting Up Python with VS Code",
  short: "VS Code Setup",
  summary: "Install Python and VS Code, then create and run your first Python file in a project folder. You will also learn print(), comments, and how to fix the most common setup problems.",
  objectives: [
    "Explain the different roles of the Python interpreter and a code editor (VS Code).",
    "Install Python, VS Code, and the Python extension, and verify that they are installed.",
    "Open a project folder, then create, save, and run a .py file.",
    "Display output with print() and write comments with #.",
    "Solve common problems that come up during installation and running code."
  ],
  keywords: ["Python", "interpreter", "VS Code", "extension", "PATH", "terminal", ".py", "print()", "comment (#)"],
  sections: [
    {
      title: "1. Python and the Development Environment",
      blocks: [
        { t: "p", text: "**Python** has a clean, readable syntax, which makes it the language most often recommended for people learning to program for the first time. It is used in many fields, including data analysis, artificial intelligence, web development, and task automation." },
        { t: "p", text: "To build programs in Python you need two things: a program that **runs your code (the interpreter)** and a program for **writing your code (the editor)**." },
        { t: "table", head: ["Tool", "Role", "Example"], rows: [
          ["Interpreter", "Reads your Python code line by line and has the computer execute it", "Python, installed from python.org"],
          ["Code editor / IDE", "Makes writing, saving, running, and debugging code convenient", "VS Code, IDLE, PyCharm"]
        ] },
        { t: "p", text: "In this course we use **VS Code (Visual Studio Code)**, a free editor that is the most widely used in the world. **IDLE**, which comes bundled with Python, is also handy for quick experiments." },
        { t: "table", head: ["Comparison", "IDLE", "VS Code"], rows: [
          ["Installation", "Installed automatically with Python", "Separate install + Python extension required"],
          ["Strengths", "Lightweight and ready to use right away", "Autocompletion, error highlighting, folder management, built-in terminal"],
          ["Best for", "Testing short snippets", "Assignments and projects with multiple files"]
        ] },
        { t: "tip", text: "The code runner on this learning site is a *practice* environment that runs Python inside your browser. For assignments and projects, get into the habit of writing code in VS Code yourself." }
      ]
    },
    {
      title: "2. Installing Python",
      blocks: [
        { t: "h", text: "Installing on Windows" },
        { t: "list", items: [
          "Go to **python.org** in your web browser and download the latest version (Python 3.x) from the `Downloads` menu.",
          "Run the installer you downloaded.",
          "On the first screen, be sure to check the **`Add python.exe to PATH`** box at the bottom.",
          "Click `Install Now` to install, and click `Close` when the completion screen appears."
        ] },
        { t: "warn", text: "If you don't check `Add python.exe to PATH`, the terminal will not be able to find the `python` command. If you already installed without checking it, run the installer again and choose `Modify`, or uninstall and reinstall." },
        { t: "h", text: "Installing on macOS" },
        { t: "p", text: "Download the macOS installer (.pkg) from python.org and follow the instructions. On macOS, you will often use the command **`python3`** instead of `python`." },
        { t: "h", text: "Checking the installation" },
        { t: "p", text: "On Windows, open `cmd` (Command Prompt) from the Start menu; on macOS, open `Terminal`. Then type the command below. If a version number appears, the installation succeeded." },
        { t: "code", noCheck: true, label: "Terminal (Command Prompt)", code: String.raw`python --version`, output: "Python 3.13.1",
          note: ["The version number depends on when you installed Python. Anything of the form `Python 3.x.x` is fine.", "On macOS, check with `python3 --version`."] }
      ]
    },
    {
      title: "3. Installing VS Code and the Python Extension",
      blocks: [
        { t: "h", text: "Installing VS Code" },
        { t: "list", items: [
          "Go to **code.visualstudio.com** and download VS Code for your operating system.",
          "During installation, on the `Select Additional Tasks` screen, it is convenient to check **`Add to PATH`** and **`Add \"Open with Code\" action to ... context menu`**.",
          "When installation finishes, launch VS Code."
        ] },
        { t: "h", text: "Installing the Python Extension" },
        { t: "p", text: "VS Code gains new features through extensions. To run Python code and use autocompletion, you need the **Python extension**." },
        { t: "list", items: [
          "Click the **Extensions icon** (four squares) in the Activity Bar on the left. Shortcut: `Ctrl + Shift + X`",
          "Type `Python` in the search box.",
          "Find the `Python` extension published by **Microsoft** and click `Install`.",
          "(Optional) Install a language pack if you'd like the menus displayed in another language."
        ] },
        { t: "warn", text: "There are many extensions with similar names. Make sure you install the official Python extension whose publisher is **Microsoft**." },
        { t: "h", text: "The VS Code Layout" },
        { t: "table", head: ["Area", "Location", "What it does"], rows: [
          ["Activity Bar", "Vertical icons on the far left", "Switches between Explorer, Search, Extensions, etc."],
          ["Explorer", "Left panel", "Lists the files in your project folder"],
          ["Editor", "Center", "Where you write code"],
          ["Terminal", "Bottom panel", "Runs commands and shows program output"],
          ["Status Bar", "Very bottom", "Shows the selected Python version (interpreter) and more"]
        ] }
      ]
    },
    {
      title: "4. Creating a Project Folder and Your First Python File",
      blocks: [
        { t: "p", text: "VS Code works **one folder at a time**. Create a single folder for this class and open it every session to add new files — that keeps everything organized." },
        { t: "list", items: [
          "Create a folder such as `python_class` on your Desktop or in Documents. (English-only folder names are recommended.)",
          "In VS Code, click **File → Open Folder** and select that folder. If you see 'Do you trust the authors of the files in this folder?', click `Yes, I trust the authors`.",
          "In the Explorer, click the **New File** icon and name the file `hello.py`.",
          "Type the code below into the editor and save with `Ctrl + S`."
        ] },
        { t: "warn", text: "A Python file must have the extension **`.py`**. If you name it `hello.txt` or just `hello`, VS Code will not recognize it as a Python file." },
        { t: "code", code: String.raw`print("Hello, Python!")
print("Nice to meet you, Python!")`, output: "Hello, Python!\nNice to meet you, Python!",
          note: ["On this site you can check the result right away with the ▶ Run button. Try it in VS Code too and confirm you get the same result."] },
        { t: "tip", text: "If you see a **white dot (●)** next to the file name on its tab, the file hasn't been saved yet. Turn on **File → Auto Save** and you'll never forget to save." }
      ]
    },
    {
      title: "5. Running Code in VS Code",
      blocks: [
        { t: "h", text: "Method ① Use the Run button" },
        { t: "p", text: "When you open a `.py` file, a **▷ triangle button (Run Python File)** appears in the top-right corner of the editor. Click it and the terminal opens at the bottom, showing the program's output." },
        { t: "h", text: "Method ② Run a command in the terminal" },
        { t: "p", text: "Open **Terminal → New Terminal** from the menu (shortcut **Ctrl + backtick**, the key to the left of 1) and type the following. The terminal's current location must be your project folder." },
        { t: "code", noCheck: true, label: "Terminal", code: String.raw`python hello.py`, output: "Hello, Python!\nNice to meet you, Python!" },
        { t: "h", text: "Selecting the Interpreter (Python Version)" },
        { t: "p", text: "If several versions of Python are installed on your computer, or the Run button doesn't work, select the interpreter yourself." },
        { t: "list", items: [
          "Open the **Command Palette** with `Ctrl + Shift + P`.",
          "Type `Python: Select Interpreter` and choose it.",
          "Pick the Python version you installed (e.g. `Python 3.13.x`) from the list. The selected version appears in the Status Bar at the bottom right."
        ] },
        { t: "h", text: "Handy Shortcuts" },
        { t: "table", head: ["Shortcut", "Action"], rows: [
          ["Ctrl + S", "Save file"],
          ["Ctrl + `", "Open/close terminal"],
          ["Ctrl + Shift + P", "Open Command Palette"],
          ["Ctrl + Shift + X", "Open Extensions view"],
          ["Ctrl + /", "Comment/uncomment selected lines"],
          ["Ctrl + + / Ctrl + -", "Zoom in/out"],
          ["Tab / Shift + Tab", "Indent / outdent"]
        ] },
        { t: "tip", text: "On macOS, use `Cmd (⌘)` instead of `Ctrl`. (Opening the terminal is Ctrl + backtick on macOS as well.)" }
      ]
    },
    {
      title: "6. print() and Comments",
      blocks: [
        { t: "h", text: "print() — Displaying Output" },
        { t: "p", text: "`print()` is a function that displays whatever is inside its parentheses. Text (a string) must be wrapped in **double quotes (\"\") or single quotes ('')**. Numbers are written without quotes, and for an expression, the calculated result is printed." },
        { t: "code", code: String.raw`print("I'm learning Python")
print('Single quotes work too')
print(2026)
print(3 + 4)
print()
print("A blank line appeared above")`, output: "I'm learning Python\nSingle quotes work too\n2026\n7\n\nA blank line appeared above",
          note: ["Leaving the parentheses empty, as in `print()`, prints a blank line.", "`print(3 + 4)` prints the result of the calculation, 7. `print(\"3 + 4\")` would print the text 3 + 4 exactly as written."] },
        { t: "p", text: "If you list several values separated by commas (`,`), they are printed on one line with a space between them." },
        { t: "code", code: String.raw`print("Age:", 20, "years")
print("1 + 2 =", 1 + 2)`, output: "Age: 20 years\n1 + 2 = 3" },
        { t: "h", text: "Comments (#) — Leaving Notes in Your Code" },
        { t: "p", text: "Anything written after `#` is a **comment**: Python skips it without running it. Use comments to explain your code or to temporarily stop a line from running." },
        { t: "code", code: String.raw`# My first Python program
print("Hello")   # print a greeting
# print("This line will not run")
print("World")`, output: "Hello\nWorld" },
        { t: "tip", text: "In VS Code, select several lines by dragging and press `Ctrl + /` to comment them all at once. Press it again to uncomment." },
        { t: "h", text: "Your First Error" },
        { t: "p", text: "If quotes or parentheses don't come in matching pairs, you get a **SyntaxError**. Make it a habit to read the **line number** in the error message and check that line." },
        { t: "code", code: String.raw`print("Hello)`, output: "SyntaxError: unterminated string literal",
          note: ["The closing quote is missing. Fix it to `print(\"Hello\")` and it runs normally.", "Python is case-sensitive. Writing `Print(\"Hello\")` causes a NameError."] }
      ]
    },
    {
      title: "7. Troubleshooting Common Problems",
      blocks: [
        { t: "p", text: "Here are problems many students run into while installing and running Python, along with their fixes. When you get stuck, check this table first." },
        { t: "table", head: ["Symptom", "Cause", "Fix"], rows: [
          ["'python' is not recognized as an internal or external command...", "PATH option was not checked during installation", "Rerun the installer → Modify, or reinstall with Add python.exe to PATH checked, then restart VS Code"],
          ["Typing python opens the Microsoft Store", "Windows app execution aliases are turned on", "Settings → Apps → Advanced app settings → App execution aliases: turn off python.exe and python3.exe"],
          ["The ▷ Run button doesn't appear", "Python extension not installed, or the file is not a .py file", "Install the Microsoft Python extension and check that the file extension is .py"],
          ["Changes to the code have no effect", "The file wasn't saved", "Save with Ctrl + S, or turn on Auto Save"],
          ["can't open file ... No such file or directory", "The terminal's location differs from the file's location", "Open the project folder with File → Open Folder, then run from a new terminal"],
          ["A notice says no interpreter could be found", "VS Code doesn't know where Python is installed", "Ctrl + Shift + P → Python: Select Interpreter"]
        ] },
        { t: "tip", text: "After installing Python or an extension, you often need to **close VS Code completely and reopen it** for the changes to take effect." }
      ]
    },
    {
      title: "8. Studying with This Learning Site",
      blocks: [
        { t: "p", text: "Each of the following chapters runs in the order **Concepts → Multiple Choice → Output Prediction → Coding Practice**. Using it alongside VS Code like this works well:" },
        { t: "list", items: [
          "Run the concept examples with ▶ on this site, then type the same code into VS Code yourself and run it. (**Typing it yourself** sticks in your memory far longer than copy-and-paste.)",
          "For code with `input()`, you can type values directly into the VS Code terminal. On this site, enter them in advance in the 'Input' box.",
          "For coding practice, you can write and test in VS Code first, then paste your finished code into this site and check it with **Grade**.",
          "Examples that don't work in a browser, such as turtle or winsound, should be practiced in VS Code or IDLE."
        ] },
        { t: "tip", text: "Save each chapter's file with the chapter number, like `ch02_variables.py` or `ch03_input_output.py`. They'll be easy to find when you study for exams." }
      ]
    }
  ],
  summaryPoints: [
    "To run Python code you need the **interpreter (Python)**; to write it you need an **editor (VS Code)**.",
    "When installing on Windows, always check **Add python.exe to PATH**. Verify with `python --version`.",
    "In VS Code, install the **Python extension** published by Microsoft.",
    "Open your project folder with File → Open Folder, and create files with the `.py` extension.",
    "Run with the ▷ button or `python filename.py` in the terminal. Save with `Ctrl + S` before running!",
    "`print()` displays output and `#` starts a comment. Wrap strings in quotes and keep them in matching pairs."
  ],
  quiz: [],
  predict: [],
  coding: []
});
