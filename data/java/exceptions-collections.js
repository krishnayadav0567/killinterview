(function () {
  const addTheory = (topicId, theory) => {
    window.JAVA_TOPIC_THEORY = window.JAVA_TOPIC_THEORY || {};
    window.JAVA_TOPIC_THEORY[topicId] = theory;
  };

  const addLearning = (topicId, topicName, section, items) => {
    items.forEach((item, index) => {
      window.JAVAQuestions.addLearning({
        id: `${topicId}-${section}-${String(index + 1).padStart(3, '0')}`,
        topicId,
        topicName,
        section,
        sectionOrder: index + 1,
        question: item[0],
        answer: item[1],
        explanation: item[2],
        codeExample: item[3] || None,
        realWorldUseCase: item[4],
        commonMistakes: item[5],
        interviewReadyAnswer: item[6]
      });
    });
  };

  const addQuizzes = (topicId, topicName, quizzes) => {
    quizzes.forEach((item, index) => {
      window.JAVAQuestions.addQuiz({
        id: `${topicId}-quiz-${String(index + 1).padStart(3, '0')}`,
        topicId,
        topicName,
        section: item[0],
        sectionOrder: index + 1,
        question: item[1],
        code: item[2],
        options: item[3],
        correctAnswer: item[4],
        explanation: item[5]
      });
    });
  };

  // ==========================================
  // TOPIC: exception-handling (Exception Handling)
  // ==========================================
  addTheory("exception-handling", {
  "introduction": "Exception handling in Java provides a structured, type-safe mechanism to detect, propagate, and recover from runtime anomalies. Mastering the Throwable hierarchy, checked vs unchecked exceptions, try-with-resources, suppressed exceptions, and finally block semantics is essential for building resilient production systems.",
  "sections": [
    {
      "title": "1. The Throwable Hierarchy & Checked vs Unchecked",
      "summary": "Java categorizes all throwables into Error, Checked Exceptions, and Unchecked Exceptions.",
      "points": [
        "Throwable is the root class of all exceptions and errors in the Java language.",
        "Error: Fatal JVM-level issues (OutOfMemoryError, StackOverflowError); applications should never attempt to catch or recover from Error.",
        "Exception: Conditions that reasonable applications might want to catch.",
        "RuntimeException (Unchecked): Programming errors, precondition violations, or contract bugs (NullPointerException, IllegalArgumentException). Neither throws clause nor catch block is mandated.",
        "Checked Exceptions: Subclasses of Exception excluding RuntimeException (IOException, SQLException). The compiler strictly enforces handling via try-catch or throws declaration."
      ],
      "nuances": [
        "Modern frameworks (Spring, Hibernate) wrap checked exceptions in unchecked RuntimeExceptions to avoid polluting business method signatures."
      ],
      "code": "try (FileInputStream fis = new FileInputStream(\"data.txt\")) {\n    fis.read();\n} catch (IOException e) {\n    throw new UncheckedIOException(\"Failed reading data\", e); // Wrap checked exception\n}"
    },
    {
      "title": "2. Try-With-Resources & Suppressed Exceptions",
      "summary": "Introduced in Java 7, try-with-resources guarantees deterministic cleanup of AutoCloseable resources.",
      "points": [
        "Any class implementing java.lang.AutoCloseable can be used in try-with-resources statements.",
        "Resources are closed in reverse order of declaration before any catch or finally blocks execute.",
        "Suppressed Exceptions: If both the try block and close() throw an exception, the try-block exception is thrown, while the close() exception is attached as a suppressed exception via `e.addSuppressed()`.",
        "Inspect suppressed exceptions using `e.getSuppressed()`."
      ],
      "nuances": [
        "A finally block is executed AFTER resources declared in try-with-resources are closed."
      ],
      "code": "try (ResourceA a = new ResourceA(); ResourceB b = new ResourceB()) {\n    a.process();\n} // b.close() runs first, then a.close() runs"
    },
    {
      "title": "3. The Finally Block: Traps and Nuances",
      "summary": "Finally guarantees execution except under catastrophic JVM termination.",
      "points": [
        "A finally block always executes whether an exception is thrown, caught, or not thrown.",
        "Putting a `return` or `throw` inside a finally block silently discards and overwrites any exception thrown in the try block (dangerous anti-pattern!).",
        "Finally does NOT execute if `System.exit(0)` is invoked, if the JVM crashes with a SIGKILL, or if an infinite loop locks the try block.",
        "Multi-catch: `catch (IOException | SQLException e)` catches multiple disjoint exceptions; the variable `e` is implicitly final."
      ],
      "nuances": [
        "Never put a return statement inside a finally block; it swallows all errors."
      ],
      "code": "// Anti-pattern: swallowed exception!\ntry {\n    throw new RuntimeException(\"Real error\");\n} finally {\n    return; // Overwrites and discards RuntimeException!\n}"
    }
  ],
  "takeaways": [
    "Never catch Throwable or Error; catch specific domain exceptions.",
    "Always use try-with-resources for I/O streams, database connections, and sockets.",
    "Preserve original root causes by chaining exceptions (`new CustomException(msg, cause)`).",
    "Never swallow exceptions with empty catch blocks or return statements inside finally blocks."
  ]
});
  addLearning("exception-handling", "Exception Handling", 'what', [
  [
    "What is the Throwable class hierarchy in Java?",
    "Throwable is the root superclass of all errors and exceptions; it branches into Error (fatal JVM conditions) and Exception (application conditions).",
    "Exception further branches into checked exceptions (IOException, SQLException) and unchecked exceptions (RuntimeException).",
    "Throwable -> Exception -> RuntimeException -> NullPointerException",
    "Structuring corporate exception frameworks and global error handlers.",
    "Thinking Error can be handled or recovered from in application code.",
    "Throwable is the root class, splitting into fatal Error and catchable Exception (checked and RuntimeException unchecked)."
  ],
  [
    "What is the difference between checked and unchecked exceptions?",
    "Checked exceptions are verified at compile time, requiring explicit try-catch or `throws` declaration; unchecked exceptions (RuntimeException and Error) are not checked at compile time.",
    "Checked exceptions represent recoverable external conditions (missing file, network timeout); unchecked exceptions represent programmatic bugs (NPE, index out of bounds).",
    "void read() throws IOException; vs int divide(int a, int b); // throws ArithmeticException",
    "Deciding whether API errors should be recoverable or fatal.",
    "Using checked exceptions for programmer bugs like null pointers or illegal arguments.",
    "Checked exceptions must be handled or declared at compile time; unchecked exceptions are RuntimeExceptions representing programming flaws."
  ],
  [
    "What is try-with-resources in Java?",
    "Try-with-resources is a language construct (Java 7+) that automatically closes resources implementing AutoCloseable at block termination.",
    "It ensures resources are closed deterministically without requiring verbose and error-prone finally blocks.",
    "try (BufferedReader br = new BufferedReader(new FileReader(\"f.txt\"))) { ... }",
    "Database connections, file streams, and network sockets.",
    "Assuming resources are closed in order of declaration (they close in reverse order).",
    "Try-with-resources automatically closes AutoCloseable resources in reverse declaration order, even if exceptions occur."
  ],
  [
    "What is a suppressed exception?",
    "A suppressed exception is an exception that occurred (e.g. during auto-closing a resource) while another primary exception was already being thrown.",
    "The JVM attaches the secondary exception to the primary exception using `e.addSuppressed()`, retrievable via `e.getSuppressed()`.",
    "Throwable[] suppressed = mainException.getSuppressed();",
    "Diagnosing secondary connection teardown failures during database query crashes.",
    "Assuming secondary exceptions during resource closing overwrite the primary exception.",
    "A suppressed exception is an exception caught during resource closing that the JVM attaches to the primary exception without overwriting it."
  ],
  [
    "What is multi-catch in Java?",
    "Multi-catch (Java 7+) allows a single catch block to catch multiple distinct exception types separated by a pipe (`|`).",
    "It eliminates duplicate error-handling code; the caught exception variable is implicitly `final`.",
    "catch (IOException | SQLException e) { log.error(\"I/O or DB error\", e); }",
    "Consolidating identical handling logic for disparate external service failures.",
    "Catching a parent and child exception together (e.g. `catch (IOException | FileNotFoundException e)` causes compile error).",
    "Multi-catch handles multiple unrelated exception types in a single block using a pipe (`|`), with an implicitly final variable."
  ],
  [
    "What is exception chaining?",
    "Exception chaining is the practice of wrapping a low-level exception inside a higher-level domain exception while preserving the original cause.",
    "It passes the original exception as the `cause` parameter to the new exception constructor (`new ServiceException(\"Failed\", e)`).",
    "catch (SQLException e) { throw new DataAccessException(\"Query failed\", e); }",
    "Enterprise layered architecture (keeping SQL details hidden from web controllers).",
    "Catching an exception and re-throwing a new exception without passing the original cause.",
    "Exception chaining wraps low-level errors into domain exceptions while preserving the full original stack trace."
  ],
  [
    "What is the difference between throw and throws?",
    "`throw` is an imperative keyword used to explicitly instantiate and throw an exception; `throws` is a declarative keyword in a method signature indicating potential checked exceptions.",
    "`throw new IOException();` vs `public void readFile() throws IOException`.",
    "throw new IllegalArgumentException(\"Invalid id\");",
    "Writing and documenting API methods.",
    "Using throws inside a method body or throw in a method signature.",
    "`throw` throws an exception instance; `throws` declares in the method signature that the method may raise that exception."
  ],
  [
    "Can a finally block fail to execute?",
    "Yes, finally does not execute if `System.exit()` is called, if the JVM crashes with a native error (SIGKILL), or if an infinite loop/deadlock prevents reaching finally.",
    "Otherwise, finally is guaranteed to execute even if try throws an exception or returns.",
    "System.exit(0); // finally block is skipped",
    "Understanding fatal JVM termination behavior.",
    "Believing finally ALWAYS executes under every conceivable physical circumstance.",
    "Finally executes in all normal flows except when System.exit() is called, the JVM process crashes, or an infinite loop occurs."
  ],
  [
    "What happens if both try and finally blocks contain return statements?",
    "The return statement in the finally block executes last and completely overrides and discards the return value or exception from the try block.",
    "This is a dangerous anti-pattern that hides bugs and swallows errors.",
    "try { return 1; } finally { return 2; } // returns 2!",
    "Understanding code smells and static analysis warnings.",
    "Placing return statements inside finally blocks.",
    "A return statement in a finally block overwrites and swallows any return value or thrown exception from the try block."
  ],
  [
    "What is an AutoCloseable vs Closeable interface?",
    "AutoCloseable (Java 7) defines `void close() throws Exception`; Closeable (Java 5) extends AutoCloseable and defines `void close() throws IOException`.",
    "AutoCloseable is more generic and can throw any Exception; Closeable is specialized for I/O and throws only IOException (or is idempotent).",
    "public class MyResource implements AutoCloseable { public void close() { ... } }",
    "Custom resource wrappers for third-party connections and pools.",
    "Assuming all AutoCloseable resources throw only IOException.",
    "AutoCloseable is the generic parent interface whose close() throws Exception; Closeable extends it and restricts close() to IOException."
  ]
]);
  addLearning("exception-handling", "Exception Handling", 'why', [
  [
    "Why should you never catch Throwable or Error?",
    "Errors represent severe, unrecoverable JVM conditions like `OutOfMemoryError` or `StackOverflowError` that indicate corrupt JVM state.",
    "Catching Throwable or Error prevents proper JVM shutdown and leaves the application in an unpredictable, unstable state.",
    "catch (Exception e) instead of catch (Throwable t)",
    "Robust server crash recovery and reliable container restarts.",
    "Writing `catch (Throwable t)` to prevent crashes in web services.",
    "Catching Throwable or Error traps fatal JVM failures, preventing clean restarts and leaving the process in a corrupt state."
  ],
  [
    "Why is catching Exception and swallowing it (empty catch block) an anti-pattern?",
    "Swallowing exceptions silently hides failures, making bugs impossible to detect, trace, or debug in production.",
    "At minimum, the exception must be logged with its full stack trace or converted to a domain exception.",
    "catch (Exception e) { /* empty */ } // Never do this!",
    "Production reliability and observability standards.",
    "Catching and doing nothing to make code 'clean' or pass tests.",
    "Empty catch blocks swallow failures silently, masking critical production bugs and rendering systems impossible to debug."
  ],
  [
    "Why did modern Java frameworks shift away from checked exceptions?",
    "Checked exceptions create boilerplate `throws` cascades through every architectural layer, tightly coupling high-level APIs to low-level implementation details.",
    "If a DAO method throws SQLException, every calling service, controller, and interface is forced to declare `throws SQLException`.",
    "Spring translates SQLException into unchecked DataAccessException.",
    "Modern framework architectures (Spring, Quarkus, Micronaut).",
    "Declaring throws Exception on every method signature out of frustration.",
    "Checked exceptions cause leaky abstractions and boilerplate; wrapping them in RuntimeExceptions preserves clean domain API layers."
  ],
  [
    "Why are resources closed in reverse order of declaration in try-with-resources?",
    "Resources declared later often depend on resources declared earlier (e.g. BufferedReader wrapping FileReader).",
    "Closing dependent outer wrappers before closing underlying inner streams prevents flush failures and stream corruption.",
    "try (FileReader fr = ...; BufferedReader br = new BufferedReader(fr))",
    "Safe stream chaining and connection pooling.",
    "Manually closing resources in forward order in legacy finally blocks.",
    "Closing in reverse order ensures outer dependent streams are flushed and closed before their underlying data sources."
  ],
  [
    "Why must exception root causes be passed when re-throwing custom exceptions?",
    "Omitting the original exception cause drops the original stack trace and line number where the real failure occurred, making troubleshooting agonizing.",
    "Passing `cause` allows debugging tools and loggers to output the entire 'Caused by:' traceback chain.",
    "throw new ServiceException(\"Order processing failed\", originalException);",
    "Enterprise observability, ELK logging, and error tracking systems.",
    "Writing `throw new CustomException(e.getMessage());` without passing `e` as the cause.",
    "Chaining the cause preserves the underlying root cause and line numbers in the printed stack trace."
  ],
  [
    "Why does `catch (IOException | FileNotFoundException e)` fail to compile?",
    "FileNotFoundException is a direct subclass of IOException; catching both in a multi-catch block is redundant and rejected by the compiler.",
    "Multi-catch only allows mutually disjoint (unrelated) exception types.",
    "catch (IOException | SQLException e) // valid: disjoint types",
    "Writing clean, concise multi-catch blocks.",
    "Including parent and child exceptions in the same multi-catch pipe.",
    "The compiler forbids redundant subtype catching in multi-catch blocks because the parent exception already subsumes the child."
  ],
  [
    "Why is the variable in a multi-catch block implicitly final?",
    "Because the variable can represent any of the specified exception types, reassigning it could violate type safety and invalidate subsequent handler guarantees.",
    "Making it implicitly final prevents re-assigning `e = new AnotherException()`.",
    "catch (IOException | SQLException e) { /* e is final */ }",
    "Type-safe compile-time verification.",
    "Attempting to assign a new value to the exception variable inside a multi-catch.",
    "The multi-catch variable is implicitly final to guarantee that its type remains strictly bounded to the declared disjoint alternatives."
  ],
  [
    "Why should exceptions not be used for normal control flow?",
    "Constructing an exception requires a costly JVM stack walk to populate the stack trace array (`fillInStackTrace()`), making it 100x slower than normal branching.",
    "Exceptions also obscure business logic and violate the principle of least astonishment.",
    "if (map.containsKey(key)) vs try { map.get(key).doSomething(); } catch (NullPointerException e)",
    "High-throughput algorithms and performance-sensitive microservices.",
    "Using exceptions to break out of nested loops or test dictionary membership.",
    "Constructing exceptions requires expensive stack trace population; using them for control flow destroys performance and clutters logic."
  ],
  [
    "Why should custom exception classes extend RuntimeException in most modern applications?",
    "Extending RuntimeException gives callers the flexibility to catch and handle the exception when appropriate without forcing verbose `throws` boilerplate everywhere.",
    "It aligns with standard enterprise architecture patterns (Spring, Jakarta EE).",
    "public class OrderNotFoundException extends RuntimeException { ... }",
    "Domain-driven design and REST API error mapping.",
    "Creating dozens of checked exceptions that clutter every service interface.",
    "Extending RuntimeException creates expressive domain exceptions without forcing boilerplate throws clauses throughout the codebase."
  ],
  [
    "Why does `Throwable.fillInStackTrace()` represent the primary performance cost of exceptions?",
    "When an exception is instantiated, the JVM must halt execution and walk the current thread's entire call stack to record class names, method names, and line numbers.",
    "If an exception is instantiated frequently in hot paths, stack walking severely degrades CPU throughput.",
    "Fast exceptions override `fillInStackTrace()` to return this without walking the stack.",
    "High-throughput parsers and network event loops.",
    "Instantiating thousands of exceptions per second for flow control.",
    "Walking the thread stack to record line numbers is CPU-intensive; it accounts for virtually all exception creation overhead."
  ]
]);
  addLearning("exception-handling", "Exception Handling", 'how', [
  [
    "How do you create a robust custom business exception in Java?",
    "Extend `RuntimeException`, declare standard constructors (message, cause, message+cause), and optionally add domain error codes.",
    "Always pass the `message` and `cause` to `super(message, cause)` to preserve exception chaining.",
    "public class InsufficientFundsException extends RuntimeException {\n    private final String accountId;\n    public InsufficientFundsException(String accountId, String message) {\n        super(message);\n        this.accountId = accountId;\n    }\n    public String getAccountId() { return accountId; }\n}",
    "Banking systems, domain entities, and REST API error handlers.",
    "Extending Exception without providing a constructor that accepts `Throwable cause`.",
    "Extend RuntimeException, implement constructors accepting message and cause, and store relevant domain context."
  ],
  [
    "How do you handle exceptions globally in a Spring Boot application?",
    "Annotate a class with `@RestControllerAdvice` and define `@ExceptionHandler` methods that map specific exceptions to HTTP status codes and error DTOs.",
    "This centralizes error handling and ensures consistent JSON responses across all REST controllers.",
    "@RestControllerAdvice\npublic class GlobalErrorHandler {\n    @ExceptionHandler(ResourceNotFoundException.class)\n    public ResponseEntity<ErrorDTO> handleNotFound(ResourceNotFoundException e) {\n        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ErrorDTO(e.getMessage()));\n    }\n}",
    "Enterprise REST microservice error handling.",
    "Writing manual try-catch blocks in every single controller method.",
    "Use `@RestControllerAdvice` with `@ExceptionHandler` methods to intercept and serialize exceptions into clean HTTP responses."
  ],
  [
    "How do you inspect suppressed exceptions in Java?",
    "Call `getSuppressed()` on the caught exception, which returns an array of `Throwable[]` containing any secondary exceptions that occurred during resource cleanup.",
    "Iterate over the array to log or diagnose underlying resource teardown failures.",
    "try (MyResource r = new MyResource()) {\n    r.run();\n} catch (Exception e) {\n    for (Throwable s : e.getSuppressed()) {\n        logger.warn(\"Suppressed error: \" + s.getMessage());\n    }\n}",
    "Auditing resource leaks and complex I/O pipeline failures.",
    "Ignoring suppressed exceptions, missing the real cause of unclosed sockets.",
    "Invoke `e.getSuppressed()` on the primary exception and iterate through the returned Throwable array to log secondary errors."
  ],
  [
    "How do you implement a lightweight 'StackTrace-less' exception for performance?",
    "Override `fillInStackTrace()` in your custom exception to return `this` without calling `super.fillInStackTrace()`.",
    "This eliminates the expensive JVM stack walk, allowing the exception to be created in nanoseconds.",
    "public class FastValidationException extends RuntimeException {\n    @Override\n    public synchronized Throwable fillInStackTrace() {\n        return this; // Do not walk stack!\n    }\n}",
    "Ultra-low-latency financial order routers and high-throughput input parsers.",
    "Using stacktrace-less exceptions for debugging unexpected production crashes.",
    "Override `fillInStackTrace()` to return `this`, bypassing the CPU-heavy thread stack walk for hot-path exceptions."
  ],
  [
    "How do you convert a checked exception into an unchecked exception cleanly?",
    "Catch the checked exception and throw a `RuntimeException` or `UncheckedIOException` wrapping the original exception as the cause.",
    "In Java 8+ lambdas, this allows stream operations to handle checked exceptions without breaking method signatures.",
    "try {\n    return Files.readAllBytes(path);\n} catch (IOException e) {\n    throw new UncheckedIOException(e);\n}",
    "Using I/O operations inside Stream `map()` operations.",
    "Catching checked exceptions in lambdas and returning null.",
    "Wrap the checked exception in a `RuntimeException` or `UncheckedIOException` and rethrow it."
  ],
  [
    "How do you log an exception properly with SLF4J / Logback?",
    "Pass the exception as the final argument to the logger method without using string concatenation (`{}` placeholder for message only).",
    "SLF4J automatically formats the message and prints the full exception stack trace as the last argument.",
    "logger.error(\"Failed processing order for user: {}\", userId, exception);",
    "Production logging standards across all enterprise applications.",
    "Writing `logger.error(\"Error: \" + e.getMessage())` (drops the entire stack trace!).",
    "Pass the exception as the last parameter to `logger.error(\"msg {}\", arg, e)` so the logger prints the full stack trace."
  ],
  [
    "How do you ensure a resource is closed even if an exception occurs in Java 6 legacy code?",
    "Declare the resource reference outside the try block, initialize it inside try, and in the finally block check for null before closing inside a nested try-catch.",
    "This demonstrates the pain that try-with-resources eliminated in Java 7.",
    "Connection conn = null;\ntry { conn = ds.getConnection(); ... } finally {\n    if (conn != null) try { conn.close(); } catch (SQLException e) { ... }\n}",
    "Maintaining legacy pre-Java 7 legacy systems.",
    "Closing without checking None, causing NullPointerException in finally.",
    "Declare reference outside try, close in finally inside an explicit null check and nested try-catch block."
  ],
  [
    "How does the JVM execute bytecode for try-with-resources?",
    "The compiler generates an internal bytecode exception table with synthetic local variables tracking primary exceptions and calls `addSuppressed()` on secondary close errors.",
    "It compiles down to standard try-catch-finally bytecode instructions with explicit suppression handling.",
    "Inspected via `javap -c` showing synthetic Throwable tracking and calls to AutoCloseable.close().",
    "Understanding compiler lowering and bytecode mechanics.",
    "Assuming try-with-resources is implemented natively by CPU hardware.",
    "The compiler synthesizes a detailed exception table with null checks, finally cleanup, and calls to `addSuppressed()`."
  ],
  [
    "How do you test that a specific exception is thrown in JUnit 5?",
    "Use `assertThrows(ExpectedException.class, () -> executable)`.",
    "It asserts that the lambda throws the expected exception and returns the exception instance for inspecting messages or domain fields.",
    "OrderException ex = assertThrows(OrderException.class, () -> service.cancelOrder(\"invalid\"));\nassertEquals(\"Order not found\", ex.getMessage());",
    "Automated unit test suites in CI/CD pipelines.",
    "Writing manual try-catch blocks with `fail(\"Should have thrown\")` in modern tests.",
    "Use `assertThrows(Class, Executable)` in JUnit 5 to assert exception types and verify error messages."
  ],
  [
    "How do you preserve original exception types when using Sneaky Throws in Lombok?",
    "Lombok's `@SneakyThrows` uses generic type erasure to trick the compiler into allowing checked exceptions to be thrown without declaring them.",
    "The bytecode executes a direct `athrow` instruction without wrapping the exception in a RuntimeException.",
    "@SneakyThrows(IOException.class)\npublic void run() { throw new IOException(); }",
    "Writing clean test code or implementing third-party interfaces with rigid signatures.",
    "Overusing @SneakyThrows in public business APIs, surprising callers with undeclared checked exceptions.",
    "@SneakyThrows uses generic type erasure tricks to throw checked exceptions without declaring them in method signatures."
  ]
]);
  addQuizzes("exception-handling", "Exception Handling", [
  [
    "output",
    "What is the output of this try-finally code?",
    "public class Main {\n    static int test() {\n        try {\n            return 1;\n        } finally {\n            return 2;\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(test());\n    }\n}",
    [
      "2",
      "1",
      "Compilation error",
      "Runtime Exception"
    ],
    0,
    "A return statement in a finally block takes precedence over and overwrites any return statement in the try block, returning 2."
  ],
  [
    "output",
    "What happens when this exception code executes?",
    "public class Main {\n    static void check() {\n        try {\n            throw new RuntimeException(\"A\");\n        } finally {\n            throw new RuntimeException(\"B\");\n        }\n    }\n    public static void main(String[] args) {\n        check();\n    }\n}",
    [
      "Throws RuntimeException: B",
      "Throws RuntimeException: A",
      "Throws both A and B",
      "Prints nothing"
    ],
    0,
    "An unhandled exception thrown in a finally block completely replaces and swallows any exception thrown in the try block, throwing 'B'."
  ],
  [
    "output",
    "What is the output of this try-with-resources closing order code?",
    "class Res implements AutoCloseable {\n    String name;\n    Res(String n) { name = n; }\n    public void close() { System.out.print(name + \" \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (Res r1 = new Res(\"R1\"); Res r2 = new Res(\"R2\")) {\n            System.out.print(\"Work \");\n        }\n    }\n}",
    [
      "Work R2 R1 ",
      "Work R1 R2 ",
      "R1 R2 Work ",
      "Compilation error"
    ],
    0,
    "Try-with-resources closes resources in reverse order of declaration after the try block finishes, printing 'Work R2 R1 '."
  ],
  [
    "output",
    "What happens when compiling this multi-catch code?",
    "public class Main {\n    public static void main(String[] args) {\n        try {\n            throw new java.io.FileNotFoundException(\"file\");\n        } catch (java.io.IOException | java.io.FileNotFoundException e) {\n            System.out.println(\"Caught\");\n        }\n    }\n}",
    [
      "Compilation error: The exception FileNotFoundException is already caught by the alternative IOException",
      "Prints Caught",
      "Runtime Exception",
      "Prints file"
    ],
    0,
    "Multi-catch prohibits catching an exception and its subtype in the same pipe because the parent exception already subsumes the child."
  ],
  [
    "output",
    "What is the output of this try-catch flow code?",
    "public class Main {\n    public static void main(String[] args) {\n        try {\n            int x = 5 / 0;\n        } catch (ArithmeticException e) {\n            System.out.print(\"Catch \");\n        } finally {\n            System.out.print(\"Finally \");\n        }\n        System.out.print(\"End\");\n    }\n}",
    [
      "Catch Finally End",
      "Catch Finally ",
      "Finally End",
      "Compilation error"
    ],
    0,
    "The ArithmeticException is caught, printing 'Catch ', then the finally block runs, printing 'Finally ', and normal execution continues, printing 'End'."
  ],
  [
    "what",
    "Which class is the ultimate root of all errors and exceptions in Java?",
    null,
    [
      "java.lang.Throwable",
      "java.lang.Exception",
      "java.lang.Error",
      "java.lang.RuntimeException"
    ],
    0,
    "java.lang.Throwable is the root class of all exceptions and errors."
  ],
  [
    "what",
    "Which of the following is an unchecked exception in Java?",
    null,
    [
      "NullPointerException",
      "IOException",
      "SQLException",
      "ClassNotFoundException"
    ],
    0,
    "NullPointerException extends RuntimeException and is therefore an unchecked exception."
  ],
  [
    "what",
    "In what order are resources closed in a try-with-resources statement?",
    null,
    [
      "In reverse order of their declaration",
      "In the exact order of declaration",
      "Random order determined by GC",
      "All closed simultaneously in parallel"
    ],
    0,
    "Resources in try-with-resources are closed in reverse order of declaration."
  ],
  [
    "what",
    "What interface must a custom resource implement to be managed by try-with-resources?",
    null,
    [
      "java.lang.AutoCloseable",
      "java.io.Serializable",
      "java.lang.Runnable",
      "java.lang.Cloneable"
    ],
    0,
    "Any resource used in try-with-resources must implement java.lang.AutoCloseable."
  ],
  [
    "what",
    "What happens to the exception variable `e` in a multi-catch statement `catch (A | B e)`?",
    null,
    [
      "It is implicitly final and cannot be reassigned",
      "It is converted to Object",
      "It can only be used once",
      "It is volatile"
    ],
    0,
    "The caught variable in a multi-catch block is implicitly final to prevent reassigning incompatible exception types."
  ],
  [
    "why",
    "Why should applications avoid catching `java.lang.Error`?",
    null,
    [
      "Errors indicate catastrophic JVM failures like OutOfMemoryError that applications cannot recover from",
      "Because catching Error causes compiler errors",
      "Errors do not have stack traces",
      "Errors are automatically caught by the OS"
    ],
    0,
    "Errors represent fatal system conditions; catching them leaves the JVM in an unstable, corrupted state."
  ],
  [
    "why",
    "Why is returning from inside a finally block considered a dangerous anti-pattern?",
    null,
    [
      "It discards and swallows any unhandled exceptions thrown in the try block",
      "It causes immediate OutOfMemoryError",
      "It is not allowed by the compiler",
      "It crashes the JVM process"
    ],
    0,
    "A return in a finally block overwrites the method return and silently swallows any exception thrown in try."
  ],
  [
    "why",
    "Why are suppressed exceptions attached to primary exceptions in try-with-resources?",
    null,
    [
      "To preserve the primary failure cause while still recording secondary close() errors",
      "To make exceptions run faster",
      "To encrypt exception messages",
      "To avoid printing stack traces"
    ],
    0,
    "Attaching suppressed exceptions ensures secondary errors during close() do not overwrite the primary business failure."
  ],
  [
    "why",
    "Why are unchecked exceptions preferred over checked exceptions in modern enterprise frameworks?",
    null,
    [
      "They avoid cluttering method signatures across all architectural layers with checked exception declarations",
      "Because unchecked exceptions run in native C++",
      "They take up less memory on the heap",
      "Because checked exceptions are deprecated in Java 17"
    ],
    0,
    "Checked exceptions force invasive boilerplate through intermediate layers; unchecked exceptions preserve clean API contracts."
  ],
  [
    "why",
    "Why does constructing an exception incur significant CPU overhead in hot paths?",
    null,
    [
      "The JVM must halt and traverse the entire call stack to populate line numbers and class names",
      "Exceptions write data to disk",
      "Exceptions trigger a Full GC cycle",
      "Exceptions acquire a global OS mutex"
    ],
    0,
    "Walking the thread call stack to populate stack trace elements is a CPU-intensive operation."
  ],
  [
    "how",
    "How do you inspect secondary exceptions that occurred during resource cleanup in try-with-resources?",
    null,
    [
      "Call e.getSuppressed() on the primary caught exception",
      "Call e.getCause()",
      "Inspect the JVM error log",
      "Call e.getSecondary()"
    ],
    0,
    "`e.getSuppressed()` returns an array of Throwable objects representing suppressed close() exceptions."
  ],
  [
    "how",
    "How do you preserve the root cause when throwing a custom domain exception?",
    null,
    [
      "Pass the caught exception as the cause parameter to the custom exception constructor",
      "Print the stack trace to console before throwing",
      "Store the exception in a static variable",
      "Convert the exception to a string"
    ],
    0,
    "Passing the caught exception to `super(message, cause)` chains the exception and preserves the full traceback."
  ],
  [
    "how",
    "How do you create a high-performance custom exception that avoids expensive stack-walking?",
    null,
    [
      "Override fillInStackTrace() to return this without calling super.fillInStackTrace()",
      "Declare all fields transient",
      "Extend java.lang.Error",
      "Make the class abstract"
    ],
    0,
    "Overriding `fillInStackTrace()` to return `this` bypasses the thread call stack walk."
  ],
  [
    "how",
    "How do you catch multiple unrelated checked exceptions with identical handling in a single block?",
    null,
    [
      "Use multi-catch with pipe syntax: catch (IOException | SQLException e)",
      "Write two separate try blocks",
      "Catch Object e",
      "Catch RuntimeException e"
    ],
    0,
    "The multi-catch syntax `catch (TypeA | TypeB e)` handles multiple disjoint exceptions in a single block."
  ],
  [
    "how",
    "How do you assert that a specific exception is thrown in a JUnit 5 test?",
    null,
    [
      "Use assertThrows(ExpectedException.class, () -> methodToTest())",
      "Wrap the call in a try-catch and assert true in catch",
      "Annotate the test with @ExceptionTest",
      "Use assertNull(methodToTest())"
    ],
    0,
    "`assertThrows()` asserts that a lambda throws the expected exception type and returns the exception for verification."
  ]
]);

  // ==========================================
  // TOPIC: collections (Collections Framework)
  // ==========================================
  addTheory("collections", {
  "introduction": "The Java Collections Framework (JCF) provides a unified, high-performance architecture for representing and manipulating collections of objects. It standardizes contracts for lists, sets, queues, and maps, decoupling data access algorithms from underlying data structures.",
  "sections": [
    {
      "title": "1. JCF Hierarchy & Core Contracts",
      "summary": "The framework splits into the java.util.Collection hierarchy and the separate java.util.Map hierarchy.",
      "points": [
        "Iterable -> Collection -> List (ordered, indexed, duplicates allowed), Set (unordered, unique elements), Queue/Deque (FIFO, LIFO, priority).",
        "Map (key-value pairs, unique keys) is NOT a subtype of Collection, but provides collection views (keySet, values, entrySet).",
        "Fail-Fast Iterators: Iterators throw ConcurrentModificationException if the collection is structurally modified during iteration via anything other than the iterator's own remove() method.",
        "Fail-Safe / Weakly Consistent: Concurrent collections (e.g. CopyOnWriteArrayList, ConcurrentHashMap) iterate over snapshots or weakly consistent views without throwing CME."
      ],
      "nuances": [
        "`modCount` field in AbstractList tracks structural modifications to detect concurrent modifications."
      ],
      "code": "List<String> list = new ArrayList<>(List.of(\"A\", \"B\"));\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n    if (it.next().equals(\"A\")) it.remove(); // Safe removal via Iterator\n}"
    },
    {
      "title": "2. Utility Classes: Collections & Arrays",
      "summary": "Static utility classes provide algorithms for sorting, searching, and wrapping collections.",
      "points": [
        "Collections.unmodifiableList() provides a read-only wrapper view around an existing collection.",
        "Collections.synchronizedList() wraps a collection with synchronized method blocks for thread safety.",
        "Arrays.asList() returns a fixed-size wrapper backed by the passed array (elements can be mutated, but cannot add/remove).",
        "List.of() (Java 9+) returns a truly immutable, compact, null-hostile list."
      ],
      "nuances": [
        "Arrays.asList() allows mutating elements via set(), which mutates the underlying original array; List.of() completely rejects mutation."
      ],
      "code": "List<String> fixed = Arrays.asList(\"a\", \"b\");\nfixed.set(0, \"z\"); // Allowed! Mutates backing array\n// fixed.add(\"c\"); // Throws UnsupportedOperationException\n\nList<String> immutable = List.of(\"a\", \"b\");\n// immutable.set(0, \"z\"); // Throws UnsupportedOperationException!"
    }
  ],
  "takeaways": [
    "Choose List for ordered sequences, Set for uniqueness, Queue for processing order, and Map for key-value lookups.",
    "Never mutate a collection with collection.remove() while iterating; use Iterator.remove() or collection.removeIf() to prevent ConcurrentModificationException.",
    "Prefer List.of() and Set.of() over Arrays.asList() for true immutability and null-safety."
  ]
});
  addLearning("collections", "Collections Framework", 'what', [
  [
    "What is the Java Collections Framework (JCF)?",
    "The JCF is a unified set of interfaces, implementations, and algorithms in `java.util` for storing and manipulating groups of objects.",
    "It provides standard interfaces (List, Set, Queue, Map) and reusable high-performance data structures (ArrayList, HashSet, HashMap).",
    "List<String> names = new ArrayList<>();",
    "Every Java application storing and processing groups of data in memory.",
    "Thinking Map is a sub-interface of Collection (Map is an independent root hierarchy).",
    "JCF is a standardized suite of interfaces, concrete classes, and algorithms for storing and processing object groups in memory."
  ],
  [
    "Why is Map not a sub-interface of Collection?",
    "Collection represents a group of individual elements, whereas Map represents key-value associations where each key maps to a value.",
    "Their fundamental operations and contracts differ: `Collection.add(E)` vs `Map.put(K, V)`.",
    "Map<String, Integer> map = new HashMap<>();",
    "Associative lookups, dictionary mapping, and indexing.",
    "Assuming Map implements Iterable (Map provides collection views like entrySet() that are iterable).",
    "Map models key-value pairs rather than individual elements, requiring distinct methods like put() that do not fit Collection's add() contract."
  ],
  [
    "What is a fail-fast iterator?",
    "A fail-fast iterator immediately throws `ConcurrentModificationException` if the collection is structurally modified during iteration by any means other than the iterator's own methods.",
    "It uses an internal `modCount` counter to detect modifications, failing immediately to prevent corrupted state.",
    "for (String s : list) { list.remove(s); } // Throws ConcurrentModificationException!",
    "Catching concurrency bugs or illegal loop modifications during development.",
    "Assuming fail-fast iterators are guaranteed to throw CME in multi-threaded code (they operate on a best-effort basis).",
    "A fail-fast iterator aborts iteration with ConcurrentModificationException as soon as it detects concurrent structural modification."
  ],
  [
    "What is a fail-safe / weakly consistent iterator?",
    "A fail-safe iterator traverses a clone, snapshot, or weakly consistent view of the collection, allowing modifications without throwing ConcurrentModificationException.",
    "Used in concurrent collections like `CopyOnWriteArrayList` and `ConcurrentHashMap`.",
    "CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();",
    "High-concurrency systems where reads heavily outnumber writes.",
    "Assuming fail-safe iterators always reflect mutations made after iteration began.",
    "A fail-safe iterator works on a snapshot or weakly consistent view, permitting concurrent modifications without throwing exceptions."
  ],
  [
    "What is the difference between `Arrays.asList()` and `List.of()`?",
    "`Arrays.asList()` returns a fixed-size wrapper backed by the passed array (set() is allowed and mutates the array); `List.of()` (Java 9+) returns a truly immutable list that rejects mutation and nulls.",
    "List.of() is compact and independent of the input array.",
    "List<String> a = Arrays.asList(\"x\"); List<String> b = List.of(\"x\");",
    "Safe immutable collection creation.",
    "Assuming Arrays.asList() creates an immutable copy (it allows set() mutations).",
    "Arrays.asList creates a fixed-size mutable-element view of an array; List.of creates an unmodifiable, null-hostile list."
  ],
  [
    "What is `modCount` in Java collections?",
    "modCount is a protected integer field in AbstractList and related classes that increments every time the collection undergoes a structural modification (add, remove, clear).",
    "Iterators record modCount at creation (`expectedModCount`); if `modCount != expectedModCount` during next(), CME is thrown.",
    "protected transient int modCount = 0;",
    "Internal concurrency and mutation validation.",
    "Resetting modCount manually.",
    "modCount is an internal counter tracking structural mutations to detect concurrent modifications during iteration."
  ],
  [
    "What is the difference between Comparable and Comparator?",
    "Comparable defines natural ordering within the domain class by implementing `compareTo(T)`; Comparator defines custom external ordering by implementing `compare(T, T)`.",
    "A class can have only one Comparable natural order, but unlimited external Comparator implementations.",
    "public class User implements Comparable<User> vs Comparator.comparing(User::getAge)",
    "Sorting users by default ID (Comparable) vs sorting by age or name (Comparator).",
    "Modifying domain class source code just to add an ad-hoc sorting strategy.",
    "Comparable defines intrinsic natural ordering via compareTo; Comparator defines pluggable external sorting via compare."
  ],
  [
    "What is the difference between List, Set, and Queue?",
    "List preserves insertion order, allows duplicates, and supports index-based random access; Set prohibits duplicate elements and has no guaranteed order; Queue processes elements in a specific order (FIFO/priority).",
    "ArrayList vs HashSet vs PriorityQueue.",
    "List<Task> log; Set<String> uniqueIps; Queue<Job> workQueue;",
    "Selecting optimal data structures based on uniqueness, ordering, and retrieval access patterns.",
    "Using a List and manually checking contains() instead of using a Set for uniqueness.",
    "List is ordered with duplicates; Set enforces uniqueness; Queue manages ordered processing."
  ],
  [
    "What is `Collections.unmodifiableList()` vs `List.copyOf()`?",
    "`Collections.unmodifiableList()` wraps an existing list in a read-only view that still reflects changes if the backing list is mutated; `List.copyOf()` (Java 10+) creates an independent unmodifiable snapshot.",
    "List.copyOf() also prohibits null elements.",
    "List<String> safe = List.copyOf(sourceList);",
    "Defensive programming and public API return types.",
    "Assuming unmodifiableList protects against mutations to the original source list reference.",
    "unmodifiableList is a read-only wrapper reflecting backing mutations; List.copyOf is an independent unmodifiable snapshot."
  ],
  [
    "What is `Collections.synchronizedList()` and how does it achieve thread safety?",
    "It wraps an existing collection in a synchronized wrapper where every public method is enclosed in a `synchronized(mutex)` block.",
    "However, manual synchronization on the wrapper is still mandatory when iterating over it.",
    "List<String> sync = Collections.synchronizedList(new ArrayList<>());",
    "Legacy thread-safe collection sharing.",
    "Iterating over a synchronizedList without synchronizing on it (causes CME or race conditions).",
    "It wraps methods with synchronized blocks on an internal mutex; explicit synchronization is still required during iteration."
  ]
]);
  addLearning("collections", "Collections Framework", 'why', [
  [
    "Why does `list.remove()` inside a foreach loop throw ConcurrentModificationException?",
    "The enhanced foreach loop compiles into an Iterator; calling `list.remove()` increments `modCount`, but the iterator's `expectedModCount` is not updated.",
    "On the next `iterator.next()` call, `modCount != expectedModCount` triggers ConcurrentModificationException.",
    "for (String s : list) list.remove(s); // CME",
    "One of the most frequent junior developer interview questions.",
    "Calling collection.remove() inside a foreach loop.",
    "The collection's modCount increments while the iterator's expectedModCount stays unchanged, failing the safety check on the next iteration."
  ],
  [
    "Why is `Iterator.remove()` safe while iterating?",
    "Because `Iterator.remove()` updates the collection AND updates its own `expectedModCount = modCount` to match.",
    "This keeps the iterator's state in sync with the underlying collection.",
    "Iterator<String> it = list.iterator(); while (it.hasNext()) { if (it.next().equals(\"x\")) it.remove(); }",
    "Filtering items from a collection during traversal.",
    "Using collection.remove() instead of iterator.remove().",
    "Iterator.remove() updates both the collection and the iterator's expectedModCount, keeping them in sync."
  ],
  [
    "Why is `Collection.removeIf()` (Java 8+) preferred over manual iterator loops?",
    "`removeIf(Predicate)` encapsulates the iterator loop, runs in linear O(n) time, and avoids boilerplate code.",
    "In ArrayList, `removeIf` is optimized to shift elements in a single pass instead of repeated array copying.",
    "list.removeIf(item -> item.isExpired());",
    "Cleaning up collections, filtering expired sessions or completed tasks.",
    "Writing manual while loops with iterators for simple condition removal.",
    "removeIf is concise, declarative, and optimized in collections like ArrayList to shift elements in a single pass."
  ],
  [
    "Why do `List.of()` and `Set.of()` reject null elements?",
    "Null elements in collections are the #1 cause of NullPointerExceptions and ambiguous API semantics (e.g. is `map.get(key)` absent or mapped to null?).",
    "Prohibiting nulls at the boundary enforces clean, predictable collection behavior.",
    "List.of(\"a\", null); // Throws NullPointerException immediately",
    "Modern robust API design.",
    "Attempting to store null in Java 9+ factory collections.",
    "Rejecting nulls eliminates ambiguity between missing elements and null values, preventing downstream NullPointerExceptions."
  ],
  [
    "Why does `PriorityQueue` not preserve FIFO order?",
    "`PriorityQueue` orders elements according to natural ordering (Comparable) or an explicit Comparator, using a binary heap structure.",
    "Elements are retrieved in priority order (lowest or highest first) regardless of insertion sequence.",
    "PriorityQueue<Integer> pq = new PriorityQueue<>(); // smallest element polled first",
    "Job scheduling, Dijkstra's algorithm, and top-K streaming elements.",
    "Expecting PriorityQueue to behave like a standard FIFO Queue.",
    "PriorityQueue is backed by a binary heap that continuously orders elements by priority, not insertion order."
  ],
  [
    "Why is manual synchronization required when iterating over `Collections.synchronizedList()`?",
    "Individual methods like `add()` and `get()` are synchronized, but iteration consists of multiple separate method calls (`hasNext()` followed by `next()`).",
    "Another thread could modify the collection between `hasNext()` and `next()`, causing ConcurrentModificationException unless the entire loop is synchronized.",
    "synchronized(syncList) { for (String s : syncList) { ... } }",
    "Legacy concurrent programming.",
    "Iterating over synchronizedList without wrapping in a synchronized block.",
    "Individual method calls are synchronized, but iteration is a multi-step composite action requiring an external lock over the entire loop."
  ],
  [
    "Why is `CopyOnWriteArrayList` ideal for read-heavy scenarios but terrible for write-heavy ones?",
    "Every mutation (add, set, remove) creates a brand-new copy of the underlying array, making writes expensive O(n) operations.",
    "However, read operations never require locks and iterate over frozen arrays without ever throwing ConcurrentModificationException.",
    "CopyOnWriteArrayList for event listeners and subscriber lists.",
    "Observer pattern implementations where listeners are registered once and notified thousands of times.",
    "Using CopyOnWriteArrayList in a high-frequency write buffer.",
    "Writes clone the entire backing array (O(n) memory and time), while reads are lock-free and blazing fast."
  ],
  [
    "Why should collections be programmed against interfaces (`List<T> list = new ArrayList<>()`)?",
    "It decouples client code from specific data structure mechanics, allowing you to swap `ArrayList` for `LinkedList` or immutable list with zero client edits.",
    "It adheres to the Dependency Inversion Principle and simplifies unit testing with mocks.",
    "List<Item> getItems(); vs ArrayList<Item> getItems();",
    "Clean architectural layering.",
    "Exposing concrete ArrayList types in method signatures and return types.",
    "Programming to interfaces isolates callers from concrete data structures and facilitates easy future optimization."
  ],
  [
    "Why does `Arrays.asList()` return a fixed-size list instead of a standard ArrayList?",
    "It returns a private static nested class inside `java.util.Arrays` that simply wraps the existing array reference without copying.",
    "Because it is backed directly by the fixed-length array, adding or removing elements is structurally impossible and throws UnsupportedOperationException.",
    "Arrays.asList(arr); // directly points to arr",
    "Bridging arrays to collection APIs for bulk operations.",
    "Calling `.add()` on the result of Arrays.asList().",
    "Arrays.asList is a lightweight wrapper around the fixed-length array; it cannot resize, so add and remove are forbidden."
  ],
  [
    "Why is `Collections.emptyList()` preferred over `new ArrayList<>()` for empty returns?",
    "`Collections.emptyList()` returns a shared, immutable singleton instance that requires zero heap allocation.",
    "Creating `new ArrayList<>()` allocates a new object header, reference array, and initial metadata every time.",
    "public List<User> getUsers() { if (empty) return Collections.emptyList(); ... }",
    "Zero-allocation empty collection returns across high-throughput services.",
    "Returning null instead of an empty collection (forces callers to write null checks).",
    "Collections.emptyList() returns a shared immutable singleton, eliminating redundant memory allocations."
  ]
]);
  addLearning("collections", "Collections Framework", 'how', [
  [
    "How do you safely remove elements from a Collection while iterating?",
    "Use `collection.removeIf(predicate)` in Java 8+, or use explicit `Iterator.remove()` in a while loop.",
    "Never call `collection.remove()` inside a foreach loop.",
    "list.removeIf(item -> item.getPrice() > 100);",
    "Filtering collections in service layers.",
    "Calling `list.remove(item)` inside an enhanced for loop.",
    "Use `collection.removeIf(predicate)` or explicit `iterator.remove()` to prevent ConcurrentModificationException."
  ],
  [
    "How do you sort a List using modern Java 8+ Comparator APIs?",
    "Call `list.sort(Comparator.comparing(...))` with method references, chaining with `thenComparing()` and `.reversed()` if needed.",
    "This is cleaner and faster than implementing legacy manual Comparator classes.",
    "users.sort(Comparator.comparing(User::getLastName).thenComparing(User::getFirstName).reversed());",
    "Multi-column sorting of search results and user tables.",
    "Writing verbose anonymous inner classes for basic field comparisons.",
    "Use `list.sort(Comparator.comparing(Type::getter))` to compose multi-level sorting logic concisely."
  ],
  [
    "How do you convert an array to an unmodifiable List in Java 9+?",
    "Use `List.of(array)` or `Arrays.stream(array).toList()`.",
    "This produces an immutable, null-hostile list that does not reflect future mutations to the original array.",
    "List<String> immutable = List.of(array);",
    "Securely returning arrays as collections in public APIs.",
    "Using `Arrays.asList(array)` and assuming it is immutable.",
    "Pass the array to `List.of(array)` to create an independent, unmodifiable list."
  ],
  [
    "How do you convert a Collection to an array cleanly in modern Java?",
    "In Java 11+, call `collection.toArray(String[]::new)` using constructor reference.",
    "Prior to Java 11, use `collection.toArray(new String[0])`.",
    "String[] arr = list.toArray(String[]::new);",
    "Passing collection data to legacy array-based APIs or cryptographic libraries.",
    "Passing a pre-sized array like `new String[list.size()]` (allocates an unnecessary extra array in modern JVMs).",
    "In Java 11+, use `collection.toArray(Type[]::new)` for clean, optimized array allocation."
  ],
  [
    "How do you find the intersection of two Sets in Java?",
    "Create a copy of the first Set and call `retainAll(secondSet)` on it.",
    "The copy will retain only elements that are also present in the second set.",
    "Set<String> intersection = new HashSet<>(setA);\nintersection.retainAll(setB);",
    "Finding common permissions, shared interests, or matching IDs.",
    "Mutating the original set directly with retainAll.",
    "Use `copySet.retainAll(targetSet)` to compute the mathematical intersection of two sets."
  ],
  [
    "How do you find the union of two Sets in Java?",
    "Create a copy of the first Set and call `addAll(secondSet)` on it.",
    "Because Sets enforce uniqueness, duplicate elements are automatically merged.",
    "Set<String> union = new HashSet<>(setA);\nunion.addAll(setB);",
    "Combining user roles, tag lists, or permission bundles.",
    "Iterating through sets and adding elements individually.",
    "Create a new HashSet with the first set and call `addAll(secondSet)` to merge unique elements."
  ],
  [
    "How do you safely iterate over a `Collections.synchronizedList()`?",
    "Enclose the entire iteration block in a `synchronized(syncList)` statement.",
    "This ensures no other thread can structurally modify the list between `hasNext()` and `next()` calls.",
    "List<String> syncList = Collections.synchronizedList(new ArrayList<>());\nsynchronized (syncList) {\n    for (String s : syncList) { System.out.println(s); }\n}",
    "Thread-safe traversal of shared lists.",
    "Iterating without synchronization and crashing with ConcurrentModificationException.",
    "Wrap the entire loop in `synchronized(syncList)` to guarantee mutual exclusion during iteration."
  ],
  [
    "How do you implement a bounded LIFO stack in Java?",
    "Use `ArrayDeque` via the `Deque` interface (`Deque<T> stack = new ArrayDeque<>()`); invoke `push()` and `pop()`.",
    "Never use the legacy `java.util.Stack` class, which extends Vector and synchronizes every operation.",
    "Deque<String> stack = new ArrayDeque<>(); stack.push(\"A\"); String top = stack.pop();",
    "Parsing expressions, depth-first search (DFS), undo operations.",
    "Using `java.util.Stack` in modern Java code.",
    "Use `ArrayDeque` with the `Deque` interface for high-performance, unsynchronized LIFO stack operations."
  ],
  [
    "How do you shuffle a List randomly in Java?",
    "Use `Collections.shuffle(list)` or `Collections.shuffle(list, random)`.",
    "It implements the Fisher-Yates algorithm in linear O(n) time.",
    "Collections.shuffle(deckOfCards);",
    "Card games, randomized testing, and sampling algorithms.",
    "Writing manual random swap loops.",
    "Invoke `Collections.shuffle(list)` to randomize element order in linear O(n) time."
  ],
  [
    "How do you create a singleton or empty collection efficiently?",
    "Use `Collections.singleton(item)`, `Collections.singletonList(item)`, `Collections.emptyList()`, or `Collections.emptySet()`.",
    "These return memory-efficient, immutable single-element or zero-element representations.",
    "return Collections.singletonList(user);",
    "Returning single results from search queries without allocating full ArrayLists.",
    "Allocating `new ArrayList<>()` to hold a single static element.",
    "Use `Collections.singletonList(item)` or `Collections.emptyList()` to avoid redundant array allocations."
  ]
]);
  addQuizzes("collections", "Collections Framework", [
  [
    "output",
    "What happens when this foreach removal code runs?",
    "java.util.List<String> list = new java.util.ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nfor (String s : list) {\n    if (s.equals(\"A\")) list.remove(s);\n}\nSystem.out.println(list);",
    [
      "ConcurrentModificationException",
      "[B]",
      "[]",
      "Compilation error"
    ],
    0,
    "Removing an element via list.remove() while iterating with a foreach loop increments modCount, causing next() to throw ConcurrentModificationException."
  ],
  [
    "output",
    "What is the output of this Arrays.asList code?",
    "String[] arr = {\"X\", \"Y\"};\njava.util.List<String> list = java.util.Arrays.asList(arr);\nlist.set(0, \"Z\");\nSystem.out.println(arr[0] + \" \" + list.get(0));",
    [
      "Z Z",
      "X Z",
      "Compilation error",
      "UnsupportedOperationException"
    ],
    0,
    "Arrays.asList wraps the array directly; modifying the list via set() alters the backing array, printing 'Z Z'."
  ],
  [
    "output",
    "What happens when calling add() on Arrays.asList()?",
    "java.util.List<String> list = java.util.Arrays.asList(\"A\", \"B\");\nlist.add(\"C\");\nSystem.out.println(list.size());",
    [
      "UnsupportedOperationException",
      "3",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Arrays.asList returns a fixed-size list; mutator methods that change capacity (add, remove) throw UnsupportedOperationException."
  ],
  [
    "output",
    "What happens when storing null in List.of()?",
    "java.util.List<String> list = java.util.List.of(\"A\", null);\nSystem.out.println(list.size());",
    [
      "NullPointerException",
      "2",
      "Compilation error",
      "UnsupportedOperationException"
    ],
    0,
    "Java 9+ List.of() is strictly null-hostile and throws NullPointerException immediately if any element is null."
  ],
  [
    "output",
    "What is the output of this removeIf code?",
    "java.util.List<Integer> nums = new java.util.ArrayList<>(java.util.List.of(1, 2, 3, 4, 5));\nnums.removeIf(n -> n % 2 == 0);\nSystem.out.println(nums);",
    [
      "[1, 3, 5]",
      "[2, 4]",
      "ConcurrentModificationException",
      "[]"
    ],
    0,
    "removeIf removes all elements matching the predicate (even numbers) safely in a single pass, leaving [1, 3, 5]."
  ],
  [
    "what",
    "Which interface in the Collections Framework guarantees unique elements?",
    null,
    [
      "java.util.Set",
      "java.util.List",
      "java.util.Queue",
      "java.util.Vector"
    ],
    0,
    "The `Set` interface models the mathematical set abstraction, forbidding duplicate elements."
  ],
  [
    "what",
    "Which exception is thrown when a collection is modified structurally while a fail-fast iterator traverses it?",
    null,
    [
      "ConcurrentModificationException",
      "IllegalStateException",
      "IndexOutOfBoundsException",
      "UnsupportedOperationException"
    ],
    0,
    "Structural modifications during fail-fast iteration trigger ConcurrentModificationException."
  ],
  [
    "what",
    "Which collection should be used instead of the legacy `java.util.Stack` class?",
    null,
    [
      "java.util.ArrayDeque",
      "java.util.Vector",
      "java.util.LinkedList",
      "java.util.PriorityQueue"
    ],
    0,
    "ArrayDeque is the modern, high-performance, unsynchronized replacement for Stack."
  ],
  [
    "what",
    "Which interface does Map implement in the Java Collections Framework?",
    null,
    [
      "None; Map is an independent root interface",
      "java.util.Collection",
      "java.lang.Iterable",
      "java.util.List"
    ],
    0,
    "Map is an independent root interface and does not implement Collection or Iterable."
  ],
  [
    "what",
    "What is the return type of `List.of()` in Java 9+?",
    null,
    [
      "An unmodifiable immutable list",
      "A standard java.util.ArrayList",
      "A synchronized list",
      "A LinkedList"
    ],
    0,
    "List.of() returns an unmodifiable, null-hostile immutable list."
  ],
  [
    "why",
    "Why does `Iterator.remove()` succeed while `list.remove()` fails inside a loop?",
    null,
    [
      "Iterator.remove() updates the iterator's internal expectedModCount to match the collection's modCount",
      "Iterator.remove() executes in a separate thread",
      "Iterator.remove() disables garbage collection",
      "list.remove() is deprecated"
    ],
    0,
    "Iterator.remove() keeps the iterator's expectedModCount synchronized with the collection's modCount."
  ],
  [
    "why",
    "Why is `CopyOnWriteArrayList` inefficient for write-heavy applications?",
    null,
    [
      "Every mutation clones the entire underlying array, resulting in O(n) memory and time overhead",
      "It locks the entire JVM during writes",
      "It writes data to disk",
      "It cannot store strings"
    ],
    0,
    "Mutations create a complete duplicate of the backing array, causing extreme memory churn on frequent writes."
  ],
  [
    "why",
    "Why do modern collection factories like `Set.of()` reject null elements?",
    null,
    [
      "To prevent NullPointerExceptions and remove ambiguity between missing elements and null values",
      "Because null takes up extra memory",
      "To support 64-bit JVMs",
      "Because null is not an Object"
    ],
    0,
    "Prohibiting nulls eliminates ambiguity and prevents downstream NullPointerExceptions in application code."
  ],
  [
    "why",
    "Why should callers avoid returning null instead of an empty collection?",
    null,
    [
      "Returning null forces every caller to write boilerplate null checks, risking NullPointerException",
      "null cannot be cast to List",
      "null breaks the JIT compiler",
      "null collections cannot be serialized"
    ],
    0,
    "Returning an empty collection (like Collections.emptyList()) allows callers to iterate safely without null checks."
  ],
  [
    "why",
    "Why does `Collections.synchronizedList()` require external synchronization during iteration?",
    null,
    [
      "Iteration is a multi-step composite operation; without an external lock, another thread could modify the list between hasNext() and next()",
      "Because synchronizedList removes all locks",
      "Because iteration is disabled by default",
      "It only synchronizes on read operations"
    ],
    0,
    "Individual method calls are synchronized, but traversing multiple elements requires holding the lock across the entire loop."
  ],
  [
    "how",
    "How do you sort a list of objects by multiple fields using Java 8+ Comparator?",
    null,
    [
      "list.sort(Comparator.comparing(Type::getField1).thenComparing(Type::getField2))",
      "Implement multiple Comparable interfaces",
      "Call Collections.sort() twice in a row",
      "Use a TreeMap"
    ],
    0,
    "`Comparator.comparing().thenComparing()` cleanly chains multiple sorting criteria."
  ],
  [
    "how",
    "How do you convert an ArrayList to an array in Java 11+?",
    null,
    [
      "list.toArray(String[]::new)",
      "list.toArray(new String[list.size()])",
      "(String[]) list.toArray()",
      "list.asArray()"
    ],
    0,
    "In Java 11+, `list.toArray(Type[]::new)` provides clean, allocation-optimized array creation."
  ],
  [
    "how",
    "How do you remove all null elements from an ArrayList in Java 8+?",
    null,
    [
      "list.removeIf(Objects::isNull)",
      "list.removeAll(null)",
      "list.clearNulls()",
      "Collections.removeNull(list)"
    ],
    0,
    "`list.removeIf(Objects::isNull)` removes all null elements in a single pass."
  ],
  [
    "how",
    "How do you create an unmodifiable snapshot of an existing List in Java 10+?",
    null,
    [
      "List.copyOf(existingList)",
      "Collections.unmodifiableList(existingList)",
      "existingList.clone()",
      "new ArrayList<>(existingList)"
    ],
    0,
    "`List.copyOf()` creates an independent, unmodifiable snapshot that rejects nulls."
  ],
  [
    "how",
    "How do you safely remove elements that match a condition without using iterators?",
    null,
    [
      "Call collection.removeIf(predicate)",
      "Use a standard for-each loop and call list.remove()",
      "Use an enhanced switch statement",
      "Call collection.retainAll(null)"
    ],
    0,
    "`collection.removeIf()` safely removes matching elements in linear time without explicit iterators."
  ]
]);

  // ==========================================
  // TOPIC: arraylist (ArrayList)
  // ==========================================
  addTheory("arraylist", {
  "introduction": "ArrayList is the most widely used collection in Java. It is a resizable-array implementation of the List interface, offering fast constant-time O(1) random access by index while automatically expanding its internal backing array as elements are added.",
  "sections": [
    {
      "title": "1. Internal Mechanics & Resizing Algorithm",
      "summary": "ArrayList is backed by an Object[] array that grows dynamically by 50%.",
      "points": [
        "Internal storage: `transient Object[] elementData;` holds the elements.",
        "Default Initial Capacity: 10 elements; however, empty ArrayLists use a shared empty array (`DEFAULTCAPACITY_EMPTY_ELEMENTDATA`) and allocate the 10-element array lazily on the first `add()` call.",
        "Growth Formula: `int newCapacity = oldCapacity + (oldCapacity >> 1);` which increases capacity by 50% (1.5x growth factor).",
        "Resizing uses `Arrays.copyOf()`, which invokes native `System.arraycopy()` to allocate a larger array and copy old elements."
      ],
      "nuances": [
        "Capacity is the length of the backing array; size is the number of actual elements currently stored. `size <= capacity`."
      ],
      "code": "// Growth calculation:\n// oldCapacity = 10 -> newCapacity = 10 + 5 = 15"
    },
    {
      "title": "2. Time Complexities & Memory Layout",
      "summary": "Understanding trade-offs between indexing, insertion, and deletion.",
      "points": [
        "Random access (`get(i)`, `set(i, val)`): O(1) constant time due to direct contiguous memory addressing.",
        "Append (`add(val)`): Amortized O(1); occasionally O(n) during a resize.",
        "Insertion/Deletion at index (`add(i, val)`, `remove(i)`): O(n) linear time because all elements to the right must be shifted via `System.arraycopy()`.",
        "CPU Cache Locality: Because elements are stored in a contiguous array, ArrayList maximizes CPU L1/L2 cache prefetching, vastly outperforming LinkedList even in many middle insertions for small collections."
      ],
      "nuances": [
        "`trimToSize()` trims capacity down to the current size, freeing unused buffer space."
      ],
      "code": "ArrayList<String> list = new ArrayList<>(1000); // Pre-size to prevent resizes!\nlist.add(\"data\");\nlist.trimToSize();"
    }
  ],
  "takeaways": [
    "ArrayList provides O(1) random access and amortized O(1) append, but O(n) for arbitrary insertions and deletions.",
    "The internal array grows by 50% (`oldCapacity + (oldCapacity >> 1)`) via native `System.arraycopy()`.",
    "Always pre-size ArrayList with an initial capacity when the approximate element count is known to avoid resize allocations."
  ]
});
  addLearning("arraylist", "ArrayList", 'what', [
  [
    "What is an ArrayList in Java?",
    "ArrayList is a resizable, dynamic-array implementation of the List interface found in `java.util`.",
    "It permits all elements including None, maintains insertion order, and provides fast index-based access.",
    "List<String> list = new ArrayList<>();",
    "Standard list storage across almost all enterprise applications.",
    "Assuming ArrayList is synchronized (it is unsynchronized).",
    "ArrayList is a dynamic array implementation providing fast O(1) indexed access and automatic 1.5x resizing."
  ],
  [
    "What is the default initial capacity of an ArrayList?",
    "The default initial capacity is 10 elements.",
    "In Java 8+, newly instantiated empty ArrayLists point to a shared empty array and allocate the 10-element array lazily upon the first `add()` call.",
    "new ArrayList<>() -> allocates 10 on first add()",
    "Memory conservation for empty collections.",
    "Assuming the 10-element array is allocated immediately upon `new ArrayList<>()`.",
    "The default capacity is 10, allocated lazily on the first element insertion."
  ],
  [
    "What is the growth factor of an ArrayList during resizing?",
    "The backing array grows by 50% of its current capacity (a 1.5x growth factor).",
    "The formula in source code is `newCapacity = oldCapacity + (oldCapacity >> 1)`.",
    "10 -> 15 -> 22 -> 33 -> 49 ...",
    "Predicting allocation behavior in performance-critical paths.",
    "Believing ArrayList doubles its capacity (Vector doubles, ArrayList grows by 50%).",
    "ArrayList grows by 50% using the bit-shift formula `oldCapacity + (oldCapacity >> 1)`."
  ],
  [
    "What is the difference between size and capacity in ArrayList?",
    "Size is the number of elements currently stored in the list (`list.size()`); capacity is the length of the internal backing array (`elementData.length`).",
    "Capacity is always greater than or equal to size.",
    "ArrayList with 3 items has size 3 and capacity 10.",
    "Memory estimation and avoiding premature resizes.",
    "Confusing list.size() with internal buffer capacity.",
    "Size is the number of actual elements stored; capacity is the total allocated length of the backing array."
  ],
  [
    "What is the time complexity of `get(index)` in ArrayList?",
    "O(1) constant time.",
    "Because array elements are stored contiguously in memory, the address of any element is calculated instantly via `baseAddress + (index * elementSize)`.",
    "String item = list.get(5);",
    "Instant random lookup by index.",
    "Thinking get(index) requires iteration.",
    "`get(index)` is O(1) constant time due to direct contiguous memory addressing."
  ],
  [
    "What is the time complexity of `add(element)` vs `add(index, element)`?",
    "`add(element)` is amortized O(1) constant time (rare O(n) on resize); `add(index, element)` is O(n) linear time.",
    "Inserting at an index requires shifting all subsequent elements to the right using `System.arraycopy()`.",
    "list.add(\"end\"); // O(1) vs list.add(0, \"start\"); // O(n)",
    "Choosing between appending at the tail vs inserting at the head.",
    "Assuming all add operations in ArrayList take the same time.",
    "Appending at the end is amortized O(1); inserting at an arbitrary index is O(n) due to element shifting."
  ],
  [
    "What does `trimToSize()` do in ArrayList?",
    "`trimToSize()` trims the capacity of the ArrayList instance to be the list's current size.",
    "It allocates a new array exactly matching `size` and copies elements, freeing wasted buffer space.",
    "list.trimToSize();",
    "Memory optimization after constructing large static lookup lists.",
    "Calling trimToSize() inside a loop that continues adding elements.",
    "`trimToSize()` shrinks the internal array to match the exact current size, minimizing memory footprint."
  ],
  [
    "What does `ensureCapacity(int minCapacity)` do?",
    "`ensureCapacity()` pre-allocates the internal array to hold at least `minCapacity` elements without triggering resizes.",
    "It prevents multiple intermediate array allocations when inserting a large known batch of elements.",
    "list.ensureCapacity(10000);",
    "Bulk loading data from files or databases.",
    "Assuming ensureCapacity changes the list's size (size remains unchanged).",
    "`ensureCapacity()` pre-expands the backing array to avoid costly incremental resizing during bulk insertions."
  ],
  [
    "How does ArrayList handle element deletion at an index?",
    "`remove(index)` copies elements from `index + 1` to `size - 1` one position to the left using `System.arraycopy()`, and sets the last slot to `null` for GC.",
    "This makes deletion an O(n) operation.",
    "String removed = list.remove(2);",
    "Cleaning up list items.",
    "Forgetting that removal requires shifting all subsequent elements.",
    "Removal shifts all subsequent elements to the left via System.arraycopy and clears the last slot for GC."
  ],
  [
    "Is ArrayList thread-safe?",
    "No, ArrayList is unsynchronized and not thread-safe.",
    "Concurrent modifications by multiple threads will lead to data corruption or `ConcurrentModificationException`.",
    "Use `CopyOnWriteArrayList` or `Collections.synchronizedList()` for concurrent use.",
    "High-concurrency shared state.",
    "Sharing standard ArrayList across threads without synchronization.",
    "ArrayList is not thread-safe; concurrent access requires external locking or CopyOnWriteArrayList."
  ]
]);
  addLearning("arraylist", "ArrayList", 'why', [
  [
    "Why does ArrayList grow by 1.5x instead of 2x like Vector?",
    "A 1.5x growth factor wastes less memory than 2x doubling while maintaining amortized O(1) append performance.",
    "Mathematically, growth factors less than the golden ratio (~1.618) allow the memory allocator to reuse previously deallocated array chunks in future allocations.",
    "10 -> 15 -> 22 -> 33 vs 10 -> 20 -> 40 -> 80",
    "Memory footprint optimization across large enterprise JVM heaps.",
    "Assuming 2x doubling is always mathematically superior.",
    "A 1.5x growth factor balances fast amortized append performance with minimal wasted heap space and memory chunk reuse."
  ],
  [
    "Why is ArrayList almost always faster than LinkedList in practice?",
    "ArrayList stores elements contiguously, maximizing CPU L1/L2 cache prefetching (spatial locality); LinkedList scatters nodes randomly across heap memory, causing constant CPU cache misses.",
    "Even with O(n) element shifting, copying contiguous memory via `System.arraycopy` (hardware SIMD instructions) is often faster than traversing scattered pointers in LinkedList.",
    "Iterating over ArrayList is 10x-50x faster than LinkedList.",
    "High-performance data processing pipelines.",
    "Choosing LinkedList simply because 'insertions are O(1) in theory'.",
    "Contiguous array storage maximizes CPU cache locality, making ArrayList dramatically faster than pointer-chasing in LinkedList."
  ],
  [
    "Why should developers specify an initial capacity for ArrayList?",
    "If the expected size is known, pre-sizing avoids multiple internal array allocations, garbage collection of old arrays, and element copy operations.",
    "Adding 10,000 elements to a default ArrayList triggers ~20 array resizes and copies thousands of elements redundantly.",
    "List<Order> orders = new ArrayList<>(expectedSize);",
    "Processing database result sets and bulk file imports.",
    "Instantiating default ArrayLists for known large datasets.",
    "Specifying initial capacity eliminates intermediate array reallocations and copies, boosting throughput."
  ],
  [
    "Why does ArrayList set the vacated array slot to `null` upon removal?",
    "To prevent memory leaks (loitering objects).",
    "If the reference were not set to None, the backing array would continue to hold a strong reference to the removed object, preventing garbage collection.",
    "elementData[--size] = null; // in ArrayList source",
    "Long-lived application lists and caches.",
    "Assuming removing an element automatically frees memory without clearing array slots.",
    "Setting vacated slots to null clears strong references, allowing the garbage collector to reclaim removed objects."
  ],
  [
    "Why is `elementData` declared `transient` in ArrayList?",
    "Because the backing array usually contains empty, unused capacity slots (e.g. size 5 in an array of 10).",
    "ArrayList provides custom `writeObject()` and `readObject()` methods that serialize only the actual elements up to `size`, saving bandwidth and disk space.",
    "private void writeObject(java.io.ObjectOutputStream s) { ... }",
    "Optimized network serialization and caching.",
    "Thinking transient fields can never be serialized.",
    "`elementData` is transient because custom serialization writes only actual elements, avoiding serializing empty buffer slots."
  ],
  [
    "Why does `remove(Object o)` take O(n) time in ArrayList?",
    "It must perform a linear search (`equals()`) from index 0 to find the matching element (O(n)), followed by `System.arraycopy` to shift subsequent elements left (O(n)).",
    "Both search and shift are linear operations.",
    "list.remove(\"target\");",
    "Cleaning lists by value.",
    "Assuming remove by object is as fast as map lookup.",
    "Removing an object requires a linear search to locate it plus a linear shift of all trailing elements."
  ],
  [
    "Why is `System.arraycopy()` faster than a manual Java for-loop?",
    "`System.arraycopy()` is a native C/assembly method that leverages low-level CPU hardware instructions (SIMD/memcpy) to copy blocks of memory directly.",
    "A manual Java loop incurs bytecode execution, bounds checking, and array pointer dereferencing on every single index.",
    "System.arraycopy(src, srcPos, dest, destPos, length);",
    "High-performance array manipulation.",
    "Writing manual loops to copy array elements.",
    "`System.arraycopy` is a native intrinsic method that moves memory blocks directly using optimized CPU hardware instructions."
  ],
  [
    "Why does `subList()` in ArrayList not create an independent copy?",
    "`subList(from, to)` returns a view (`SubList` inner class) backed directly by the parent ArrayList.",
    "Mutating the sublist mutates the parent list, and structurally mutating the parent list invalidates the sublist, causing CME on future sublist access.",
    "List<String> view = list.subList(0, 5);",
    "Windowing operations and pagination.",
    "Treating subList as an independent copy.",
    "subList returns a live view backed by the original list; modifying either affects the other."
  ],
  [
    "Why does ArrayList permit null elements while modern `List.of()` forbids them?",
    "ArrayList was introduced in Java 1.2 when permissive design was standard; `List.of()` was designed in Java 9 following modern fail-fast, null-hostile principles.",
    "Null in ArrayList can lead to subtle NullPointerExceptions during unboxing or stream operations.",
    "list.add(null); // Valid in ArrayList!",
    "Legacy interoperability.",
    "Assuming all List implementations permit null.",
    "ArrayList permits null for backward compatibility with Java 1.2, whereas modern List.of forbids nulls."
  ],
  [
    "Why does ArrayList use `clone()` to perform only a shallow copy?",
    "`super.clone()` duplicates the backing array, but the elements inside the new array point to the exact same objects in memory as the original list.",
    "Mutating an object inside the cloned list mutates that object in the original list.",
    "ArrayList<Item> copy = (ArrayList<Item>) list.clone();",
    "Prototyping lists of immutable objects.",
    "Assuming clone() deep-copies the elements inside the list.",
    "ArrayList.clone() duplicates the backing array but not the elements, creating a shallow copy."
  ]
]);
  addLearning("arraylist", "ArrayList", 'how', [
  [
    "How do you sort an ArrayList of custom objects by multiple fields?",
    "Use `list.sort(Comparator.comparing(User::getDepartment).thenComparing(User::getSalary))`.",
    "In Java 8+, `List.sort()` delegates to `Arrays.sort()` (TimSort algorithm), running in O(n log n) time.",
    "users.sort(Comparator.comparing(User::getName).thenComparingInt(User::getAge));",
    "Sorting UI tables and report outputs.",
    "Writing complex nested if-else compareTo methods.",
    "Use `list.sort(Comparator.comparing(...).thenComparing(...))` for multi-field sorting."
  ],
  [
    "How do you deduplicate an ArrayList while preserving insertion order?",
    "Pass the ArrayList to a `LinkedHashSet` and re-wrap it in a new ArrayList, or use stream distinct().",
    "LinkedHashSet guarantees uniqueness while preserving original insertion sequence in O(n) time.",
    "List<String> unique = new ArrayList<>(new LinkedHashSet<>(list));",
    "Deduplicating user inputs, search results, or imported CSV rows.",
    "Using nested loops to remove duplicates (O(n^2) time!).",
    "Wrap the list in a `LinkedHashSet` and convert back to an ArrayList to remove duplicates while preserving order."
  ],
  [
    "How do you make an ArrayList thread-safe?",
    "Use `Collections.synchronizedList(new ArrayList<>())` for simple locking, or use `CopyOnWriteArrayList` for read-heavy scenarios.",
    "For high-concurrency producer-consumer workflows, use `ConcurrentLinkedQueue` or `BlockingQueue`.",
    "List<String> sync = Collections.synchronizedList(new ArrayList<>());",
    "Sharing lists across threads in service layers.",
    "Using plain ArrayList across multiple worker threads.",
    "Wrap with `Collections.synchronizedList()` or use `CopyOnWriteArrayList` depending on read/write ratios."
  ],
  [
    "How do you iterate through an ArrayList backwards efficiently?",
    "Use `list.listIterator(list.size())` and invoke `hasPrevious()` and `previous()`, or use a reverse indexed for-loop.",
    "`ListIterator` supports bidirectional traversal and element replacement.",
    "ListIterator<String> it = list.listIterator(list.size());\nwhile (it.hasPrevious()) { System.out.println(it.previous()); }",
    "Undo operations, reverse chronological processing.",
    "Reversing the entire list in memory just to iterate backwards.",
    "Use `list.listIterator(list.size())` with `hasPrevious()` and `previous()` for bidirectional traversal."
  ],
  [
    "How do you partition an ArrayList into smaller sublists?",
    "Use `list.subList(fromIndex, toIndex)` in a loop, or use Google Guava `Lists.partition(list, size)`.",
    "Partitioning is essential for batching database inserts or API calls.",
    "for (int i = 0; i < list.size(); i += 100) {\n    List<Item> batch = list.subList(i, Math.min(i + 100, list.size()));\n    dao.batchInsert(batch);\n}",
    "Batch database operations, pagination, and parallel chunk processing.",
    "Writing manual element-by-element copy loops for batching.",
    "Use a loop with `list.subList(from, to)` to create sliding window batches without copying memory."
  ],
  [
    "How do you convert an ArrayList of integers to a primitive int array?",
    "Use `list.stream().mapToInt(Integer::intValue).toArray()`.",
    "This maps wrapper objects to an IntStream and dumps raw primitives into an `int[]`.",
    "int[] primitives = list.stream().mapToInt(i -> i).toArray();",
    "Passing collections to native libraries or numerical math engines.",
    "Manual looping with unboxing.",
    "Stream the list, call `mapToInt(Integer::intValue)`, and invoke `.toArray()`."
  ],
  [
    "How do you replace all occurrences of an element in an ArrayList?",
    "Use `Collections.replaceAll(list, oldVal, newVal)`.",
    "It iterates through the list in O(n) time and replaces matching elements using `equals()`.",
    "Collections.replaceAll(tags, \"deprecated\", \"legacy\");",
    "Data normalization and cleaning.",
    "Writing manual indexed loops to find and replace elements.",
    "Call `Collections.replaceAll(list, oldValue, newValue)` to replace matching values in linear time."
  ],
  [
    "How do you binary search an ArrayList efficiently?",
    "Ensure the ArrayList is sorted first, then invoke `Collections.binarySearch(list, key)`.",
    "Returns the index if found (O(log n)); returns `-(insertion point) - 1` if not found.",
    "Collections.sort(list);\nint idx = Collections.binarySearch(list, \"target\");",
    "High-speed lookups in large, sorted in-memory lists.",
    "Calling binarySearch on an unsorted list (produces undefined results).",
    "Sort the list first, then invoke `Collections.binarySearch(list, key)` for O(log n) lookup."
  ],
  [
    "How do you remove duplicates from an ArrayList in-place without preserving order?",
    "Convert or dump into a `HashSet`, clear the list, and call `addAll()`.",
    "Runs in O(n) time but destroys original insertion ordering.",
    "Set<String> set = new HashSet<>(list);\nlist.clear();\nlist.addAll(set);",
    "Fast deduplication when ordering is completely irrelevant.",
    "Using nested loops to remove duplicates in place.",
    "Dump elements into a HashSet, clear the list, and call `addAll()`."
  ],
  [
    "How do you create an ArrayList containing repeated elements?",
    "Use `Collections.nCopies(count, element)` wrapped in `new ArrayList<>()`.",
    "`Collections.nCopies` returns a lightweight immutable view of n references to a single element.",
    "List<String> list = new ArrayList<>(Collections.nCopies(10, \"default\"));",
    "Initializing test datasets, default matrix rows, or padding lists.",
    "Writing loops to add the same element 10 times.",
    "Wrap `Collections.nCopies(count, element)` in `new ArrayList<>()` to initialize repeated elements."
  ]
]);
  addQuizzes("arraylist", "ArrayList", [
  [
    "output",
    "What is the output of this remove by int vs Integer code?",
    "java.util.List<Integer> list = new java.util.ArrayList<>();\nlist.add(10);\nlist.add(20);\nlist.add(30);\nlist.remove(1);\nlist.remove(Integer.valueOf(10));\nSystem.out.println(list);",
    [
      "[30]",
      "[20, 30]",
      "[10, 30]",
      "IndexOutOfBoundsException"
    ],
    0,
    "list.remove(1) invokes remove(int index), removing 20 at index 1. list.remove(Integer.valueOf(10)) invokes remove(Object), removing value 10. Only [30] remains."
  ],
  [
    "output",
    "What happens when mutating subList and parent list?",
    "java.util.List<String> list = new java.util.ArrayList<>(java.util.List.of(\"A\", \"B\", \"C\"));\njava.util.List<String> sub = list.subList(0, 2);\nlist.add(\"D\");\nSystem.out.println(sub.size());",
    [
      "ConcurrentModificationException",
      "2",
      "3",
      "Compilation error"
    ],
    0,
    "Modifying the parent list structurally (add(\"D\")) after creating a sublist invalidates the sublist's internal modCount, causing sub.size() to throw ConcurrentModificationException."
  ],
  [
    "output",
    "What is the output of this subList mutation code?",
    "java.util.List<String> list = new java.util.ArrayList<>(java.util.List.of(\"A\", \"B\", \"C\"));\njava.util.List<String> sub = list.subList(0, 2);\nsub.remove(0);\nSystem.out.println(list);",
    [
      "[B, C]",
      "[A, B, C]",
      "[A, C]",
      "ConcurrentModificationException"
    ],
    0,
    "subList is a live view; mutating the sublist (sub.remove(0)) mutates the backing parent list, leaving [B, C]."
  ],
  [
    "output",
    "What is printed by this ensureCapacity code?",
    "java.util.ArrayList<Integer> list = new java.util.ArrayList<>();\nlist.ensureCapacity(100);\nSystem.out.println(list.size());",
    [
      "0",
      "100",
      "10",
      "Compilation error"
    ],
    0,
    "ensureCapacity adjusts the internal array capacity, but the actual logical size of the list remains 0 until elements are added."
  ],
  [
    "output",
    "What happens when removing from an empty ArrayList by index?",
    "java.util.List<String> list = new java.util.ArrayList<>();\nlist.remove(0);",
    [
      "IndexOutOfBoundsException",
      "null",
      "Returns false",
      "Compilation error"
    ],
    0,
    "Calling remove(0) on an empty list throws IndexOutOfBoundsException because index 0 is >= size 0."
  ],
  [
    "what",
    "What is the default initial capacity of an ArrayList in Java?",
    null,
    [
      "10",
      "16",
      "0",
      "1"
    ],
    0,
    "The default initial capacity is 10, allocated on the first add() operation."
  ],
  [
    "what",
    "By what percentage does an ArrayList grow when its backing array is full?",
    null,
    [
      "50% (1.5x)",
      "100% (2x)",
      "25% (1.25x)",
      "10 elements"
    ],
    0,
    "ArrayList increases its capacity by 50% using `oldCapacity + (oldCapacity >> 1)`."
  ],
  [
    "what",
    "What is the time complexity of `get(int index)` in an ArrayList?",
    null,
    [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n^2)"
    ],
    0,
    "Random access by index is constant time O(1) due to contiguous array memory."
  ],
  [
    "what",
    "Which method copies an ArrayList's elements natively in the JVM?",
    null,
    [
      "System.arraycopy()",
      "Arrays.copy()",
      "CPU.copyMemory()",
      "Runtime.arrayCopy()"
    ],
    0,
    "System.arraycopy() is a native intrinsic method used to shift and resize array buffers."
  ],
  [
    "what",
    "What is the difference between list.remove(1) and list.remove(Integer.valueOf(1))?",
    null,
    [
      "remove(1) removes by index; remove(Integer) removes by object value",
      "Both remove by index",
      "Both remove by value",
      "remove(Integer) throws an exception"
    ],
    0,
    "remove(int) is an overloaded method for index removal; remove(Object) searches for and removes by value."
  ],
  [
    "why",
    "Why does inserting an element at index 0 of an ArrayList take O(n) time?",
    null,
    [
      "All existing elements must be shifted one position to the right using System.arraycopy",
      "ArrayList must rehash all elements",
      "It causes an immediate garbage collection",
      "ArrayList is immutable at index 0"
    ],
    0,
    "Inserting at index 0 requires shifting every existing element to the next slot, taking linear time."
  ],
  [
    "why",
    "Why does ArrayList outperform LinkedList in iteration and traversal?",
    null,
    [
      "Contiguous memory storage maximizes CPU L1/L2 cache prefetching (cache locality)",
      "ArrayList is compiled to machine code while LinkedList is interpreted",
      "LinkedList uses 64-bit pointers only",
      "ArrayList methods are inlined by default"
    ],
    0,
    "Contiguous memory layout enables hardware CPU cache prefetching, whereas LinkedList nodes cause cache misses."
  ],
  [
    "why",
    "Why does ArrayList declare its internal `elementData` array as `transient`?",
    null,
    [
      "Custom serialization writes only non-empty elements up to size, saving space and bandwidth",
      "To prevent elements from being cloned",
      "Because arrays cannot be serialized",
      "To hide elements from reflection"
    ],
    0,
    "Declaring elementData transient allows custom writeObject() to serialize only actual elements, skipping empty buffer slots."
  ],
  [
    "why",
    "Why should ArrayList capacity be pre-sized when loading large datasets?",
    null,
    [
      "To avoid frequent array reallocation and element copying during resizing",
      "To prevent OutOfMemoryError immediately",
      "Because pre-sized lists are automatically synchronized",
      "To make get() faster"
    ],
    0,
    "Pre-sizing eliminates repeated array expansions and reduces memory allocation churn."
  ],
  [
    "why",
    "Why does `subList()` throw ConcurrentModificationException if the parent list is modified?",
    null,
    [
      "The sublist detects that the parent list's modCount has changed since the sublist was created",
      "Because sublists are stored on disk",
      "Because sublists run in separate threads",
      "subList is deprecated"
    ],
    0,
    "The sublist expects the parent's modCount to remain constant; modifying the parent invalidates the sublist."
  ],
  [
    "how",
    "How do you reduce an ArrayList's capacity to match its current size?",
    null,
    [
      "Call list.trimToSize()",
      "Call list.compact()",
      "Call list.shrink()",
      "Use Collections.trim(list)"
    ],
    0,
    "`list.trimToSize()` allocates a new array exactly matching current size and discards unused capacity."
  ],
  [
    "how",
    "How do you pre-allocate an ArrayList to avoid resizes when adding 5,000 items?",
    null,
    [
      "Pass 5000 to the constructor: new ArrayList<>(5000)",
      "Call list.setSize(5000)",
      "Set JVM flag -XX:ArrayListCapacity=5000",
      "Use Collections.expand(list, 5000)"
    ],
    0,
    "Passing the expected size to `new ArrayList<>(initialCapacity)` pre-allocates the backing array."
  ],
  [
    "how",
    "How do you reverse an ArrayList in-place?",
    null,
    [
      "Call Collections.reverse(list)",
      "Call list.reverse()",
      "Use list.descendingIterator()",
      "Sort with Collections.reverseOrder()"
    ],
    0,
    "`Collections.reverse(list)` reverses elements in-place in linear O(n) time."
  ],
  [
    "how",
    "How do you search for an element in a sorted ArrayList in O(log n) time?",
    null,
    [
      "Use Collections.binarySearch(list, key)",
      "Use list.contains(key)",
      "Use list.indexOf(key)",
      "Filter with Stream API"
    ],
    0,
    "`Collections.binarySearch()` performs a binary search on a sorted list in O(log n) time."
  ],
  [
    "how",
    "How do you replace an element at a specific index in an ArrayList?",
    null,
    [
      "Call list.set(index, element)",
      "Call list.add(index, element)",
      "Call list.replace(index, element)",
      "Use list[index] = element"
    ],
    0,
    "`list.set(index, element)` replaces the element at the specified position and returns the old element."
  ]
]);

  // ==========================================
  // TOPIC: linkedlist (LinkedList)
  // ==========================================
  addTheory("linkedlist", {
  "introduction": "LinkedList in Java is a doubly-linked list implementation of the List and Deque interfaces. It stores elements in individual Node objects containing pointers to previous and next elements, providing constant-time O(1) insertions and removals at the head and tail, but suffering from O(n) random access and poor CPU cache locality.",
  "sections": [
    {
      "title": "1. Node Architecture & Memory Layout",
      "summary": "Every element is wrapped in a distinct heap-allocated Node object.",
      "points": [
        "Internal Node structure: `private static class Node<E> { E item; Node<E> next; Node<E> prev; }`",
        "Memory Overhead: Each node consumes ~24 bytes of object header and pointer overhead on a 64-bit JVM with compressed oops, compared to 4-8 bytes per pointer in ArrayList.",
        "Cache Misses: Nodes are allocated randomly across the heap, causing CPU L1/L2 cache prefetching to fail (pointer chasing).",
        "Implements both List (indexed sequence) and Deque (double-ended queue / stack / FIFO queue)."
      ],
      "nuances": [
        "Index lookups traverse from either the head or tail depending on which is closer: `index < (size >> 1)`."
      ],
      "code": "LinkedList<String> list = new LinkedList<>();\nlist.addFirst(\"Head\"); // O(1)\nlist.addLast(\"Tail\");   // O(1)\nlist.get(50);          // O(n) traversal"
    },
    {
      "title": "2. Time Complexities & ArrayList Comparison",
      "summary": "LinkedList excels at queue boundaries but loses to ArrayList for almost all general use cases.",
      "points": [
        "`addFirst()`, `addLast()`, `removeFirst()`, `removeLast()`: O(1) constant time.",
        "`get(index)`, `set(index)`: O(n) linear traversal.",
        "Arbitrary insertion `add(index, val)`: O(n) because navigating to the index requires linear traversal, even though node pointer swapping is O(1).",
        "Modern alternative: For stacks and queues, `ArrayDeque` is consistently faster and uses less memory than `LinkedList`."
      ],
      "nuances": [
        "Rarely recommended in modern Java; ArrayList and ArrayDeque outperform LinkedList in virtually every practical scenario."
      ],
      "code": "Deque<String> queue = new ArrayDeque<>(); // Preferred over LinkedList for FIFO/Stack"
    }
  ],
  "takeaways": [
    "LinkedList is a doubly-linked list providing O(1) head/tail insertion/deletion, but O(n) indexed access.",
    "Each element incurs a 24-byte Node object overhead, scattering memory across the heap.",
    "Prefer ArrayDeque for queues and stacks, and ArrayList for general list storage."
  ]
});
  addLearning("linkedlist", "LinkedList", 'what', [
  [
    "What is a LinkedList in Java?",
    "LinkedList is a doubly-linked list implementation of the `List` and `Deque` interfaces in `java.util`.",
    "Each element is stored in an independent Node object containing references to the element, previous node, and next node.",
    "LinkedList<String> list = new LinkedList<>();",
    "Implementing FIFO queues, undo stacks, or browser history back/forward navigation.",
    "Assuming LinkedList provides fast random access.",
    "LinkedList is a doubly-linked list offering O(1) head/tail operations and implementing both List and Deque."
  ],
  [
    "What is the internal Node structure in LinkedList?",
    "A static nested class `Node<E>` with three fields: `E item`, `Node<E> next`, and `Node<E> prev`.",
    "It links adjacent elements in both forward and backward directions.",
    "private static class Node<E> { E item; Node<E> next; Node<E> prev; }",
    "Understanding memory footprint and pointer chasing.",
    "Believing LinkedList is a singly-linked list.",
    "LinkedList is doubly-linked, with each Node containing an element and pointers to both next and previous nodes."
  ],
  [
    "What is the time complexity of `get(index)` in LinkedList?",
    "O(n) linear time.",
    "LinkedList cannot compute memory offsets directly; it must iterate node-by-node from the head or tail until it reaches the index.",
    "String val = list.get(100); // Traverses 100 node pointers",
    "Evaluating access performance.",
    "Assuming get() is O(1) because it implements List.",
    "`get(index)` is O(n) linear time because it requires traversing node pointers."
  ],
  [
    "How does LinkedList optimize indexed access internally?",
    "It checks whether `index < (size >> 1)`: if true, it traverses forward from the head; if false, it traverses backward from the tail.",
    "While still O(n), this halves the average traversal distance to at most `size / 2` nodes.",
    "Node<E> x = (index < (size >> 1)) ? first : last;",
    "Internal performance optimization for mid-point lookups.",
    "Thinking it makes random access O(log n).",
    "LinkedList optimizes indexed lookups by starting from either the head or tail, whichever is closer."
  ],
  [
    "What interfaces does LinkedList implement?",
    "`List<E>`, `Deque<E>`, `Cloneable`, and `Serializable`.",
    "Because it implements Deque (Double Ended Queue), it functions as a FIFO queue, LIFO stack, and indexed list simultaneously.",
    "Deque<String> queue = new LinkedList<>();",
    "Multi-role utility in legacy systems.",
    "Using Stack instead of Deque.",
    "LinkedList implements both List and Deque, enabling both indexed access and queue/stack operations."
  ],
  [
    "What is the memory overhead of a single node in LinkedList?",
    "Approximately 24 bytes of overhead per node on a 64-bit JVM with Compressed OOPs (12 bytes object header + 3 pointers * 4 bytes each = 24 bytes), plus the element itself.",
    "In contrast, ArrayList uses only 4 bytes per pointer in its contiguous array.",
    "LinkedList uses ~6x more memory overhead per element than ArrayList.",
    "Designing high-density in-memory caches.",
    "Ignoring node overhead when storing millions of small numbers.",
    "Each LinkedList node carries ~24 bytes of object header and pointer overhead, far exceeding ArrayList."
  ],
  [
    "What are `poll()`, `peek()`, and `offer()` in LinkedList?",
    "`offer()` inserts at the tail (returns false if full); `peek()` inspects the head (returns null if empty); `poll()` removes and returns the head (returns null if empty).",
    "These are Queue methods that avoid throwing exceptions when empty or full.",
    "queue.offer(\"task\"); String t = queue.poll();",
    "Graceful producer-consumer message handling.",
    "Using add/remove/element which throw NoSuchElementException when empty.",
    "offer, peek, and poll are queue methods that return special values (null/false) instead of throwing exceptions on boundary conditions."
  ],
  [
    "What is the difference between `addFirst()` and `offerFirst()` in LinkedList?",
    "`addFirst()` throws an exception if it cannot add; `offerFirst()` returns a boolean status (true/false).",
    "Both insert an element at the beginning of the list in O(1) time.",
    "list.addFirst(\"item\"); vs list.offerFirst(\"item\");",
    "Deque operations.",
    "Assuming they behave differently on an unbounded LinkedList (on LinkedList both succeed).",
    "addFirst throws an exception on failure; offerFirst returns a boolean status, though both insert at head in O(1)."
  ],
  [
    "Why is ArrayDeque preferred over LinkedList for queues and stacks?",
    "`ArrayDeque` is backed by a circular resizable array that stores elements contiguously, avoiding Node object allocation churn and maximizing CPU cache locality.",
    "`ArrayDeque` runs 2x-5x faster and consumes significantly less memory than `LinkedList`.",
    "Deque<String> stack = new ArrayDeque<>();",
    "High-performance job processing, DFS algorithms, and call stacks.",
    "Using LinkedList for queue implementations out of habit.",
    "ArrayDeque avoids per-element Node allocations and provides superior CPU cache locality, outperforming LinkedList."
  ],
  [
    "Is LinkedList thread-safe?",
    "No, LinkedList is unsynchronized and not thread-safe.",
    "Concurrent modifications by multiple threads corrupt node pointers (e.g. next/prev links), leading to infinite loops or data loss.",
    "Use `ConcurrentLinkedDeque` or `LinkedBlockingQueue` for concurrent workflows.",
    "Multi-threaded consumer queues.",
    "Using LinkedList in multi-threaded code without synchronization.",
    "LinkedList is unsynchronized; concurrent access requires external locking or ConcurrentLinkedDeque."
  ]
]);
  addLearning("linkedlist", "LinkedList", 'why', [
  [
    "Why does LinkedList suffer from poor CPU cache locality?",
    "Nodes are allocated on the heap at different times and addresses; following pointers requires reading random memory locations (pointer chasing), causing CPU L1/L2 cache misses.",
    "ArrayList stores elements in a contiguous memory block that the CPU hardware automatically prefetches into cache lines.",
    "CPU cache misses cause orders of magnitude slower iteration in LinkedList.",
    "High-performance systems architecture.",
    "Judging data structures purely by theoretical Big-O notation without considering hardware architecture.",
    "LinkedList nodes are scattered across the heap, causing constant CPU cache misses compared to contiguous ArrayList storage."
  ],
  [
    "Why does `add(index, element)` take O(n) time in LinkedList?",
    "Although the actual insertion (rewiring `next` and `prev` pointers) takes O(1) time, locating the target index requires walking through the list node-by-node in O(n) time.",
    "Only insertions at the head (`addFirst`) or tail (`addLast`) are true O(1) operations.",
    "list.add(500, \"item\"); // O(n) to traverse, O(1) to insert",
    "Common candidate interview trap: confusing pointer manipulation time with traversal time.",
    "Claiming arbitrary insertion in LinkedList is O(1).",
    "Inserting at an arbitrary index takes O(n) because traversing to the target node takes linear time, even though pointer rewiring is O(1)."
  ],
  [
    "Why does LinkedList consume significantly more memory than ArrayList?",
    "Every single element in a LinkedList requires a dedicated `Node` object with an object header and two reference pointers (`next` and `prev`).",
    "For 1 million integers, ArrayList uses ~4-8MB of buffer memory, while LinkedList consumes ~32-40MB of heap space.",
    "Measuring memory pressure in high-throughput JVM applications.",
    "Big data pipelines and in-memory databases.",
    "Assuming linked lists are lightweight because 'they don't allocate unused buffer capacity'.",
    "LinkedList wraps every item in a Node with headers and two pointers, consuming 4x-6x more memory than ArrayList."
  ],
  [
    "Why does `descendingIterator()` work efficiently in LinkedList?",
    "Because LinkedList is doubly-linked, each node holds a `prev` pointer, allowing traversal from the tail to the head without reversing or copying the list.",
    "It runs in linear O(n) time with zero extra memory allocation.",
    "Iterator<String> it = list.descendingIterator();",
    "Processing items in reverse chronological order.",
    "Reversing an ArrayList just to iterate backwards.",
    "The double-linked structure allows descendingIterator to traverse backward using `prev` pointers with zero memory overhead."
  ],
  [
    "Why does `LinkedList.remove()` (no arguments) remove the head element?",
    "LinkedList implements the `Queue` interface, where `remove()` is defined to retrieve and remove the head of the queue (FIFO order).",
    "It delegates internally to `removeFirst()`, taking O(1) time.",
    "String head = list.remove();",
    "Standard FIFO queue processing.",
    "Expecting remove() without arguments to clear the list or remove the tail.",
    "LinkedList implements Queue, where remove() retrieves and removes the head element in O(1) time."
  ],
  [
    "Why is LinkedList rarely recommended in modern software engineering?",
    "ArrayList provides faster iteration, random access, and equal or better append performance with a fraction of the memory footprint; ArrayDeque provides faster queue/stack performance.",
    "LinkedList sits in an awkward middle ground where it is almost never the optimal choice on modern CPU architectures.",
    "Effective Java item: prefer ArrayList or ArrayDeque over LinkedList.",
    "Architecture reviews and code cleanup.",
    "Defaulting to LinkedList because of textbook theoretical O(1) insertions.",
    "ArrayList outperforms LinkedList in iteration and general storage, while ArrayDeque outperforms it in queue operations."
  ],
  [
    "Why does `LinkedList.clear()` iterate through all nodes to set fields to null?",
    "If `clear()` simply set `first = last = null`, circular or linked references between old nodes could complicate garbage collection in older generational collectors.",
    "Explicitly nulling `node.item`, `node.next`, and `node.prev` immediately severs all references, enabling prompt GC reclamation.",
    "for (Node<E> x = first; x != null; ) { Node<E> next = x.next; x.item = null; x.next = null; x.prev = null; x = next; }",
    "Deep understanding of JVM garbage collection and memory clearing.",
    "Assuming clear() just resets head and tail pointers.",
    "Iteratively nulling node fields severs all references immediately, assisting the garbage collector in reclaiming memory."
  ],
  [
    "Why does LinkedList support both `push()` and `pop()` as well as `offer()` and `poll()`?",
    "`push()` and `pop()` come from the `Deque` interface modeling a LIFO Stack; `offer()` and `poll()` come from the `Queue` interface modeling a FIFO Queue.",
    "LinkedList provides both sets of APIs to fulfill multiple collection contracts.",
    "list.push(\"top\"); String s = list.pop();",
    "Multi-paradigm collection usage.",
    "Mixing stack and queue method names inconsistently in the same workflow.",
    "LinkedList implements Deque and Queue, providing push/pop for LIFO stacks and offer/poll for FIFO queues."
  ],
  [
    "Why does LinkedList implement `Cloneable` with a shallow copy?",
    "Like all standard JCF collections, `clone()` duplicates the linked structure (allocating new Node objects) but does NOT clone the elements themselves.",
    "The items inside the new nodes point to the exact same objects in memory.",
    "LinkedList<User> copy = (LinkedList<User>) list.clone();",
    "Prototyping list structures.",
    "Assuming clone() deep-copies the elements inside the nodes.",
    "LinkedList.clone() creates a new linked chain of nodes that reference the original objects, performing a shallow copy."
  ],
  [
    "Why does `LinkedList` not implement `RandomAccess`?",
    "`RandomAccess` is a marker interface implemented by collections (like ArrayList) that support fast, constant-time O(1) random access.",
    "Because random access in LinkedList is slow linear O(n) traversal, it explicitly omits the RandomAccess interface.",
    "if (list instanceof RandomAccess) { /* use indexed for */ } else { /* use iterator */ }",
    "Generic algorithms (like Collections.binarySearch) optimizing traversal strategies based on RandomAccess.",
    "Assuming all List implementations support fast random access.",
    "LinkedList omits RandomAccess to signal to algorithms that index-based access is slow O(n) and should be avoided."
  ]
]);
  addLearning("linkedlist", "LinkedList", 'how', [
  [
    "How do you use LinkedList as a FIFO Queue in Java?",
    "Declare it using the `Queue` interface: `Queue<String> queue = new LinkedList<>()`; use `offer()` to enqueue and `poll()` to dequeue.",
    "Avoid calling `add()` or `remove()` to prevent exceptions on empty boundary conditions.",
    "Queue<Order> queue = new LinkedList<>();\nqueue.offer(newOrder);\nOrder next = queue.poll();",
    "Task dispatchers and background job processors.",
    "Using raw LinkedList references and calling random index methods.",
    "Declare as `Queue<T>`, enqueue with `offer()`, inspect with `peek()`, and dequeue with `poll()` in O(1) time."
  ],
  [
    "How do you use LinkedList as a LIFO Stack in Java?",
    "Declare it using the `Deque` interface: `Deque<String> stack = new LinkedList<>()`; use `push()` to push and `pop()` to pop.",
    "This replaces the obsolete and synchronized `java.util.Stack` class.",
    "Deque<String> stack = new LinkedList<>();\nstack.push(\"Page1\");\nString back = stack.pop();",
    "Expression parsing, syntax token evaluation, undo history.",
    "Using `java.util.Stack` which incurs synchronized lock overhead on every operation.",
    "Declare as `Deque<T>`, use `push()` to add to head, and `pop()` to remove from head in O(1) time."
  ],
  [
    "How do you insert an element at the exact middle of a LinkedList?",
    "Find the middle node using a slow-and-fast pointer technique, then insert the new node and rewire `next` and `prev` pointers.",
    "Finding the middle is O(n); re-linking pointers is O(1).",
    "Node slow = head, fast = head;\nwhile (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n// slow is at middle",
    "Classic technical coding interview problem (e.g. LeetCode 237, 2095).",
    "Using list.add(list.size() / 2, val) which traverses the list twice.",
    "Use slow/fast pointers to find the middle node in one pass, then update node references to insert."
  ],
  [
    "How do you detect a cycle in a linked list?",
    "Use Floyd's Cycle-Finding Algorithm (Tortoise and Hare): advance a slow pointer by 1 step and a fast pointer by 2 steps; if they meet, a cycle exists.",
    "Runs in O(n) time and O(1) auxiliary space.",
    "while (fast != null && fast.next != null) {\n    slow = slow.next; fast = fast.next.next;\n    if (slow == fast) return true;\n}",
    "Graph loop detection and low-level memory integrity verification.",
    "Using a HashSet of visited nodes (takes O(n) memory).",
    "Advance slow by 1 and fast by 2; if pointers ever point to the same node, a cycle exists."
  ],
  [
    "How do you reverse a singly linked list iteratively?",
    "Maintain three pointers: `prev`, `current`, and `next`; iterate through the list pointing `current.next` to `prev` and advancing forward.",
    "Runs in O(n) time and O(1) space.",
    "Node prev = None, curr = head;\nwhile (curr != null) { Node nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }\nhead = prev;",
    "The most famous technical interview question for linked structures.",
    "Using recursion on huge lists (causes StackOverflowError).",
    "Iterate with three pointers (prev, curr, next), flipping current.next to prev at each step."
  ],
  [
    "How do you remove duplicates from an unsorted LinkedList?",
    "Use a `HashSet` to track seen values as you traverse, removing nodes whose values already exist in the set.",
    "Runs in O(n) time and O(n) space.",
    "Set<Integer> seen = new HashSet<>();\nIterator<Integer> it = list.iterator();\nwhile (it.hasNext()) { if (!seen.add(it.next())) it.remove(); }",
    "Cleaning imported linked lists in memory.",
    "Using nested loops to search for duplicates (O(n^2) time!).",
    "Traverse with an iterator, track seen elements in a HashSet, and call `it.remove()` on duplicates."
  ],
  [
    "How do you traverse a LinkedList backwards without reversing it?",
    "Use `list.descendingIterator()` or `list.listIterator(list.size())`.",
    "It leverages the `prev` pointers to walk from the tail to the head.",
    "Iterator<String> it = list.descendingIterator();\nwhile (it.hasNext()) { System.out.println(it.next()); }",
    "Reversing order of processing without mutating the list.",
    "Reversing the entire list in memory just to inspect the tail.",
    "Use `list.descendingIterator()` to walk backward using node `prev` pointers."
  ],
  [
    "How do you remove the first and last elements in a single step in LinkedList?",
    "Call `list.removeFirst()` and `list.removeLast()`.",
    "Both execute in constant O(1) time by unlinking head and tail nodes.",
    "String head = list.removeFirst();\nString tail = list.removeLast();",
    "Double-ended sliding window algorithms.",
    "Calling remove(0) and remove(list.size() - 1) (removeFirst/Last is more explicit and faster).",
    "Call `removeFirst()` and `removeLast()` directly to detach head and tail nodes in O(1) time."
  ],
  [
    "How do you find the Nth node from the end of a LinkedList in one pass?",
    "Use two pointers separated by N nodes: advance the first pointer by N steps, then advance both pointers together until the first reaches the end.",
    "When the first pointer hits None, the second pointer is at the Nth node from the end.",
    "Node first = head, second = head;\nfor (int i = 0; i < n; i++) first = first.next;\nwhile (first != null) { first = first.next; second = second.next; }",
    "Classic FAANG interview question.",
    "Traversing once to count total length, then traversing again to find index (requires two passes).",
    "Maintain two pointers offset by N steps; when the lead pointer hits the end, the trailing pointer is at target."
  ],
  [
    "How do you merge two sorted LinkedLists into one sorted list?",
    "Use a dummy head node and compare the head elements of both lists, appending the smaller node to the merged list and advancing.",
    "Runs in O(n + m) time and O(1) extra space.",
    "Node dummy = new Node(0), tail = dummy;\nwhile (l1 != null && l2 != null) {\n    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }\n    else { tail.next = l2; l2 = l2.next; }\n    tail = tail.next;\n}\ntail.next = (l1 != null) ? l1 : l2;",
    "Merge step in MergeSort algorithm.",
    "Allocating new nodes instead of rewiring existing node pointers.",
    "Iterate comparing the heads of both lists, rewiring next pointers to the smaller element in O(n+m) time."
  ]
]);
  addQuizzes("linkedlist", "LinkedList", [
  [
    "output",
    "What is the output of this LinkedList deque code?",
    "java.util.LinkedList<String> list = new java.util.LinkedList<>();\nlist.add(\"A\");\nlist.addFirst(\"B\");\nlist.addLast(\"C\");\nlist.push(\"D\");\nSystem.out.println(list);",
    [
      "[D, B, A, C]",
      "[B, A, C, D]",
      "[D, A, B, C]",
      "[A, B, C, D]"
    ],
    0,
    "add(\"A\") -> [A]. addFirst(\"B\") -> [B, A]. addLast(\"C\") -> [B, A, C]. push(\"D\") inserts at head -> [D, B, A, C]."
  ],
  [
    "output",
    "What is the output of this queue poll code on an empty LinkedList?",
    "java.util.Queue<String> q = new java.util.LinkedList<>();\nSystem.out.println(q.poll() + \" \" + q.peek());",
    [
      "null null",
      "NoSuchElementException",
      "Empty Empty",
      "Compilation error"
    ],
    0,
    "Unlike remove() and element(), poll() and peek() return null on an empty queue instead of throwing NoSuchElementException."
  ],
  [
    "output",
    "What happens when calling pop() on an empty LinkedList?",
    "java.util.Deque<String> stack = new java.util.LinkedList<>();\nstack.pop();",
    [
      "NoSuchElementException",
      "null",
      "Returns false",
      "Compilation error"
    ],
    0,
    "pop() corresponds to stack removal; when the stack is empty, it throws NoSuchElementException."
  ],
  [
    "output",
    "What is the output of this descendingIterator code?",
    "java.util.LinkedList<Integer> list = new java.util.LinkedList<>(java.util.List.of(1, 2, 3));\njava.util.Iterator<Integer> it = list.descendingIterator();\nwhile (it.hasNext()) System.out.print(it.next() + \" \");",
    [
      "3 2 1 ",
      "1 2 3 ",
      "3 2 ",
      "ConcurrentModificationException"
    ],
    0,
    "descendingIterator traverses backward using node prev pointers, printing '3 2 1 '."
  ],
  [
    "output",
    "What is the output of this poll vs remove code on LinkedList?",
    "java.util.LinkedList<String> list = new java.util.LinkedList<>();\nlist.add(\"One\");\nlist.add(\"Two\");\nSystem.out.println(list.poll() + \" \" + list.remove());",
    [
      "One Two",
      "Two One",
      "One One",
      "NoSuchElementException"
    ],
    0,
    "poll() retrieves and removes the head ('One'), leaving ['Two']. remove() retrieves and removes the new head ('Two'), printing 'One Two'."
  ],
  [
    "what",
    "What type of data structure backs java.util.LinkedList internally?",
    null,
    [
      "Doubly-linked list",
      "Singly-linked list",
      "Dynamic circular array",
      "Skip list"
    ],
    0,
    "LinkedList is implemented internally as a doubly-linked list with previous and next node pointers."
  ],
  [
    "what",
    "What is the time complexity of `addFirst(E)` in a LinkedList?",
    null,
    [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n^2)"
    ],
    0,
    "Inserting at the head is a constant-time O(1) pointer assignment."
  ],
  [
    "what",
    "Which interface does LinkedList implement that ArrayList does NOT?",
    null,
    [
      "java.util.Deque",
      "java.util.List",
      "java.io.Serializable",
      "java.lang.Cloneable"
    ],
    0,
    "LinkedList implements Deque (Double Ended Queue); ArrayList does not."
  ],
  [
    "what",
    "Which marker interface is intentionally OMITTED by LinkedList to signal slow indexing?",
    null,
    [
      "java.util.RandomAccess",
      "java.io.Serializable",
      "java.lang.Iterable",
      "java.lang.Cloneable"
    ],
    0,
    "LinkedList does not implement RandomAccess because index lookups require O(n) traversal."
  ],
  [
    "what",
    "What is the modern recommended alternative to LinkedList for queues and stacks?",
    null,
    [
      "java.util.ArrayDeque",
      "java.util.Vector",
      "java.util.Stack",
      "java.util.TreeSet"
    ],
    0,
    "ArrayDeque is the modern, faster, memory-efficient replacement for LinkedList in queue/stack roles."
  ],
  [
    "why",
    "Why does traversing a LinkedList take longer than traversing an ArrayList of the same size?",
    null,
    [
      "Scattered node heap memory causes constant CPU L1/L2 cache misses (pointer chasing)",
      "LinkedList traverses in reverse",
      "LinkedList uses reflection",
      "LinkedList nodes are stored on disk"
    ],
    0,
    "Contiguous memory in ArrayList allows hardware CPU cache prefetching; scattered LinkedList nodes cause cache misses."
  ],
  [
    "why",
    "Why does `LinkedList.add(int index, E element)` take O(n) time?",
    null,
    [
      "Traversing to the specified index takes linear O(n) time, even though node pointer swapping is O(1)",
      "It must resize an internal array",
      "It rehashes the list",
      "It creates a new thread"
    ],
    0,
    "Navigating to the target index requires walking through nodes from the head or tail in linear time."
  ],
  [
    "why",
    "Why does LinkedList carry significant memory overhead compared to ArrayList?",
    null,
    [
      "Every single element requires a distinct Node object with an object header and two pointers",
      "LinkedList stores duplicate copies of each element",
      "LinkedList allocates 1MB buffers",
      "LinkedList uses 128-bit numbers"
    ],
    0,
    "Each node consumes ~24 bytes of object header and pointer overhead in addition to the stored object."
  ],
  [
    "why",
    "Why are `poll()` and `peek()` preferred over `remove()` and `element()` in queue workflows?",
    null,
    [
      "They return null on empty queues instead of throwing NoSuchElementException",
      "They run in O(1) while remove() is O(n)",
      "They are synchronized",
      "They compress memory"
    ],
    0,
    "poll() and peek() return null gracefully when the queue is empty, avoiding exception handling overhead."
  ],
  [
    "why",
    "Why does `clear()` in LinkedList set every node's pointers and item to null iteratively?",
    null,
    [
      "To immediately sever object references and assist the garbage collector in reclaiming memory",
      "To prevent class loading errors",
      "Because the JVM requires all linked lists to be null",
      "To prevent StackOverflowError"
    ],
    0,
    "Explicitly nulling all node fields severs reference chains, facilitating prompt garbage collection."
  ],
  [
    "how",
    "How does LinkedList optimize indexed node lookups internally?",
    null,
    [
      "It traverses forward from the head if index < size/2, or backward from the tail if index >= size/2",
      "It uses a binary search tree",
      "It keeps an array of node pointers",
      "It uses an internal HashMap"
    ],
    0,
    "LinkedList checks whether the index is in the first or second half and traverses from the closest end."
  ],
  [
    "how",
    "How do you detect a cycle in a linked list in O(n) time and O(1) space?",
    null,
    [
      "Use Floyd's Cycle-Finding Algorithm with a slow pointer (1 step) and fast pointer (2 steps)",
      "Store node addresses in an ArrayList",
      "Count the total number of nodes",
      "Sort the list by node memory address"
    ],
    0,
    "Floyd's Tortoise and Hare algorithm detects cycles in O(n) time and O(1) space."
  ],
  [
    "how",
    "How do you reverse a singly linked list in-place in linear time?",
    null,
    [
      "Iterate with prev, curr, and next pointers, pointing curr.next to prev at each step",
      "Use Collections.reverse()",
      "Push elements into a queue and poll",
      "Swap head and tail values"
    ],
    0,
    "A standard three-pointer iterative loop reverses linked lists in O(n) time and O(1) auxiliary space."
  ],
  [
    "how",
    "How do you remove the first element of a LinkedList without throwing an exception if empty?",
    null,
    [
      "Call list.poll() or list.pollFirst()",
      "Call list.remove()",
      "Call list.removeFirst()",
      "Call list.pop()"
    ],
    0,
    "`poll()` or `pollFirst()` returns null on an empty list instead of throwing an exception."
  ],
  [
    "how",
    "How do you use LinkedList to implement a double-ended queue (insert and remove at both ends)?",
    null,
    [
      "Use Deque methods: addFirst/addLast and removeFirst/removeLast",
      "Use List.add(0) and List.remove(0)",
      "Use Collections.asLifoQueue()",
      "Use standard add() and remove()"
    ],
    0,
    "The Deque interface provides dedicated `addFirst/addLast` and `removeFirst/removeLast` methods for O(1) operations at both ends."
  ]
]);

  // ==========================================
  // TOPIC: hashset (HashSet)
  // ==========================================
  addTheory("hashset", {
  "introduction": "HashSet is an implementation of the Set interface backed internally by a HashMap instance. It permits None, offers constant-time O(1) performance for basic operations (add, remove, contains), and guarantees that no duplicate elements exist. It makes no guarantees concerning the iteration order of its elements.",
  "sections": [
    {
      "title": "1. Internal Architecture: Backed by HashMap",
      "summary": "HashSet delegates every operation to an internal HashMap.",
      "points": [
        "Internal storage: `private transient HashMap<E, Object> map;`",
        "Every element added to the HashSet is stored as a KEY in the internal HashMap.",
        "The VALUE associated with every key is a private static dummy Object constant: `private static final Object PRESENT = new Object();`.",
        "`add(e)` calls `map.put(e, PRESENT) == null`: if put returns None, the key was new and add returns true; if put returns PRESENT, key already existed and add returns false."
      ],
      "nuances": [
        "Uniqueness depends strictly on the element's `hashCode()` and `equals()` implementation."
      ],
      "code": "public class HashSet<E> {\n    private transient HashMap<E,Object> map;\n    private static final Object PRESENT = new Object();\n    public boolean add(E e) {\n        return map.put(e, PRESENT) == null;\n    }\n}"
    },
    {
      "title": "2. HashSet vs LinkedHashSet vs TreeSet",
      "summary": "Choosing the appropriate Set implementation based on ordering and performance.",
      "points": [
        "HashSet: Unordered, fastest O(1) lookups, backed by standard HashMap.",
        "LinkedHashSet: Maintains insertion order via a doubly-linked list through bucket entries, slight memory overhead, O(1) performance.",
        "TreeSet: Sorted set backed by a Red-Black Tree (TreeMap), elements ordered by Comparable or Comparator, O(log n) lookups."
      ],
      "nuances": [
        "Mutating an object's fields after adding it to a HashSet can change its hashCode, making it permanently unfindable."
      ],
      "code": "Set<String> set = new HashSet<>();       // Unordered, O(1)\nSet<String> linked = new LinkedHashSet<>(); // Insertion order, O(1)\nSet<String> tree = new TreeSet<>();       // Natural sorted order, O(log n)"
    }
  ],
  "takeaways": [
    "HashSet is backed by a HashMap where elements are keys and values are a shared dummy Object (PRESENT).",
    "Add, remove, and contains run in O(1) amortized time, provided elements have a well-distributed hashCode().",
    "Always override hashCode() whenever you override equals(); never mutate elements stored in a HashSet."
  ]
});
  addLearning("hashset", "HashSet", 'what', [
  [
    "What is a HashSet in Java?",
    "HashSet is a hash table-based implementation of the `Set` interface found in `java.util`.",
    "It prohibits duplicate elements, allows a single null element, and makes no guarantees regarding iteration order.",
    "Set<String> set = new HashSet<>();",
    "Storing unique user IDs, active session tokens, and deduplicating data streams.",
    "Assuming HashSet maintains insertion order (it does not; use LinkedHashSet).",
    "HashSet is an unordered, unique-element collection backed internally by a HashMap with O(1) operations."
  ],
  [
    "How does HashSet work internally?",
    "HashSet is backed internally by a `HashMap<E, Object>` instance.",
    "Elements added to the HashSet are stored as KEYS in the map, paired with a constant dummy Object called `PRESENT` as their value.",
    "map.put(element, PRESENT) == null;",
    "Understanding memory efficiency and delegation in Java design.",
    "Believing HashSet has its own independent hashing algorithm distinct from HashMap.",
    "HashSet delegates internally to a HashMap, storing elements as keys and using a static dummy object as the value."
  ],
  [
    "What is the `PRESENT` dummy object in HashSet?",
    "PRESENT is a private static final `Object` constant instantiated once: `private static final Object PRESENT = new Object();`.",
    "Because HashMap requires a value for every key, HashSet associates all element keys with this single shared dummy object.",
    "private static final Object PRESENT = new Object();",
    "Saving memory by reusing a single dummy reference across millions of set entries.",
    "Assuming a new dummy Object is allocated for every set element.",
    "PRESENT is a single shared dummy Object used as the value for all keys in HashSet's backing HashMap."
  ],
  [
    "What is the time complexity of `add()`, `remove()`, and `contains()` in HashSet?",
    "Amortized O(1) constant time.",
    "Assuming the element's hash function distributes keys uniformly across buckets.",
    "set.contains(\"id\"); // O(1)",
    "Instant membership testing.",
    "Assuming lookup degrades to O(n) under normal conditions (only degrades under extreme hash collisions).",
    "All basic operations are amortized O(1) constant time, assuming well-distributed hash codes."
  ],
  [
    "What is the difference between HashSet and LinkedHashSet?",
    "HashSet makes no ordering guarantees; LinkedHashSet maintains insertion order by threading a doubly-linked list through its hash buckets.",
    "LinkedHashSet has slightly higher memory overhead but identical O(1) performance.",
    "Set<String> set = new LinkedHashSet<>();",
    "Deduplicating lists while strictly preserving original input sequence.",
    "Using TreeSet when only insertion order is needed.",
    "HashSet is unordered; LinkedHashSet maintains insertion order via a doubly-linked list across bucket entries."
  ],
  [
    "What is the difference between HashSet and TreeSet?",
    "HashSet is unordered and backed by HashMap (O(1)); TreeSet is sorted and backed by a Red-Black Tree / TreeMap (O(log n)).",
    "TreeSet requires elements to implement `Comparable` or accept a `Comparator`, and prohibits null elements.",
    "Set<Integer> tree = new TreeSet<>(); // sorted 1, 2, 3...",
    "Maintaining sorted leaderboards or range queries (subSet, headSet).",
    "Using TreeSet for simple uniqueness without needing sorting (TreeSet is slower at O(log n)).",
    "HashSet provides O(1) unordered lookups; TreeSet provides O(log n) sorted elements backed by a Red-Black tree."
  ],
  [
    "How does HashSet ensure uniqueness when adding an element?",
    "When `set.add(e)` is called, it invokes `map.put(e, PRESENT)`. If `put()` returns `null`, the key was absent and `add()` returns `true`; if it returns `PRESENT`, the key was already present and `add()` returns `false`.",
    "It relies on `hashCode()` to find the bucket and `equals()` to verify key identity.",
    "boolean added = set.add(\"item\");",
    "Deduplication pipelines.",
    "Checking `contains()` before calling `add()` (redundant; add() already checks uniqueness).",
    "HashSet checks if `map.put(e, PRESENT)` returns null; if so, the item was unique and added."
  ],
  [
    "Can you store null in a HashSet?",
    "Yes, HashSet permits exactly one `null` element.",
    "In the underlying HashMap, null keys are always mapped to bucket index 0 with a hash code of 0.",
    "set.add(null); // Valid in HashSet!",
    "Representing an unknown or default state in a set.",
    "Expecting TreeSet to permit null (TreeSet throws NullPointerException on null).",
    "Yes, HashSet permits a single null element, stored in bucket 0 of the backing HashMap."
  ],
  [
    "What happens if an element's fields are modified after it is added to a HashSet?",
    "The element's `hashCode()` changes, displacing it from its original hash bucket.",
    "Subsequent calls to `set.contains(element)` or `set.remove(element)` will search the NEW bucket and fail to find it, creating a silent memory leak.",
    "item.setName(\"new\"); set.contains(item); // false!",
    "Debugging ghost entries in long-lived caches.",
    "Using mutable objects with mutable hash codes as HashSet elements.",
    "Mutating an element changes its hashCode, stranding it in the wrong bucket and making it unremovable."
  ],
  [
    "Is HashSet thread-safe?",
    "No, HashSet is unsynchronized and not thread-safe.",
    "Concurrent modifications by multiple threads will corrupt internal HashMap buckets.",
    "Use `Collections.synchronizedSet(new HashSet<>())` or `ConcurrentHashMap.newKeySet()` for concurrent code.",
    "Multi-threaded deduplication.",
    "Sharing plain HashSet across threads without locking.",
    "HashSet is not thread-safe; use `ConcurrentHashMap.newKeySet()` for thread-safe concurrent sets."
  ]
]);
  addLearning("hashset", "HashSet", 'why', [
  [
    "Why must both `equals()` and `hashCode()` be overridden together for HashSet elements?",
    "HashSet first computes `hashCode()` to locate the bucket; if two equal objects have different hash codes, they land in different buckets and `equals()` is never even checked!",
    "This causes duplicate objects to be stored in the Set, violating the core contract of uniqueness.",
    "Equal objects must have identical hash codes.",
    "Critical interview question asked across all tech companies.",
    "Overriding equals() without overriding hashCode().",
    "If hashCode() is not overridden, equal objects land in different buckets, allowing duplicate elements in the HashSet."
  ],
  [
    "Why does HashSet use an internal HashMap instead of a dedicated hash table implementation?",
    "Code reuse: the Java architects leveraged the heavily optimized, battle-tested HashMap implementation rather than writing and maintaining a duplicate hash table engine.",
    "The memory overhead of the dummy `PRESENT` reference is minimal compared to the maintenance cost of an independent hash table.",
    "Effective Java item on composition over inheritance.",
    "Standard library architectural efficiency.",
    "Assuming HashSet has its own distinct hashing algorithm.",
    "Reusing HashMap avoids code duplication and leverages HashMap's advanced optimizations (treeification, bit-shift hashing)."
  ],
  [
    "Why does `set.contains()` run in O(1) time?",
    "It computes the element's hash code, maps it directly to a bucket index via `(n - 1) & hash`, and checks the small bucket chain (usually 1 node).",
    "Because no sequential scanning of the entire collection is required, lookups execute in constant time.",
    "if (allowedUsers.contains(userId))",
    "High-throughput permission checking and blacklist validation.",
    "Using ArrayList.contains() (which runs in slow linear O(n) time) for membership testing.",
    "HashSet jumps directly to the hash bucket via array indexing, executing membership checks in O(1) time."
  ],
  [
    "Why should mutable objects be avoided as HashSet elements?",
    "If an object's state changes while inside a HashSet, its hash code changes, making it impossible to locate, verify, or remove the object.",
    "The object remains trapped in the Set indefinitely, causing memory leaks and incorrect business logic.",
    "Always use immutable objects (String, UUID, Records) as Set elements.",
    "Preventing memory leaks in long-running services.",
    "Mutating objects stored in Sets.",
    "Mutating an element changes its hash code, leaving it stranded in the wrong bucket and permanently unfindable."
  ],
  [
    "Why is `ConcurrentHashMap.newKeySet()` preferred over `Collections.synchronizedSet()`?",
    "`Collections.synchronizedSet()` synchronizes on a single global lock, bottlenecking all concurrent readers and writers.",
    "`ConcurrentHashMap.newKeySet()` uses lock-free CAS and bucket-level locks, allowing thousands of threads to read and write concurrently.",
    "Set<String> set = ConcurrentHashMap.newKeySet();",
    "High-concurrency caching and deduplication.",
    "Using synchronizedSet in multi-threaded microservices.",
    "ConcurrentHashMap.newKeySet() provides bucket-level concurrency, outperforming the single-lock bottleneck of synchronizedSet."
  ],
  [
    "Why does `TreeSet` throw NullPointerException when adding null while `HashSet` does not?",
    "TreeSet calls `compareTo()` or `compare()` on elements to order them; comparing null with any object throws NullPointerException.",
    "HashSet does not order elements and explicitly handles null by mapping it to bucket 0.",
    "treeSet.add(null); // NPE! vs hashSet.add(null); // OK",
    "Selecting the right Set implementation.",
    "Expecting TreeSet to accept null.",
    "TreeSet requires comparing elements to sort them; comparing null triggers NullPointerException."
  ],
  [
    "Why does `LinkedHashSet` consume more memory than `HashSet`?",
    "In addition to HashMap bucket nodes, each entry in LinkedHashSet contains `before` and `after` pointers to maintain the doubly-linked insertion sequence.",
    "These extra two pointers per entry increase memory overhead by ~16 bytes per element.",
    "LinkedHashSet: hash table + doubly-linked list.",
    "Memory optimization in resource-constrained JVMs.",
    "Using LinkedHashSet when element ordering is completely irrelevant.",
    "LinkedHashSet stores before and after pointers on every entry to maintain insertion order, consuming more memory."
  ],
  [
    "Why is initial capacity and load factor important when instantiating a HashSet?",
    "Like HashMap, if the number of elements exceeds `capacity * loadFactor`, the internal table doubles and rehashes all elements.",
    "Pre-sizing the HashSet (`new HashSet<>(expectedSize / 0.75f + 1)`) prevents expensive rehashing operations during bulk data loading.",
    "Set<String> set = new HashSet<>(10000);",
    "Bulk data processing and ETL pipelines.",
    "Loading millions of items into a default 16-bucket HashSet.",
    "Pre-sizing prevents multiple table rehash cycles, improving insertion performance by up to 30%."
  ],
  [
    "Why does `HashSet.iterator()` not guarantee any specific order?",
    "The iterator traverses the internal bucket array from index 0 to `length - 1`, and down each bucket collision list.",
    "Because bucket locations depend on `hashCode()` and table length, the order is completely arbitrary and changes whenever the table rehashes.",
    "for (String s : set) { /* unpredictable order */ }",
    "Writing code that accidentally depends on HashSet iteration order.",
    "Assuming HashSet maintains insertion order.",
    "Iteration traverses physical bucket array slots, whose positions depend entirely on hash codes and table resizing."
  ],
  [
    "Why does `Set.of()` (Java 9+) randomize iteration order across JVM runs?",
    "To deliberately prevent developers from writing code that implicitly relies on iteration order.",
    "Randomizing iteration order enforces the Set contract of being an unordered collection.",
    "Set<String> set = Set.of(\"a\", \"b\", \"c\");",
    "Writing robust, resilient code that does not depend on implementation quirks.",
    "Writing tests that assert Set.of() elements in a fixed order.",
    "Java 9+ randomizes Set.of() iteration order to prevent developers from depending on uncontracted ordering."
  ]
]);
  addLearning("hashset", "HashSet", 'how', [
  [
    "How do you find common elements (intersection) between two Sets?",
    "Use `setA.retainAll(setB)` on a copy of setA.",
    "Modifies the copy to retain only elements contained in setB in O(n) time.",
    "Set<String> common = new HashSet<>(setA);\ncommon.retainAll(setB);",
    "Permission intersection, shared user roles, matching IDs.",
    "Mutating the original set directly.",
    "Create a copy of setA and invoke `retainAll(setB)` to compute the set intersection."
  ],
  [
    "How do you find the symmetric difference between two Sets?",
    "Compute the union of both sets, compute the intersection, and remove the intersection from the union: `union.removeAll(intersection)`.",
    "Result contains elements in either set, but not in both.",
    "Set<String> union = new HashSet<>(setA); union.addAll(setB);\nSet<String> inter = new HashSet<>(setA); inter.retainAll(setB);\nunion.removeAll(inter);",
    "Data reconciliation, diffing configuration files.",
    "Writing complex nested loops to find symmetric differences.",
    "Create the union of both sets and subtract their intersection using `removeAll()`."
  ],
  [
    "How do you create an unmodifiable Set in Java 9+?",
    "Use `Set.of(e1, e2, ...)` or `Set.copyOf(existingSet)`.",
    "Returns an immutable, null-hostile, compact Set implementation.",
    "Set<String> roles = Set.of(\"ADMIN\", \"USER\");",
    "Defining static roles, permission lists, and constant configurations.",
    "Passing duplicate elements to Set.of() (throws IllegalArgumentException).",
    "Use `Set.of(...)` or `Set.copyOf(collection)` to create an unmodifiable, null-safe Set."
  ],
  [
    "How do you maintain a thread-safe Set with high concurrency in Java?",
    "Use `ConcurrentHashMap.newKeySet()`.",
    "Returns a Set backed by a ConcurrentHashMap, supporting thousands of concurrent reads and writes without global locks.",
    "Set<String> activeUsers = ConcurrentHashMap.newKeySet();",
    "High-traffic web session tracking, real-time user presence registries.",
    "Using Collections.synchronizedSet() which bottlenecks on a single lock.",
    "Use `ConcurrentHashMap.newKeySet()` for high-throughput thread-safe set operations."
  ],
  [
    "How do you sort a HashSet?",
    "Pass the HashSet to a `TreeSet` (for natural ordering or custom Comparator) or copy into an `ArrayList` and call `Collections.sort()`.",
    "HashSet itself cannot be sorted because it is an unordered collection.",
    "Set<String> sorted = new TreeSet<>(hashSet);\nList<String> sortedList = new ArrayList<>(hashSet); Collections.sort(sortedList);",
    "Displaying unique tags or user names alphabetically in UI.",
    "Trying to call Collections.sort(set) directly (fails compilation).",
    "Pass the HashSet to a `TreeSet` or copy into an `ArrayList` and sort with `Collections.sort()`."
  ],
  [
    "How do you properly implement equals and hashCode for a HashSet element?",
    "Compare all key fields in `equals()`, and compute `Objects.hash(fields)` in `hashCode()`.",
    "Both methods must evaluate the exact same fields.",
    "@Override public boolean equals(Object o) { if (this == o) return true; if (!(o instanceof User u)) return false; return id.equals(u.id); }\n@Override public int hashCode() { return Objects.hash(id); }",
    "Custom domain entities stored in Sets or used as Map keys.",
    "Comparing field A in equals() while hashing field B in hashCode().",
    "Override equals() comparing identity fields and hashCode() computing a hash over the exact same fields."
  ],
  [
    "How do you deduplicate an ArrayList while preserving insertion order?",
    "Pass the ArrayList to a `LinkedHashSet` constructor, then pass it back to `ArrayList`.",
    "Runs in linear O(n) time while guaranteeing uniqueness and preserving original order.",
    "List<String> deduplicated = new ArrayList<>(new LinkedHashSet<>(originalList));",
    "Deduplicating search results, tags, and imported CSV rows.",
    "Using nested for-loops to search and remove duplicates (O(n^2) time!).",
    "Wrap the list in a `LinkedHashSet` and convert back to an ArrayList to remove duplicates and preserve order."
  ],
  [
    "How do you pre-allocate a HashSet to hold 1,000 elements without rehashing?",
    "Divide the expected size by the load factor (0.75) and add 1: `(int) (1000 / 0.75f) + 1 = 1335`.",
    "Pass 1335 to the HashSet constructor: `new HashSet<>(1335)`.",
    "Set<String> set = new HashSet<>((int) (1000 / 0.75f) + 1);",
    "Batch data ingestion and ETL pipelines.",
    "Passing 1000 directly (which rehashes when reaching 750 elements).",
    "Calculate `expectedElements / 0.75f + 1` and pass that capacity to `new HashSet<>(capacity)` to prevent rehashing."
  ],
  [
    "How do you perform a subset check between two sets in Java?",
    "Call `parentSet.containsAll(childSet)`.",
    "Returns true if parentSet contains all elements of childSet in O(m) time.",
    "boolean isSubset = allPermissions.containsAll(userPermissions);",
    "Authorization checks and capability validation.",
    "Iterating and checking contains() manually for every element.",
    "Use `parentSet.containsAll(childSet)` to verify if one set is a subset of another."
  ],
  [
    "How do you convert a Set to an array in Java 11+?",
    "Use `set.toArray(String[]::new)`.",
    "Allocates a typed array directly without reflection or redundant array allocations.",
    "String[] array = set.toArray(String[]::new);",
    "Interfacing with legacy array-based libraries.",
    "Using raw `set.toArray()` which returns `Object[]`.",
    "Call `set.toArray(Type[]::new)` for clean, typed array conversion."
  ]
]);
  addQuizzes("hashset", "HashSet", [
  [
    "output",
    "What is the output of this duplicate add code in HashSet?",
    "java.util.Set<String> set = new java.util.HashSet<>();\nSystem.out.print(set.add(\"A\") + \" \");\nSystem.out.print(set.add(\"B\") + \" \");\nSystem.out.print(set.add(\"A\"));",
    [
      "true true false",
      "true true true",
      "false false false",
      "Compilation error"
    ],
    0,
    "set.add(\"A\") succeeds (true), set.add(\"B\") succeeds (true), and adding \"A\" again fails uniqueness and returns false."
  ],
  [
    "output",
    "What is the output of this code with mutable elements in a HashSet?",
    "class Key {\n    int id;\n    Key(int i) { id = i; }\n    public int hashCode() { return id; }\n    public boolean equals(Object o) { return (o instanceof Key k) && id == k.id; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.Set<Key> set = new java.util.HashSet<>();\n        Key k = new Key(1);\n        set.add(k);\n        k.id = 2;\n        System.out.println(set.contains(k));\n    }\n}",
    [
      "false",
      "true",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Mutating k.id from 1 to 2 changes its hashCode. set.contains(k) searches bucket 2 instead of bucket 1 and fails to find the object, returning false."
  ],
  [
    "output",
    "What happens when passing duplicates to Set.of()?",
    "java.util.Set<String> set = java.util.Set.of(\"A\", \"B\", \"A\");\nSystem.out.println(set.size());",
    [
      "IllegalArgumentException",
      "2",
      "3",
      "Compilation error"
    ],
    0,
    "Java 9+ Set.of() strictly forbids duplicate elements and throws IllegalArgumentException at creation."
  ],
  [
    "output",
    "What is the output of this null in HashSet vs TreeSet code?",
    "java.util.Set<String> h = new java.util.HashSet<>();\nh.add(null);\nSystem.out.print(h.size() + \" \");\ntry {\n    java.util.Set<String> t = new java.util.TreeSet<>();\n    t.add(null);\n} catch (NullPointerException e) {\n    System.out.print(\"NPE\");\n}",
    [
      "1 NPE",
      "1 1",
      "NPE NPE",
      "Compilation error"
    ],
    0,
    "HashSet permits a single null element (size becomes 1); TreeSet throws NullPointerException when adding null because it cannot compare it."
  ],
  [
    "output",
    "What is the output of this retainAll intersection code?",
    "java.util.Set<Integer> s1 = new java.util.HashSet<>(java.util.List.of(1, 2, 3));\njava.util.Set<Integer> s2 = new java.util.HashSet<>(java.util.List.of(2, 3, 4));\ns1.retainAll(s2);\nSystem.out.println(s1);",
    [
      "[2, 3]",
      "[1, 2, 3, 4]",
      "[1]",
      "[]"
    ],
    0,
    "retainAll retains only elements present in both sets, leaving [2, 3]."
  ],
  [
    "what",
    "What data structure backs java.util.HashSet internally?",
    null,
    [
      "java.util.HashMap",
      "Binary Search Tree",
      "Linked list",
      "Dynamic array"
    ],
    0,
    "HashSet is backed internally by a HashMap, storing elements as keys."
  ],
  [
    "what",
    "What value is associated with each key in the internal HashMap backing a HashSet?",
    null,
    [
      "A shared static dummy Object (PRESENT)",
      "null",
      "The element's hash code",
      "The integer 1"
    ],
    0,
    "HashSet associates each key with a single shared dummy Object constant named `PRESENT`."
  ],
  [
    "what",
    "What is the amortized time complexity of `add()`, `remove()`, and `contains()` in a HashSet?",
    null,
    [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n^2)"
    ],
    0,
    "Basic operations run in O(1) amortized constant time."
  ],
  [
    "what",
    "Which Set implementation maintains insertion order while providing O(1) operations?",
    null,
    [
      "java.util.LinkedHashSet",
      "java.util.HashSet",
      "java.util.TreeSet",
      "java.util.CopyOnWriteArraySet"
    ],
    0,
    "LinkedHashSet maintains insertion order via a doubly-linked list through hash buckets."
  ],
  [
    "what",
    "Which Set implementation stores elements in sorted natural order?",
    null,
    [
      "java.util.TreeSet",
      "java.util.HashSet",
      "java.util.LinkedHashSet",
      "java.util.ConcurrentSkipListSet"
    ],
    0,
    "TreeSet stores elements in sorted order backed by a Red-Black Tree."
  ],
  [
    "why",
    "Why must both `equals()` and `hashCode()` be overridden together for HashSet elements?",
    null,
    [
      "If hash codes differ, equal objects land in different buckets and equals() is never checked",
      "Because Java forces all classes to implement both",
      "To enable serialization",
      "To prevent class loading errors"
    ],
    0,
    "Equal objects must have identical hash codes to map to the same bucket; otherwise, duplicates will be added."
  ],
  [
    "why",
    "Why does mutating an object's fields after adding it to a HashSet cause a memory leak?",
    null,
    [
      "Its hashCode changes, making it unfindable by contains() or remove() and trapping it in the set",
      "It crashes the JVM",
      "It deletes the backing HashMap",
      "It triggers an immediate OutOfMemoryError"
    ],
    0,
    "Changing the hash code misplaces the object relative to its bucket, making remove() unable to locate and delete it."
  ],
  [
    "why",
    "Why does `TreeSet` forbid null elements while `HashSet` permits null?",
    null,
    [
      "TreeSet must invoke compareTo() to sort elements, which throws NullPointerException on null",
      "TreeSet is deprecated",
      "TreeSet uses 32-bit pointers",
      "TreeSet runs in native code"
    ],
    0,
    "Sorting requires calling compareTo() or compare(), which cannot compare against a null reference."
  ],
  [
    "why",
    "Why does `Set.of()` throw `IllegalArgumentException` on duplicate arguments?",
    null,
    [
      "To enforce correctness at the call site and catch duplicate bugs immediately at compile/startup time",
      "Because arrays cannot hold duplicates",
      "To save CPU cycles",
      "Because Set is an interface"
    ],
    0,
    "Set.of() follows fail-fast principles, rejecting duplicate arguments to prevent subtle developer mistakes."
  ],
  [
    "why",
    "Why is `ConcurrentHashMap.newKeySet()` preferred over `Collections.synchronizedSet()`?",
    null,
    [
      "It uses bucket-level locks and lock-free CAS, avoiding a single global lock bottleneck",
      "It uses less memory than synchronizedSet",
      "It runs in background threads",
      "It is built into the JVM kernel"
    ],
    0,
    "ConcurrentHashMap.newKeySet() provides high concurrency by eliminating the single global lock bottleneck."
  ],
  [
    "how",
    "How do you compute the intersection of two Sets without modifying the original sets?",
    null,
    [
      "Create a copy of the first set and call copy.retainAll(secondSet)",
      "Use setA.retainAll(setB)",
      "Use Collections.intersection(setA, setB)",
      "Call setA.merge(setB)"
    ],
    0,
    "Create a defensive copy of the first set and invoke `retainAll(secondSet)` on the copy."
  ],
  [
    "how",
    "How do you create an unmodifiable Set containing 'A', 'B', 'C' in Java 9+?",
    null,
    [
      "Set.of(\"A\", \"B\", \"C\")",
      "new HashSet<>(Arrays.asList(\"A\", \"B\", \"C\"))",
      "Collections.set(\"A\", \"B\", \"C\")",
      "new Set(\"A\", \"B\", \"C\")"
    ],
    0,
    "`Set.of(\"A\", \"B\", \"C\")` creates an unmodifiable, null-hostile Set."
  ],
  [
    "how",
    "How do you pre-size a HashSet to store 300 elements without rehashing (load factor 0.75)?",
    null,
    [
      "Pass 401 to the constructor: new HashSet<>(401)",
      "new HashSet<>(300)",
      "new HashSet<>(16)",
      "Call set.ensureCapacity(300)"
    ],
    0,
    "Capacity = `300 / 0.75 + 1 = 401`. `new HashSet<>(401)` prevents rehashing."
  ],
  [
    "how",
    "How do you deduplicate a List while keeping the original insertion sequence?",
    null,
    [
      "Wrap the list in a LinkedHashSet and convert back to ArrayList",
      "Wrap the list in a TreeSet and convert back",
      "Use Collections.sort(list)",
      "Call list.distinct()"
    ],
    0,
    "A `LinkedHashSet` preserves insertion sequence while removing duplicates in linear O(n) time."
  ],
  [
    "how",
    "How do you convert a Set of strings into a typed String[] array in Java 11+?",
    null,
    [
      "set.toArray(String[]::new)",
      "(String[]) set.toArray()",
      "set.asArray()",
      "Arrays.copy(set)"
    ],
    0,
    "In Java 11+, `set.toArray(String[]::new)` provides clean, allocation-optimized typed array creation."
  ]
]);

  // ==========================================
  // TOPIC: generics (Generics)
  // ==========================================
  addTheory("generics", {
  "introduction": "Generics in Java (introduced in Java 5) provide compile-time type safety, eliminating runtime ClassCastExceptions and verbose explicit casting. Understanding type erasure, bounded type parameters, the PECS principle (Producer Extends, Consumer Super), and why generics are invariant is essential for designing robust, reusable APIs.",
  "sections": [
    {
      "title": "1. Type Erasure & Bytecode Mechanics",
      "summary": "Java implements generics through compile-time type erasure for backward compatibility.",
      "points": [
        "Type Erasure: The compiler enforces type constraints at compile time, then erases all generic type parameters to their upper bound (or `Object` if unbounded) in the compiled bytecode.",
        "Synthetic Casts: The compiler automatically inserts explicit casts in bytecode wherever generic values are read.",
        "Bridge Methods: The compiler generates synthetic bridge methods in bytecode to preserve polymorphic method overriding with erased types.",
        "Non-Reifiable Types: Because type arguments are erased at runtime, operations requiring runtime type knowledge (e.g. `new T()`, `new T[10]`, or `instanceof List<String>`) are strictly forbidden."
      ],
      "nuances": [
        "`List<String>.class` does NOT exist; only `List.class` exists at runtime."
      ],
      "code": "// Source code:\nList<String> list = new ArrayList<>();\nlist.add(\"hello\");\nString s = list.get(0);\n\n// Bytecode equivalent (after erasure):\nList list = new ArrayList();\nlist.add(\"hello\");\nString s = (String) list.get(0); // Compiler-inserted cast!"
    },
    {
      "title": "2. Invariance vs Covariance & The PECS Rule",
      "summary": "Generics are invariant by default; wildcards provide controlled covariance and contravariance.",
      "points": [
        "Arrays are Covariant: `Integer[]` is a subtype of `Number[]`, but this allows assigning a String into a Number array, causing runtime `ArrayStoreException`.",
        "Generics are Invariant: `List<Integer>` is NOT a subtype of `List<Number>`, catching type mismatches at compile time.",
        "PECS Rule: Producer Extends, Consumer Super.",
        "`? extends T` (Upper Bounded Wildcard / Covariance): Use when you only READ elements from the structure (Producer). You cannot add elements (except null).",
        "`? super T` (Lower Bounded Wildcard / Contravariance): Use when you only WRITE elements to the structure (Consumer). You can add `T` or subtypes of `T`."
      ],
      "nuances": [
        "If you need to both READ from and WRITE to a collection, do not use wildcards; use an exact type parameter `<T>`."
      ],
      "code": "// Producer (reading):\npublic double sum(List<? extends Number> list) {\n    double s = 0;\n    for (Number n : list) s += n.doubleValue(); // Reading is safe\n    return s;\n}\n\n// Consumer (writing):\npublic void addIntegers(List<? super Integer> list) {\n    list.add(1); // Writing Integer is safe\n}"
    }
  ],
  "takeaways": [
    "Generics provide compile-time type safety; types are erased to Object or their upper bound at runtime.",
    "Generics are invariant: List<Dog> is not a List<Animal>.",
    "Apply PECS: use `? extends T` when reading data out (producer), and `? super T` when putting data in (consumer)."
  ]
});
  addLearning("generics", "Generics", 'what', [
  [
    "What are Generics in Java?",
    "Generics provide parameterized types, allowing classes, interfaces, and methods to operate on specified types with compile-time type safety.",
    "They eliminate the need for manual casting and catch ClassCastExceptions at compile time rather than runtime.",
    "List<String> list = new ArrayList<>();",
    "Collections, reusable algorithms, DTOs, and framework APIs.",
    "Believing generic type parameters exist as distinct classes in JVM bytecode.",
    "Generics enable parameterized types for compile-time type safety, eliminating manual casting and runtime ClassCastExceptions."
  ],
  [
    "What is Type Erasure in Java?",
    "Type erasure is the process where the Java compiler inspects generic types for compile-time safety and then removes (erases) them in the generated bytecode.",
    "All unbound type parameters are replaced with `Object`, and bounded parameters are replaced with their first bound.",
    "List<String> and List<Integer> both become raw `List` in bytecode.",
    "Backward compatibility with pre-Java 5 bytecode.",
    "Assuming the JVM creates specialized classes for each generic type (like C++ templates).",
    "Type erasure removes generic type arguments during compilation, replacing them with Object or bounds and inserting casts."
  ],
  [
    "What is the PECS rule in Java Generics?",
    "PECS stands for Producer Extends, Consumer Super.",
    "Use `? extends T` if the collection produces data (you read from it); use `? super T` if the collection consumes data (you write to it).",
    "public void copy(List<? super T> dest, List<? extends T> src)",
    "Designing flexible, reusable API library methods.",
    "Using `? extends T` and trying to add elements to it.",
    "PECS dictates using `? extends T` when reading from a collection (producer) and `? super T` when writing to it (consumer)."
  ],
  [
    "Why are Java Generics invariant?",
    "Generics are invariant to prevent heap pollution: `List<Integer>` is NOT a `List<Number>` because if it were, someone could insert a `Double` into a `List<Integer>`, corrupting type safety.",
    "Invariance guarantees that a collection only ever contains elements of its declared type.",
    "List<Number> nums = new ArrayList<Integer>(); // Compiler error!",
    "Guaranteeing runtime type integrity.",
    "Assuming inheritance applies to generic type parameters without wildcards.",
    "Generics are invariant so you cannot assign a List<Integer> to List<Number>, preventing insertion of incompatible types."
  ],
  [
    "What is an upper bounded wildcard (`? extends T`)?",
    "An upper bounded wildcard restricts the unknown type to a specific type or any of its subtypes.",
    "It relaxes invariance for reading: you can safely read elements as `T`, but you cannot add elements (except null) because the exact subtype is unknown.",
    "List<? extends Number> list = new ArrayList<Integer>(); Number n = list.get(0);",
    "Read-only algorithmic pipelines (summing numbers, printing elements).",
    "Trying to add a Number or Integer to `List<? extends Number>`.",
    "An upper bounded wildcard (`? extends T`) allows reading elements as T while prohibiting additions, enabling covariant read access."
  ],
  [
    "What is a lower bounded wildcard (`? super T`)?",
    "A lower bounded wildcard restricts the unknown type to a specific type or any of its supertypes.",
    "It relaxes invariance for writing: you can safely add elements of type `T` (or subtypes of `T`), but reading elements only returns `Object`.",
    "List<? super Integer> list = new ArrayList<Number>(); list.add(10);",
    "Consumer callbacks, event sinks, and collection population.",
    "Expecting to read elements from `List<? super Integer>` as Integer.",
    "A lower bounded wildcard (`? super T`) allows writing elements of type T, enabling contravariant write access."
  ],
  [
    "Why is `new T()` or `new T[10]` not allowed in Java?",
    "Because of type erasure: at runtime, `T` is erased to `Object`, so the JVM does not know which concrete class constructor or array type to allocate.",
    "Array allocation requires a reifiable component type at runtime to enforce array store checks.",
    "To instantiate T: pass `Class<T> clazz` and call `clazz.getDeclaredConstructor().newInstance()`.",
    "Writing generic factories and container data structures.",
    "Writing `T obj = new T();` and expecting it to compile.",
    "`new T()` is forbidden because type erasure removes the concrete class metadata required by the JVM to allocate instances."
  ],
  [
    "What is a bounded type parameter (`<T extends Comparable<T>>`)?",
    "A bounded type parameter restricts the allowed types to those that extend a specific class or implement an interface.",
    "It allows the generic method or class to invoke methods defined on that bound (e.g. `compareTo()`).",
    "public static <T extends Comparable<T>> T max(T a, T b) { return a.compareTo(b) > 0 ? a : b; }",
    "Sorting algorithms, mathematical calculators, and validated builders.",
    "Using `implements` inside angle brackets (always use `extends` for bounds).",
    "A bounded type parameter limits acceptable types to those satisfying an interface or superclass bound, allowing bound methods to be called."
  ],
  [
    "What is a raw type in Java?",
    "A raw type is the name of a generic class or interface without any type arguments (e.g. `List` instead of `List<String>`).",
    "Raw types exist solely for backward compatibility with pre-Java 5 code; using raw types disables compile-time type checks and triggers compiler warnings.",
    "List raw = new ArrayList(); raw.add(\"text\"); raw.add(123);",
    "Interfacing with legacy pre-Java 5 libraries.",
    "Using raw types in modern Java code.",
    "A raw type is a generic type used without type arguments, bypassing compile-time safety and risking runtime ClassCastExceptions."
  ],
  [
    "What is the `@SafeVarargs` annotation?",
    "`@SafeVarargs` asserts that a method with a generic varargs parameter does not perform unsafe operations (like heap pollution) on its varargs array.",
    "It suppresses compiler warnings at call sites; it can only be applied to static, final, or private methods.",
    "@SafeVarargs public static <T> List<T> asList(T... elements)",
    "Utility factory methods like `List.of()` and `Arrays.asList()`.",
    "Applying @SafeVarargs to a method that stores incompatible types into the varargs array.",
    "@SafeVarargs suppresses compiler heap pollution warnings on final/static methods that handle generic varargs arrays safely."
  ]
]);
  addLearning("generics", "Generics", 'why', [
  [
    "Why did Java choose Type Erasure instead of reified generics (like C#)?",
    "Backward compatibility: when Java 5 introduced generics in 2004, billions of lines of legacy pre-Java 5 bytecode had to run seamlessly on the new JVM without recompilation.",
    "Reified generics would have required breaking binary compatibility with existing JARs or maintaining two separate collection ecosystems.",
    "Raw types and generic types interoperate on the exact same JVM bytecode instructions.",
    "Understanding Java language evolution and JVM design trade-offs.",
    "Assuming type erasure was an architectural flaw rather than an intentional backward-compatibility compromise.",
    "Java used type erasure to preserve 100% binary backward compatibility with billions of lines of pre-Java 5 code."
  ],
  [
    "Why are arrays covariant while generics are invariant in Java?",
    "Arrays were made covariant in Java 1.0 to allow writing generic utility methods like `Arrays.sort(Object[])` before Generics existed in Java 5.",
    "Array covariance is unsafe because `Object[] arr = new String[1]; arr[0] = 10;` compiles cleanly and only fails at runtime with `ArrayStoreException`. Generics were designed invariants to prevent this flaw.",
    "Integer[] is a Number[]; but List<Integer> is NOT a List<Number>.",
    "Critical interview question on language safety and design history.",
    "Assuming array covariance is safe.",
    "Arrays are covariant for legacy Java 1.0 compatibility; generics are invariant to eliminate runtime type mismatch exceptions."
  ],
  [
    "Why can you NOT add elements to a `List<? extends Number>`?",
    "The exact concrete type represented by `? extends Number` is unknown: it could be `List<Integer>`, `List<Double>`, or `List<BigDecimal>`.",
    "If you were allowed to add an `Integer`, you might be adding it to a `List<Double>`, violating type safety. Therefore, the compiler prohibits adding any object (except `null`).",
    "List<? extends Number> list = new ArrayList<Double>();\n// list.add(1); // Rejected by compiler!",
    "Designing read-only producer pipelines.",
    "Thinking `? extends Number` means 'any Number can be added'.",
    "Because the specific subtype is unknown at compile time, the compiler forbids all additions (except null) to prevent type corruption."
  ],
  [
    "Why does `List<String>.class` cause a compilation error?",
    "Because of type erasure, there is only one compiled class file for `List` on the JVM: `List.class`.",
    "The generic type argument `String` does not exist at runtime, so `List<String>.class` has no runtime bytecode representation.",
    "System.out.println(List.class); // Valid\n// List<String>.class; // Compilation error!",
    "Reflection and serialization frameworks.",
    "Trying to pass `List<String>.class` to JSON deserializers (use TypeReference or TypeToken instead).",
    "Type erasure eliminates type parameters at runtime; only the raw `List.class` exists in JVM memory."
  ],
  [
    "Why does the compiler generate synthetic bridge methods for generics?",
    "When a class implements or overrides a parameterized method, type erasure erases the parameter to Object or the bound in the superclass.",
    "The compiler synthesizes a bridge method with the erased signature that delegates to the specialized child method, preserving polymorphic overriding in the JVM.",
    "javap -c shows synthetic bridge methods generated automatically.",
    "Binary compatibility in generic class hierarchies.",
    "Confusing synthetic bridge methods with developer-written overloads.",
    "Bridge methods are synthetic methods created by the compiler to preserve runtime polymorphism after generic type erasure."
  ],
  [
    "Why is `instanceof List<String>` illegal in Java?",
    "Because type erasure strips the `String` type parameter at compile time, the JVM at runtime only knows that the object is a `List`, but has no way to verify what type of elements it contains.",
    "You can only test against unbounded wildcards: `if (obj instanceof List<?>)`.",
    "if (obj instanceof List<?>) { ... } // Legal",
    "Safe runtime type verification.",
    "Writing `if (obj instanceof List<String>)` and wondering why it fails compilation.",
    "`instanceof List<String>` is illegal because type erasure leaves the JVM with no runtime knowledge of the list's element type."
  ],
  [
    "Why is creating a generic array (`new T[10]`) illegal in Java?",
    "Arrays must know their exact component type at runtime to enforce `ArrayStoreException` checks on every store operation.",
    "Because `T` is erased to `Object` at runtime, the JVM cannot allocate a specialized array of type `T`.",
    "Use `(T[]) new Object[size]` with `@SuppressWarnings(\"unchecked\")`, or pass `Array.newInstance(clazz, size)`.",
    "Implementing custom generic data structures (e.g. ArrayList, Stack).",
    "Attempting to allocate `new T[size]` directly.",
    "Generic arrays are forbidden because arrays require runtime component type reification, which conflicts with generic type erasure."
  ],
  [
    "Why does heap pollution occur with generic varargs?",
    "Varargs compile into an array (`T...` becomes `T[]`); because generic arrays cannot be reified, mixing generic varargs with raw arrays can allow an incompatible type into the array.",
    "This causes a silent heap pollution where an invalid object sits in the array, only failing later with `ClassCastException`.",
    "static void dangerous(List<String>... lists) { Object[] arr = lists; arr[0] = List.of(42); }",
    "Understanding `@SafeVarargs` and library API safety.",
    "Assuming varargs are completely type-safe with generics.",
    "Generic varargs compile to non-reifiable arrays, allowing incompatible types to be placed into the array and causing heap pollution."
  ],
  [
    "Why can a generic type parameter have multiple bounds (`<T extends A & B>`)?",
    "A type may need to satisfy multiple interface contracts simultaneously (e.g. must be both `Comparable` and `Serializable`).",
    "Java allows multiple bounds using `&`; only one class can be specified, and it must appear first, followed by interfaces.",
    "<T extends Number & Comparable<T>>",
    "Complex mathematical and sorting algorithms.",
    "Putting an interface before a class in multiple bounds (class must come first).",
    "Multiple bounds (`<T extends Class & Interface>`) enforce that a type parameter must simultaneously satisfy multiple class and interface contracts."
  ],
  [
    "Why are wildcard types (`?`) not allowed in class definitions (`class Box<?>`)?",
    "Wildcards represent unknown types in variable declarations and method signatures, but a class definition must declare a named type parameter so internal members can refer to it.",
    "Use named type parameters like `class Box<T>` for definitions; use wildcards for usage sites.",
    "public class Box<T> { private T val; }",
    "API design and class authoring.",
    "Writing `public class Container<?>`.",
    "Class declarations must define named type parameters (`<T>`) so fields and methods can reference the type; wildcards are only for call sites."
  ]
]);
  addLearning("generics", "Generics", 'how', [
  [
    "How do you implement a generic method in Java?",
    "Declare the type parameter before the return type: `public <T> T getFirst(List<T> list)`.",
    "The compiler infers the type parameter automatically from arguments passed at call sites.",
    "public static <T> void swap(T[] arr, int i, int j) {\n    T temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;\n}",
    "Utility methods (Collections.sort, Arrays.asList).",
    "Forgetting the `<T>` before the return type (causes compiler error 'cannot find symbol T').",
    "Place the generic type parameter before the return type: `public <T> ReturnType methodName(T param)`."
  ],
  [
    "How do you safely instantiate a generic type `T` at runtime?",
    "Pass an explicit `Class<T>` token to the constructor or method, and invoke `clazz.getDeclaredConstructor().newInstance()`.",
    "The Class token provides the runtime type reification that type erasure removed.",
    "public class Factory<T> {\n    private final Class<T> clazz;\n    public Factory(Class<T> clazz) { this.clazz = clazz; }\n    public T create() throws Exception { return clazz.getDeclaredConstructor().newInstance(); }\n}",
    "Spring Bean creation, Jackson JSON deserialization, and ORM entity mapping.",
    "Writing `T obj = new T();`.",
    "Pass an explicit `Class<T>` parameter and use reflection (`clazz.getDeclaredConstructor().newInstance()`) to instantiate T."
  ],
  [
    "How do you safely allocate a generic array inside a custom collection?",
    "Allocate an `Object[]` array and cast it to `(T[])` with `@SuppressWarnings(\"unchecked\")`, or use `Array.newInstance(clazz, capacity)`.",
    "This is the exact technique used inside the JDK's `ArrayList`.",
    "public class CustomList<T> {\n    private T[] elements;\n    @SuppressWarnings(\"unchecked\")\n    public CustomList(int cap) {\n        elements = (T[]) new Object[cap];\n    }\n}",
    "Building custom high-performance data structures.",
    "Trying to allocate `new T[cap]` directly.",
    "Allocate an `Object[]` array and cast to `(T[])` with `@SuppressWarnings(\"unchecked\")`."
  ],
  [
    "How do you write a generic method that finds the maximum element in a collection?",
    "Use a bounded type parameter ensuring elements implement Comparable: `<T extends Comparable<T>>`.",
    "Iterate comparing elements using `a.compareTo(b) > 0`.",
    "public static <T extends Comparable<T>> T findMax(List<T> list) {\n    T max = list.get(0);\n    for (T item : list) { if (item.compareTo(max) > 0) max = item; }\n    return max;\n}",
    "Algorithm libraries and utility classes.",
    "Using raw Comparable without generic typing.",
    "Bound the type parameter with `<T extends Comparable<T>>` and use `compareTo()` to find the maximum element."
  ],
  [
    "How do you use Jackson or Gson to deserialize generic collections (`List<User>`)?",
    "Use `TypeReference<List<User>>(){}` (Jackson) or `TypeToken<List<User>>(){}.getType()` (Gson).",
    "This leverages super type tokens (anonymous inner class inheriting generic superclass) to preserve generic type metadata at runtime.",
    "List<User> users = mapper.readValue(json, new TypeReference<List<User>>() {});",
    "Consuming REST APIs and parsing complex JSON payloads.",
    "Passing `List.class` to Jackson (deserializes into LinkedHashMaps instead of User objects!).",
    "Use Jackson's `new TypeReference<List<T>>() {}` to capture and preserve generic types through super type tokens."
  ],
  [
    "How do you copy elements from a producer list to a consumer list using PECS?",
    "Declare the source list with `? extends T` (producer) and the destination list with `? super T` (consumer).",
    "This maximizes flexibility, allowing copying from `List<Integer>` into `List<Number>`.",
    "public static <T> void copy(List<? super T> dest, List<? extends T> src) {\n    for (T item : src) dest.add(item);\n}",
    "The exact signature of `Collections.copy()` in the Java standard library.",
    "Using exact `List<T>` for both dest and src, preventing subtype copying.",
    "Define the method as `copy(List<? super T> dest, List<? extends T> src)` adhering to the PECS principle."
  ],
  [
    "How do you implement a recursive type bound in Java?",
    "Declare a type parameter bounded by itself: `<T extends Comparable<T>>` or `<T extends Enum<T>>`.",
    "This ensures that instances of `T` can be compared only with other instances of the exact same type `T`.",
    "public abstract class Node<T extends Node<T>> {\n    public abstract T getNext();\n}",
    "Enum declarations (`Enum<E extends Enum<E>>`) and fluent builder hierarchies.",
    "Writing `<T extends Comparable>` without parameterizing Comparable.",
    "Use `<T extends Comparable<T>>` to ensure elements can only be compared against their own specific type."
  ],
  [
    "How do you write a generic builder pattern supporting inheritance (self-referencing types)?",
    "Use recursive generics: `abstract class Builder<T extends Builder<T>>` with a method `protected abstract T self()`.",
    "This allows chained builder methods in parent classes to return the concrete child builder type without casting.",
    "abstract class BaseBuilder<T extends BaseBuilder<T>> {\n    protected abstract T self();\n    public T withName(String name) { this.name = name; return self(); }\n}",
    "Complex fluent API builders in enterprise frameworks.",
    "Forcing subclasses to override every parent builder method just to return `this`.",
    "Use recursive generic self-types (`<T extends Builder<T>>`) so inherited builder methods return the subclass type."
  ],
  [
    "How do you check if a generic object is of a specific type at runtime?",
    "Pass a `Class<T>` token and invoke `clazz.isInstance(obj)` or `clazz.cast(obj)`.",
    "This replaces `instanceof T` and `(T) obj` safely at runtime.",
    "public boolean isType(Object obj, Class<?> clazz) {\n    return clazz.isInstance(obj);\n}",
    "Dynamic dependency injection containers and message routers.",
    "Writing `if (obj instanceof T)` (fails compilation).",
    "Use `Class.isInstance(obj)` and `Class.cast(obj)` to perform type checks and casts dynamically at runtime."
  ],
  [
    "How do you suppress unchecked generic conversion warnings safely?",
    "Apply `@SuppressWarnings(\"unchecked\")` on the narrowest possible scope (a local variable declaration or small helper method), and document why the cast is safe.",
    "Never annotate entire classes with `@SuppressWarnings(\"unchecked\")`.",
    "@SuppressWarnings(\"unchecked\")\nT element = (T) elementData[index];",
    "Building custom collections or deserializers.",
    "Slapping `@SuppressWarnings(\"all\")` on an entire class to hide warnings.",
    "Place `@SuppressWarnings(\"unchecked\")` on the smallest possible local variable scope and document why it is type-safe."
  ]
]);
  addQuizzes("generics", "Generics", [
  [
    "output",
    "What happens when compiling this generic invariance code?",
    "java.util.List<Integer> ints = new java.util.ArrayList<>();\n// java.util.List<Number> nums = ints;\n// nums.add(3.14);",
    [
      "Compilation error: incompatible types: List<Integer> cannot be converted to List<Number>",
      "Compiles cleanly and adds 3.14",
      "Runtime ClassCastException",
      "Runtime ArrayStoreException"
    ],
    0,
    "Generics are invariant: List<Integer> is not a subtype of List<Number>, preventing insertion of incompatible types at compile time."
  ],
  [
    "output",
    "What happens when this array covariance code executes?",
    "Number[] nums = new Integer[2];\nnums[0] = 10;\nnums[1] = 3.14;",
    [
      "ArrayStoreException",
      "Runs successfully and stores 3.14",
      "Compilation error",
      "ClassCastException"
    ],
    0,
    "Arrays are covariant at compile time, but check types at runtime. Assigning a Double (3.14) into an Integer array throws ArrayStoreException."
  ],
  [
    "output",
    "What happens when attempting to add to an upper bounded wildcard?",
    "java.util.List<? extends Number> list = new java.util.ArrayList<Integer>();\n// list.add(10);",
    [
      "Compilation error: cannot find symbol method add(int)",
      "Adds 10 successfully",
      "Runtime Exception",
      "NullPointerException"
    ],
    0,
    "Upper bounded wildcards (? extends Number) are read-only; the compiler prohibits adding elements (except null) because the specific subtype is unknown."
  ],
  [
    "output",
    "What is the output of this PECS consumer code?",
    "java.util.List<Number> list = new java.util.ArrayList<>();\njava.util.List<? super Integer> consumer = list;\nconsumer.add(42);\nSystem.out.println(list.get(0));",
    [
      "42",
      "Compilation error",
      "NullPointerException",
      "ClassCastException"
    ],
    0,
    "Lower bounded wildcards (? super Integer) permit adding Integer elements safely, printing 42."
  ],
  [
    "output",
    "What is printed by this type erasure comparison code?",
    "java.util.List<String> sList = new java.util.ArrayList<>();\njava.util.List<Integer> iList = new java.util.ArrayList<>();\nSystem.out.println(sList.getClass() == iList.getClass());",
    [
      "true",
      "false",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Because of type erasure, both sList and iList share the exact same runtime class representation (java.util.ArrayList.class), printing true."
  ],
  [
    "what",
    "What term describes the compiler process of removing generic type parameters in bytecode?",
    null,
    [
      "Type Erasure",
      "Type Inference",
      "Type Reification",
      "Type Boxing"
    ],
    0,
    "Type Erasure removes generic type parameters during compilation for backward compatibility."
  ],
  [
    "what",
    "According to the PECS rule, which wildcard should be used when you only read from a collection?",
    null,
    [
      "? extends T",
      "? super T",
      "T",
      "?"
    ],
    0,
    "Producer Extends: use `? extends T` when reading data from a collection."
  ],
  [
    "what",
    "According to the PECS rule, which wildcard should be used when you only write to a collection?",
    null,
    [
      "? super T",
      "? extends T",
      "T",
      "Object"
    ],
    0,
    "Consumer Super: use `? super T` when writing data into a collection."
  ],
  [
    "what",
    "Why is `new T()` not permitted in Java?",
    null,
    [
      "Type erasure removes T at runtime, so the JVM does not know which constructor to invoke",
      "T must always be abstract",
      "Because Java only supports C-style structs",
      "Generics only work with interfaces"
    ],
    0,
    "Type erasure eliminates the concrete type at runtime, preventing the JVM from knowing what to instantiate."
  ],
  [
    "what",
    "Which annotation suppresses heap pollution compiler warnings on safe generic varargs methods?",
    null,
    [
      "@SafeVarargs",
      "@SuppressWarnings(\"all\")",
      "@NoHeapPollution",
      "@TypeSafe"
    ],
    0,
    "`@SafeVarargs` asserts that a method does not perform unsafe operations on its generic varargs array."
  ],
  [
    "why",
    "Why are Java Generics invariant instead of covariant?",
    null,
    [
      "To catch type incompatibility bugs at compile time and prevent heap pollution",
      "Because the JVM cannot store subtypes",
      "To save memory in .class files",
      "Invariance is required by 64-bit processors"
    ],
    0,
    "Invariance ensures that you cannot insert an incompatible type into a collection through a supertype reference."
  ],
  [
    "why",
    "Why did Java 5 adopt Type Erasure rather than reifying generic types?",
    null,
    [
      "To maintain 100% binary backward compatibility with existing pre-Java 5 libraries and bytecode",
      "Because reified types run slower",
      "To prevent reflection",
      "Because the compiler could not parse reified types"
    ],
    0,
    "Type erasure allowed pre-Java 5 compiled code to run unchanged on Java 5+ JVMs."
  ],
  [
    "why",
    "Why can an upper bounded wildcard `List<? extends Number>` NOT accept `list.add(5)`?",
    null,
    [
      "The underlying list could be a List<Double>, so adding an Integer would corrupt type safety",
      "Because Number is abstract",
      "Because 5 is a primitive",
      "Wildcard lists are completely disabled"
    ],
    0,
    "Because the actual subtype is unknown (it could be Double), adding an Integer is unsafe and rejected."
  ],
  [
    "why",
    "Why does `instanceof List<String>` cause a compilation error?",
    null,
    [
      "Type erasure strips the String parameter, leaving the JVM with no way to verify element types at runtime",
      "instanceof is only for classes, not interfaces",
      "List does not implement Serializable",
      "String is final"
    ],
    0,
    "The JVM only knows the object is a List; it has no runtime record of generic type arguments."
  ],
  [
    "why",
    "Why are raw types still permitted in modern Java despite being unsafe?",
    null,
    [
      "For backward compatibility, allowing modern code to interface with legacy pre-Java 5 libraries",
      "Raw types run faster",
      "Raw types use less memory",
      "To bypass garbage collection"
    ],
    0,
    "Raw types allow legacy code written before Java 5 to compile and execute on modern JVMs."
  ],
  [
    "how",
    "How do you capture generic type information for JSON deserialization in Jackson?",
    null,
    [
      "Use new TypeReference<List<MyClass>>() {}",
      "Pass List<MyClass>.class",
      "Use (List<MyClass>) mapper.read()",
      "Pass Class.forName(\"List<MyClass>\")"
    ],
    0,
    "Jackson's `TypeReference` super type token preserves generic type arguments through an anonymous subclass."
  ],
  [
    "how",
    "How do you define a method that accepts a list of any Number subtype and returns their sum?",
    null,
    [
      "public double sum(List<? extends Number> list)",
      "public double sum(List<Number> list)",
      "public double sum(List<? super Number> list)",
      "public double sum(List<T> list)"
    ],
    0,
    "`List<? extends Number>` allows passing List<Integer>, List<Double>, etc., for read-only aggregation."
  ],
  [
    "how",
    "How do you constrain a generic type parameter to types that can be compared to themselves?",
    null,
    [
      "<T extends Comparable<T>>",
      "<T implements Comparable>",
      "<T : Comparable>",
      "<T extends Object>"
    ],
    0,
    "`<T extends Comparable<T>>` enforces a recursive type bound ensuring elements are comparable with their own type."
  ],
  [
    "how",
    "How do you declare a generic type parameter that implements two interfaces simultaneously?",
    null,
    [
      "<T extends InterfaceA & InterfaceB>",
      "<T extends InterfaceA, InterfaceB>",
      "<T implements InterfaceA & InterfaceB>",
      "<T extends InterfaceA + InterfaceB>"
    ],
    0,
    "Use an ampersand (`&`) to declare multiple interface bounds: `<T extends A & B>`."
  ],
  [
    "how",
    "How do you dynamically check if an object is an instance of a generic type token at runtime?",
    null,
    [
      "Pass a Class<T> token and invoke clazz.isInstance(obj)",
      "Use if (obj instanceof T)",
      "Call obj.getType() == T",
      "Check obj.getClass().getName() == \"T\""
    ],
    0,
    "Passing `Class<T> clazz` and calling `clazz.isInstance(obj)` enables safe dynamic type checking."
  ]
]);

})();
