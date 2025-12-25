export const cLessons = [
  {
    id: 'c-intro',
    title: 'C Language: Introduction',
    subtitle: 'What C is and how programs run',
    content: [
      {
        type: 'p',
        text:
          'C is a compiled, general-purpose programming language. You write source code (a .c file), then a compiler translates it into machine code that can run on your computer.',
      },
      {
        type: 'p',
        text:
          'A C program typically starts executing from the main() function. Statements run from top to bottom unless you use control flow like if, loops, or function calls.',
      },
      {
        type: 'code',
        text:
          '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}',
      },
      {
        type: 'p',
        text:
          'The #include line imports standard library declarations. printf prints formatted text. Returning 0 usually means “success”.',
      },
    ],
  },
  {
    id: 'c-variables',
    title: 'Variables & Data Types',
    subtitle: 'int, float, char and naming rules',
    content: [
      {
        type: 'p',
        text:
          'A variable stores a value in memory. C is statically typed: you choose a type such as int (whole numbers), float/double (decimals), and char (single character).',
      },
      {
        type: 'code',
        text:
          'int age = 20;\nfloat price = 9.99f;\nchar grade = \'A\';\nchar letter = \'B\';',
      },
      {
        type: 'p',
        text:
          'Identifiers (variable names) can use letters, digits, and underscore, and must not start with a digit.',
      },
    ],
  },
  {
    id: 'c-io',
    title: 'Input & Output',
    subtitle: 'printf and scanf basics',
    content: [
      {
        type: 'p',
        text:
          'printf prints to the screen. scanf reads from the keyboard. Format specifiers connect types to input/output (e.g., %d for int).',
      },
      {
        type: 'code',
        text:
          '#include <stdio.h>\n\nint main(void) {\n    int x;\n    printf("Enter a number: ");\n    scanf("%d", &x);\n    printf("You entered: %d\\n", x);\n    return 0;\n}',
      },
      {
        type: 'p',
        text:
          'Notice &x: scanf needs the address of the variable so it can store the input into it.',
      },
    ],
  },
  {
    id: 'c-operators',
    title: 'Operators',
    subtitle: 'Arithmetic, comparison, logical',
    content: [
      {
        type: 'p',
        text:
          'Arithmetic: + - * / % (mod). Comparison: == != < <= > >=. Logical: && (and), || (or), ! (not).',
      },
      {
        type: 'code',
        text:
          'int a = 10, b = 3;\nint sum = a + b;\nint rem = a % b;\nint isBig = (a > b);\nint ok = (a > 0) && (b > 0);',
      },
    ],
  },
  {
    id: 'c-if',
    title: 'if / else',
    subtitle: 'Decision making',
    content: [
      {
        type: 'p',
        text:
          'Use if to run code only when a condition is true. else runs when the condition is false.',
      },
      {
        type: 'code',
        text:
          'int n = 7;\nif (n % 2 == 0) {\n    printf("Even\\n");\n} else {\n    printf("Odd\\n");\n}',
      },
    ],
  },
  {
    id: 'c-loops',
    title: 'Loops',
    subtitle: 'for, while, do-while',
    content: [
      {
        type: 'p',
        text:
          'Loops repeat code. for is great when you know how many times. while repeats while a condition is true. do-while runs at least once.',
      },
      {
        type: 'code',
        text:
          'for (int i = 0; i < 5; i++) {\n    printf("%d\\n", i);\n}\n\nint x = 3;\nwhile (x > 0) {\n    x--;\n}\n\ndo {\n    x++;\n} while (x < 3);',
      },
    ],
  },
  {
    id: 'c-functions',
    title: 'Functions',
    subtitle: 'Reusable code blocks',
    content: [
      {
        type: 'p',
        text:
          'Functions help you reuse logic and keep code organized. You declare a return type, a name, and parameters.',
      },
      {
        type: 'code',
        text:
          '#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    printf("%d\\n", add(2, 3));\n    return 0;\n}',
      },
    ],
  },
  {
    id: 'c-arrays',
    title: 'Arrays & Strings',
    subtitle: 'Indexing and null-terminated strings',
    content: [
      {
        type: 'p',
        text:
          'An array stores multiple values of the same type. Indexing starts at 0. In C, strings are arrays of char ending with a null terminator (\0).',
      },
      {
        type: 'code',
        text:
          'int a[5] = {5, 1, 4, 2, 8};\nchar name[] = "C Language";\nprintf("%d\\n", a[0]);\nprintf("%s\\n", name);',
      },
    ],
  },
  {
    id: 'c-pointers',
    title: 'Pointers (Basics)',
    subtitle: 'Addresses and * / & operators',
    content: [
      {
        type: 'p',
        text:
          'A pointer stores a memory address. & gets the address of a variable. * (dereference) gets the value at an address.',
      },
      {
        type: 'code',
        text:
          'int x = 10;\nint *p = &x;\nprintf("%d\\n", *p); // prints 10\n*p = 20;\nprintf("%d\\n", x);  // now x is 20',
      },
    ],
  },
];
