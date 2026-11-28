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
  // TOPIC: jvm-architecture (JVM Architecture)
  // ==========================================
  addTheory("jvm-architecture", {
  "introduction": "The Java Virtual Machine (JVM) is an abstract computing machine that provides a runtime environment to execute Java bytecode (`.class` files). It achieves the 'Write Once, Run Anywhere' (WORA) promise by abstracting underlying hardware and operating systems through three major subsystems: ClassLoader Subsystem, Runtime Data Areas, and the Execution Engine.",
  "sections": [
    {
      "title": "1. Runtime Data Areas: Shared vs Thread-Isolated Memory",
      "summary": "The 5 memory divisions managed by the JVM during application execution.",
      "points": [
        "1. Heap (Shared): The runtime data area from which memory for all class instances and arrays is allocated. Managed by the Garbage Collector.",
        "2. Method Area / Metaspace (Shared): Stores per-class structures such as runtime constant pool, field and method data, method bytecode, and static variables. In Java 8+, Metaspace resides in native memory.",
        "3. JVM Stacks (Thread-Isolated): Created alongside each thread. Stores Stack Frames containing Local Variable Array, Operand Stack, and Frame Data (dynamic linking, return value).",
        "4. Program Counter (PC) Register (Thread-Isolated): Stores the address of the currently executing JVM instruction.",
        "5. Native Method Stack (Thread-Isolated): Holds frames for native C/C++ methods invoked via JNI."
      ],
      "nuances": [
        "Heap and Metaspace are shared across all threads in the JVM. Stacks, PC Registers, and Native Stacks are private to each thread."
      ],
      "code": "// Inspecting JVM memory boundaries at runtime:\nRuntime rt = Runtime.getRuntime();\nlong maxMemory = rt.maxMemory();     // -Xmx (Heap ceiling)\nlong totalMemory = rt.totalMemory(); // Current allocated heap\nlong freeMemory = rt.freeMemory();   // Free bytes within allocated heap"
    },
    {
      "title": "2. Execution Engine: Interpreter, JIT & Compilers",
      "summary": "How bytecode is converted into native machine instructions.",
      "points": [
        "Interpreter: Reads and executes bytecode instructions sequentially line-by-line. Fast startup time, but slower sustained throughput.",
        "JIT (Just-In-Time) Compiler: Compiles frequently executed bytecode ('hot spots') directly into native CPU machine code.",
        "Tiered Compilation: Combines C1 (Client Compiler: quick compilation with basic optimizations) and C2 (Server Compiler: deep profiling, aggressive inlining, loop unrolling, escape analysis).",
        "Hot Spot Detection: Counters track method invocation count and back-edge loop iterations. When thresholds are crossed, JIT compiles the method natively."
      ],
      "nuances": [
        "Escape Analysis: JIT determines if an object allocated inside a method escapes the thread. If not, it can optimize via Scalar Replacement (allocating fields on registers/stack instead of the heap) and Lock Elision (removing unnecessary synchronization)."
      ],
      "code": "// JVM diagnostic flags:\n// -XX:+PrintCompilation (prints methods JIT compiled)\n// -XX:+DoEscapeAnalysis (enables escape analysis optimizations)"
    },
    {
      "title": "3. ClassLoader Subsystem Lifecycle",
      "summary": "The three phases of classloading: Loading, Linking, and Initialization.",
      "points": [
        "1. Loading: Locates `.class` binary bytecode and creates a `java.lang.Class` instance in Metaspace.",
        "2. Linking: Composed of Verification (ensures bytecode matches JVM spec), Preparation (allocates static memory and sets default zero-values), and Resolution (maps symbolic references to direct memory pointers).",
        "3. Initialization: Executes static initializers (`static { ... }`) and assigns explicit values to static variables."
      ],
      "nuances": [
        "Static variable preparation sets values to 0 or null; explicit initialization values (e.g. `static int x = 42;`) are only assigned during the Initialization phase (`<clinit>`)."
      ],
      "code": "public class LifecycleDemo {\n    static int x = 42; // Preparation: x = 0; Initialization: x = 42\n    static {\n        System.out.println(\"Static block runs during Initialization!\");\n    }\n}"
    }
  ],
  "takeaways": [
    "Heap and Metaspace are shared across all threads; JVM Stack, PC Register, and Native Stacks are per-thread.",
    "JIT converts frequently executed bytecode hot spots into native machine code using tiered C1 and C2 compilers.",
    "Escape analysis enables JIT to perform scalar replacement and lock elision.",
    "Classloading involves Loading, Linking (Verification, Preparation, Resolution), and Initialization."
  ]
});
  addLearning("jvm-architecture", "JVM Architecture", 'what', [
  [
    "What are the three main components of JVM architecture?",
    "The ClassLoader Subsystem (loads, links, initializes classes), Runtime Data Areas (memory divisions), and Execution Engine (interpreter, JIT compiler, GC).",
    "Together they load bytecode, allocate memory, and execute native CPU instructions.",
    "Runtime.getRuntime().availableProcessors();",
    "JVM runtime diagnosis, tuning, and application performance monitoring.",
    "Assuming the JVM only contains the Garbage Collector and an interpreter.",
    "The JVM consists of the ClassLoader Subsystem, Runtime Data Areas (Heap, Stack, Metaspace), and the Execution Engine (Interpreter, JIT, GC)."
  ],
  [
    "What are the Runtime Data Areas in the JVM?",
    "Heap, Method Area (Metaspace), JVM Stacks, PC Registers, and Native Method Stacks.",
    "Heap and Metaspace are shared across threads; Stacks and PC Registers are thread-private.",
    "// -Xmx4g sets maximum heap size",
    "Sizing containers and managing memory limits.",
    "Believing the Stack is shared across threads.",
    "Runtime Data Areas consist of shared areas (Heap, Metaspace) and thread-isolated areas (JVM Stack, PC Register, Native Stack)."
  ],
  [
    "What is stored in a JVM Stack Frame?",
    "Local Variable Array (method parameters and local variables), Operand Stack (intermediate computation values), Frame Data (dynamic linking reference and method return address).",
    "A new frame is pushed onto the thread stack on method call and popped on method exit.",
    "void add(int a, int b) { int c = a + b; } // frame stores a, b, c and intermediate operands",
    "Diagnosing `StackOverflowError` and analyzing stack traces.",
    "Assuming objects are stored on the JVM stack (only references and primitives are stored on the stack).",
    "A Stack Frame contains the Local Variable Array, Operand Stack, and Frame Data for dynamic linking and method return."
  ],
  [
    "What is the role of the JIT (Just-In-Time) Compiler?",
    "It monitors bytecode execution for 'hot spots' (frequently invoked code) and compiles that bytecode directly into optimized native machine code for direct CPU execution.",
    "Eliminates the line-by-line interpretation overhead for hot methods.",
    "// -XX:+TieredCompilation enabled by default in Java 8+",
    "Enterprise servers sustaining millions of requests.",
    "Thinking Java is purely an interpreted language.",
    "The JIT compiler dynamically compiles frequently executed bytecode hot spots into native machine instructions at runtime."
  ],
  [
    "What is Tiered Compilation in the JVM?",
    "A hybrid compilation strategy combining C1 (Client Compiler: fast startup, minimal profiling) with C2 (Server Compiler: deep optimization, aggressive inlining, maximum sustained throughput).",
    "Provides both quick application startup and high peak performance.",
    "// -XX:+TieredCompilation",
    "Standard modern JVM execution strategy across Java 8-21.",
    "Assuming you must choose between client and server mode manually.",
    "Tiered Compilation uses C1 for rapid startup and low latency, then promotes hot methods to C2 for deep optimization."
  ],
  [
    "What is Escape Analysis in the JVM?",
    "A JIT optimization technique that analyzes whether an object allocated inside a method can be accessed outside the method or by other threads.",
    "Enables Scalar Replacement (allocating fields directly in CPU registers/stack) and Lock Elision.",
    "void test() { Point p = new Point(1, 2); return; } // p does not escape, never allocated on heap!",
    "Reducing heap allocations and garbage collection pressure automatically.",
    "Believing all `new` objects in Java are guaranteed to be allocated on the heap.",
    "Escape analysis determines if an object escapes a method; non-escaping objects can be stack-allocated via scalar replacement."
  ],
  [
    "What is the Program Counter (PC) Register in the JVM?",
    "A thread-private register that contains the memory address of the JVM bytecode instruction currently being executed by that thread.",
    "If a native method is executing, the PC register is undefined.",
    "// Bytecode offset pointer: 0: aload_0, 1: invokevirtual",
    "Thread context switching in multi-threaded operating systems.",
    "Assuming a single PC register is shared by all threads.",
    "The PC Register is a thread-isolated register tracking the address of the current executing bytecode instruction."
  ],
  [
    "What is Metaspace and how does it differ from PermGen?",
    "Metaspace stores class metadata in off-heap native memory; PermGen was a fixed-size partition of the contiguous JVM heap that frequently threw `OutOfMemoryError: PermGen`.",
    "Metaspace dynamically expands up to available OS memory unless bounded by `-XX:MaxMetaspaceSize`.",
    "// -XX:MaxMetaspaceSize=512m",
    "Preventing out-of-memory errors in applications with dynamic class generation.",
    "Assuming Metaspace is part of the garbage-collected Java heap.",
    "Metaspace stores class definitions in native memory, replacing the heap-constrained PermGen from Java 7 and earlier."
  ],
  [
    "What is the Execution Engine's Interpreter?",
    "The component that reads bytecode instructions from `.class` files and translates them into machine code instructions one by one for immediate execution.",
    "Provides instantaneous execution without waiting for JIT compilation compilation phases.",
    "// Executes bytecode directly on startup",
    "Application bootstrap and cold code paths.",
    "Assuming the interpreter is abandoned once JIT compilation starts (cold methods still run on the interpreter).",
    "The interpreter sequentially translates and executes bytecode line-by-line for fast immediate startup."
  ],
  [
    "What is the Native Method Stack in the JVM?",
    "A thread-private stack dedicated to executing native C or C++ methods invoked via the Java Native Interface (JNI).",
    "Maintains native C stack frames and function calls.",
    "System.arraycopy(...); // native method executing on Native Method Stack",
    "High-performance OS integrations, cryptography, and socket syscalls.",
    "Confusing the JVM Stack with the Native Method Stack.",
    "The Native Method Stack stores frames and execution state for native C/C++ methods called through JNI."
  ]
]);
  addLearning("jvm-architecture", "JVM Architecture", 'why', [
  [
    "Why is the JVM heap divided into Young and Old generations?",
    "Because of the Weak Generational Hypothesis: the vast majority of objects (>95%) die shortly after creation (temporary buffers, loop variables), while surviving objects live for a very long time.",
    "Generational division allows fast, frequent Minor GCs on the small Young generation without scanning the entire heap.",
    "// Young Gen: Eden, Survivor 0, Survivor 1; Old Gen: Tenured",
    "Tuning JVM garbage collection performance.",
    "Scanning the entire heap on every garbage collection cycle.",
    "The generational hypothesis states most objects die young; segregating young objects allows fast, localized Minor GCs."
  ],
  [
    "Why does JIT perform Scalar Replacement instead of true stack allocation?",
    "Because true stack allocation requires allocating whole object structures with headers on the stack, which complicates stack frame layouts; scalar replacement decomposes the object into its individual primitive fields, placing them directly in CPU registers or stack slots.",
    "Achieves zero-allocation performance without altering object models.",
    "Point p = new Point(x, y) -> int px = x; int py = y; // allocated in registers",
    "Micro-optimizing high-throughput algorithms.",
    "Believing Java allocates actual object pointers on the thread stack.",
    "Scalar replacement flattens non-escaping objects into primitive fields in CPU registers, avoiding heap allocation entirely."
  ],
  [
    "Why is Metaspace allocated in native memory instead of the Java heap?",
    "To decouple class metadata sizing from heap constraints, eliminating arbitrary PermGen sizing errors and allowing OS virtual memory to manage class metadata dynamically.",
    "Prevents `OutOfMemoryError: PermGen space` during hot code redeployment.",
    "// Native memory auto-scales",
    "Large enterprise monoliths with thousands of classes.",
    "Leaving `-XX:MaxMetaspaceSize` unset in containerized environments with strict cgroup limits.",
    "Native memory allocation avoids fixed heap boundaries and lets the OS allocate class metadata dynamically."
  ],
  [
    "Why does the JVM need both an Interpreter and a JIT Compiler?",
    "An interpreter provides instant startup without compilation pause; a JIT compiler provides peak performance for hot methods by compiling them to native code. Using both delivers optimal startup time and maximum sustained throughput.",
    "Pure compilation causes sluggish startup; pure interpretation causes slow execution.",
    "// Tiered compilation uses both",
    "General-purpose application performance balancing.",
    "Choosing between an interpreter-only or compiler-only runtime model.",
    "The interpreter ensures instant application launch, while the JIT compiler accelerates sustained critical execution paths."
  ],
  [
    "Why can a `StackOverflowError` occur in Java?",
    "Because each thread has a fixed stack memory size (`-Xss`, default 1MB); deep or infinite recursive method calls push stack frames continuously until the stack depth exceeds available space.",
    "Every method call pushes a new frame holding local variables and return pointers.",
    "void recurse() { recurse(); } // triggers StackOverflowError",
    "Debugging deep tree traversals, recursive parsers, or cyclic graph algorithms.",
    "Confusing StackOverflowError (thread stack exhausted) with OutOfMemoryError (heap or native memory exhausted).",
    "StackOverflowError occurs when method call depth pushes more stack frames than the thread's stack limit (`-Xss`) can hold."
  ],
  [
    "Why is `-XX:+DoEscapeAnalysis` crucial for Java performance?",
    "It enables the JIT compiler to eliminate heap allocations for non-escaping objects (scalar replacement) and strip redundant locks on thread-confined objects (lock elision).",
    "Dramatically reduces GC allocations and thread synchronization latency.",
    "StringBuffer sb = new StringBuffer(); sb.append(\"a\"); // lock eliminated if local",
    "High-frequency microbenchmarks and data pipeline transformations.",
    "Disabling escape analysis in production.",
    "Escape analysis allows JIT to replace heap allocations with register variables and remove unnecessary synchronization locks."
  ],
  [
    "Why does the JVM have separate PC Registers for each thread?",
    "Because threads execute concurrently and independently; when the OS scheduler preempts a thread, its PC register preserves the exact bytecode instruction where it was paused so it can resume seamlessly.",
    "Enforces independent thread instruction tracking.",
    "// Each thread has its own PC register",
    "Operating system preemptive thread scheduling.",
    "Assuming a global program counter exists for the entire JVM process.",
    "Each thread needs its own PC register to track its independent instruction execution point across context switches."
  ],
  [
    "Why is JIT compilation performed asynchronously on background threads?",
    "So that active application worker threads continue executing interpreted or C1-compiled code without experiencing compilation pauses while C2 performs expensive optimization passes.",
    "Compilation tasks are queued to dedicated compiler threads.",
    "// Compiler threads: C1 and C2 compiler worker pools",
    "Zero-pause application execution during hot-spot optimization.",
    "Pausing user requests while compiling hot methods.",
    "Asynchronous background compilation allows application threads to continue running without blocking on optimization passes."
  ],
  [
    "Why is dynamic linking performed in the JVM Stack Frame?",
    "Because `.class` files reference methods and fields using symbolic references in the runtime constant pool; dynamic linking translates these symbolic references into concrete memory offsets at runtime.",
    "Supports late binding, polymorphism, and dynamic class updates.",
    "invokevirtual #4 // Method java/io/PrintStream.println:(Ljava/lang/String;)V",
    "Polymorphic virtual method dispatch.",
    "Believing Java binds all method memory addresses statically at compile time.",
    "Dynamic linking resolves symbolic constant pool references to concrete runtime method addresses upon execution."
  ],
  [
    "Why does the JIT compiler sometimes 'deoptimize' native code back to bytecode?",
    "Because modern JIT optimizations are speculative (e.g. assuming a class has no subclasses); if a newly loaded class violates this speculation, the JVM deoptimizes and falls back to interpreted code.",
    "Ensures safety and correctness in dynamic object-oriented environments.",
    "// JIT deoptimization / on-stack replacement (OSR)",
    "Dynamic plugin loading and framework classloading.",
    "Assuming once code is JIT compiled, it can never revert to interpreted mode.",
    "Speculative optimizations that are invalidated by new class loads are safely deoptimized back to interpreted execution."
  ]
]);
  addLearning("jvm-architecture", "JVM Architecture", 'how', [
  [
    "How do you configure the initial and maximum heap size for a Java application?",
    "Pass `-Xms<size>` (initial heap) and `-Xmx<size>` (maximum heap) as JVM command-line flags.",
    "Setting `-Xms` equal to `-Xmx` prevents runtime heap resizing pauses in production.",
    "java -Xms4g -Xmx4g -jar myapp.jar",
    "Production microservice and server deployment scripts.",
    "Setting -Xmx larger than total available physical RAM, causing OS swap thrashing.",
    "Specify `-Xms<size>` and `-Xmx<size>` on JVM startup; equal values prevent resizing overhead."
  ],
  [
    "How do you limit Metaspace size to prevent native memory exhaustion?",
    "Pass `-XX:MaxMetaspaceSize=<size>` to the JVM.",
    "Caps native memory consumption used by class definitions.",
    "java -XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=256m -jar myapp.jar",
    "Kubernetes pods with strict memory limits to avoid OOM-killer SIGKILL.",
    "Leaving MaxMetaspaceSize unbounded in containers with dynamic class generation.",
    "Set `-XX:MaxMetaspaceSize=256m` to cap class metadata memory usage."
  ],
  [
    "How do you configure thread stack size in the JVM?",
    "Pass `-Xss<size>` as a JVM argument (e.g. `-Xss512k` or `-Xss1m`).",
    "Smaller stack size allows more threads to be created within physical RAM.",
    "java -Xss512k -jar myapp.jar",
    "High-concurrency servers spawning thousands of concurrent OS threads.",
    "Setting `-Xss` too low, triggering early StackOverflowErrors in deep framework call stacks.",
    "Pass `-Xss<size>` to define the memory allocated to each thread's stack."
  ],
  [
    "How do you print JIT compilation activity in real time?",
    "Add `-XX:+PrintCompilation` to the JVM startup flags.",
    "Prints bytecode index, compilation tier (C1=1-3, C2=4), and method signature as compilation occurs.",
    "java -XX:+PrintCompilation -jar myapp.jar",
    "Diagnosing performance warm-up issues and profiling hot methods.",
    "Running `-XX:+PrintCompilation` permanently in production with high I/O logging overhead.",
    "Pass `-XX:+PrintCompilation` to log JIT compilation tiering and method compilation events."
  ],
  [
    "How do you inspect runtime heap memory usage programmatically in Java?",
    "Use `Runtime.getRuntime().totalMemory()`, `maxMemory()`, and `freeMemory()`.",
    "Allows services to monitor internal memory pressure and log diagnostics.",
    "Runtime rt = Runtime.getRuntime();\nlong used = (rt.totalMemory() - rt.freeMemory()) / (1024 * 1024);\nlong max = rt.maxMemory() / (1024 * 1024);\nSystem.out.printf(\"Heap used: %d MB / %d MB%n\", used, max);",
    "Health check endpoints (`/actuator/health`) and memory alerts.",
    "Assuming `totalMemory()` represents total physical machine RAM (it represents currently allocated heap).",
    "Query `Runtime.getRuntime().totalMemory()`, `freeMemory()`, and `maxMemory()`."
  ],
  [
    "How do you disable Escape Analysis for benchmarking comparison?",
    "Pass `-XX:-DoEscapeAnalysis` as a JVM flag.",
    "Forces all objects to be allocated on the heap regardless of whether they escape.",
    "java -XX:-DoEscapeAnalysis -jar benchmark.jar",
    "JMH microbenchmarking and performance experiment validation.",
    "Disabling escape analysis in production systems.",
    "Pass `-XX:-DoEscapeAnalysis` to disable scalar replacement and lock elision."
  ],
  [
    "How do you capture a heap dump automatically when an `OutOfMemoryError` occurs?",
    "Pass `-XX:+HeapDumpOnOutOfMemoryError` and `-XX:HeapDumpPath=/path/to/dumps`.",
    "Writes a complete `.hprof` heap memory snapshot to disk immediately upon OOM crash.",
    "java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/log/heap.hprof -jar app.jar",
    "Post-mortem memory leak analysis using Eclipse Memory Analyzer (MAT).",
    "Saving heap dumps to a disk partition with insufficient free space.",
    "Add `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/path` to capture `.hprof` dumps on crashes."
  ],
  [
    "How do you verify whether a class is loaded by the Bootstrap or Application ClassLoader?",
    "Call `clazz.getClassLoader()`; if it returns `null`, the class was loaded by the Bootstrap ClassLoader.",
    "Bootstrap ClassLoader is implemented in native C++ and has no Java representation.",
    "ClassLoader cl = String.class.getClassLoader(); // returns null (Bootstrap)\nClassLoader appCl = MyService.class.getClassLoader(); // returns AppClassLoader",
    "Debugging ClassCastExceptions and multi-module classloading issues.",
    "Assuming `null` means the class has no classloader.",
    "Call `clazz.getClassLoader()`; a `null` return indicates the native Bootstrap ClassLoader."
  ],
  [
    "How do you inspect thread stack traces programmatically at runtime?",
    "Call `Thread.currentThread().getStackTrace()` or `Thread.getAllStackTraces()`.",
    "Returns an array of `StackTraceElement` reflecting the current stack frames.",
    "for (StackTraceElement elem : Thread.currentThread().getStackTrace()) {\n    System.out.println(elem.getClassName() + \".\" + elem.getMethodName() + \":\" + elem.getLineNumber());\n}",
    "Custom logging utilities, distributed tracing, and APM agents.",
    "Calling `getAllStackTraces()` in tight loops (causes severe thread-dump stop pauses).",
    "Call `Thread.currentThread().getStackTrace()` to inspect stack frame execution state."
  ],
  [
    "How do you enable Tiered Compilation logging to verify C1 and C2 compiler activity?",
    "Pass `-XX:+TieredCompilation -XX:+PrintCompilation` flags on JVM startup.",
    "Displays tier numbers: 1-3 for C1 client compiler, 4 for C2 server compiler.",
    "java -XX:+TieredCompilation -XX:+PrintCompilation -jar app.jar",
    "Performance tuning and warm-up profiling for high-throughput microservices.",
    "Assuming all compiled methods run on tier 4 immediately.",
    "Run with `-XX:+PrintCompilation`; look for tier indicators 1-3 (C1) and 4 (C2) in the console output."
  ]
]);
  addQuizzes("jvm-architecture", "JVM Architecture", [
  [
    "output",
    "What happens when max heap memory is exceeded?",
    "// JVM launched with -Xmx32m\nList<byte[]> list = new ArrayList<>();\nwhile (true) list.add(new byte[1024 * 1024]);",
    [
      "Throws java.lang.OutOfMemoryError: Java heap space",
      "Throws java.lang.StackOverflowError",
      "Silently discards allocations",
      "JVM automatically increases physical RAM"
    ],
    0,
    "When heap memory runs out of space and GC cannot reclaim sufficient memory, the JVM throws OutOfMemoryError: Java heap space."
  ],
  [
    "output",
    "What is the output of String.class.getClassLoader()?",
    "ClassLoader cl = String.class.getClassLoader();\nSystem.out.println(cl);",
    [
      "null",
      "BootstrapClassLoader",
      "AppClassLoader",
      "PlatformClassLoader"
    ],
    0,
    "Core JDK classes loaded by the native Bootstrap ClassLoader return null when getClassLoader() is called."
  ],
  [
    "output",
    "What exception is triggered by this recursive function?",
    "public class Test {\n    static void recurse() { recurse(); }\n    public static void main(String[] args) { recurse(); }\n}",
    [
      "java.lang.StackOverflowError",
      "java.lang.OutOfMemoryError",
      "java.lang.NullPointerException",
      "Infinite loop with no error"
    ],
    0,
    "Unbounded recursion continuously pushes stack frames until thread stack memory (-Xss) is exhausted, throwing StackOverflowError."
  ],
  [
    "output",
    "What is printed by this memory query code?",
    "Runtime rt = Runtime.getRuntime();\nboolean check = rt.maxMemory() >= rt.totalMemory();\nSystem.out.println(check);",
    [
      "true",
      "false",
      "Compilation error",
      "Throws NullPointerException"
    ],
    0,
    "totalMemory() is the currently committed heap; maxMemory() is the configured upper ceiling (-Xmx). maxMemory is always >= totalMemory, printing true."
  ],
  [
    "output",
    "What optimization does JIT perform on this thread-confined method?",
    "public String concat() {\n    StringBuffer sb = new StringBuffer();\n    sb.append(\"a\").append(\"b\");\n    return sb.toString();\n}",
    [
      "Lock Elision removes StringBuffer synchronization locks via Escape Analysis",
      "StackOverflowError",
      "Forces heap allocation",
      "Compilation error"
    ],
    0,
    "Escape Analysis detects that StringBuffer never escapes the method; JIT eliminates its synchronized locks via Lock Elision."
  ],
  [
    "what",
    "Which runtime memory area is shared across all threads in the JVM?",
    null,
    [
      "Heap",
      "JVM Stack",
      "PC Register",
      "Native Method Stack"
    ],
    0,
    "The Heap and Metaspace are shared across all threads; Stacks and PC Registers are thread-private."
  ],
  [
    "what",
    "Which JVM component converts hot spot bytecode directly into native machine code?",
    null,
    [
      "JIT Compiler",
      "Interpreter",
      "ClassLoader",
      "Garbage Collector"
    ],
    0,
    "The JIT (Just-In-Time) compiler compiles frequently executed bytecode hot spots into native machine code."
  ],
  [
    "what",
    "Where does Metaspace store class metadata in Java 8+?",
    null,
    [
      "Native off-heap memory",
      "Java Heap",
      "Thread Stack",
      "Code Cache"
    ],
    0,
    "In Java 8+, Metaspace is allocated directly in native off-heap memory."
  ],
  [
    "what",
    "Which JVM flag sets the maximum heap allocation size?",
    null,
    [
      "-Xmx",
      "-Xms",
      "-Xss",
      "-XX:MetaspaceSize"
    ],
    0,
    "-Xmx specifies the maximum allowable heap size."
  ],
  [
    "what",
    "Which component maintains the execution address of the current bytecode instruction for a thread?",
    null,
    [
      "Program Counter (PC) Register",
      "Stack Frame",
      "Method Area",
      "Instruction Buffer"
    ],
    0,
    "The PC Register tracks the memory address of the current executing bytecode instruction per thread."
  ],
  [
    "why",
    "Why should -Xms and -Xmx be set to identical values in production servers?",
    null,
    [
      "To eliminate JVM heap resizing pauses during application warm-up and traffic bursts",
      "To reduce network latency",
      "To enable garbage collection",
      "Because Java 17 requires it"
    ],
    0,
    "Equal -Xms and -Xmx prevents GC pause overhead associated with expanding or shrinking heap capacity."
  ],
  [
    "why",
    "Why does Escape Analysis improve application performance?",
    null,
    [
      "It enables scalar replacement of non-escaping objects and elides unnecessary synchronization locks",
      "It compresses bytecode files",
      "It disables the garbage collector",
      "It doubles CPU core frequency"
    ],
    0,
    "Escape analysis eliminates heap allocations and synchronization overhead for thread-local objects."
  ],
  [
    "why",
    "Why does a StackOverflowError occur rather than an OutOfMemoryError in deep recursion?",
    null,
    [
      "Because the fixed thread stack size limit (-Xss) is exceeded before heap memory is affected",
      "Because the heap cannot store method calls",
      "Because recursion is forbidden in Java",
      "To protect the operating system kernel"
    ],
    0,
    "Each recursive method call pushes a frame onto the thread stack; overflowing the stack limit (-Xss) triggers StackOverflowError."
  ],
  [
    "why",
    "Why did Metaspace replace PermGen in Java 8?",
    null,
    [
      "To avoid fixed heap-bound size limits that frequently caused PermGen OutOfMemoryErrors",
      "Because PermGen was too fast",
      "To support 32-bit operating systems",
      "Because classes are no longer loaded"
    ],
    0,
    "Metaspace expands dynamically in native memory, preventing arbitrary heap PermGen exhaustion."
  ],
  [
    "why",
    "Why does Tiered Compilation utilize both C1 and C2 compilers?",
    null,
    [
      "To provide rapid application startup via C1 and peak sustained throughput via C2",
      "To support both 32-bit and 64-bit systems",
      "Because C2 cannot compile loops",
      "To reduce RAM usage to zero"
    ],
    0,
    "C1 delivers rapid startup without profiling pauses; C2 achieves maximum optimization for hot methods."
  ],
  [
    "how",
    "How do you capture a complete heap dump automatically when an OutOfMemoryError occurs?",
    null,
    [
      "Pass -XX:+HeapDumpOnOutOfMemoryError and -XX:HeapDumpPath=<path>",
      "Call Runtime.getRuntime().dump()",
      "Pass -Xdump:heap",
      "Enable debug logging in logback.xml"
    ],
    0,
    "Set `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=<path>` in JVM options."
  ],
  [
    "how",
    "How do you set the per-thread stack size to 1 Megabyte?",
    null,
    [
      "-Xss1m",
      "-Xms1m",
      "-Xmx1m",
      "-XX:StackSize=1m"
    ],
    0,
    "-Xss1m configures the stack size allocated to each thread."
  ],
  [
    "how",
    "How do you query total committed heap memory in Java code?",
    null,
    [
      "Runtime.getRuntime().totalMemory()",
      "Runtime.getRuntime().maxMemory()",
      "System.getHeapMemory()",
      "ManagementFactory.getHeapSize()"
    ],
    0,
    "Runtime.getRuntime().totalMemory() returns total allocated heap memory."
  ],
  [
    "how",
    "How do you enable JIT compilation logging to standard output?",
    null,
    [
      "-XX:+PrintCompilation",
      "-XX:+LogJIT",
      "-verbose:jit",
      "-Dprint.compilation=true"
    ],
    0,
    "-XX:+PrintCompilation prints real-time JIT compilation events to stdout."
  ],
  [
    "how",
    "How do you set the maximum Metaspace capacity to 512MB?",
    null,
    [
      "-XX:MaxMetaspaceSize=512m",
      "-XX:MetaspaceSize=512m",
      "-Xmeta512m",
      "-XX:MaxPermSize=512m"
    ],
    0,
    "-XX:MaxMetaspaceSize=512m sets the upper bound on native Metaspace memory."
  ]
]);

  // ==========================================
  // TOPIC: garbage-collection (Garbage Collection)
  // ==========================================
  addTheory("garbage-collection", {
  "introduction": "Garbage Collection (GC) is the automated memory management subsystem of the JVM. It tracks live objects using reachability analysis from Garbage Collection Roots (GC Roots), deallocates memory occupied by unreachable objects, and compacts free space to eliminate fragmentation without manual developer intervention.",
  "sections": [
    {
      "title": "1. Generational Memory Layout & Object Lifecycle",
      "summary": "How objects move through Young (Eden, S0, S1) and Old generations.",
      "points": [
        "Eden Space: All newly created objects (`new`) are allocated in Eden. When Eden fills, a Minor GC triggers.",
        "Survivor Spaces (S0 & S1): Two identical semi-spaces. During Minor GC, surviving objects are copied from Eden/S0 into S1 (or vice versa). One survivor space is always active; the other is empty.",
        "Object Age & Tenuring: Each time an object survives a Minor GC, its age incremented by 1 (tracked in the object header). When age reaches `MaxTenuringThreshold` (default 15), it is promoted to the Old Generation.",
        "Old (Tenured) Generation: Holds long-lived objects. When Old Gen fills, a Major GC / Full GC is triggered, scanning the entire heap."
      ],
      "nuances": [
        "Stop-The-World (STW): During certain GC phases, all application worker threads are suspended at 'safepoints' to prevent object graph mutation while GC pointers are relocated."
      ],
      "code": "// JVM Generational Tuning Flags:\n// -XX:NewRatio=2 (Old Gen is 2x Young Gen size)\n// -XX:SurvivorRatio=8 (Eden is 8x size of each Survivor space)\n// -XX:MaxTenuringThreshold=15 (Maximum age before promotion)"
    },
    {
      "title": "2. GC Roots & Reachability Analysis",
      "summary": "How the JVM determines if an object is live or eligible for reclamation.",
      "points": [
        "Root Tracing: JVM starts at GC Roots and traverses all outgoing reference pointers. Any object reachable from a root is marked LIVE; unreachable objects are eligible for garbage collection.",
        "Standard GC Roots:",
        "  1. Local variables and parameters currently on active JVM Stack Frames.",
        "  2. Active Java threads (`Thread` instances).",
        "  3. Static fields of loaded classes in Metaspace.",
        "  4. JNI global and local native references in C code.",
        "Reference Counting Myth: JVM NEVER uses reference counting because reference counting cannot detect circular references (A points to B, B points to A, but both are unreachable from GC roots)."
      ],
      "nuances": [
        "Circular references with zero reachability to GC roots are reclaimed cleanly by JVM root tracing."
      ],
      "code": "class Node { Node next; }\n// Circular reference:\nNode a = new Node();\nNode b = new Node();\na.next = b;\nb.next = a;\na = null; b = null; // Both collected cleanly because neither is reachable from GC roots!"
    },
    {
      "title": "3. Modern Garbage Collectors: G1GC vs ZGC vs Parallel",
      "summary": "Comparing production GC algorithms for throughput vs low latency.",
      "points": [
        "Parallel GC (`-XX:+UseParallelGC`): Maximizes throughput. Uses multiple threads for Minor and Major GC; causes longer Stop-The-World pauses. Best for batch processing and background analytics.",
        "G1GC (Garbage-First GC, `-XX:+UseG1GC`): Default in Java 9+. Partitions the heap into thousands of equal-sized regions (1MB to 32MB). Dynamically assigns regions as Eden, Survivor, or Old. Prioritizes collecting regions containing the most garbage ('garbage-first') within a user-configurable pause target (`-XX:MaxGCPauseMillis=200`).",
        "ZGC (Z Garbage Collector, `-XX:+UseZGC`): Ultra-low latency collector (Java 15+ production). Performs marking, relocation, and compaction CONCURRENTLY with application threads using Colored Pointers and Load Barriers. Guarantees sub-millisecond STW pause times regardless of heap size (from 16MB to 16TB).",
        "Humongous Objects in G1GC: Objects larger than 50% of a G1 region size are allocated directly in contiguous Humongous Old regions, which can cause premature Full GCs if frequent."
      ],
      "nuances": [
        "ZGC scales to multi-terabyte heaps with pause times consistently under 1 millisecond, making it the choice for low-latency financial systems."
      ],
      "code": "// Enable G1GC with 100ms pause target:\n// java -XX:+UseG1GC -XX:MaxGCPauseMillis=100 -jar app.jar\n\n// Enable ultra-low-latency ZGC:\n// java -XX:+UseZGC -XX:+ZGenerational -jar app.jar"
    }
  ],
  "takeaways": [
    "The JVM uses GC root reachability tracing, not reference counting, enabling clean collection of circular references.",
    "Young Gen (Eden + 2 Survivors) collects short-lived objects; survivors are promoted to Old Gen at MaxTenuringThreshold.",
    "G1GC divides the heap into regions and is the default collector, targeting predictable pause times.",
    "ZGC provides concurrent marking and compaction with sub-millisecond pause times using colored pointers and load barriers."
  ]
});
  addLearning("garbage-collection", "Garbage Collection", 'what', [
  [
    "What is Garbage Collection in Java?",
    "The automatic memory management process in the JVM that identifies unreachable objects on the heap and reclaims their memory to prevent memory leaks.",
    "It frees developers from manual memory deallocation (`free()` / `delete`).",
    "System.gc(); // Hint to JVM to request garbage collection",
    "All Java applications running on the JVM.",
    "Believing `System.gc()` forces an immediate synchronous garbage collection (it is only an advisory hint).",
    "Garbage Collection is the automated JVM process that reclaims heap memory occupied by objects unreachable from GC roots."
  ],
  [
    "What is a GC Root in Java?",
    "An anchor object that is directly accessible from outside the heap, serving as the starting point for reachability tracing.",
    "Includes active stack local variables, static class fields, active Thread objects, and JNI references.",
    "// Stack variables, static variables, active threads are GC roots",
    "Memory leak investigation and heap dump analysis.",
    "Assuming objects in the heap can be GC roots (only external pointers qualify).",
    "A GC Root is an external starting pointer (stack variable, static field, active thread) from which live heap objects are traced."
  ],
  [
    "What is the Weak Generational Hypothesis?",
    "The empirical observation that the vast majority of objects (>95%) die shortly after creation, while objects that survive multiple GC cycles tend to live for a very long time.",
    "Justifies dividing the heap into Young and Old generations.",
    "// Short-lived: HTTP request buffers, local loop variables",
    "JVM memory tuning and collector architecture.",
    "Assuming all objects have equal lifespans across application execution.",
    "The Weak Generational Hypothesis states most objects die shortly after allocation; segregating them optimizes collection speed."
  ],
  [
    "What are the partitions of the Young Generation?",
    "Eden Space, Survivor Space 0 (S0), and Survivor Space 1 (S1).",
    "New objects are allocated in Eden; survivors bounce between S0 and S1 upon Minor GCs.",
    "// -XX:SurvivorRatio=8 sets Eden to 8x the size of each Survivor space",
    "Heap memory tuning and GC pause reduction.",
    "Thinking both Survivor spaces are used simultaneously (one is always active, one is empty).",
    "The Young Gen consists of Eden (where new objects are allocated) and two alternating Survivor spaces (S0 and S1)."
  ],
  [
    "What is a Stop-The-World (STW) pause?",
    "A phase during garbage collection where all application threads are safely suspended at safepoints so the GC can safely inspect, move, or compact heap objects without concurrent mutation.",
    "Application requests pause during STW intervals.",
    "// Monitored via GC logs: [GC pause (G1 Evacuation Pause) (young), 0.0123456 secs]",
    "SLA tuning and tail-latency reduction.",
    "Assuming all garbage collectors pause threads for several seconds.",
    "A Stop-The-World pause halts all application threads so the GC can safely inspect and relocate live objects."
  ],
  [
    "What is G1GC (Garbage-First Garbage Collector)?",
    "The default regional garbage collector (Java 9+) that divides the heap into thousands of equal regions, prioritizing collection of regions with the most garbage ('garbage-first') to meet user pause goals.",
    "Balances high throughput with predictable, low pause times.",
    "// -XX:+UseG1GC -XX:MaxGCPauseMillis=200",
    "General enterprise web applications and cloud microservices.",
    "Assuming G1GC uses contiguous physical Eden and Old generational boundaries.",
    "G1GC partitions the heap into equal regions and prioritizes collecting regions containing the highest density of reclaimable garbage."
  ],
  [
    "What is ZGC (Z Garbage Collector)?",
    "A scalable, ultra-low-latency garbage collector introduced in modern Java that performs all expensive phases (marking, relocation, compaction) concurrently with application threads.",
    "Guarantees sub-millisecond pause times on heaps up to 16TB.",
    "// -XX:+UseZGC",
    "Low-latency financial trading platforms, real-time gaming, and ultra-large heap databases.",
    "Using ZGC when raw batch throughput is preferred over latency.",
    "ZGC is an ultra-low latency concurrent garbage collector keeping STW pause times consistently under 1 millisecond."
  ],
  [
    "What is `MaxTenuringThreshold` in JVM garbage collection?",
    "The maximum number of Minor GC cycles an object must survive in the Survivor spaces before being promoted to the Old Generation (default 15).",
    "Controls the promotion rate from Young to Old Gen.",
    "// -XX:MaxTenuringThreshold=15",
    "Tuning applications with medium-lived session objects.",
    "Setting tenuring threshold to 0, which promotes all new objects immediately to Old Gen.",
    "`MaxTenuringThreshold` defines the age (survival count in Survivor spaces) at which an object is promoted to Old Generation."
  ],
  [
    "What is a Humongous Object in G1GC?",
    "An object whose size exceeds 50% of the G1 region size (e.g. large arrays).",
    "Allocated directly in contiguous Old Gen regions called Humongous regions.",
    "byte[] largeBuffer = new byte[16 * 1024 * 1024]; // 16MB allocation",
    "Processing large video files, images, or massive dataset arrays.",
    "Allocating frequent short-lived humongous objects, which causes premature Full GCs.",
    "A Humongous Object in G1 exceeds half a region's size and is allocated directly in specialized Old Gen regions."
  ],
  [
    "What is the difference between Minor GC, Major GC, and Full GC?",
    "Minor GC reclaims only the Young Generation (Eden + Survivors); Major GC reclaims the Old Generation; Full GC cleans both Young, Old, and Metaspace simultaneously.",
    "Full GC is the most expensive Stop-The-World event.",
    "// Minor GC: Fast (ms); Full GC: Slow (seconds)",
    "Troubleshooting latency spikes in production.",
    "Confusing a fast Minor GC with a slow Full GC.",
    "Minor GC collects Young Gen; Major GC collects Old Gen; Full GC stops the entire JVM to clean Young, Old, and Metaspace."
  ]
]);
  addLearning("garbage-collection", "Garbage Collection", 'why', [
  [
    "Why does the JVM use reachability analysis instead of reference counting?",
    "Because reference counting cannot detect circular references: if Object A references Object B and B references A, their count remains 1 even if neither is reachable from any GC root; reachability analysis correctly reclaims both.",
    "Reachability traces exclusively from active roots.",
    "// Circular graph: A <-> B (unreachable from root) -> reclaimed cleanly!",
    "Designing robust automated memory management without memory leaks.",
    "Believing circular references cause memory leaks in Java.",
    "Reachability analysis traverses active GC roots, correctly identifying and reclaiming isolated circular reference clusters."
  ],
  [
    "Why are there two Survivor spaces (S0 and S1) instead of one?",
    "To eliminate memory fragmentation during Young generation collection: copying live survivors from Eden and the active Survivor space into a contiguous, empty second Survivor space naturally compacts live objects without fragmentation.",
    "One space is always empty to receive survivors during the next Minor GC.",
    "// Active: Eden + S0 -> Live copied to S1 -> S0 and Eden cleared",
    "Young generation copying collection algorithm.",
    "Believing S0 and S1 store different types of objects.",
    "Two alternating Survivor spaces allow the copying collector to continuously compact surviving objects without memory fragmentation."
  ],
  [
    "Why does G1GC prioritize collecting regions with the most garbage?",
    "To maximize memory reclamation efficiency: collecting regions that contain 95% garbage requires copying only 5% live objects, achieving the highest reclaimed bytes per millisecond of pause time.",
    "Hence the name 'Garbage-First'.",
    "// Focuses work where return-on-investment is highest",
    "Balancing throughput and user-defined pause targets.",
    "Scanning all regions equally regardless of garbage density.",
    "Collecting garbage-dense regions first minimizes live object copying overhead and maximizes reclaimed memory per unit of pause time."
  ],
  [
    "Why is `System.gc()` considered an anti-pattern in production code?",
    "Because it requests a Full Stop-The-World Garbage Collection, suspending all application worker threads and causing massive latency spikes, while the JVM is already optimized to manage GC autonomously.",
    "It is only a suggestion that can disrupt optimized GC heuristics.",
    "// Production safeguard flag: -XX:+DisableExplicitGC",
    "Preventing external libraries from freezing enterprise microservices.",
    "Calling `System.gc()` in loop bodies or after closing connections.",
    "System.gc() forces an unnecessary, expensive Full Stop-The-World GC that degrades latency and disrupts JVM heuristics."
  ],
  [
    "Why did ZGC adopt Colored Pointers and Load Barriers?",
    "Colored pointers embed GC metadata (marked, remapped, finalizable) directly inside unused reference pointer bits (64-bit architectures), and load barriers intercept object dereferencing to update stale pointers on-the-fly, enabling fully concurrent object relocation.",
    "Eliminates long STW compaction pauses.",
    "// 64-bit pointer contains address + colored metadata bits",
    "Achieving ultra-low latency in high-concurrency systems.",
    "Assuming live objects can only be moved while all threads are stopped.",
    "Colored pointers and load barriers allow the GC to relocate objects concurrently while application threads self-heal pointers."
  ],
  [
    "Why can frequent Humongous allocations degrade G1GC performance?",
    "Humongous objects are allocated directly into Old Generation regions without going through normal Young Gen aging; accumulating them fragments region space and triggers expensive Full GCs.",
    "Bypasses the normal generational filtration process.",
    "// Fix: increase region size via -XX:G1HeapRegionSize=16m",
    "Handling large image uploads or huge batch files.",
    "Creating large temporary arrays inside high-frequency request loops.",
    "Humongous objects bypass Young Gen aging and are allocated in Old Gen, accelerating Old Gen saturation and triggering Full GCs."
  ],
  [
    "Why is safepoint synchronization required for Stop-The-World phases?",
    "Application threads must reach known, stable points in bytecode execution where object reference pointers are fully mapped (safepoints) before the GC can inspect or alter stack frames and pointer registers.",
    "Ensures pointer consistency during marking and root scanning.",
    "// Safepoints placed at method exits, loop iterations, and allocations",
    "Analyzing GC pause time breakdowns in JFR logs.",
    "Assuming the JVM can freeze a thread arbitrarily at any CPU instruction.",
    "Safepoints ensure threads are halted only where all object references are well-defined, preventing corrupt memory inspection."
  ],
  [
    "Why does `ParallelGC` achieve higher throughput than G1GC for batch jobs?",
    "Because ParallelGC does not maintain complex region bookkeeping, remembered sets (R-Sets), or concurrent marking barriers; it executes pure application code at 100% CPU until memory is full, then stops all threads to collect in bulk.",
    "Zero runtime barrier overhead during application execution.",
    "// java -XX:+UseParallelGC -jar batch-job.jar",
    "Nightly ETL batch jobs, offline report generation, and machine learning model training.",
    "Using ParallelGC for interactive user-facing REST APIs.",
    "ParallelGC avoids concurrent write-barrier and region-tracking overhead, maximizing raw compute cycles for batch tasks."
  ],
  [
    "Why does Young Generation collection use Copying algorithm while Old Generation uses Mark-Sweep-Compact?",
    "Because 95% of Young Gen objects die, making it extremely cheap to copy the few live objects to a new space; in Old Gen, most objects are ALIVE, so copying everything would be prohibitively slow and mark-sweep-compact is far more efficient.",
    "Tailored to the survival demographics of each generation.",
    "// Young: Copying (few live); Old: Mark-Sweep-Compact (mostly live)",
    "Generational garbage collection design principles.",
    "Using copying collectors for multi-gigabyte Old Generations.",
    "Copying is fastest when live objects are rare (Young Gen); Mark-Sweep-Compact is optimal when the vast majority survive (Old Gen)."
  ],
  [
    "Why can high memory allocation rates cause G1GC 'Allocation Stalls'?",
    "If application threads allocate memory faster than the concurrent G1GC background threads can mark and reclaim regions, free regions are exhausted, forcing application threads to halt until memory is freed.",
    "Called an Evacuation Failure or Allocation Stall.",
    "// Log entry: (to-space exhausted)",
    "High-load performance bottleneck remediation.",
    "Ignoring allocation rate metrics in APM tools.",
    "When allocation outpaces concurrent GC reclamation, threads stall waiting for free space, causing severe latency spikes."
  ]
]);
  addLearning("garbage-collection", "Garbage Collection", 'how', [
  [
    "How do you enable G1GC with a maximum pause time target of 200 milliseconds?",
    "Pass `-XX:+UseG1GC -XX:MaxGCPauseMillis=200` to the JVM startup command.",
    "G1 dynamically tunes Young Gen size to meet this target pause time.",
    "java -XX:+UseG1GC -XX:MaxGCPauseMillis=200 -jar myapp.jar",
    "Configuring Spring Boot microservices for web APIs.",
    "Setting MaxGCPauseMillis unrealistically low (e.g. 5ms), which causes tiny Young Gens and high GC frequency.",
    "Use `-XX:+UseG1GC -XX:MaxGCPauseMillis=200` to instruct G1GC to target 200ms pauses."
  ],
  [
    "How do you enable the ultra-low-latency Z Garbage Collector (ZGC)?",
    "Pass `-XX:+UseZGC` (and `-XX:+ZGenerational` in Java 21+) to the JVM startup flags.",
    "Activates concurrent marking and compaction with sub-millisecond pauses.",
    "java -XX:+UseZGC -XX:+ZGenerational -jar trading-engine.jar",
    "Ultra-low-latency financial trading and real-time gaming engines.",
    "Using ZGC on 32-bit operating systems (ZGC requires 64-bit architectures).",
    "Pass `-XX:+UseZGC` to enable the concurrent, sub-millisecond Z Garbage Collector."
  ],
  [
    "How do you disable explicit `System.gc()` calls across an entire application?",
    "Pass `-XX:+DisableExplicitGC` on the JVM command line.",
    "Causes all `System.gc()` calls in application or library code to be silently ignored.",
    "java -XX:+DisableExplicitGC -jar myapp.jar",
    "Preventing legacy libraries (like RMI or third-party SDKs) from triggering Full GCs.",
    "Allowing third-party dependencies to invoke `System.gc()` freely.",
    "Add `-XX:+DisableExplicitGC` to JVM flags to ignore all manual System.gc() invocations."
  ],
  [
    "How do you enable detailed GC logging in Java 9+ (Unified JVM Logging)?",
    "Pass `-Xlog:gc*:file=/var/log/gc.log:time,uptime,pid:filecount=5,filesize=50M`.",
    "Unified JVM logging framework capturing all GC events, pauses, and memory phase stats.",
    "java -Xlog:gc*:file=gc.log:time,uptime:filecount=5,filesize=20M -jar app.jar",
    "Production performance monitoring and GC pause analysis via GCeasy.",
    "Using obsolete Java 8 flags (`-XX:+PrintGCDetails`) in Java 9+.",
    "Configure `-Xlog:gc*:file=path:time,uptime` using the Unified JVM Logging framework."
  ],
  [
    "How do you tune G1 heap region size to prevent humongous object allocations?",
    "Pass `-XX:G1HeapRegionSize=<size>` (valid powers of 2 from 1MB to 32MB).",
    "Larger region size ensures large objects fit within 50% of the region.",
    "java -XX:+UseG1GC -XX:G1HeapRegionSize=16m -jar app.jar",
    "Applications processing large binary buffers or big JSON payloads.",
    "Setting region size to a non-power of 2 (JVM rounds down or fails).",
    "Set `-XX:G1HeapRegionSize=16m` or 32m so large objects do not classify as humongous."
  ],
  [
    "How do you analyze a GC log file to find Stop-The-World pause durations?",
    "Upload the log to tools like GCeasy or analyze lines containing `[GC pause` with duration numbers.",
    "Shows pause breakdown, allocation rates, and promotion statistics.",
    "// Look for: [GC pause (G1 Evacuation Pause) (young), 0.0245100 secs]",
    "Root-cause analysis for API latency spikes and timeout violations.",
    "Guessing GC behavior without inspecting log timelines.",
    "Inspect lines matching `[GC pause` in unified logs or visualize with tools like GCeasy."
  ],
  [
    "How do you trigger a heap dump manually on a running JVM process in Linux/Mac?",
    "Run `jcmd <pid> GC.heap_dump /path/to/dump.hprof` or `jmap -dump:live,format=b,file=dump.hprof <pid>`.",
    "Dumps heap memory of live objects to disk for offline analysis.",
    "jcmd 12345 GC.heap_dump /tmp/heap.hprof",
    "Diagnosing production memory leaks without restarting the process.",
    "Running heap dump during peak traffic hours (heap dump triggers a Stop-The-World pause!).",
    "Execute `jcmd <pid> GC.heap_dump <filepath>` to capture a live heap snapshot."
  ],
  [
    "How do you adjust the Young to Old generation ratio?",
    "Pass `-XX:NewRatio=<n>` (e.g. `-XX:NewRatio=2` means Old Gen is 2x Young Gen; Young is 1/3 of heap).",
    "Adjusts generational distribution according to object lifespans.",
    "java -XX:NewRatio=3 -jar app.jar // Old is 3x Young; Young is 25% of heap",
    "Applications generating predominantly short-lived objects (larger Young Gen).",
    "Configuring NewRatio without measuring promotion rates.",
    "Specify `-XX:NewRatio=<n>` to set the ratio between Old and Young generations."
  ],
  [
    "How do you monitor real-time garbage collection activity via CLI?",
    "Run `jstat -gcutil <pid> 1000` to print GC statistics every 1 second.",
    "Displays Eden (E), Survivor (S0, S1), Old (O), Metaspace (M) utilization and GC counts/times.",
    "jstat -gcutil 12345 1000",
    "Live terminal monitoring of memory pressure during load tests.",
    "Ignoring rapid Old Generation growth indicating memory leaks.",
    "Run `jstat -gcutil <pid> 1000` to monitor generational occupancy and pause counts."
  ],
  [
    "How do you check which garbage collector is active by default on your JVM?",
    "Run `java -XX:+PrintCommandLineFlags -version`.",
    "Prints active JVM flags including collector selection (e.g. `-XX:+UseG1GC`).",
    "java -XX:+PrintCommandLineFlags -version",
    "Verifying deployment configuration across different JDK versions.",
    "Assuming all Java versions default to the same collector.",
    "Run `java -XX:+PrintCommandLineFlags -version` and check for `-XX:+UseG1GC` or `-XX:+UseParallelGC`."
  ]
]);
  addQuizzes("garbage-collection", "Garbage Collection", [
  [
    "output",
    "What happens to circular references when all references from GC roots are removed?",
    "class Node { Node link; }\nNode n1 = new Node();\nNode n2 = new Node();\nn1.link = n2;\nn2.link = n1;\nn1 = null;\nn2 = null;\n// Are n1 and n2 eligible for GC?",
    [
      "Yes, both are eligible because neither is reachable from any GC root",
      "No, because their reference count is 1",
      "Only n1 is eligible",
      "Causes a JVM memory leak"
    ],
    0,
    "The JVM uses reachability analysis from GC roots, not reference counting. Since neither n1 nor n2 is reachable from any GC root, both are reclaimed."
  ],
  [
    "output",
    "What does this code do regarding garbage collection?",
    "System.gc();\nSystem.runFinalization();",
    [
      "Sends an advisory request to the JVM to run GC, but execution is not guaranteed",
      "Forces an immediate synchronous garbage collection",
      "Clears all memory instantly",
      "Throws an UnsupportedOperationException"
    ],
    0,
    "System.gc() is merely an advisory hint; the JVM is free to ignore or delay the collection request."
  ],
  [
    "output",
    "What is the result of setting -XX:+DisableExplicitGC?",
    "// System.gc() invoked in code\nSystem.gc();",
    [
      "The System.gc() call is completely ignored with zero effect",
      "Throws a SecurityException",
      "Throws an UnsupportedOperationException",
      "Terminates the JVM"
    ],
    0,
    "-XX:+DisableExplicitGC turns all explicit System.gc() calls into no-ops to protect production systems."
  ],
  [
    "output",
    "What generation does an object get promoted to after surviving MaxTenuringThreshold Minor GCs?",
    "// Object survives 15 Minor GCs in Survivor spaces",
    [
      "Old (Tenured) Generation",
      "Metaspace",
      "Permanent Generation",
      "Code Cache"
    ],
    0,
    "Surviving objects are promoted to the Old (Tenured) Generation once their age reaches MaxTenuringThreshold."
  ],
  [
    "output",
    "What is the state of the two Survivor spaces (S0 and S1) during normal application operation?",
    null,
    [
      "One is actively holding live survivors, the other is completely empty",
      "Both hold equal amounts of data",
      "One holds strings, the other holds objects",
      "Both are empty until Full GC"
    ],
    0,
    "The copying collector alternates: one survivor space holds live survivors while the second is kept empty to receive the next collection's survivors."
  ],
  [
    "what",
    "Which garbage collector is the default in Java 9 through Java 21?",
    null,
    [
      "G1GC (Garbage-First Garbage Collector)",
      "Parallel GC",
      "Serial GC",
      "CMS (Concurrent Mark Sweep)"
    ],
    0,
    "G1GC is the default garbage collector in Java 9+."
  ],
  [
    "what",
    "Which modern collector guarantees sub-millisecond Stop-The-World pause times?",
    null,
    [
      "ZGC (Z Garbage Collector)",
      "G1GC",
      "Parallel GC",
      "Serial GC"
    ],
    0,
    "ZGC achieves sub-millisecond pause times using concurrent marking and relocation."
  ],
  [
    "what",
    "Which component is NOT a valid GC Root?",
    null,
    [
      "An unreachable object inside the heap",
      "A local variable on an active stack frame",
      "A static field of a loaded class",
      "An active Java Thread"
    ],
    0,
    "An unreachable object in the heap is garbage, not a GC root."
  ],
  [
    "what",
    "What term describes the JVM pause where all application threads are halted?",
    null,
    [
      "Stop-The-World (STW)",
      "Thread Freeze",
      "GC Freeze",
      "System Lock"
    ],
    0,
    "Stop-The-World (STW) pauses halt all user threads for safe GC inspection and pointer updates."
  ],
  [
    "what",
    "Where are newly instantiated objects allocated by default?",
    null,
    [
      "Eden Space in Young Generation",
      "Survivor 0 Space",
      "Old Generation",
      "Metaspace"
    ],
    0,
    "All new objects are allocated in the Eden space of the Young Generation."
  ],
  [
    "why",
    "Why is the JVM heap divided into Young and Old generations?",
    null,
    [
      "Because the Weak Generational Hypothesis shows most objects die shortly after creation",
      "Because the CPU cannot address large memory spaces",
      "To allow 32-bit compatibility",
      "To prevent static variables from escaping"
    ],
    0,
    "Dividing the heap allows fast, frequent Minor GCs to clean short-lived objects without scanning the whole heap."
  ],
  [
    "why",
    "Why doesn't the JVM use reference counting for garbage collection?",
    null,
    [
      "Reference counting fails to collect circular references that are unreachable from roots",
      "Reference counting is too fast",
      "Reference counting requires GPU hardware",
      "Reference counting is patented"
    ],
    0,
    "Reference counting cannot collect circular references, causing insidious memory leaks."
  ],
  [
    "why",
    "Why does G1GC prioritize collecting regions containing the most garbage?",
    null,
    [
      "To maximize the amount of reclaimed memory while minimizing the time spent copying live objects",
      "Because clean regions cannot be collected",
      "To reduce network traffic",
      "To prevent class loading"
    ],
    0,
    "Collecting regions dense in garbage requires copying fewer live objects, maximizing throughput per millisecond."
  ],
  [
    "why",
    "Why is System.gc() strongly discouraged in production environments?",
    null,
    [
      "It triggers an expensive Full Stop-The-World GC that suspends all application threads and spikes latency",
      "It deletes active database connections",
      "It is deprecated in Java 17",
      "It causes hard drive corruption"
    ],
    0,
    "Explicit System.gc() forces full STW pauses that degrade response times and bypass JVM heuristics."
  ],
  [
    "why",
    "Why are two alternating Survivor spaces used instead of one?",
    null,
    [
      "To avoid memory fragmentation by continuously copying and compacting surviving objects into an empty space",
      "To store objects by thread priority",
      "One is for primitives, one for references",
      "To support 64-bit pointers"
    ],
    0,
    "Copying survivors into an empty space compacts memory automatically, avoiding free-list fragmentation."
  ],
  [
    "how",
    "How do you configure G1GC with a target pause time of 150 milliseconds?",
    null,
    [
      "-XX:+UseG1GC -XX:MaxGCPauseMillis=150",
      "-XX:PauseTime=150ms",
      "-XX:G1Pause=150",
      "-XX:+G1TargetPause150"
    ],
    0,
    "Pass `-XX:+UseG1GC -XX:MaxGCPauseMillis=150`."
  ],
  [
    "how",
    "How do you enable ZGC on Java 17+?",
    null,
    [
      "-XX:+UseZGC",
      "-XX:+EnableZGC",
      "-Xgc:zgc",
      "-XX:+UseLowLatencyGC"
    ],
    0,
    "Pass `-XX:+UseZGC` to activate ZGC."
  ],
  [
    "how",
    "How do you generate a heap dump file using the jcmd command-line utility?",
    null,
    [
      "jcmd <pid> GC.heap_dump /path/to/dump.hprof",
      "jcmd <pid> dump-heap",
      "jcmd <pid> Memory.dump",
      "jcmd <pid> VM.heap_dump"
    ],
    0,
    "Execute `jcmd <pid> GC.heap_dump <filepath>`."
  ],
  [
    "how",
    "How do you monitor real-time GC utilization percentages every second using jstat?",
    null,
    [
      "jstat -gcutil <pid> 1000",
      "jstat -gc <pid> 1s",
      "jstat -monitor <pid>",
      "jstat -memory <pid> 1000"
    ],
    0,
    "Run `jstat -gcutil <pid> 1000` to poll GC metrics every 1,000 ms."
  ],
  [
    "how",
    "How do you disable explicit System.gc() calls via JVM arguments?",
    null,
    [
      "-XX:+DisableExplicitGC",
      "-XX:-AllowSystemGC",
      "-Xno-system-gc",
      "-Ddisable.gc=true"
    ],
    0,
    "Pass `-XX:+DisableExplicitGC` to ignore explicit System.gc() invocations."
  ]
]);

  // ==========================================
  // TOPIC: memory-management (Memory Management)
  // ==========================================
  addTheory("memory-management", {
  "introduction": "Java memory management is divided fundamentally between the Thread Stack (execution context and local primitives/references) and the Shared Heap (object storage). Although Java manages memory automatically, insidious memory leaks can still occur when unwanted object references are unintentionally retained, preventing GC reclamation. Java provides 4 reference types (Strong, Soft, Weak, Phantom) to control GC eligibility.",
  "sections": [
    {
      "title": "1. Stack vs Heap Memory Allocation",
      "summary": "Key differences in lifetime, scoping, and allocation mechanics between Stack and Heap.",
      "points": [
        "Stack Memory: Thread-private; stores method call stack frames, primitive local variables, and object reference pointers. Allocated and freed in LIFO order in O(1) time without GC involvement.",
        "Heap Memory: Shared across all threads; stores all instantiated objects, arrays, and instance variables. Allocated dynamically; reclaimed exclusively by the Garbage Collector.",
        "Lifetime: Stack variables vanish immediately when the method frame pops; Heap objects persist until no GC root can reach them.",
        "Error Types: Stack exhaustion causes `StackOverflowError`; Heap exhaustion causes `OutOfMemoryError: Java heap space`."
      ],
      "nuances": [
        "Primitives declared as local variables live on the Stack; primitives declared as fields inside objects live on the Heap inside that object."
      ],
      "code": "public void allocate() {\n    int primitiveOnStack = 42; // Stack\n    Person refOnStack = new Person(); // ref is on Stack, Person object is on Heap\n}"
    },
    {
      "title": "2. Common Memory Leak Vectors in Java",
      "summary": "How applications run out of memory despite automated garbage collection.",
      "points": [
        "1. Static Collections: Static lists or maps hold object references in Metaspace/Heap permanently; objects added to static collections never get GC'd unless explicitly removed.",
        "2. Unclosed Resources: Unclosed database connections, network sockets, or file streams hold OS-level native handles and heap buffers.",
        "3. ThreadLocal Leaks: Worker threads in thread pools are reused and never terminate. If a `ThreadLocal` is set without calling `.remove()`, the associated object remains pinned to the thread, leaking memory across requests.",
        "4. Forgotten Listeners/Callbacks: Registering an observer or listener without unregistering it keeps a strong reference from the subject to the observer.",
        "5. Improper `equals()` / `hashCode()` in Hash Collections: Failing to implement equals/hashCode causes duplicate entries to accumulate indefinitely in sets or maps."
      ],
      "nuances": [
        "Always call `threadLocal.remove()` in a `finally` block when running inside pooled thread environments like Tomcat or thread pool executors."
      ],
      "code": "private static final ThreadLocal<UserContext> CTX = new ThreadLocal<>();\ntry {\n    CTX.set(userContext);\n    processRequest();\n} finally {\n    CTX.remove(); // CRITICAL: prevents ThreadLocal memory leak in thread pools!\n}"
    },
    {
      "title": "3. The 4 Reference Strengths in Java",
      "summary": "Controlling garbage collector behavior with java.lang.ref classes.",
      "points": [
        "1. Strong Reference (`Object o = new Object()`): Default in Java. Never collected by GC as long as strongly reachable.",
        "2. Soft Reference (`SoftReference<T>`): Collected by GC ONLY when the JVM is under critical memory pressure before throwing OutOfMemoryError. Ideal for memory-sensitive caches.",
        "3. Weak Reference (`WeakReference<T>`): Collected during the VERY NEXT garbage collection cycle regardless of memory pressure. Used in `WeakHashMap` and canonical mappings.",
        "4. Phantom Reference (`PhantomReference<T>`): Always returns `null` from `get()`. Enqueued into a `ReferenceQueue` after the object is physically finalized; used for pre-mortem cleanups and replacing deprecated `finalize()`.",
        "ReferenceQueue: Queue where Soft, Weak, and Phantom references are placed by the GC after their referents are reclaimed."
      ],
      "nuances": [
        "`WeakHashMap` keys are weak references; when a key is no longer strongly referenced outside the map, the entry is automatically evicted during the next GC."
      ],
      "code": "// SoftReference for in-memory cache:\nSoftReference<byte[]> cache = new SoftReference<>(new byte[1024 * 1024 * 10]);\nbyte[] data = cache.get(); // returns null if reclaimed under memory pressure\n\n// WeakHashMap for metadata mapping:\nMap<Object, String> weakMap = new WeakHashMap<>();"
    }
  ],
  "takeaways": [
    "Stack memory is thread-isolated and handles O(1) method frames; Heap memory is shared and reclaimed by GC.",
    "ThreadLocal leaks in thread pools and uncleaned static collections are the leading causes of Java heap memory leaks.",
    "SoftReferences are cleared before OOM; WeakReferences are cleared during the next GC cycle.",
    "Always call threadLocal.remove() in a finally block to prevent thread pool leaks."
  ]
});
  addLearning("memory-management", "Memory Management", 'what', [
  [
    "What are the key differences between Stack and Heap memory in Java?",
    "Stack is thread-private, stores method frames and local variables, and is deallocated in O(1) LIFO order; Heap is shared, stores objects and arrays, and is deallocated by the Garbage Collector.",
    "Stack exhaustion yields `StackOverflowError`; Heap exhaustion yields `OutOfMemoryError`.",
    "int x = 10; // Stack\nObject obj = new Object(); // Heap",
    "Architecture sizing and performance troubleshooting.",
    "Assuming local objects are stored on the Stack (only the reference pointer is on the Stack; the object is on the Heap).",
    "Stack stores thread execution frames and local variables with fast LIFO cleanup; Heap stores objects and is managed by GC."
  ],
  [
    "What is a memory leak in Java?",
    "A situation where objects that are no longer needed by application logic remain reachable through an active chain of GC roots, preventing the garbage collector from reclaiming their heap memory.",
    "Over time, accumulated leaked objects trigger `OutOfMemoryError`.",
    "static List<Object> leak = new ArrayList<>(); // retains objects indefinitely",
    "Investigating production OOM crashes.",
    "Believing Java's automated garbage collector makes memory leaks impossible.",
    "A memory leak in Java occurs when unused objects remain strongly reachable from GC roots, preventing garbage collection."
  ],
  [
    "What is a Strong Reference in Java?",
    "The default reference type in Java (`Object obj = new Object()`). An object with a strong reference is never reclaimed by GC as long as the reference remains reachable from a GC root.",
    "JVM will throw `OutOfMemoryError` rather than reclaim strongly referenced objects.",
    "String s = \"Strong\"; // Strong reference",
    "Standard business logic and object modeling.",
    "Assuming GC can reclaim strongly referenced objects when memory runs low.",
    "A Strong Reference is the standard reference that prevents an object from being garbage collected."
  ],
  [
    "What is a `SoftReference<T>` in Java?",
    "A reference type in `java.lang.ref` that is reclaimed by the Garbage Collector ONLY when the JVM runs low on memory and is about to throw an `OutOfMemoryError`.",
    "Ideal for implementing memory-sensitive in-memory caches.",
    "SoftReference<Image> cachedImage = new SoftReference<>(loadImage());\nImage img = cachedImage.get(); // null if GC cleared it",
    "In-memory caching layers that should survive normal GC but yield under memory stress.",
    "Using SoftReference for mandatory business entities (can disappear under memory pressure).",
    "A SoftReference is collected by the GC only when heap memory is critically exhausted before an OOM occurs."
  ],
  [
    "What is a `WeakReference<T>` in Java?",
    "A reference type in `java.lang.ref` that is reclaimed by the Garbage Collector during the very next GC cycle, regardless of whether memory is scarce or abundant.",
    "Holds an object without preventing its collection.",
    "WeakReference<User> weakUser = new WeakReference<>(user);\nUser u = weakUser.get(); // null after next GC if no strong references exist",
    "Canonical object mappings, metadata association, and WeakHashMap.",
    "Using WeakReference when objects must survive past the next Minor GC.",
    "A WeakReference does not prevent GC reclamation; its referent is cleared during the next garbage collection."
  ],
  [
    "What is a `PhantomReference<T>` in Java?",
    "A reference type in `java.lang.ref` whose `get()` method always returns `null`, used exclusively with a `ReferenceQueue` to perform post-mortem cleanups when an object's memory is freed.",
    "Replaces the unsafe, deprecated `finalize()` method.",
    "PhantomReference<Resource> phantom = new PhantomReference<>(res, refQueue);",
    "Off-heap buffer deallocation and native resource tracking (e.g. Netty ByteBuf cleanup).",
    "Calling `.get()` on a PhantomReference expecting to retrieve the target object (it always returns null).",
    "A PhantomReference tracks object memory deallocation post-mortem via ReferenceQueue, always returning null from get()."
  ],
  [
    "What is a `ReferenceQueue` in Java?",
    "A queue to which the garbage collector appends reference objects (`SoftReference`, `WeakReference`, `PhantomReference`) after their target referent objects have been cleared or made phantom-reachable.",
    "Enables asynchronous post-collection resource cleanup.",
    "ReferenceQueue<Object> queue = new ReferenceQueue<>();\nWeakReference<Object> ref = new WeakReference<>(obj, queue);",
    "Cleaning up associated metadata or off-heap allocations after objects die.",
    "Polling ReferenceQueue synchronously on main application threads.",
    "A ReferenceQueue receives reference wrappers after their underlying referents are reclaimed by the GC."
  ],
  [
    "What is a `WeakHashMap` in Java?",
    "An implementation of `Map` where keys are stored as `WeakReference` instances. When a key is no longer strongly referenced outside the map, its entry is automatically evicted during subsequent GC cycles.",
    "Prevents memory leaks in caches where keys can become obsolete.",
    "Map<Key, Value> cache = new WeakHashMap<>();",
    "Associating temporary metadata with domain objects without preventing their collection.",
    "Using WeakHashMap with String literals or primitive wrappers as keys (they are strongly held in constant pool!).",
    "WeakHashMap automatically removes key-value entries when its weak keys are no longer strongly referenced elsewhere."
  ],
  [
    "What is a ThreadLocal memory leak in thread pools?",
    "When a thread in a pool sets a `ThreadLocal` variable and fails to call `remove()`; because pooled worker threads never die, the thread's `ThreadLocalMap` retains the value indefinitely, leaking memory.",
    "The object remains reachable via the worker thread's GC root.",
    "threadLocal.set(largePayload); // without remove() in finally block",
    "Diagnosing creeping memory growth in Tomcat, Undertow, or Spring microservices.",
    "Assuming ThreadLocal data clears automatically when an HTTP request finishes.",
    "ThreadLocal leaks occur when pooled threads retain references in their internal thread-local maps without explicit remove() calls."
  ],
  [
    "What is an unclosed resource leak?",
    "Failing to close I/O streams, database connections, statements, or network sockets, causing native OS file descriptors and intermediate heap buffers to remain locked in memory.",
    "Can exhaust OS file handles (`Too many open files`).",
    "Connection conn = dataSource.getConnection(); // never closed!",
    "Reliable database and network communication programming.",
    "Relying on GC or finalizers to close operating system sockets.",
    "An unclosed resource leak fails to release OS handles and JVM buffers by not closing streams or connections."
  ]
]);
  addLearning("memory-management", "Memory Management", 'why', [
  [
    "Why must `threadLocal.remove()` always be called in a `finally` block in web servers?",
    "Because web servers (like Tomcat) use worker thread pools where threads live for days; failing to call `remove()` retains request data on the pooled thread, leaking memory and leaking user context into subsequent requests handled by that thread.",
    "Prevents both memory leaks and catastrophic cross-tenant security contamination.",
    "try {\n    ctx.set(user);\n    process();\n} finally {\n    ctx.remove(); // Guarantees cleanup!\n}",
    "Multi-tenant SaaS architectures and enterprise web controllers.",
    "Assuming the JVM garbage collects ThreadLocal state when the request HTTP response finishes.",
    "ThreadLocal values stay bound to long-lived pooled threads; calling remove() in finally prevents memory and security leaks."
  ],
  [
    "Why was `finalize()` deprecated in Java 9 and marked for removal in Java 18?",
    "Because `finalize()` was unpredictable, slow, could resurrect dead objects, caused severe GC delays (objects required at least two GC cycles to be cleared), and could swallow exceptions silently.",
    "Replaced by `Cleaner` and `AutoCloseable`.",
    "// Anti-pattern: protected void finalize() throws Throwable { ... }",
    "Designing modern resource cleanup routines.",
    "Writing `finalize()` in new classes for connection cleanup.",
    "Finalizers cause unpredictable execution, resurrect objects, degrade GC throughput, and have been deprecated in favor of Cleaner."
  ],
  [
    "Why does `PhantomReference.get()` always return `null`?",
    "To prevent resurrection: if `get()` returned the object, the application could recreate a strong reference to an object that the GC is already in the process of destroying.",
    "Ensures safe post-mortem cleanup semantics.",
    "PhantomReference<Data> p = new PhantomReference<>(data, queue);\nassert p.get() == null; // Always null!",
    "Safe off-heap memory management and native handle reclamation.",
    "Expecting `phantomRef.get()` to return a non-null object reference.",
    "It returns null to guarantee that dead objects cannot be resurrected during post-mortem cleanup."
  ],
  [
    "Why is `SoftReference` ideal for memory-sensitive caches while `WeakReference` is not?",
    "Because `WeakReference` is collected aggressively during the very next GC cycle regardless of free memory, making cached items vanish almost immediately; `SoftReference` survives normal GCs and is cleared only under real memory distress.",
    "Maintains useful cached entries in memory as long as RAM is sufficient.",
    "SoftReference<byte[]> cache = new SoftReference<>(largeFileBytes);",
    "Image thumbnail caches, compiled template caches, and document parsers.",
    "Using WeakReference for an image cache and seeing 100% cache misses after every Minor GC.",
    "SoftReferences survive Minor GCs and are cleared only before an OOM, making them resilient cache containers."
  ],
  [
    "Why does failing to override `equals()` and `hashCode()` cause memory leaks in `HashSet` and `HashMap`?",
    "Because hash collections cannot identify logically duplicate objects; every `add()` or `put()` creates a new entry instead of overwriting existing entries, causing the collection to grow unbounded.",
    "Entries accumulate indefinitely in hash buckets.",
    "Set<Key> set = new HashSet<>();\nset.add(new Key(1)); set.add(new Key(1)); // Size is 2 without equals/hashCode!",
    "Domain entity caching and deduplication sets.",
    "Putting custom objects into HashSets without generating proper `equals()` and `hashCode()`.",
    "Missing equals/hashCode prevents duplicate identification, causing hash collections to accumulate duplicate objects indefinitely."
  ],
  [
    "Why does an anonymous inner class in a non-static context risk creating a memory leak?",
    "Because an anonymous inner class holds an implicit hidden reference to its enclosing outer class instance (`OuterClass.this`); if the inner class instance is long-lived, it prevents the outer class from being GC'd.",
    "Can retain entire Activity, Controller, or Service instances in memory.",
    "new Thread(new Runnable() { public void run() { sleep(10000); } }).start();",
    "Android development (leaking Activities) and event listener registration.",
    "Creating anonymous background tasks that outlive their enclosing UI components.",
    "Non-static inner classes hold implicit references to their outer class instances, pinning outer objects in memory."
  ],
  [
    "Why is `Cleaner` (Java 9+) superior to `finalize()`?",
    "`Cleaner` runs on dedicated background cleaning threads, does not allow object resurrection, separates cleanup actions into lightweight static runnable state, and cleans up deterministically via `Cleanable.clean()`.",
    "Provides safe, robust native resource deallocation.",
    "Cleaner.create().register(this, new StateCleaner(nativeHandle));",
    "JNI wrappers, DirectByteBuffer management, and native file descriptor cleanup.",
    "Referencing the outer object inside the Cleaner's cleanup Runnable (creates a circular leak).",
    "Cleaner avoids object resurrection, runs on dedicated threads, and provides deterministic cleanup via PhantomReferences."
  ],
  [
    "Why does the JVM allocate small primitives directly inside stack frames?",
    "Accessing CPU stack memory is orders of magnitude faster than heap memory (cache locality), requires zero memory allocation overhead, and is automatically deallocated when the method frame pops with zero GC overhead.",
    "Maximizes CPU cache efficiency and speed.",
    "int a = 5; int b = 10; int c = a + b; // executed directly on stack registers",
    "High-performance arithmetic algorithms.",
    "Creating `new Integer(5)` wrappers for basic math calculations.",
    "Stack allocation provides instant O(1) allocation/deallocation and optimal CPU cache locality without GC involvement."
  ],
  [
    "Why does `WeakHashMap` not evict entries if keys are String literals?",
    "Because String literals are stored in the JVM String Constant Pool in Metaspace and are strongly referenced by the pool; since the key is never freed, the weak reference is never triggered.",
    "Weak references require that NO other strong references exist.",
    "WeakHashMap<String, Object> map = new WeakHashMap<>();\nmap.put(\"constant_key\", value); // \"constant_key\" is never collected!",
    "Building cache keys using custom dynamically generated objects.",
    "Using string constants as keys in WeakHashMap.",
    "String literals are strongly held in the String Pool, preventing WeakHashMap keys from ever being collected."
  ],
  [
    "Why does a static variable have an indefinite lifespan in Java applications?",
    "Because static variables belong to the `Class` object in Metaspace, which is referenced by the `ClassLoader`; as long as the ClassLoader remains loaded (typically the entire application lifetime), all static references remain active GC roots.",
    "Static variables act as permanent GC roots.",
    "public static final List<Record> CACHE = new ArrayList<>();",
    "Enterprise architecture singleton and cache design.",
    "Using static collections as temporary accumulators without explicit size eviction limits.",
    "Static fields are attached to Class objects in Metaspace, acting as permanent GC roots that survive all GC cycles."
  ]
]);
  addLearning("memory-management", "Memory Management", 'how', [
  [
    "How do you safely clean up a ThreadLocal to prevent memory leaks in thread pools?",
    "Wrap ThreadLocal access in a `try-finally` block and call `threadLocal.remove()` inside the `finally` block.",
    "Guarantees thread-local map cleanup regardless of exceptions.",
    "private static final ThreadLocal<String> USER_ID = new ThreadLocal<>();\ntry {\n    USER_ID.set(userId);\n    doBusinessLogic();\n} finally {\n    USER_ID.remove(); // Cleans up worker thread reference\n}",
    "Spring interceptors, servlet filters, and security context holders.",
    "Setting `threadLocal.set(null)` instead of calling `remove()` (leaves an entry in the thread's map).",
    "Always call `threadLocal.remove()` inside a `finally` block."
  ],
  [
    "How do you use `SoftReference` to implement a memory-sensitive cache?",
    "Wrap cached values in `SoftReference<T>`; check `.get()` for null before use, and reload data if reclaimed.",
    "Allows the JVM to reclaim cache entries automatically when memory is scarce.",
    "public class ImageCache {\n    private final Map<String, SoftReference<byte[]>> cache = new HashMap<>();\n    public byte[] getImage(String id) {\n        SoftReference<byte[]> ref = cache.get(id);\n        byte[] data = (ref != null) ? ref.get() : null;\n        if (data == null) {\n            data = loadFromDisk(id);\n            cache.put(id, new SoftReference<>(data));\n        }\n        return data;\n    }\n}",
    "Caching heavy binary files or parsed schemas in memory.",
    "Assuming `softRef.get()` will never return null.",
    "Wrap cache payloads in `SoftReference<T>` and reload lazily if `.get()` returns null."
  ],
  [
    "How do you track cleared references using a `ReferenceQueue`?",
    "Pass a `ReferenceQueue` to the reference constructor; poll or remove references from the queue in a background cleaner thread.",
    "Notifies your code when an object has been garbage collected.",
    "ReferenceQueue<Object> queue = new ReferenceQueue<>();\nWeakReference<Object> ref = new WeakReference<>(myObject, queue);\n// In cleaner loop:\nReference<?> clearedRef = queue.remove(); // blocks until an object is GC'd",
    "Cleaning up native pointers or metadata entries when heap objects die.",
    "Holding a strong reference to the target object while waiting on the queue.",
    "Pass a `ReferenceQueue` to the reference constructor and poll `queue.poll()` or `queue.remove()`."
  ],
  [
    "How do you implement resource cleanup using Java 9+ `Cleaner`?",
    "Create a `Cleaner`, declare a static Runnable containing cleanup state (with NO reference to outer object), and register it.",
    "Modern replacement for deprecated `finalize()`.",
    "public class Resource implements AutoCloseable {\n    private static final Cleaner CLEANER = Cleaner.create();\n    private final Cleaner.Cleanable cleanable;\n    private static class CleanTask implements Runnable {\n        public void run() { System.out.println(\"Native handle closed\"); }\n    }\n    public Resource() {\n        this.cleanable = CLEANER.register(this, new CleanTask());\n    }\n    public void close() { cleanable.clean(); }\n}",
    "Wrapping native C libraries and off-heap memory allocations.",
    "Making the clean task an inner non-static class (causes circular reference preventing cleanup).",
    "Register a static Runnable task with `Cleaner.create().register(this, task)`."
  ],
  [
    "How do you identify a memory leak using a heap dump and Eclipse MAT?",
    "Capture a `.hprof` dump, open it in Eclipse Memory Analyzer (MAT), run the 'Leak Suspects Report', and inspect the Dominator Tree for objects retaining the highest percentage of heap.",
    "Shows exact GC root paths keeping objects alive.",
    "// jcmd <pid> GC.heap_dump /tmp/dump.hprof",
    "Diagnosing production OutOfMemoryError root causes.",
    "Inspecting shallow heap size instead of retained heap size in heap dumps.",
    "Analyze the heap dump in MAT, run the Leak Suspects Report, and trace the GC Root path of largest retained objects."
  ],
  [
    "How do you use `try-with-resources` to guarantee unclosed resource cleanup?",
    "Declare resources implementing `AutoCloseable` inside the `try (...)` parentheses; Java closes them automatically in reverse order.",
    "Handles exceptions and suppressed exceptions safely.",
    "try (BufferedReader br = new BufferedReader(new FileReader(\"data.txt\"))) {\n    return br.readLine();\n} // Automatically calls br.close()",
    "Database queries, socket communication, and file I/O.",
    "Using manual nested `try-finally` blocks that can swallow secondary exceptions.",
    "Declare AutoCloseable resources inside `try (Resource r = ...)` parentheses."
  ],
  [
    "How do you break a strong reference cycle when implementing caches?",
    "Use `WeakHashMap` or store values in `WeakReference` / `SoftReference` containers.",
    "Allows the GC to reclaim entries when external callers drop strong references.",
    "Map<Key, WeakReference<Value>> cache = new ConcurrentHashMap<>();",
    "In-memory caching architectures with dynamic lifecycle requirements.",
    "Relying on plain `HashMap` without size eviction or weak references.",
    "Store values in `WeakReference` or use `WeakHashMap` to allow unreferenced keys to be collected."
  ],
  [
    "How do you inspect the retained memory size of an object in Java?",
    "Use the `java.lang.instrument.Instrumentation.getObjectSize(obj)` agent or analyze heap dumps in Eclipse MAT.",
    "Measures shallow size (object itself) vs retained size (object plus all referenced descendants).",
    "public static void premain(String args, Instrumentation inst) {\n    long size = inst.getObjectSize(new MyObject());\n}",
    "Profiling memory footprint in high-density data structures.",
    "Confusing shallow heap size with retained heap size.",
    "Use an Instrumentation Java agent or inspect Retained Size in Eclipse MAT."
  ],
  [
    "How do you prevent listener memory leaks when implementing event observers?",
    "Provide an explicit `unregisterListener()` method and enforce unregistration, or store listeners in a `WeakHashMap` / `CopyOnWriteArrayList<WeakReference<Listener>>`.",
    "Ensures event sources do not pin obsolete listeners in memory.",
    "public void addListener(Listener l) {\n    listeners.add(new WeakReference<>(l));\n}",
    "Desktop GUI events, domain event dispatchers, and messaging buses.",
    "Adding listeners without providing an unregister mechanism.",
    "Use WeakReferences for listener registrations or guarantee unregistration on component disposal."
  ],
  [
    "How do you configure the JVM to crash-dump heap files immediately when memory is exhausted?",
    "Pass `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/dumps` flags at startup.",
    "Creates a timestamped snapshot of the heap precisely at the moment of OOM failure.",
    "java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/log/myapp.hprof -jar myapp.jar",
    "Post-mortem production diagnostic standard across all enterprise systems.",
    "Omitting the dump path, causing the dump to write to arbitrary working directories.",
    "Specify `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=<path>` in JVM options."
  ]
]);
  addQuizzes("memory-management", "Memory Management", [
  [
    "output",
    "What happens to a WeakReference during the next garbage collection cycle?",
    "Object obj = new Object();\njava.lang.ref.WeakReference<Object> weakRef = new java.lang.ref.WeakReference<>(obj);\nobj = null;\nSystem.gc();\nSystem.out.println(weakRef.get());",
    [
      "null",
      "Object instance",
      "Throws NullPointerException",
      "Throws NoSuchElementException"
    ],
    0,
    "Once the strong reference `obj` is null, the target is only weakly reachable. The GC clears it during collection, so weakRef.get() returns null."
  ],
  [
    "output",
    "What is the return value of PhantomReference.get()?",
    "Object obj = new Object();\njava.lang.ref.ReferenceQueue<Object> q = new java.lang.ref.ReferenceQueue<>();\njava.lang.ref.PhantomReference<Object> p = new java.lang.ref.PhantomReference<>(obj, q);\nSystem.out.println(p.get());",
    [
      "null",
      "obj",
      "Throws IllegalStateException",
      "Throws NullPointerException"
    ],
    0,
    "PhantomReference.get() is hardcoded in the JDK to always return null to prevent object resurrection."
  ],
  [
    "output",
    "What is the result of using String literals as keys in a WeakHashMap?",
    "Map<String, String> map = new WeakHashMap<>();\nmap.put(\"KEY\", \"VALUE\");\nSystem.gc();\nSystem.out.println(map.size());",
    [
      "1",
      "0",
      "Throws NullPointerException",
      "Compilation error"
    ],
    0,
    "\"KEY\" is a string literal stored in the String Constant Pool, meaning it remains strongly referenced indefinitely. It is never collected, so map.size() remains 1."
  ],
  [
    "output",
    "What occurs if ThreadLocal.remove() is omitted in a pooled thread environment?",
    "// Pooled thread executes request\nThreadLocal<byte[]> tl = new ThreadLocal<>();\ntl.set(new byte[10 * 1024 * 1024]);\n// Request ends without tl.remove()",
    [
      "A memory leak occurs because the pooled thread retains the 10MB array indefinitely",
      "The JVM garbage collects it automatically",
      "Throws IllegalThreadStateException",
      "The thread terminates immediately"
    ],
    0,
    "Worker threads in thread pools do not terminate; uncleaned ThreadLocal variables stay pinned in the thread's ThreadLocalMap, causing memory leaks."
  ],
  [
    "output",
    "What happens when an AutoCloseable resource is used in try-with-resources?",
    "class Res implements AutoCloseable {\n    public void close() { System.out.print(\"Closed \"); }\n}\ntry (Res r = new Res()) {\n    System.out.print(\"Work \");\n}",
    [
      "Work Closed ",
      "Closed Work ",
      "Work ",
      "Compilation error"
    ],
    0,
    "try-with-resources executes the body ('Work ') and automatically invokes close() upon exiting the block ('Closed ')."
  ],
  [
    "what",
    "Which reference type is reclaimed by the GC ONLY under critical memory pressure before an OutOfMemoryError?",
    null,
    [
      "SoftReference",
      "WeakReference",
      "PhantomReference",
      "Strong Reference"
    ],
    0,
    "SoftReferences are cleared only when memory is critically low before an OOM occurs."
  ],
  [
    "what",
    "Which reference type always returns null when get() is called?",
    null,
    [
      "PhantomReference",
      "WeakReference",
      "SoftReference",
      "AtomicReference"
    ],
    0,
    "PhantomReference.get() always returns null by specification."
  ],
  [
    "what",
    "Which Map implementation automatically evicts entries when its keys are no longer strongly referenced?",
    null,
    [
      "WeakHashMap",
      "ConcurrentHashMap",
      "LinkedHashMap",
      "IdentityHashMap"
    ],
    0,
    "WeakHashMap evicts entries when its weak keys become eligible for garbage collection."
  ],
  [
    "what",
    "Which method must be called to prevent memory leaks with ThreadLocal in thread pools?",
    null,
    [
      "remove()",
      "clear()",
      "reset()",
      "set(null)"
    ],
    0,
    "Calling `threadLocal.remove()` cleanly removes the entry from the thread's internal map."
  ],
  [
    "what",
    "Which Java 9 utility replaced the deprecated finalize() method for object cleanup?",
    null,
    [
      "java.lang.ref.Cleaner",
      "System.clean()",
      "ReferenceQueue",
      "AutoCloseable"
    ],
    0,
    "java.lang.ref.Cleaner is the modern, safe alternative to finalizers introduced in Java 9."
  ],
  [
    "why",
    "Why was finalize() deprecated and marked for removal in modern Java?",
    null,
    [
      "It causes unpredictable execution pauses, object resurrection, and severe GC throughput degradation",
      "It requires 64-bit architecture",
      "It cannot be called in multithreaded apps",
      "It was never implemented"
    ],
    0,
    "Finalizers degrade GC throughput, cause unpredictable delays, and can resurrect dead objects."
  ],
  [
    "why",
    "Why does PhantomReference require a ReferenceQueue while WeakReference does not?",
    null,
    [
      "Because PhantomReference.get() always returns null, so the only way to know the referent died is via the queue",
      "Because PhantomReference runs in C++",
      "ReferenceQueue is required by all references",
      "To prevent multithreading errors"
    ],
    0,
    "Since get() returns null, ReferenceQueue is the sole mechanism to detect that the referent has been collected."
  ],
  [
    "why",
    "Why do unclosed database connections cause native resource exhaustion?",
    null,
    [
      "They hold open OS socket handles and network file descriptors that are limited by operating system ulimits",
      "They consume Metaspace memory",
      "They turn into zombie threads",
      "They corrupt the JVM bytecode"
    ],
    0,
    "Operating systems impose strict limits on open file descriptors; unclosed sockets exhaust these OS handles."
  ],
  [
    "why",
    "Why should SoftReferences be used for in-memory caches instead of WeakReferences?",
    null,
    [
      "SoftReferences survive normal GC cycles and are only cleared when memory is scarce, whereas WeakReferences die on the next GC",
      "SoftReferences are thread-safe",
      "WeakReferences cannot hold byte arrays",
      "SoftReferences run on the GPU"
    ],
    0,
    "SoftReferences keep cached items alive as long as free memory is plentiful, clearing only under memory stress."
  ],
  [
    "why",
    "Why does missing equals() and hashCode() cause memory leaks in HashSet?",
    null,
    [
      "The HashSet cannot detect duplicate elements, causing new entries to accumulate indefinitely in buckets",
      "It crashes the garbage collector",
      "It throws ConcurrentModificationException",
      "It converts the set to a linked list"
    ],
    0,
    "Without equals and hashCode, identical objects are treated as distinct, causing the set to grow without bound."
  ],
  [
    "how",
    "How do you ensure a ThreadLocal is always cleaned up in a web servlet filter?",
    null,
    [
      "Place threadLocal.remove() inside a finally block after filterChain.doFilter()",
      "Call threadLocal.set(null)",
      "Rely on the garbage collector",
      "Restart the servlet container"
    ],
    0,
    "Call `threadLocal.remove()` inside the filter's `finally` block."
  ],
  [
    "how",
    "How do you instantiate a SoftReference holding a large byte array?",
    null,
    [
      "SoftReference<byte[]> ref = new SoftReference<>(new byte[1024 * 1024]);",
      "byte[] ref = new SoftReference(1024);",
      "SoftReference ref = SoftReference.of(new byte[1024]);",
      "Reference ref = new Reference(Soft, new byte[1024]);"
    ],
    0,
    "Instantiate `new SoftReference<>(payload)`."
  ],
  [
    "how",
    "How do you capture a JVM heap dump automatically upon OutOfMemoryError?",
    null,
    [
      "Pass -XX:+HeapDumpOnOutOfMemoryError and -XX:HeapDumpPath=<path>",
      "Call Runtime.getRuntime().dump()",
      "Enable debug in logback",
      "Pass -Xdump:all"
    ],
    0,
    "Set `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=<path>` in JVM arguments."
  ],
  [
    "how",
    "How do you safely clean up native resources using try-with-resources?",
    null,
    [
      "Implement AutoCloseable and place resource instantiation inside try (Resource r = new Resource())",
      "Call finalize() manually",
      "Use a synchronized block",
      "Run System.gc() in finally"
    ],
    0,
    "Implement AutoCloseable and instantiate the resource inside `try (...)`."
  ],
  [
    "how",
    "How do you check if a SoftReference has been reclaimed by the GC?",
    null,
    [
      "Check if ref.get() == null",
      "Call ref.isDead()",
      "Call ref.isCleared()",
      "Call ref.isValid()"
    ],
    0,
    "If `ref.get()` returns `null`, the GC has reclaimed the underlying object."
  ]
]);

  // ==========================================
  // TOPIC: class-loading (Class Loading & ClassLoaders)
  // ==========================================
  addTheory("class-loading", {
  "introduction": "The Java ClassLoader Subsystem is responsible for dynamically loading, linking, and initializing `.class` bytecode files into JVM memory at runtime upon first active use. It follows a strict hierarchical Delegation Model (Parent-First delegation) to protect core JDK integrity and provide security sandboxing across application modules.",
  "sections": [
    {
      "title": "1. The 3 Phases of Classloading",
      "summary": "Loading, Linking (Verification, Preparation, Resolution), and Initialization.",
      "points": [
        "1. Loading: Locates binary byte stream (`.class` from disk, JAR, or network) and creates a `java.lang.Class` instance in Metaspace.",
        "2. Linking:",
        "   - Verification: Rigorously verifies that bytecode satisfies JVM specification constraints (type safety, stack overflow/underflow, valid operands).",
        "   - Preparation: Allocates memory for static variables and initializes them to default zero values (`0`, `null`, `false`).",
        "   - Resolution: Transforms symbolic references in the constant pool into direct memory references (pointers/offsets).",
        "3. Initialization: Executes static variable initializers and static blocks (`static { ... }`) in text order (`<clinit>` method)."
      ],
      "nuances": [
        "Static variable preparation sets values to default zero values; custom assigned values (`static int val = 100;`) are only assigned during the Initialization phase."
      ],
      "code": "public class InitOrder {\n    // Preparation: count = 0\n    // Initialization: count = 100\n    static int count = 100;\n    static {\n        System.out.println(\"Static block runs during Initialization\");\n    }\n}"
    },
    {
      "title": "2. The Delegation Model (Parent-First)",
      "summary": "Hierarchy of standard ClassLoaders and how classes are resolved.",
      "points": [
        "1. Bootstrap ClassLoader: Root classloader written in native C/C++. Loads core JDK classes (`java.lang.*`, `java.util.*` from `java.base` module or `rt.jar`). Returns `null` when inspected in Java.",
        "2. Platform / Extension ClassLoader: Loads platform/extension classes (e.g. SQL, XML, crypto extensions).",
        "3. Application / System ClassLoader: Loads application classes located on the application classpath (`-cp` or `-classpath`).",
        "Parent-First Delegation: When a ClassLoader receives a request to load a class, it ALWAYS delegates the request to its parent first. Only if all ancestor loaders fail to find the class (`ClassNotFoundException`) does the child attempt to load it using `findClass()`."
      ],
      "nuances": [
        "Security Protection: Parent-first delegation prevents malicious code from replacing core classes (e.g. creating a rogue `java.lang.String` or `java.lang.System`)."
      ],
      "code": "ClassLoader appCl = MyClass.class.getClassLoader(); // AppClassLoader\nClassLoader platformCl = appCl.getParent();          // PlatformClassLoader\nClassLoader bootstrapCl = platformCl.getParent();    // null (Bootstrap ClassLoader)"
    },
    {
      "title": "3. Custom ClassLoaders & Class Isolation",
      "summary": "Breaking parent delegation for hot-reloading, plugin frameworks, and OSGi.",
      "points": [
        "Custom ClassLoader: Extends `java.lang.ClassLoader` and overrides `findClass(String name)` to load bytecode from custom sources (encrypted JARs, database, network).",
        "Child-First Delegation: Web containers (Tomcat) use child-first delegation for web app libraries (`WEB-INF/lib`) so web applications can use different library versions than the shared server classpath.",
        "Class Identity in JVM: Two classes are identical in the JVM IF AND ONLY IF they share the exact same fully qualified class name AND were loaded by the exact same `ClassLoader` instance.",
        "`Class.forName(name)` vs `ClassLoader.loadClass(name)`: `Class.forName(name)` initializes the class (`initialize=true`), executing static blocks; `ClassLoader.loadClass(name)` only loads and links the class without running static initializers."
      ],
      "nuances": [
        "Loading the same `.class` file using two different custom ClassLoader instances produces two distinct, incompatible `Class` types in the JVM that cannot be cast to each other (`ClassCastException`)."
      ],
      "code": "// Class.forName runs static blocks:\nClass<?> c1 = Class.forName(\"com.example.Service\"); // Executes static {}\n\n// loadClass does NOT run static blocks:\nClass<?> c2 = classLoader.loadClass(\"com.example.Service\"); // Lazy, no static {} yet"
    }
  ],
  "takeaways": [
    "Classloading has 3 phases: Loading, Linking (Verification, Preparation, Resolution), and Initialization.",
    "Parent-first delegation protects core JDK integrity by consulting parent loaders before children.",
    "Class identity in the JVM requires both the class name AND the specific ClassLoader instance.",
    "Class.forName initializes classes executing static blocks; ClassLoader.loadClass only loads without initializing."
  ]
});
  addLearning("class-loading", "Class Loading & ClassLoaders", 'what', [
  [
    "What is the ClassLoader Subsystem in Java?",
    "A dedicated component of the JVM that dynamically loads, links, and initializes compiled `.class` bytecode files into memory (Metaspace) during program execution.",
    "Supports late binding, dynamic loading, and security sandboxing.",
    "ClassLoader cl = Thread.currentThread().getContextClassLoader();",
    "Modular plugin architectures and web application containers.",
    "Assuming all classes in a JAR are loaded into memory when the JVM starts up (classes are loaded lazily on demand).",
    "The ClassLoader Subsystem dynamically loads bytecode from disk or network into Metaspace on first active use."
  ],
  [
    "What are the three phases of the ClassLoading lifecycle?",
    "Loading (reading bytecode into Class object in Metaspace), Linking (Verification, Preparation, Resolution), and Initialization (executing static initializers and static blocks).",
    "Forms the mandatory lifecycle before a class can be instantiated.",
    "// Loading -> Linking -> Initialization",
    "Debugging `NoClassDefFoundError` and `ClassNotFoundException`.",
    "Confusing the Preparation phase (default zeros) with the Initialization phase (actual values).",
    "The three phases are Loading, Linking (Verification, Preparation, Resolution), and Initialization."
  ],
  [
    "What happens during the Verification phase of Linking?",
    "The bytecode verifier checks that the bytecode complies with the JVM specification: checks type safety, verifies stack boundaries, ensures valid operand types, and prevents unauthorized memory access.",
    "Protects the JVM from malicious, corrupted, or incompatible bytecode.",
    "// Throws java.lang.VerifyError if bytecode is malformed",
    "Security sandboxing and bytecode engineering (e.g. ByteBuddy, ASM).",
    "Disabling verification in production environments (dangerous).",
    "Verification ensures bytecode adheres to JVM security and format specifications, preventing corruption and exploits."
  ],
  [
    "What happens during the Preparation phase of Linking?",
    "The JVM allocates memory for static class variables in Metaspace and initializes them to default zero values (`0`, `0.0`, `false`, `null`), NOT their assigned program values.",
    "Memory allocation occurs before code execution.",
    "// Preparation sets: static int count = 0; (even if source code says = 42)",
    "Understanding static variable lifecycle.",
    "Expecting static variable assignments to run during Preparation.",
    "Preparation allocates static variable memory and assigns default zero values."
  ],
  [
    "What happens during the Initialization phase of ClassLoading?",
    "The JVM executes the class's `<clinit>` method: assigns explicit values to static variables and executes `static { ... }` initializer blocks in source code order.",
    "The final phase before the class is ready for active use.",
    "static { System.out.println(\"Initialized\"); }",
    "Triggering database drivers via `Class.forName(\"com.mysql.cj.jdbc.Driver\")`.",
    "Believing static blocks run every time a new class instance is created (they run once per classload).",
    "Initialization executes the `<clinit>` method, applying explicit static variable assignments and static initialization blocks."
  ],
  [
    "What is the Delegation Model (Parent-First delegation)?",
    "A delegation hierarchy where a ClassLoader always delegates a class loading request to its parent loader before attempting to find and load the class itself.",
    "Only if parent loaders fail with `ClassNotFoundException` does the child call `findClass()`.",
    "// AppClassLoader -> PlatformClassLoader -> BootstrapClassLoader",
    "JVM core security and system class integrity.",
    "Searching child paths before asking parents (standard delegation is strictly parent-first).",
    "Parent-first delegation requires classloaders to defer loading to their parent hierarchy before attempting to load locally."
  ],
  [
    "What are the 3 standard built-in ClassLoaders in Java?",
    "1. Bootstrap ClassLoader (loads core JDK classes like `java.lang.*`), 2. Platform / Extension ClassLoader (loads platform modules/extensions), 3. Application / System ClassLoader (loads user classpath classes).",
    "Organized in a strict parent-child hierarchy.",
    "ClassLoader.getSystemClassLoader(); // Returns Application ClassLoader",
    "Configuring application classpaths and modular dependencies.",
    "Assuming Bootstrap ClassLoader is a Java object (it is implemented in native C/C++ and returns null).",
    "The standard hierarchy consists of the Bootstrap ClassLoader (native root), Platform ClassLoader, and Application ClassLoader."
  ],
  [
    "What is the difference between `Class.forName()` and `ClassLoader.loadClass()`?",
    "`Class.forName(name)` loads, links, AND initializes the class by default (running `static { ... }` blocks); `ClassLoader.loadClass(name)` loads and links the class without running static initialization.",
    "`Class.forName` triggers side-effects; `loadClass` is lazy.",
    "Class.forName(\"org.postgresql.Driver\"); // Runs driver registration in static block",
    "JDBC driver registration vs framework lazy class scanning.",
    "Using `loadClass` when static initialization side-effects are required.",
    "`Class.forName` initializes the class executing static blocks; `loadClass` only loads and links without static initialization."
  ],
  [
    "What defines class identity in the JVM?",
    "A class in the JVM is uniquely identified by the combination of its Fully Qualified Name (FQN) AND the specific `ClassLoader` instance that loaded it.",
    "Two identical bytecode classes loaded by different ClassLoaders are completely different types in the JVM.",
    "// (FQN, ClassLoaderInstance) tuple defines uniqueness",
    "Plugin architectures, OSGi bundles, and hot reloading engines.",
    "Attempting to cast an object to a class loaded by a different classloader (causes `ClassCastException`).",
    "A class's identity is defined strictly by its fully qualified name combined with its specific ClassLoader instance."
  ],
  [
    "What is the difference between `ClassNotFoundException` and `NoClassDefFoundError`?",
    "`ClassNotFoundException` is a checked exception thrown at runtime when an application dynamically requests a class (e.g. `Class.forName()`) that cannot be found on the classpath; `NoClassDefFoundError` is an unchecked Error thrown when a class present at compile-time is missing or failed static initialization at runtime.",
    "`NoClassDefFoundError` indicates broken runtime classpath or initialization failure.",
    "// ClassNotFoundException: dynamic string lookup fails\n// NoClassDefFoundError: static dependency missing at runtime",
    "Troubleshooting deployment classpath issues.",
    "Treating both errors identically during deployment triage.",
    "`ClassNotFoundException` occurs during explicit dynamic lookup; `NoClassDefFoundError` occurs when a compiled dependency is missing or failed initialization at runtime."
  ]
]);
  addLearning("class-loading", "Class Loading & ClassLoaders", 'why', [
  [
    "Why does the JVM enforce the Parent-First Delegation Model?",
    "To protect core JDK security and integrity: it prevents untrusted or rogue code from overriding foundational Java classes (such as `java.lang.String` or `java.lang.System`) with compromised implementations.",
    "Guarantees core JDK classes are always loaded by the trusted Bootstrap ClassLoader.",
    "// Attacking app cannot replace java.lang.Object",
    "Security sandboxing in multi-tenant environments.",
    "Allowing untrusted user code to shadow standard library classes.",
    "Parent-first delegation guarantees trusted core system classes are loaded exclusively from official JDK sources, preventing hijacking."
  ],
  [
    "Why does `String.class.getClassLoader()` return `null`?",
    "Because the Bootstrap ClassLoader is written in native C/C++ as part of the JVM core and has no corresponding Java `java.lang.ClassLoader` object instance; the JVM specification represents the Bootstrap ClassLoader as `null`.",
    "Standard idiom for detecting Bootstrap-loaded classes.",
    "assert String.class.getClassLoader() == null;",
    "Verifying if a class belongs to the core JDK runtime.",
    "Assuming a `null` classloader indicates a corrupted or unmanaged class.",
    "The Bootstrap ClassLoader is implemented in native C++ and has no Java representation, returning null by convention."
  ],
  [
    "Why would an application need a Custom ClassLoader?",
    "To load bytecode from non-standard sources (encrypted JARs, database blobs, remote network URLs), to implement hot code reloading without restarting the JVM, or to isolate incompatible versions of dependencies.",
    "Essential for frameworks like Tomcat, OSGi, and Spring DevTools.",
    "public class NetworkClassLoader extends ClassLoader { ... }",
    "Plugin containers, microservices frameworks, and dynamically reloadable rule engines.",
    "Modifying the Bootstrap ClassLoader directly.",
    "Custom classloaders enable loading from non-disk sources, hot-reloading code, and isolating conflicting library versions."
  ],
  [
    "Why do web application servers (like Tomcat) use Child-First delegation?",
    "To allow each deployed web application (`WAR`) to use its own specific versions of third-party libraries located in `WEB-INF/lib`, even if the parent container classpath contains a different version of that same library.",
    "Breaks standard parent-first delegation specifically for web application paths.",
    "// Tomcat WebappClassLoader checks WEB-INF/classes and lib FIRST",
    "Hosting multiple independent web apps on a single shared application server.",
    "Forcing all web applications on a server to share identical library versions.",
    "Child-first delegation allows individual web apps to override shared container libraries with their own packaged versions."
  ],
  [
    "Why does `ClassCastException` occur when casting between objects from different ClassLoaders?",
    "Because the JVM type system considers `(ClassName, ClassLoaderA)` and `(ClassName, ClassLoaderB)` to be completely unrelated types with distinct memory identities, even if both classes were loaded from the exact same `.class` file bytes.",
    "Enforces strict class isolation boundaries.",
    "// Throws ClassCastException:\nMyInterface obj = (MyInterface) loadedFromOtherClassLoaderInstance;",
    "Developing plugin engines and OSGi bundles.",
    "Assuming matching class bytecode guarantees type compatibility across different classloader instances.",
    "The JVM requires both identical class names and identical ClassLoader instances for type compatibility; different loaders mean incompatible types."
  ],
  [
    "Why can a failed static initializer cause `NoClassDefFoundError` on subsequent instantiations?",
    "When a class fails its `<clinit>` static initialization phase (e.g. throws `ExceptionInInitializerError`), the JVM marks that class as invalid; any subsequent attempt to reference that class fails immediately with `NoClassDefFoundError` without retrying initialization.",
    "Protects against using partially initialized or broken classes.",
    "static { if (true) throw new RuntimeException(); } // subsequent calls throw NoClassDefFoundError",
    "Diagnosing cascading startup failures in Spring Boot.",
    "Looking for missing JARs when the real root cause was an unhandled exception in a static block.",
    "If static initialization throws an exception, the JVM marks the class unusable, causing subsequent references to throw NoClassDefFoundError."
  ],
  [
    "Why should custom ClassLoaders override `findClass()` instead of `loadClass()`?",
    "Overriding `findClass(String name)` preserves standard parent-first delegation implemented in `loadClass()`; overriding `loadClass()` directly breaks delegation and risks destabilizing JVM class loading unless child-first semantics are deliberately required.",
    "Standard JDK extension pattern.",
    "protected Class<?> findClass(String name) throws ClassNotFoundException { ... }",
    "Implementing custom bytecode decrypters or network classloaders.",
    "Overriding `loadClass()` and inadvertently breaking the loading of `java.lang.Object`.",
    "Overriding findClass() preserves the parent delegation model while inserting custom lookup logic only when parents fail."
  ],
  [
    "Why did Java 9 replace the Extension ClassLoader with the Platform ClassLoader?",
    "Because Java 9 introduced the Java Platform Module System (JPMS), dismantling `rt.jar` and the legacy extension mechanism (`jre/lib/ext`); the Platform ClassLoader loads modules defined by the Java SE platform without extension directory baggage.",
    "Modernized modular JVM architecture.",
    "// Java 9+: PlatformClassLoader instead of ExtClassLoader",
    "Modern Java 9-21 module path configuration.",
    "Relying on the `jre/lib/ext` folder in modern Java (it no longer exists).",
    "The module system removed the legacy extension directory mechanism, replacing it with the modular Platform ClassLoader."
  ],
  [
    "Why is Thread Context ClassLoader (TCCL) necessary in Java?",
    "Because core JDK classes loaded by the Bootstrap ClassLoader (like `java.sql.DriverManager`) need to instantiate third-party provider driver classes located on the application classpath; parent-first delegation cannot look downwards, so TCCL provides a thread-level hook to access the child loader.",
    "Enables the Service Provider Interface (SPI) pattern.",
    "ClassLoader cl = Thread.currentThread().getContextClassLoader();",
    "JDBC driver loading, JNDI lookups, and XML parser factories.",
    "Failing to set the context classloader in custom worker threads, breaking SPI lookups.",
    "TCCL allows core framework classes loaded by higher loaders to dynamically instantiate provider classes loaded by lower loaders."
  ],
  [
    "Why does Resolution phase support both eager and lazy strategies?",
    "The JVM specification permits an implementation to resolve symbolic references eagerly when the class is verified, or lazily when each symbolic reference is actually executed for the first time, balancing startup speed against runtime verification.",
    "Optimizes application startup time.",
    "// Lazy resolution resolves method references on first call",
    "JVM execution engine optimization.",
    "Assuming all referenced classes in a file are resolved during initial load.",
    "Lazy resolution speeds up startup by deferring pointer resolution until the specific code branch is actually executed."
  ]
]);
  addLearning("class-loading", "Class Loading & ClassLoaders", 'how', [
  [
    "How do you load and initialize a class dynamically using `Class.forName()`?",
    "Call `Class.forName(\"com.example.MyClass\")` which locates, links, and runs static initializers.",
    "Returns the `Class<?>` instance representing the loaded class.",
    "Class<?> clazz = Class.forName(\"com.mysql.cj.jdbc.Driver\");",
    "Dynamic database driver registration and reflection-based instantiation.",
    "Omitting the package name (must use fully qualified name).",
    "Call `Class.forName(fullyQualifiedName)` to load and initialize a class dynamically."
  ],
  [
    "How do you implement a simple Custom ClassLoader in Java?",
    "Extend `java.lang.ClassLoader`, override `findClass(String name)`, read bytecode into a `byte[]`, and call `defineClass(name, bytes, 0, bytes.length)`.",
    "Preserves parent delegation while customizing bytecode loading.",
    "public class FileClassLoader extends ClassLoader {\n    @Override\n    protected Class<?> findClass(String name) throws ClassNotFoundException {\n        byte[] b = loadBytecodeFromFile(name);\n        return defineClass(name, b, 0, b.length);\n    }\n}",
    "Loading encrypted classes or dynamically generated bytecode.",
    "Overriding `loadClass()` without delegating to `super.loadClass()`, breaking core classloading.",
    "Extend `ClassLoader`, override `findClass()`, fetch bytecode array, and invoke `defineClass()`."
  ],
  [
    "How do you inspect the ClassLoader hierarchy of an object?",
    "Call `clazz.getClassLoader()` and traverse upwards using `.getParent()` until it returns `null`.",
    "Visualizes the delegation chain up to the Bootstrap ClassLoader.",
    "ClassLoader cl = MyService.class.getClassLoader();\nwhile (cl != null) {\n    System.out.println(cl.getClass().getName());\n    cl = cl.getParent();\n}\nSystem.out.println(\"Bootstrap ClassLoader (null)\");",
    "Debugging multi-classloader environments and ClassCastExceptions.",
    "Assuming the loop will never terminate (it terminates at null).",
    "Traverse `.getClassLoader()` and repeated `.getParent()` calls until null is reached."
  ],
  [
    "How do you load a class without running its static initializer block?",
    "Call `classLoader.loadClass(name)` or `Class.forName(name, false, classLoader)`.",
    "Loads and links the class lazily without executing `<clinit>`.",
    "Class<?> clazz = Class.forName(\"com.example.HeavyClass\", false, classLoader);",
    "Scanning classes for annotations without triggering heavy static side effects.",
    "Using `Class.forName(name)` which initializes immediately.",
    "Call `Class.forName(name, false, loader)` or `loader.loadClass(name)` to skip static initialization."
  ],
  [
    "How do you use Thread Context ClassLoader to load a service provider?",
    "Get the context classloader via `Thread.currentThread().getContextClassLoader()` and load resources or classes through it.",
    "Ensures correct application classpath resolution inside framework libraries.",
    "ClassLoader tccl = Thread.currentThread().getContextClassLoader();\nClass<?> providerClass = tccl.loadClass(\"com.mycompany.MyProvider\");",
    "Developing frameworks that load user-provided plugin classes.",
    "Using `MyFramework.class.getClassLoader()` which might not have access to user classpath.",
    "Use `Thread.currentThread().getContextClassLoader()` to resolve classes from the caller's context."
  ],
  [
    "How do you load a resource file (e.g. config.properties) from the classpath using a ClassLoader?",
    "Call `classLoader.getResourceAsStream(\"config.properties\")`.",
    "Returns an `InputStream` reading from the JAR or classpath folder.",
    "try (InputStream is = getClass().getClassLoader().getResourceAsStream(\"application.properties\")) {\n    Properties props = new Properties();\n    props.load(is);\n}",
    "Loading configuration files, SQL migration scripts, or templates from JAR resources.",
    "Prefixing path with a leading slash `/` when calling on a ClassLoader (ClassLoader resources are always unslashed relative paths).",
    "Call `classLoader.getResourceAsStream(relativePath)` without leading slashes."
  ],
  [
    "How do you dynamically load classes from an external JAR file using `URLClassLoader`?",
    "Create a `URLClassLoader` pointing to the JAR file URL and invoke `.loadClass()`.",
    "Loads classes dynamically from arbitrary filesystem paths or network URLs.",
    "URL jarUrl = new File(\"/plugins/plugin.jar\").toURI().toURL();\ntry (URLClassLoader ucl = new URLClassLoader(new URL[]{jarUrl})) {\n    Class<?> pluginClass = ucl.loadClass(\"com.plugin.SamplePlugin\");\n    Object plugin = pluginClass.getDeclaredConstructor().newInstance();\n}",
    "Plugin architectures, runtime extension loading, and modular frameworks.",
    "Forgetting to close the `URLClassLoader` (can lock the JAR file on Windows).",
    "Create `new URLClassLoader(new URL[]{jarUrl})` and call `.loadClass(className)`."
  ],
  [
    "How do you check if two class objects represent the same runtime class?",
    "Use `classA == classB` or `classA.equals(classB)`.",
    "Returns true only if both class name and classloader instances match.",
    "boolean identical = obj1.getClass() == obj2.getClass();",
    "Validating class types in reflection frameworks and serialization checks.",
    "Assuming `classA.getName().equals(classB.getName())` proves type compatibility.",
    "Compare `classA == classB`; both class name and classloader must match."
  ],
  [
    "How do you unload a loaded class from JVM memory?",
    "A class can be unloaded by GC only if its defining `ClassLoader` instance itself becomes completely unreachable from all GC roots, and all instances of classes defined by that loader are garbage collected.",
    "Classes loaded by standard Application/Bootstrap loaders are never unloaded.",
    "customClassLoader = null; // eligible for GC and class unloading",
    "Hot reloading and dynamic module unloading in OSGi or application servers.",
    "Trying to unload an individual class while keeping its ClassLoader referenced.",
    "Make the custom ClassLoader instance and all its loaded class instances unreachable; the GC unloads the classes."
  ],
  [
    "How do you diagnose classloading issues via JVM flags?",
    "Add `-verbose:class` or `-Xlog:class+load=info` to the JVM arguments.",
    "Logs every class loaded by the JVM along with the source JAR/path.",
    "java -verbose:class -jar app.jar",
    "Troubleshooting duplicate classes, conflicting JARs, and slow startup times.",
    "Running with `-verbose:class` permanently in high-performance production without log rotation.",
    "Pass `-verbose:class` or `-Xlog:class+load=info` to print real-time classloading events."
  ]
]);
  addQuizzes("class-loading", "Class Loading & ClassLoaders", [
  [
    "output",
    "What is the output of this static block initialization code?",
    "public class Demo {\n    static {\n        System.out.print(\"Static \");\n    }\n    public static void main(String[] args) {\n        System.out.print(\"Main \");\n        new Demo();\n        new Demo();\n    }\n}",
    [
      "Static Main ",
      "Main Static ",
      "Static Main Static Static ",
      "Compilation error"
    ],
    0,
    "Static initialization runs exactly once when the class is initialized before main executes. Output is 'Static Main '."
  ],
  [
    "output",
    "What happens when ClassLoader.loadClass() is called vs Class.forName()?",
    "ClassLoader cl = ClassLoader.getSystemClassLoader();\ncl.loadClass(\"com.example.TestClass\"); // static {} has System.out.print(\"Init\");",
    [
      "Nothing is printed because loadClass does not execute static initializers",
      "Prints 'Init'",
      "Throws ClassNotFoundException",
      "Throws ExceptionInInitializerError"
    ],
    0,
    "ClassLoader.loadClass() loads and links the class without running static initialization; the static block is not executed."
  ],
  [
    "output",
    "What is the return value of Object.class.getClassLoader()?",
    "ClassLoader cl = Object.class.getClassLoader();\nSystem.out.println(cl);",
    [
      "null",
      "BootstrapClassLoader",
      "SystemClassLoader",
      "AppClassLoader"
    ],
    0,
    "Object is a core class loaded by the native Bootstrap ClassLoader, which is represented by null in Java."
  ],
  [
    "output",
    "What happens when you cast an object to a class with the same name loaded by a different ClassLoader?",
    "// cl1 loads Target.class, cl2 loads Target.class\nObject obj = cl1.loadClass(\"Target\").getDeclaredConstructor().newInstance();\nTarget casted = (Target) obj; // compiled against cl2's Target",
    [
      "Throws java.lang.ClassCastException",
      "Casts successfully",
      "Throws ClassNotFoundException",
      "Prints null"
    ],
    0,
    "Classes loaded by different ClassLoaders are distinct incompatible types in the JVM. Casting between them throws ClassCastException."
  ],
  [
    "output",
    "What is the initial value of a static int during the Preparation phase vs Initialization phase?",
    "class Counter {\n    static int count = 50;\n}",
    [
      "0 during Preparation, 50 during Initialization",
      "50 during Preparation, 50 during Initialization",
      "null during Preparation, 50 during Initialization",
      "Undefined"
    ],
    0,
    "Preparation assigns default zero values (0 for int); the explicit assignment (50) is evaluated during the Initialization phase."
  ],
  [
    "what",
    "Which phase of classloading allocates memory for static variables and assigns default zero values?",
    null,
    [
      "Preparation",
      "Verification",
      "Resolution",
      "Initialization"
    ],
    0,
    "The Preparation phase allocates static memory and sets default zero values."
  ],
  [
    "what",
    "Which classloader sits at the root of the delegation hierarchy and loads core JDK classes?",
    null,
    [
      "Bootstrap ClassLoader",
      "Platform ClassLoader",
      "Application ClassLoader",
      "System ClassLoader"
    ],
    0,
    "The Bootstrap ClassLoader is the native root classloader."
  ],
  [
    "what",
    "Which method should custom ClassLoaders override to preserve the parent delegation model?",
    null,
    [
      "findClass()",
      "loadClass()",
      "defineClass()",
      "resolveClass()"
    ],
    0,
    "Overriding `findClass()` preserves parent delegation implemented in `loadClass()`."
  ],
  [
    "what",
    "Which error occurs at runtime when a class compiled against is missing from the runtime classpath?",
    null,
    [
      "NoClassDefFoundError",
      "ClassNotFoundException",
      "NoSuchMethodError",
      "InstantiationError"
    ],
    0,
    "NoClassDefFoundError occurs when a compiled dependency is missing at runtime."
  ],
  [
    "what",
    "Which JVM argument enables logging of every class as it is loaded?",
    null,
    [
      "-verbose:class",
      "-verbose:gc",
      "-Xlog:gc",
      "-XX:+PrintClasses"
    ],
    0,
    "-verbose:class logs classloading events to standard output."
  ],
  [
    "why",
    "Why does parent-first delegation protect JVM security?",
    null,
    [
      "It ensures core system classes like java.lang.String cannot be overridden by untrusted code",
      "It prevents garbage collection",
      "It speeds up network downloads",
      "It encrypts bytecode on disk"
    ],
    0,
    "Delegating to parents guarantees core system classes are always loaded from trusted JDK libraries."
  ],
  [
    "why",
    "Why do two identical classes from different ClassLoaders fail type casting?",
    null,
    [
      "The JVM identifies a class by both its fully qualified name AND its specific ClassLoader instance",
      "Because bytecode has different checksums",
      "Because static variables conflict",
      "To prevent memory leaks"
    ],
    0,
    "Class identity in the JVM requires matching class names and identical ClassLoader instances."
  ],
  [
    "why",
    "Why does Tomcat use child-first delegation for web applications?",
    null,
    [
      "To let each web application use its own packaged library versions instead of shared server libraries",
      "Because Tomcat cannot access parent loaders",
      "To make classloading 10x faster",
      "Because Java 8 requires it"
    ],
    0,
    "Child-first delegation allows web apps to override shared container libraries with their own packaged JARs."
  ],
  [
    "why",
    "Why does Thread Context ClassLoader (TCCL) exist?",
    null,
    [
      "To allow core JDK framework classes loaded by higher loaders to access provider classes on the application classpath",
      "To replace the Bootstrap ClassLoader",
      "To load threads into memory",
      "To enable multithreading in C++"
    ],
    0,
    "TCCL enables higher-level framework classes to instantiate provider classes located on application-level classpaths."
  ],
  [
    "why",
    "Why can't classes loaded by the Application ClassLoader be unloaded individually?",
    null,
    [
      "Because the Application ClassLoader remains strongly reachable for the lifetime of the JVM",
      "Because classes are stored in read-only ROM",
      "Because classes do not consume heap memory",
      "Because javac makes all classes final"
    ],
    0,
    "Classes can only be unloaded if their ClassLoader is garbage collected, and the Application ClassLoader lives as long as the JVM."
  ],
  [
    "how",
    "How do you load and initialize a class dynamically in one step?",
    null,
    [
      "Class.forName(className)",
      "ClassLoader.loadClass(className)",
      "new ClassLoader().load(className)",
      "Class.load(className)"
    ],
    0,
    "Class.forName(className) loads, links, and initializes the class."
  ],
  [
    "how",
    "How do you convert raw bytecode into a Class instance in a custom ClassLoader?",
    null,
    [
      "Call defineClass(name, byteBuffer, offset, length)",
      "Call createClass()",
      "Call new Class(byteBuffer)",
      "Call loadClass()"
    ],
    0,
    "Use `defineClass()` to convert a byte array into a `Class<?>` instance."
  ],
  [
    "how",
    "How do you read a resource file from the application classpath as an InputStream?",
    null,
    [
      "getClass().getClassLoader().getResourceAsStream(path)",
      "new FileInputStream(path)",
      "File.open(path)",
      "ClassLoader.read(path)"
    ],
    0,
    "Call `getClassLoader().getResourceAsStream(path)`."
  ],
  [
    "how",
    "How do you inspect the parent of the current application ClassLoader?",
    null,
    [
      "ClassLoader.getSystemClassLoader().getParent()",
      "ClassLoader.getRoot()",
      "ClassLoader.getBootstrap()",
      "ClassLoader.super()"
    ],
    0,
    "Call `ClassLoader.getSystemClassLoader().getParent()`."
  ],
  [
    "how",
    "How do you load classes from an external JAR file dynamically at runtime?",
    null,
    [
      "Instantiate a URLClassLoader pointing to the JAR URL and call loadClass()",
      "Add the JAR to java.home",
      "Call System.loadLibrary(jar)",
      "Copy the JAR into Metaspace"
    ],
    0,
    "Use `URLClassLoader` passing the file/network URL of the JAR file."
  ]
]);

  // ==========================================
  // TOPIC: java-io-nio (Java I/O and NIO)
  // ==========================================
  addTheory("java-io-nio", {
  "introduction": "Java I/O evolved from traditional blocking stream-based I/O (BIO in `java.io`) to high-performance non-blocking, channel-and-buffer based I/O (NIO in `java.nio`, and NIO.2 in `java.nio.file`). NIO enables a single thread to manage thousands of concurrent network connections via Selectors, eliminating the expensive one-thread-per-client concurrency model.",
  "sections": [
    {
      "title": "1. BIO vs NIO Architectural Paradigm",
      "summary": "Comparing blocking byte streams against non-blocking multiplexed channels.",
      "points": [
        "Traditional BIO (`java.io`): Stream-oriented (`InputStream`, `OutputStream`). Synchronous and BLOCKING. Reads block until data arrives; requires 1 dedicated thread per connected client socket.",
        "Java NIO (`java.nio`): Buffer-oriented (`ByteBuffer`) and Channel-based (`SocketChannel`, `FileChannel`). Non-blocking multiplexing using `Selector`.",
        "Thread Scalability: BIO with 10,000 connections requires 10,000 threads (exhausts stack memory and triggers high context-switch latency). NIO can service 10,000 connections with a small pool of selector threads (Netty / Reactor architecture)."
      ],
      "nuances": [
        "Streams are unidirectional (Input or Output); Channels are bidirectional (can both read and write simultaneously)."
      ],
      "code": "// BIO: Blocking socket accept\nServerSocket server = new ServerSocket(8080);\nSocket socket = server.accept(); // Blocks thread until client connects!\n\n// NIO: Non-blocking channel accept\nServerSocketChannel ssc = ServerSocketChannel.open();\nssc.configureBlocking(false);\nSocketChannel sc = ssc.accept(); // Returns null immediately if no connection!"
    },
    {
      "title": "2. ByteBuffer Core Mechanics: Capacity, Position, Limit & Flip",
      "summary": "The 4 pointers governing ByteBuffer state transitions.",
      "points": [
        "`capacity`: Total memory size allocated in the buffer (fixed at creation; never changes).",
        "`position`: Current index for read or write. Advances on `get()` and `put()`.",
        "`limit`: First index that should NOT be read or written. During writing, `limit == capacity`; during reading, `limit == number of bytes written`.",
        "`flip()`: Flips buffer from writing mode to reading mode: sets `limit = position`, then resets `position = 0`.",
        "`clear()`: Resets buffer for writing: sets `position = 0` and `limit = capacity` (data is not erased, but overwritten).",
        "`compact()`: Copies unread bytes to the beginning of the buffer, sets `position` after the unread data, and sets `limit = capacity`."
      ],
      "nuances": [
        "Direct vs Non-Direct Buffers: `ByteBuffer.allocateDirect(n)` allocates memory outside the JVM heap using native OS memory (`malloc`). Eliminates intermediate JVM-to-OS copying (zero-copy) for socket/disk I/O."
      ],
      "code": "ByteBuffer buf = ByteBuffer.allocate(1024); // Writing mode\nbuf.put((byte) 42);\nbuf.flip(); // Switch to reading mode: limit=1, position=0\nbyte val = buf.get();\nbuf.clear(); // Reset to writing mode"
    },
    {
      "title": "3. Selectors & Modern NIO.2 (java.nio.file)",
      "summary": "Multiplexing sockets with Selectors and modern file manipulation with java.nio.file.Files.",
      "points": [
        "Selector: A multiplexer of `SelectableChannel` objects (`SocketChannel`, `ServerSocketChannel`). Monitors channels for readiness events: `OP_ACCEPT`, `OP_CONNECT`, `OP_READ`, `OP_WRITE` using OS epoll / kqueue syscalls.",
        "NIO.2 (`java.nio.file`): Introduced in Java 7 to modernize filesystem operations. Centered on `Path` and utility class `Files`.",
        "`Files` Utility Methods: `Files.readString()`, `Files.writeString()`, `Files.lines()` (lazy streaming), `Files.walk()` (directory traversal), `Files.copy()`.",
        "Memory-Mapped Files (`FileChannel.map`): Maps a file directly into virtual memory (`MappedByteBuffer`), enabling gigabyte-scale disk reads and writes at near-RAM speeds."
      ],
      "nuances": [
        "`Files.lines()` returns a `Stream<String>` that lazily reads disk lines, but MUST be used inside a `try-with-resources` block to close the underlying file descriptor."
      ],
      "code": "// Non-blocking Selector loop:\nSelector selector = Selector.open();\nssc.register(selector, SelectionKey.OP_ACCEPT);\nwhile (selector.select() > 0) {\n    Set<SelectionKey> keys = selector.selectedKeys();\n    Iterator<SelectionKey> it = keys.iterator();\n    while (it.hasNext()) {\n        SelectionKey key = it.next();\n        it.remove(); // Must remove processed key!\n        if (key.isAcceptable()) { /* accept socket */ }\n        if (key.isReadable()) { /* read bytes */ }\n    }\n}"
    }
  ],
  "takeaways": [
    "BIO is stream-based and blocking (1 thread per client); NIO is channel-based, buffer-driven, and non-blocking via Selectors.",
    "ByteBuffer uses capacity, position, and limit; flip() transitions from write mode to read mode.",
    "Direct buffers use native off-heap memory, enabling zero-copy network and disk I/O.",
    "NIO.2 (Path, Files) replaces legacy File with modern, high-performance, atomic filesystem operations."
  ]
});
  addLearning("java-io-nio", "Java I/O and NIO", 'what', [
  [
    "What is the fundamental difference between Java BIO and NIO?",
    "BIO (`java.io`) is stream-oriented, unidirectional, and blocking (requires 1 thread per client); NIO (`java.nio`) is buffer-oriented, channel-based, bidirectional, and non-blocking using Selectors.",
    "NIO allows a few threads to handle thousands of concurrent sockets.",
    "SocketChannel sc = SocketChannel.open(); sc.configureBlocking(false);",
    "High-concurrency servers, Netty, HTTP/2 gateways, and proxy engines.",
    "Using BIO threads for 10,000 concurrent client connections.",
    "BIO is stream-oriented and blocking; NIO is buffer-oriented and non-blocking via multiplexed Channels and Selectors."
  ],
  [
    "What are the 3 core components of Java NIO?",
    "Channels (bidirectional conduit for data), Buffers (containers for data chunks), and Selectors (multiplexers monitoring channel readiness events).",
    "Together they form the foundation of non-blocking I/O.",
    "Selector selector = Selector.open();\nSocketChannel channel = SocketChannel.open();\nByteBuffer buffer = ByteBuffer.allocate(1024);",
    "High-throughput asynchronous network server architectures.",
    "Assuming NIO works without Buffers (all NIO data passes through Buffers).",
    "The 3 core components of Java NIO are Channels, Buffers, and Selectors."
  ],
  [
    "What are `position`, `limit`, and `capacity` in a `ByteBuffer`?",
    "`capacity` is the fixed buffer size; `position` is the index of the next byte to be read or written; `limit` is the index of the first byte that must not be read or written.",
    "They track read/write states dynamically.",
    "ByteBuffer buf = ByteBuffer.allocate(10); // cap=10, pos=0, lim=10",
    "Low-level packet serialization and network protocol decoding.",
    "Modifying `capacity` after creation (buffer capacity is immutable).",
    "`capacity` is total size, `position` is the current cursor index, and `limit` defines the boundary for read/write operations."
  ],
  [
    "What does `ByteBuffer.flip()` do?",
    "Transitions the buffer from writing mode to reading mode by setting `limit = position` and resetting `position = 0`.",
    "Prepares the buffer to read all bytes that were just written into it.",
    "buf.put((byte) 1); buf.put((byte) 2); buf.flip(); // pos=0, limit=2",
    "Reading data from a socket channel or file buffer.",
    "Forgetting to call `flip()` before reading from a freshly populated buffer.",
    "`flip()` sets limit to current position and resets position to 0, switching the buffer from writing to reading mode."
  ],
  [
    "What does `ByteBuffer.clear()` vs `ByteBuffer.compact()` do?",
    "`clear()` resets `position = 0` and `limit = capacity` for fresh writes (ignoring unread bytes); `compact()` copies only unread bytes to the beginning and places `position` right after them, ready to append new data.",
    "`compact()` preserves unread bytes for subsequent reads.",
    "buf.compact(); // moves unread data to index 0 and sets position for appending",
    "Streaming parsers where packet frames arrive across multiple partial network reads.",
    "Calling `clear()` when some bytes have not yet been fully parsed.",
    "`clear()` resets the buffer entirely; `compact()` preserves unread bytes by shifting them to index 0."
  ],
  [
    "What is a Direct ByteBuffer vs Non-Direct ByteBuffer?",
    "A Non-Direct buffer (`allocate()`) is backed by a standard byte array on the JVM heap; a Direct buffer (`allocateDirect()`) is allocated in native OS memory outside the JVM heap using native `malloc`.",
    "Direct buffers allow zero-copy I/O where the OS kernel transfers data directly to network/disk.",
    "ByteBuffer directBuf = ByteBuffer.allocateDirect(4096);",
    "High-performance network file transfer and database engines.",
    "Creating thousands of short-lived direct buffers (native allocation/deallocation is expensive).",
    "Non-Direct buffers live on the Java heap; Direct buffers allocate native off-heap memory enabling zero-copy OS transfers."
  ],
  [
    "What is a `Selector` in Java NIO?",
    "A multiplexer object that uses underlying OS event notification systems (epoll on Linux, kqueue on macOS) to monitor multiple `SelectableChannel` instances for readiness events.",
    "Allows one thread to manage thousands of active network sockets.",
    "Selector sel = Selector.open();\nchannel.register(sel, SelectionKey.OP_READ);",
    "Netty, Undertow, Nginx-style event loop architectures.",
    "Registering a blocking channel with a Selector (throws `IllegalBlockingModeException`).",
    "A Selector monitors multiple non-blocking channels for I/O readiness events using native OS multiplexing."
  ],
  [
    "What are the 4 `SelectionKey` event operations?",
    "1. `OP_ACCEPT` (server socket ready to accept a new connection), 2. `OP_CONNECT` (client socket successfully connected), 3. `OP_READ` (channel has data ready to read), 4. `OP_WRITE` (channel has buffer space ready for writing).",
    "Bitmask operations used when registering channels with Selectors.",
    "channel.register(selector, SelectionKey.OP_READ | SelectionKey.OP_WRITE);",
    "Event loop dispatching in reactive microservices.",
    "Assuming OP_WRITE is only set when you want to write (it fires whenever the TCP buffer has free space).",
    "The 4 events are OP_ACCEPT, OP_CONNECT, OP_READ, and OP_WRITE."
  ],
  [
    "What is `java.nio.file.Path` in NIO.2?",
    "An immutable interface introduced in Java 7 representing a hierarchical path to a file or directory, completely superseding legacy `java.io.File`.",
    "Provides native filesystem operations with symlink and permission awareness.",
    "Path path = Path.of(\"data\", \"reports\", \"q1.csv\");",
    "Modern filesystem traversal, file copying, and configuration loading.",
    "Using `java.io.File` in new modern Java applications.",
    "`Path` is the modern NIO.2 interface representing filesystem paths, replacing legacy java.io.File."
  ],
  [
    "What is a Memory-Mapped File (`MappedByteBuffer`) in Java?",
    "A direct byte buffer created via `FileChannel.map()` that maps a file directly into the process's virtual memory address space.",
    "Allows reading and writing gigabyte-sized files at raw memory bus speeds using OS page cache.",
    "MappedByteBuffer mbb = channel.map(FileChannel.MapMode.READ_WRITE, 0, fileSize);",
    "High-frequency trading message journals, Apache Kafka log storage, and database page managers.",
    "Mapping files larger than available 32-bit virtual address space.",
    "A Memory-Mapped File maps disk files directly into OS virtual memory, achieving near-RAM I/O speeds."
  ]
]);
  addLearning("java-io-nio", "Java I/O and NIO", 'why', [
  [
    "Why can't traditional BIO scale to 50,000 concurrent network connections?",
    "Because BIO blocks threads on every read/write, requiring 1 thread per client. Spawning 50,000 OS threads consumes 50GB of RAM just for thread stacks (`-Xss1m`), exhausts OS thread limits, and brings CPU to a crawl through context switching.",
    "Thread overhead cripples the operating system.",
    "// 50,000 threads * 1MB stack = 50GB RAM!",
    "High-concurrency chat systems, IoT gateways, and push notification brokers.",
    "Attempting to solve the C10K problem using BIO `new Thread()` or cached thread pools.",
    "BIO requires one thread per connection; thread stack memory and context switching overhead collapse the JVM under thousands of clients."
  ],
  [
    "Why must a channel be set to non-blocking before registering with a Selector?",
    "Because Selectors work exclusively by polling readiness across asynchronous non-blocking sockets; registering a blocking channel throws `IllegalBlockingModeException` because a blocking read would stall the entire multiplexer thread.",
    "Enforces asynchronous polling semantics.",
    "channel.configureBlocking(false);\nchannel.register(selector, SelectionKey.OP_READ);",
    "Non-blocking event loop implementations.",
    "Forgetting `configureBlocking(false)` before calling `channel.register()`.",
    "Selectors multiplex non-blocking events; registering a blocking channel violates non-blocking design and throws IllegalBlockingModeException."
  ],
  [
    "Why is `iterator.remove()` mandatory when processing `selector.selectedKeys()`?",
    "Because the Selector appends ready keys to the `selectedKeys()` set but never removes them automatically; failing to call `iterator.remove()` leaves stale keys in the set, causing duplicate processing and busy loops on subsequent iterations.",
    "Critical rule in NIO event loops.",
    "SelectionKey key = it.next();\nit.remove(); // Mandatory cleanup!",
    "Writing correct custom NIO socket servers.",
    "Omitting `it.remove()` and wondering why the server CPU spikes to 100% processing stale keys.",
    "The Selector adds keys to selectedKeys() but does not remove them; manual iterator.remove() prevents stale processing loops."
  ],
  [
    "Why are Direct ByteBuffers faster for network and disk I/O?",
    "Because native OS I/O syscalls (`write`, `read`) require native memory addresses; non-direct heap buffers must first be copied by the JVM into a temporary native buffer before issuing the syscall. Direct buffers eliminate this intermediate copy (zero-copy).",
    "Bypasses the JVM heap-to-native memory copy barrier.",
    "ByteBuffer direct = ByteBuffer.allocateDirect(64 * 1024);",
    "Streaming video servers, database write-ahead logs, and Kafka brokers.",
    "Allocating Direct buffers for trivial, short-lived string parsing.",
    "Direct buffers use native off-heap memory, enabling zero-copy data transfer directly between the OS kernel and sockets."
  ],
  [
    "Why does `Files.lines()` require a `try-with-resources` block?",
    "Because `Files.lines(Path)` opens an underlying file descriptor and streams lines lazily; if the stream is not closed, the underlying OS file handle remains open, eventually causing `Too many open files` errors.",
    "Stream implements `AutoCloseable` specifically for this.",
    "try (Stream<String> lines = Files.lines(path)) {\n    lines.forEach(System.out::println);\n}",
    "Streaming multi-gigabyte log files without loading them into memory.",
    "Calling `Files.lines(path).filter(...).findFirst()` without a try-with-resources block.",
    "Files.lines() leaves the underlying file descriptor open until closed; try-with-resources ensures OS file handles are released."
  ],
  [
    "Why is `Path.of()` (Java 11) preferred over `Paths.get()` (Java 7)?",
    "`Path.of()` is a direct factory method on the `Path` interface itself, eliminating the need for the companion utility class `Paths` and aligning with modern Java interface design patterns.",
    "Cleaner, modern syntax.",
    "Path p = Path.of(\"config\", \"app.json\"); // Modern Java 11+",
    "Clean code standards in modern Java codebases.",
    "Using deprecated or verbose path construction approaches.",
    "`Path.of()` provides a direct, modern static factory on the Path interface without needing the legacy Paths utility class."
  ],
  [
    "Why does `FileChannel.transferTo()` provide extreme throughput in Linux?",
    "It utilizes the Linux `sendfile()` zero-copy system call, transferring data directly from the disk page cache to the network socket buffer in the kernel space without copying any data into user-space JVM memory.",
    "Achieves line-rate disk-to-network transfer.",
    "sourceFileChannel.transferTo(0, size, socketChannel); // Zero-copy sendfile!",
    "Apache Kafka, static file HTTP servers, and CDN edge nodes.",
    "Manually reading into a byte array and writing to the socket in user space.",
    "transferTo() leverages kernel-level sendfile() zero-copy, transferring data directly between page cache and network buffers."
  ],
  [
    "Why does `ByteBuffer.allocateDirect()` present GC challenges?",
    "Direct memory is allocated off-heap via native `malloc` and is not tracked by standard JVM heap GC heuristics; reclaiming it relies on `Cleaner` / phantom references, meaning a full native memory pool might not trigger GC until heap pressure occurs.",
    "Can trigger `OutOfMemoryError: Direct buffer memory` even when heap is mostly empty.",
    "// JVM flag: -XX:MaxDirectMemorySize=2g",
    "Sizing memory for Netty-based microservices.",
    "Allocating direct buffers without capping `-XX:MaxDirectMemorySize`.",
    "Direct memory is allocated off-heap; standard GC does not track native pressure, risking Direct buffer OOMs."
  ],
  [
    "Why is `StandardCopyOption.ATOMIC_MOVE` essential for safe file writes?",
    "It moves the file atomically at the operating system filesystem level (via `rename` syscall), ensuring that other concurrent processes or system crashes never observe a half-written or corrupted file.",
    "Guarantees write safety: write to temporary file, then atomic move.",
    "Files.move(tempFile, targetFile, StandardCopyOption.ATOMIC_MOVE);",
    "Transaction log commits, configuration file saving, and cache updates.",
    "Writing directly to target files that other threads or processes are actively reading.",
    "Atomic move guarantees the file replacement occurs in a single indivisible OS step, preventing partial-write corruption."
  ],
  [
    "Why does `Selector.select()` block while `Selector.selectNow()` does not?",
    "`select()` blocks until at least one channel is ready for an I/O operation (or until timeout/wakeup); `selectNow()` performs a non-blocking poll of current channel readiness and returns immediately with count 0 if none are ready.",
    "Allows developers to choose between event-driven sleeping vs busy polling.",
    "int ready = selector.select(); // sleeps until work arrives",
    "Designing CPU-efficient event loops without spin-wait burns.",
    "Calling `selectNow()` in an unthrottled `while(true)` loop (burns 100% CPU).",
    "`select()` blocks efficiently until events arrive; `selectNow()` polls immediately without blocking for high-frequency loops."
  ]
]);
  addLearning("java-io-nio", "Java I/O and NIO", 'how', [
  [
    "How do you read an entire file into a String in Java 11+?",
    "Call `Files.readString(Path.of(\"file.txt\"))`.",
    "Reads entire file contents using UTF-8 decoding in one simple call.",
    "String content = Files.readString(Path.of(\"config.json\"));",
    "Reading small to medium configuration files, templates, or JSON payloads.",
    "Using legacy `BufferedReader` loops or `Scanner` for simple full-file reads.",
    "Call `Files.readString(Path.of(filePath))` for single-line file reading."
  ],
  [
    "How do you write a String to a file in Java 11+?",
    "Call `Files.writeString(Path.of(\"output.txt\"), content)`.",
    "Creates or overwrites the file with UTF-8 encoding atomically.",
    "Files.writeString(Path.of(\"log.txt\"), \"Hello World\");",
    "Writing report outputs or saving generated configuration files.",
    "Opening a `FileWriter` without try-with-resources.",
    "Call `Files.writeString(path, content)` to write text to disk in one step."
  ],
  [
    "How do you stream and filter lines from a large file without loading it all into memory?",
    "Use `Files.lines(path)` inside a `try-with-resources` block and apply Stream operations.",
    "Streams lines lazily one by one from disk.",
    "try (Stream<String> lines = Files.lines(Path.of(\"large.log\"))) {\n    long errorCount = lines.filter(line -> line.contains(\"ERROR\")).count();\n    System.out.println(\"Errors: \" + errorCount);\n}",
    "Processing multi-gigabyte log files and big data parsing.",
    "Omitting the `try-with-resources` wrapper on `Files.lines()`, causing file handle leaks.",
    "Wrap `Files.lines(path)` in a try-with-resources block and apply standard stream operations."
  ],
  [
    "How do you switch a `ByteBuffer` from write mode to read mode and extract bytes?",
    "Call `buf.flip()`, read bytes using `buf.get()`, and call `buf.clear()` or `buf.compact()` when finished.",
    "Standard NIO buffer usage cycle.",
    "ByteBuffer buf = ByteBuffer.allocate(128);\nbuf.put(\"Hello\".getBytes(StandardCharsets.UTF_8));\nbuf.flip(); // Prepare for reading\nbyte[] data = new byte[buf.remaining()];\nbuf.get(data);\nString s = new String(data, StandardCharsets.UTF_8);",
    "Serializing and deserializing custom binary network protocols.",
    "Calling `get()` immediately after `put()` without calling `flip()`.",
    "Call `buffer.flip()` to prepare for reading, extract data, then call `buffer.clear()`."
  ],
  [
    "How do you copy a file from source to target atomically using NIO.2?",
    "Use `Files.copy(sourcePath, targetPath, StandardCopyOption.REPLACE_EXISTING)`.",
    "Copies file contents with optional overwrite permissions.",
    "Path src = Path.of(\"source.pdf\");\nPath dest = Path.of(\"backup.pdf\");\nFiles.copy(src, dest, StandardCopyOption.REPLACE_EXISTING);",
    "Backup utilities and document management workflows.",
    "Writing manual stream copy loops with byte arrays.",
    "Call `Files.copy(src, dest, StandardCopyOption.REPLACE_EXISTING)`."
  ],
  [
    "How do you recursively walk a directory tree to find all `.java` files in NIO.2?",
    "Use `Files.walk(startPath)` inside a `try-with-resources` block and filter by file extension.",
    "Traverses directory trees lazily using streams.",
    "try (Stream<Path> stream = Files.walk(Path.of(\"src\"))) {\n    List<Path> javaFiles = stream\n        .filter(Files::isRegularFile)\n        .filter(p -> p.toString().endsWith(\".java\"))\n        .collect(Collectors.toList());\n}",
    "Static analysis tools, file indexers, and build systems.",
    "Using `file.listFiles()` which cannot handle deep or circular directory structures.",
    "Use `Files.walk(path)` in try-with-resources and filter using Stream operations."
  ],
  [
    "How do you implement zero-copy file transfer from disk to network socket?",
    "Use `FileChannel.transferTo(position, count, targetSocketChannel)`.",
    "Delegates directly to OS sendfile syscall for maximum throughput.",
    "try (FileChannel fileChannel = FileChannel.open(path, StandardOpenOption.READ)) {\n    fileChannel.transferTo(0, fileChannel.size(), socketChannel);\n}",
    "High-performance web servers and file download controllers.",
    "Reading bytes into a JVM heap byte array before writing to socket.",
    "Invoke `fileChannel.transferTo(0, size, socketChannel)` for kernel-level zero-copy transfer."
  ],
  [
    "How do you register a non-blocking SocketChannel for read events with a Selector?",
    "Configure channel as non-blocking via `channel.configureBlocking(false)` and call `channel.register(selector, SelectionKey.OP_READ)`.",
    "Enables event-driven notification when data is available.",
    "SocketChannel channel = ssc.accept();\nchannel.configureBlocking(false);\nchannel.register(selector, SelectionKey.OP_READ);",
    "Accepting incoming network connections in non-blocking socket servers.",
    "Registering before setting non-blocking mode (throws exception).",
    "Call `channel.configureBlocking(false)` then `channel.register(selector, SelectionKey.OP_READ)`."
  ],
  [
    "How do you create a memory-mapped file for high-speed read/write access?",
    "Open a `FileChannel` and call `.map(FileChannel.MapMode.READ_WRITE, 0, size)`.",
    "Returns a `MappedByteBuffer` mapped directly to disk.",
    "try (FileChannel fc = FileChannel.open(path, StandardOpenOption.READ, StandardOpenOption.WRITE)) {\n    MappedByteBuffer mem = fc.map(FileChannel.MapMode.READ_WRITE, 0, 1024 * 1024);\n    mem.put(0, (byte) 100); // Writes directly to disk page cache\n}",
    "High-frequency transaction logging and memory-backed key-value stores.",
    "Using memory-mapped files on files whose size changes dynamically.",
    "Call `fileChannel.map(MapMode, 0, size)` to obtain a MappedByteBuffer."
  ],
  [
    "How do you safely delete a file or directory only if it exists in NIO.2?",
    "Call `Files.deleteIfExists(path)`.",
    "Returns true if the file existed and was deleted, false otherwise; never throws NoSuchFileException.",
    "boolean deleted = Files.deleteIfExists(Path.of(\"temp.lock\"));",
    "Cleaning up lock files and temporary cache artifacts.",
    "Using `Files.delete(path)` without checking, causing unexpected NoSuchFileException.",
    "Call `Files.deleteIfExists(path)` for safe conditional deletion."
  ]
]);
  addQuizzes("java-io-nio", "Java I/O and NIO", [
  [
    "output",
    "What happens when you read from a ByteBuffer immediately after writing without calling flip()?",
    "ByteBuffer buf = ByteBuffer.allocate(10);\nbuf.put((byte) 5);\nbyte result = buf.get();\nSystem.out.println(result);",
    [
      "0",
      "5",
      "Throws BufferUnderflowException",
      "Compilation error"
    ],
    0,
    "After buf.put(5), position is 1 and limit is 10. Calling buf.get() reads the byte at position 1 (which is 0) instead of position 0 because flip() was not called!"
  ],
  [
    "output",
    "What is the output of this ByteBuffer flip state inspection?",
    "ByteBuffer buf = ByteBuffer.allocate(20);\nbuf.put((byte) 10);\nbuf.put((byte) 20);\nbuf.flip();\nSystem.out.println(buf.position() + \" \" + buf.limit());",
    [
      "0 2",
      "2 20",
      "2 2",
      "0 20"
    ],
    0,
    "flip() sets limit to the current position (2) and resets position to 0. Output is '0 2'."
  ],
  [
    "output",
    "What happens when registering a blocking channel with a Selector?",
    "ServerSocketChannel ssc = ServerSocketChannel.open();\nSelector selector = Selector.open();\n// ssc.configureBlocking(false) omitted!\n// ssc.register(selector, SelectionKey.OP_ACCEPT);",
    [
      "Throws java.nio.channels.IllegalBlockingModeException",
      "Registers successfully",
      "Throws NullPointerException",
      "Selector automatically sets channel to non-blocking"
    ],
    0,
    "A channel must be explicitly configured as non-blocking before registering with a Selector; otherwise IllegalBlockingModeException is thrown."
  ],
  [
    "output",
    "What is printed by this Files.readString call on an empty file?",
    "Path p = Files.createTempFile(\"test\", \".txt\");\nString s = Files.readString(p);\nSystem.out.println(s.length() + \" \" + s.isEmpty());",
    [
      "0 true",
      "null false",
      "Throws EOFException",
      "1 false"
    ],
    0,
    "Files.readString() on an empty file returns an empty String (\"\", length 0, isEmpty true)."
  ],
  [
    "output",
    "What happens if iterator.remove() is omitted in a Selector event loop?",
    "// Inside Selector loop: key processed without it.remove()",
    [
      "The key remains in selectedKeys, causing the event to be processed repeatedly in a busy loop",
      "The Selector crashes with ConcurrentModificationException",
      "The socket connection is abruptly closed",
      "Nothing; it cleans up automatically"
    ],
    0,
    "Selected keys are not removed automatically; failing to call iterator.remove() causes repeated processing and 100% CPU busy loops."
  ],
  [
    "what",
    "Which method flips a ByteBuffer from writing mode to reading mode?",
    null,
    [
      "flip()",
      "clear()",
      "rewind()",
      "compact()"
    ],
    0,
    "flip() sets limit to current position and resets position to 0 for reading."
  ],
  [
    "what",
    "Which buffer type allocates memory directly in native off-heap memory?",
    null,
    [
      "Direct ByteBuffer",
      "Non-Direct ByteBuffer",
      "HeapByteBuffer",
      "MappedBuffer"
    ],
    0,
    "Direct ByteBuffers allocate memory in native OS memory via allocateDirect()."
  ],
  [
    "what",
    "Which class serves as the modern path abstraction in Java NIO.2?",
    null,
    [
      "java.nio.file.Path",
      "java.io.File",
      "java.nio.FilePath",
      "java.io.Path"
    ],
    0,
    "java.nio.file.Path is the foundational path interface in NIO.2."
  ],
  [
    "what",
    "Which method copies files atomically at the operating system level?",
    null,
    [
      "Files.move(src, dest, StandardCopyOption.ATOMIC_MOVE)",
      "Files.copy()",
      "File.rename()",
      "Path.move()"
    ],
    0,
    "Files.move with StandardCopyOption.ATOMIC_MOVE guarantees atomic replacement."
  ],
  [
    "what",
    "Which SelectionKey operation indicates a server socket is ready to accept a client?",
    null,
    [
      "OP_ACCEPT",
      "OP_CONNECT",
      "OP_READ",
      "OP_WRITE"
    ],
    0,
    "SelectionKey.OP_ACCEPT indicates a new incoming connection is ready to be accepted."
  ],
  [
    "why",
    "Why does BIO fail to scale to tens of thousands of concurrent connections?",
    null,
    [
      "It requires 1 dedicated thread per connection, causing massive thread stack memory exhaustion and context switching overhead",
      "It cannot transmit binary data",
      "It does not support TCP/IP",
      "Because threads cannot read files"
    ],
    0,
    "BIO's one-thread-per-client model exhausts memory and CPU under thousands of concurrent connections."
  ],
  [
    "why",
    "Why must Files.lines() be used within a try-with-resources block?",
    null,
    [
      "To ensure the underlying operating system file descriptor is closed cleanly upon completion",
      "To enable stream parallelization",
      "To prevent ClassCastException",
      "Because Files.lines() is deprecated"
    ],
    0,
    "The stream holds an open OS file handle that must be closed via try-with-resources."
  ],
  [
    "why",
    "Why are Direct ByteBuffers faster for network socket operations?",
    null,
    [
      "They avoid an intermediate copy between JVM heap memory and native OS kernel buffers (zero-copy)",
      "They bypass TCP checksums",
      "They compress bytes automatically",
      "They run on the CPU cache"
    ],
    0,
    "Direct buffers enable the OS kernel to transfer data directly to sockets without intermediate heap copying."
  ],
  [
    "why",
    "Why does FileChannel.transferTo() achieve high performance in Linux?",
    null,
    [
      "It utilizes the Linux sendfile system call to transfer data directly between kernel buffers without user-space copying",
      "It encrypts data on the fly",
      "It disables disk writes",
      "It uses UDP instead of TCP"
    ],
    0,
    "transferTo() leverages the kernel sendfile syscall to transfer data directly in kernel space."
  ],
  [
    "why",
    "Why is compact() preferred over clear() when partial bytes remain unread in a buffer?",
    null,
    [
      "compact() copies unread bytes to index 0 so they can be read later, while clear() discards them",
      "compact() doubles buffer capacity",
      "clear() throws an exception if bytes remain",
      "compact() is thread-safe"
    ],
    0,
    "compact() shifts unread bytes to the front of the buffer, preserving them for future reads."
  ],
  [
    "how",
    "How do you read an entire text file into a String in Java 11+?",
    null,
    [
      "Files.readString(Path.of(filePath))",
      "new Scanner(new File(filePath)).readAll()",
      "File.read(filePath)",
      "Paths.read(filePath)"
    ],
    0,
    "Call `Files.readString(Path.of(filePath))`."
  ],
  [
    "how",
    "How do you configure a SocketChannel to be non-blocking in Java NIO?",
    null,
    [
      "channel.configureBlocking(false)",
      "channel.setNonBlocking(true)",
      "channel.setAsync(true)",
      "channel.setBlocking(0)"
    ],
    0,
    "Call `channel.configureBlocking(false)`."
  ],
  [
    "how",
    "How do you delete a file safely only if it exists in Java NIO.2?",
    null,
    [
      "Files.deleteIfExists(path)",
      "Files.delete(path)",
      "path.delete()",
      "new File(path).delete()"
    ],
    0,
    "Call `Files.deleteIfExists(path)`."
  ],
  [
    "how",
    "How do you map a file directly into virtual memory using FileChannel?",
    null,
    [
      "fileChannel.map(FileChannel.MapMode.READ_WRITE, 0, size)",
      "fileChannel.toMemory()",
      "fileChannel.mapMemory()",
      "ByteBuffer.map(fileChannel)"
    ],
    0,
    "Invoke `fileChannel.map(MapMode, 0, size)`."
  ],
  [
    "how",
    "How do you write a String directly to a file using NIO.2 in Java 11+?",
    null,
    [
      "Files.writeString(path, content)",
      "Files.write(path, content)",
      "path.writeString(content)",
      "File.write(path, content)"
    ],
    0,
    "Call `Files.writeString(path, content)`."
  ]
]);

  // ==========================================
  // TOPIC: serialization (Serialization)
  // ==========================================
  addTheory("serialization", {
  "introduction": "Java Serialization is the mechanism of converting an object's in-memory state into a byte stream (`ObjectOutputStream`) for persistent disk storage, database persistence, or network transmission, and reconstructing that byte stream back into an identical object (`ObjectInputStream`). While powerful, native Java serialization has notorious security and performance pitfalls, leading modern architectures toward JSON, Protocol Buffers, or Avro.",
  "sections": [
    {
      "title": "1. Serializable Interface & serialVersionUID Matching",
      "summary": "Marker interface rules and class evolution tracking.",
      "points": [
        "`Serializable`: A marker interface (zero methods) that signals to the JVM that a class is permitted to be serialized.",
        "`serialVersionUID`: A `private static final long serialVersionUID` field used during deserialization to verify that the sender and receiver loaded compatible classes.",
        "InvalidClassException: If the receiver loads a class with a different `serialVersionUID` than the serialized byte stream, deserialization immediately fails with `InvalidClassException`.",
        "Default UID Hazard: If not explicitly declared, the JVM computes a default `serialVersionUID` based on class details (fields, methods, interfaces). Any minor recompilation or compiler change alters this generated hash, breaking compatibility with previously serialized data."
      ],
      "nuances": [
        "Always explicitly declare `private static final long serialVersionUID` to guarantee cross-version serialization compatibility."
      ],
      "code": "public class User implements Serializable {\n    private static final long serialVersionUID = 1L; // Explicit UID\n    private String username;\n    private transient String password; // Not serialized!\n}"
    },
    {
      "title": "2. transient Fields & Custom Serialization",
      "summary": "Controlling serialization behavior using transient, writeObject, and readObject.",
      "points": [
        "`transient` Keyword: Marks an instance variable so that it is skipped during default serialization. Upon deserialization, transient fields are initialized to default zero values (`null`, `0`, `false`).",
        "Custom Serialization (`writeObject` / `readObject`): Classes can declare `private void writeObject(ObjectOutputStream out)` and `private void readObject(ObjectInputStream in)` to customize serialization (e.g. encrypting sensitive fields or compressing data).",
        "`defaultWriteObject()` / `defaultReadObject()`: Called inside custom methods to perform standard non-transient field processing.",
        "`Externalizable` Interface: Alternative to `Serializable` where the class author explicitly writes `writeExternal(ObjectOutput)` and `readExternal(ObjectInput)`. Requires a public no-arg constructor."
      ],
      "nuances": [
        "Static variables are NEVER serialized because they belong to the class in Metaspace, not to any individual object instance on the heap."
      ],
      "code": "private void writeObject(ObjectOutputStream out) throws IOException {\n    out.defaultWriteObject(); // Serialize normal fields\n    out.writeInt(encrypt(this.secretPin)); // Custom serialization\n}\nprivate void readObject(ObjectInputStream in) throws IOException, ClassNotFoundException {\n    in.defaultReadObject(); // Deserialize normal fields\n    this.secretPin = decrypt(in.readInt());\n}"
    },
    {
      "title": "3. Security Vulnerabilities & Deserialization Attacks",
      "summary": "Why Java native serialization is considered an architectural flaw.",
      "points": [
        "Deserialization Gadget Chains: Malicious actors craft serialized byte streams containing chains of classes present on the victim's classpath (e.g. Apache Commons Collections). When `readObject()` is called, the gadget chain executes arbitrary system commands (Remote Code Execution / RCE).",
        "Bypassing Constructors: Deserialization instantiates objects WITHOUT invoking their constructors! It bypasses all invariant validation and security checks in constructors.",
        "Java 9 Serialization Filtering: Introduced `ObjectInputFilter` (`-Djdk.serialFilter`) to whitelist acceptable classes before deserialization.",
        "Industry Consensus: Avoid Java native serialization for untrusted data. Use JSON (Jackson), Protocol Buffers (gRPC), or FlatBuffers instead."
      ],
      "nuances": [
        "Robert C. Martin / Brian Goetz call native serialization 'the gift that keeps on giving... security vulnerabilities'."
      ],
      "code": "// Java 9+ Serialization Filter to block untrusted classes:\nObjectInputStream ois = new ObjectInputStream(inputStream);\nois.setObjectInputFilter(ObjectInputFilter.Config.createFilter(\"com.myapp.dto.*;!*\"));"
    }
  ],
  "takeaways": [
    "Serializable is a marker interface; always declare an explicit serialVersionUID to prevent InvalidClassException.",
    "transient fields and static variables are never serialized.",
    "Custom serialization uses private writeObject/readObject with defaultWriteObject/defaultReadObject.",
    "Deserialization bypasses constructors and is prone to RCE gadget attacks; use JSON/Protobuf for untrusted data."
  ]
});
  addLearning("serialization", "Serialization", 'what', [
  [
    "What is Serialization and Deserialization in Java?",
    "Serialization is the process of converting an object's state into a binary byte stream; Deserialization is the reverse process of reconstructing the live Java object from that byte stream.",
    "Enables saving state to disk or transmitting across network sockets.",
    "ObjectOutputStream oos = new ObjectOutputStream(fileOut);\noos.writeObject(myObject);",
    "Session replication across clustered servers, caching, and RPC protocols.",
    "Assuming non-Serializable objects can be serialized (throws `NotSerializableException`).",
    "Serialization converts an object into a byte stream; Deserialization reconstructs the object from that stream."
  ],
  [
    "What is `serialVersionUID` and what is its purpose?",
    "A unique 64-bit identifier (`private static final long serialVersionUID`) used during deserialization to verify that the serialized stream matches the sender and receiver's class version.",
    "Guarantees class schema compatibility.",
    "private static final long serialVersionUID = 1L;",
    "Version management of cached or persisted entity objects.",
    "Relying on compiler-generated default UIDs which change on any code modification.",
    "`serialVersionUID` is a version hash ensuring that the serialized byte stream is compatible with the target loaded class."
  ],
  [
    "What happens if `serialVersionUID` does not match during deserialization?",
    "Java throws a `java.io.InvalidClassException` and aborts deserialization.",
    "Protects against corrupting memory with mismatched class field layouts.",
    "// Throws: InvalidClassException: local class incompatible",
    "Managing long-term persisted cache records.",
    "Ignoring serialVersionUID changes when updating entity definitions.",
    "Mismatched serialVersionUID causes an immediate InvalidClassException, aborting deserialization."
  ],
  [
    "What is the `transient` keyword in Java?",
    "A modifier applied to instance variables instructing the serialization mechanism to skip that field during default serialization.",
    "Upon deserialization, transient fields receive default zero values (`null`, `0`, `false`).",
    "private transient String creditCardNumber;",
    "Protecting sensitive passwords, security tokens, or non-serializable resource handles.",
    "Expecting transient fields to retain their values after deserialization.",
    "The `transient` keyword excludes an instance field from serialization; it restores to its default zero value upon deserialization."
  ],
  [
    "Are `static` variables serialized in Java?",
    "No, `static` variables are never serialized because they belong to the `Class` object in Metaspace, not to any individual serialized object instance on the heap.",
    "Static state is shared across all instances.",
    "public static int globalCounter = 100; // not serialized",
    "Application configuration and shared constants.",
    "Expecting changes to static variables to be captured inside a serialized instance stream.",
    "`static` variables belong to the Class in Metaspace and are never serialized into an object's byte stream."
  ],
  [
    "What is the difference between `Serializable` and `Externalizable`?",
    "`Serializable` is a marker interface where the JVM automatically serializes all non-transient fields; `Externalizable` extends `Serializable` and requires the developer to explicitly implement `writeExternal()` and `readExternal()`.",
    "`Externalizable` classes must have a public no-arg constructor.",
    "public class CustomObj implements Externalizable {\n    public void writeExternal(ObjectOutput out) { ... }\n    public void readExternal(ObjectInput in) { ... }\n}",
    "Custom high-performance binary packing and legacy RPC frameworks.",
    "Omitting the public no-arg constructor in an `Externalizable` class (causes `InvalidClassException`).",
    "`Serializable` automates serialization via reflection; `Externalizable` requires explicit manual serialization methods and a public no-arg constructor."
  ],
  [
    "What does `ObjectOutputStream.defaultWriteObject()` do?",
    "Writes all non-static, non-transient fields of the current class to the stream, typically invoked as the first line of a custom `writeObject()` method.",
    "Preserves default serialization behavior before writing custom attributes.",
    "private void writeObject(ObjectOutputStream out) throws IOException {\n    out.defaultWriteObject();\n    out.writeUTF(extraData);\n}",
    "Customizing serialization while retaining standard field handling.",
    "Calling `defaultWriteObject()` outside a private `writeObject()` method.",
    "`defaultWriteObject()` serializes all standard non-transient fields within a custom writeObject() method."
  ],
  [
    "Does deserialization invoke the class's constructor?",
    "No! Deserialization instantiates the object by allocating raw heap memory and restoring fields directly from bytecode WITHOUT invoking any constructor of the serialized class.",
    "It only invokes the no-arg constructor of the first non-serializable superclass in the hierarchy.",
    "// Constructor is NOT called during deserialization!",
    "Security validation and invariant enforcement.",
    "Relying on constructor validation checks to protect deserialized objects.",
    "Deserialization allocates memory and populates fields directly, bypassing the serialized class's constructors."
  ],
  [
    "What is a Deserialization Gadget Chain vulnerability?",
    "A security exploit where an attacker crafts a malicious serialized byte stream that triggers a chain of method calls (gadgets) across classes on the victim's classpath during `readObject()`, culminating in Remote Code Execution (RCE).",
    "One of the most dangerous vulnerability categories in enterprise Java.",
    "// Attacker crafts payload using vulnerable libraries (e.g. Apache Commons Collections)",
    "Securing public-facing web applications against remote exploitation.",
    "Deserializing untrusted user inputs with raw `ObjectInputStream`.",
    "A gadget chain leverages existing classpath classes during deserialization to achieve unauthorized Remote Code Execution."
  ],
  [
    "What is `ObjectInputFilter` introduced in Java 9?",
    "A security filter interface (`-Djdk.serialFilter`) that intercepts deserialization streams and validates class names, array sizes, and graph depths before instantiating objects.",
    "Enables whitelisting permitted classes and blocking gadget exploits.",
    "ois.setObjectInputFilter(ObjectInputFilter.Config.createFilter(\"com.example.dto.*;!*\"));",
    "Hardening legacy applications that must accept serialized Java objects.",
    "Relying on blacklists rather than strict whitelists.",
    "`ObjectInputFilter` validates classes against whitelist patterns before deserialization to block malicious gadget chains."
  ]
]);
  addLearning("serialization", "Serialization", 'why', [
  [
    "Why must a class explicitly declare `private static final long serialVersionUID`?",
    "Because if omitted, the compiler auto-generates a hash based on class structure; any trivial change (adding a method, modifying field order, or switching compilers) alters this hash, causing `InvalidClassException` when reading existing serialized data.",
    "Guarantees class version compatibility across recompilations.",
    "private static final long serialVersionUID = 42L;",
    "Long-term data persistence and distributed session caching.",
    "Omitting serialVersionUID and suffering cache deserialization failures after a production deployment.",
    "Explicit serialVersionUID ensures backwards compatibility by preventing automatic compiler hash mismatches."
  ],
  [
    "Why does deserialization bypass class constructors?",
    "Because deserialization restores an exact previously recorded object state rather than creating a new object from scratch; invoking constructors might overwrite restored fields or trigger unintended side-effects.",
    "Allocates raw memory and populates field bytes directly.",
    "// Memory allocated without calling new MyClass()",
    "Designing secure classes with invariant validation.",
    "Assuming constructor sanity checks run when objects are deserialized.",
    "Deserialization reconstructs existing state from bytecode, intentionally bypassing constructors."
  ],
  [
    "Why can deserializing untrusted data lead to Remote Code Execution (RCE)?",
    "Because Java's `ObjectInputStream` automatically instantiates any class named in the stream that exists on the classpath; attackers chain classes with vulnerable `readObject()` hooks (gadgets) to invoke `Runtime.getRuntime().exec()`.",
    "The infamous Java deserialization vulnerability.",
    "// Untrusted stream + gadget chain = Full Server Compromise",
    "Enterprise security compliance and threat modeling.",
    "Using native Java serialization across public untrusted network boundaries.",
    "Untrusted streams can force the JVM to execute arbitrary classpath method chains during readObject(), resulting in RCE."
  ],
  [
    "Why is `transient` used for passwords and cryptographic keys?",
    "To prevent sensitive security credentials from being written to unencrypted disk files, network streams, or logs where they could be intercepted or exposed.",
    "Provides security hygiene for credentials in memory.",
    "private transient String dbPassword;",
    "Designing secure user and authentication entities.",
    "Leaving sensitive fields non-transient in Serializable classes.",
    "Marking sensitive fields transient prevents confidential credentials from leaking into serialized byte streams."
  ],
  [
    "Why are static variables excluded from serialization?",
    "Because static variables belong to the class in Metaspace and are shared across all instances; serializing them inside an instance would waste storage and create ambiguous state during deserialization across multiple instances.",
    "Static fields are not part of an object's individual heap state.",
    "// static belongs to Class, not Object instance",
    "Understanding object vs class memory scoping.",
    "Expecting static variable state to transfer across network serialization.",
    "Static variables belong to the Class metadata rather than individual object instances, making instance serialization irrelevant."
  ],
  [
    "Why must an `Externalizable` class have a public no-arg constructor?",
    "Because the JVM uses reflection to call the public no-arg constructor to create an empty instance before invoking `readExternal()` to populate its fields.",
    "Required by the Externalizable contract.",
    "public MyData() {} // Mandatory for Externalizable!",
    "High-performance custom serialization implementations.",
    "Providing only parameterized constructors in Externalizable classes (throws InvalidClassException).",
    "Externalizable requires a public no-arg constructor so the JVM can instantiate the empty shell before calling readExternal()."
  ],
  [
    "Why does `readResolve()` exist in Singleton serialization?",
    "When a Singleton is serialized and deserialized, the JVM creates a brand new instance on the heap, violating the singleton guarantee; `readResolve()` allows returning the existing singleton instance instead.",
    "Preserves the Singleton design pattern.",
    "private Object readResolve() { return INSTANCE; }",
    "Singleton classes, enum serialization, and immutable caches.",
    "Forgetting `readResolve()` in singletons, allowing multiple instances to be spawned via serialization.",
    "readResolve() replaces the newly deserialized object with the existing singleton instance, preserving uniqueness."
  ],
  [
    "Why does native Java serialization perform worse than JSON or Protocol Buffers?",
    "Java native serialization includes verbose class metadata, full package names, and field descriptions in every stream, uses heavy reflection, and requires JVM-specific bytecode, producing bloated payloads with high CPU overhead.",
    "Protobuf produces compact binary schemas with zero reflection.",
    "// Java Serialization: 500 bytes; Protobuf: 35 bytes",
    "High-throughput microservices and mobile API communications.",
    "Using native Java serialization for high-volume REST or RPC services.",
    "Native serialization includes bulky class metadata and relies on heavy reflection, making it slower and larger than Protobuf or JSON."
  ],
  [
    "Why does the first non-serializable superclass need an accessible no-arg constructor?",
    "When deserializing a subclass, the JVM must initialize the fields of non-serializable ancestor classes by calling their no-arg constructor; if inaccessible, deserialization fails immediately.",
    "Ensures proper initialization of non-serialized superclass state.",
    "class SuperNonSer { public SuperNonSer() {} }",
    "Inheriting from legacy non-serializable base classes.",
    "Extending a non-serializable class with only private or parameterized constructors.",
    "The JVM must invoke the non-serializable superclass's no-arg constructor to initialize its unmanaged fields."
  ],
  [
    "Why did Java introduce Serialization Filtering (`ObjectInputFilter`) in Java 9?",
    "To provide a defensive firewall mechanism that validates and filters incoming serialized classes against strict allowlists before bytecode instantiation occurs, neutralizing gadget chain attacks.",
    "Essential defense-in-depth for legacy enterprise systems.",
    "ois.setObjectInputFilter(filter);",
    "Hardening legacy banking and healthcare applications.",
    "Allowing arbitrary classes to be deserialized without inspection.",
    "Serialization filters validate classes against strict allowlists before instantiation, blocking malicious gadget chain execution."
  ]
]);
  addLearning("serialization", "Serialization", 'how', [
  [
    "How do you serialize an object to a file in Java?",
    "Wrap a `FileOutputStream` in an `ObjectOutputStream` and invoke `oos.writeObject(object)` inside try-with-resources.",
    "Saves object state to disk.",
    "try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(\"user.ser\"))) {\n    oos.writeObject(new User(\"alice\", \"secret\"));\n}",
    "Persisting user sessions or saving game state.",
    "Attempting to serialize a class that does not implement `Serializable`.",
    "Wrap `FileOutputStream` in `ObjectOutputStream` and invoke `writeObject(object)`."
  ],
  [
    "How do you deserialize an object from a file in Java?",
    "Wrap a `FileInputStream` in an `ObjectInputStream`, invoke `ois.readObject()`, and cast to the expected type.",
    "Restores the live object from disk bytes.",
    "try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(\"user.ser\"))) {\n    User user = (User) ois.readObject();\n}",
    "Restoring session state or loading saved models.",
    "Forgetting to handle `ClassNotFoundException`.",
    "Wrap `FileInputStream` in `ObjectInputStream`, call `readObject()`, and cast the result."
  ],
  [
    "How do you declare an explicit `serialVersionUID` in a Serializable class?",
    "Declare `private static final long serialVersionUID = 1L;` as an instance field.",
    "Prevents compiler hash mismatches across code updates.",
    "public class Account implements Serializable {\n    private static final long serialVersionUID = 1L;\n    private String id;\n}",
    "All production classes implementing Serializable.",
    "Declaring `serialVersionUID` as non-static or non-final.",
    "Declare `private static final long serialVersionUID = 1L;` inside the class."
  ],
  [
    "How do you customize serialization to encrypt a sensitive field?",
    "Implement `private void writeObject(ObjectOutputStream out)` and `private void readObject(ObjectInputStream in)`.",
    "Encrypts bytes during output and decrypts upon input.",
    "private void writeObject(ObjectOutputStream out) throws IOException {\n    out.defaultWriteObject();\n    out.writeUTF(encrypt(this.secretToken));\n}\nprivate void readObject(ObjectInputStream in) throws IOException, ClassNotFoundException {\n    in.defaultReadObject();\n    this.secretToken = decrypt(in.readUTF());\n}",
    "Protecting sensitive domain values in persisted serialized streams.",
    "Making `writeObject` or `readObject` public (they MUST be private!).",
    "Define `private writeObject()` and `private readObject()` using `defaultWriteObject()` and custom I/O."
  ],
  [
    "How do you preserve the Singleton guarantee across serialization?",
    "Implement the `private Object readResolve()` method returning the singleton instance.",
    "Substitutes the deserialized object with the existing singleton.",
    "public class Singleton implements Serializable {\n    private static final long serialVersionUID = 1L;\n    public static final Singleton INSTANCE = new Singleton();\n    private Object readResolve() {\n        return INSTANCE; // Prevents second instance!\n    }\n}",
    "Singleton design pattern implementations that must be serializable.",
    "Omitting `readResolve()`, which spawns a duplicate instance upon deserialization.",
    "Implement `private Object readResolve() { return INSTANCE; }` inside the singleton."
  ],
  [
    "How do you exclude a sensitive field from serialization?",
    "Mark the instance variable with the `transient` keyword.",
    "Instructs default serialization to skip the field.",
    "public class Credentials implements Serializable {\n    private String username;\n    private transient String password; // Excluded!\n}",
    "Protecting passwords, encryption keys, and non-serializable database connections.",
    "Assuming transient fields are encrypted (they are simply ignored and restore as null).",
    "Add the `transient` keyword to the field declaration."
  ],
  [
    "How do you configure an `ObjectInputFilter` in Java 9+ to prevent gadget attacks?",
    "Create an `ObjectInputFilter` with an allowlist pattern and set it on the `ObjectInputStream`.",
    "Rejects classes not explicitly allowed before instantiation.",
    "ObjectInputStream ois = new ObjectInputStream(is);\nObjectInputFilter filter = ObjectInputFilter.Config.createFilter(\"com.myapp.model.*;java.base/*;!*\");\nois.setObjectInputFilter(filter);",
    "Hardening enterprise services against remote code execution exploits.",
    "Using wildcards like `*` that allow all classes through.",
    "Configure `ObjectInputFilter` with a strict allowlist and apply it to `ObjectInputStream`."
  ],
  [
    "How do you implement `Externalizable` for manual high-speed serialization?",
    "Implement `Externalizable`, provide a public no-arg constructor, and override `writeExternal()` and `readExternal()`.",
    "Manual read/write of raw primitives with zero reflection overhead.",
    "public class FastData implements Externalizable {\n    private int id;\n    public FastData() {} // Mandatory!\n    public void writeExternal(ObjectOutput out) throws IOException { out.writeInt(id); }\n    public void readExternal(ObjectInput in) throws IOException { this.id = in.readInt(); }\n}",
    "High-throughput messaging protocols and custom binary serializers.",
    "Omitting the public no-arg constructor (causes InvalidClassException).",
    "Implement `Externalizable`, provide a public no-arg constructor, and write `writeExternal`/`readExternal`."
  ],
  [
    "How do you deep-copy an object using serialization?",
    "Serialize the object to a `ByteArrayOutputStream` and immediately deserialize from a `ByteArrayInputStream`.",
    "Produces an independent deep copy of the entire object graph.",
    "public static <T extends Serializable> T deepCopy(T object) throws Exception {\n    ByteArrayOutputStream baos = new ByteArrayOutputStream();\n    new ObjectOutputStream(baos).writeObject(object);\n    ByteArrayInputStream bais = new ByteArrayInputStream(baos.toByteArray());\n    return (T) new ObjectInputStream(bais).readObject();\n}",
    "Creating defensive deep clones of complex entity graphs.",
    "Using for performance-critical cloning (serialization is slow compared to copy constructors).",
    "Serialize to `ByteArrayOutputStream` and deserialize via `ByteArrayInputStream` for a deep clone."
  ],
  [
    "How do you set a system-wide JVM serialization filter on startup?",
    "Pass `-Djdk.serialFilter=\"pattern\"` as a JVM command-line argument.",
    "Applies security filtering across all ObjectInputStream instances JVM-wide.",
    "java -Djdk.serialFilter=\"com.company.model.*;java.lang.*;!*\" -jar app.jar",
    "Enforcing global compliance and vulnerability mitigation across container deployments.",
    "Leaving JVM serialFilter unset in production legacy applications.",
    "Set `-Djdk.serialFilter=\"<patterns>;!*\"` on the JVM startup command line."
  ]
]);
  addQuizzes("serialization", "Serialization", [
  [
    "output",
    "What is the value of a transient String after deserialization?",
    "class Account implements Serializable {\n    String user = \"alice\";\n    transient String pass = \"secret\";\n}\n// Object serialized and deserialized into 'res'",
    [
      "res.user is 'alice' and res.pass is null",
      "res.user is 'alice' and res.pass is 'secret'",
      "Both fields are null",
      "Throws NotSerializableException"
    ],
    0,
    "transient fields are skipped during serialization and are initialized to default values (null for references) upon deserialization."
  ],
  [
    "output",
    "What exception is thrown when serializing a class that does not implement Serializable?",
    "class Data { int x = 10; }\nObjectOutputStream oos = new ObjectOutputStream(new ByteArrayOutputStream());\noos.writeObject(new Data());",
    [
      "java.io.NotSerializableException",
      "java.io.InvalidClassException",
      "java.lang.ClassCastException",
      "java.lang.NullPointerException"
    ],
    0,
    "Attempting to serialize an object whose class does not implement java.io.Serializable throws NotSerializableException."
  ],
  [
    "output",
    "What happens when serializing a static variable?",
    "class Box implements Serializable {\n    static int count = 5;\n}\n// Box instance serialized; Box.count modified to 20; Box instance deserialized",
    [
      "Box.count is 20",
      "Box.count is 5",
      "Box.count is 0",
      "Throws InvalidClassException"
    ],
    0,
    "static fields belong to the class in Metaspace and are never serialized. The deserialized JVM observes the current static value (20)."
  ],
  [
    "output",
    "What does readResolve() do in a Singleton class?",
    "public class Singleton implements Serializable {\n    public static final Singleton INSTANCE = new Singleton();\n    private Object readResolve() { return INSTANCE; }\n}\n// Singleton serialized and deserialized into 's2'",
    [
      "s2 == Singleton.INSTANCE evaluates to true",
      "s2 == Singleton.INSTANCE evaluates to false",
      "Throws InvalidClassException",
      "Throws NullPointerException"
    ],
    0,
    "readResolve() replaces the newly deserialized object with Singleton.INSTANCE, preserving identity equality (true)."
  ],
  [
    "output",
    "What happens if an Externalizable class lacks a public no-arg constructor?",
    "public class Item implements Externalizable {\n    public Item(int id) {}\n    public void writeExternal(ObjectOutput out) {}\n    public void readExternal(ObjectInput in) {}\n}\n// Deserializing Item",
    [
      "Throws java.io.InvalidClassException: no valid constructor",
      "Deserializes successfully",
      "Throws NoSuchMethodError",
      "Compiles but produces null"
    ],
    0,
    "Externalizable requires a public no-argument constructor for instantiation; missing it throws InvalidClassException."
  ],
  [
    "what",
    "Which marker interface must a class implement to enable standard Java serialization?",
    null,
    [
      "java.io.Serializable",
      "java.io.Externalizable",
      "java.lang.Cloneable",
      "java.io.DataSerializable"
    ],
    0,
    "java.io.Serializable is the standard marker interface."
  ],
  [
    "what",
    "Which keyword excludes an instance field from serialization?",
    null,
    [
      "transient",
      "volatile",
      "static",
      "synchronized"
    ],
    0,
    "transient prevents fields from being included in serialization."
  ],
  [
    "what",
    "Which exception is thrown when the sender and receiver have mismatched serialVersionUID values?",
    null,
    [
      "InvalidClassException",
      "NotSerializableException",
      "ClassNotFoundException",
      "ClassCastException"
    ],
    0,
    "serialVersionUID mismatches trigger InvalidClassException."
  ],
  [
    "what",
    "Which method can replace a deserialized object with an existing instance (e.g. for Singletons)?",
    null,
    [
      "readResolve()",
      "writeReplace()",
      "readObject()",
      "resolveObject()"
    ],
    0,
    "readResolve() substitutes the deserialized object with an existing instance."
  ],
  [
    "what",
    "Which security feature introduced in Java 9 inspects serialized streams to block gadget attacks?",
    null,
    [
      "ObjectInputFilter",
      "SecurityManager",
      "BytecodeVerifier",
      "SafeInputStream"
    ],
    0,
    "ObjectInputFilter validates classes before instantiation to prevent gadget attacks."
  ],
  [
    "why",
    "Why must serialVersionUID be explicitly declared in serializable classes?",
    null,
    [
      "To avoid automatic compiler hash mismatches that cause InvalidClassException across re-compilations",
      "To encrypt the serialized stream",
      "To increase serialization speed",
      "To enable multithreading"
    ],
    0,
    "Declaring serialVersionUID prevents compiler-generated hash changes from breaking compatibility."
  ],
  [
    "why",
    "Why does deserialization present severe security risks?",
    null,
    [
      "Untrusted byte streams can trigger gadget chains in classpath libraries to execute arbitrary code (RCE)",
      "It decrypts all passwords on the host",
      "It disables the operating system firewall",
      "It crashes the network router"
    ],
    0,
    "Deserialization instantiates classes automatically, allowing attackers to trigger malicious gadget chains (RCE)."
  ],
  [
    "why",
    "Why are static fields NOT serialized?",
    null,
    [
      "They belong to the Class metadata in Metaspace, not individual heap object instances",
      "Because static variables cannot store numbers",
      "Because javac deletes static fields",
      "To prevent classloading"
    ],
    0,
    "Static variables belong to the Class object rather than individual instance state."
  ],
  [
    "why",
    "Why does deserialization bypass constructors?",
    null,
    [
      "It restores an existing object's state directly from bytecode rather than creating a new instance",
      "Because constructors are deleted at runtime",
      "To avoid memory allocation",
      "To enforce immutability"
    ],
    0,
    "Deserialization reconstructs recorded state directly, deliberately bypassing constructors."
  ],
  [
    "why",
    "Why is Externalizable faster than Serializable?",
    null,
    [
      "It relies on explicit manual I/O calls instead of heavy reflection and metadata generation",
      "It runs on GPU cores",
      "It compresses files using GZIP",
      "It does not write bytes"
    ],
    0,
    "Externalizable eliminates reflection and bulky class metadata through direct manual serialization."
  ],
  [
    "how",
    "How do you declare a valid serialVersionUID in Java?",
    null,
    [
      "private static final long serialVersionUID = 1L;",
      "public long serialVersionUID = 1L;",
      "static final int serialVersionUID = 1;",
      "final long serialVersionUID = 1L;"
    ],
    0,
    "Declare `private static final long serialVersionUID = 1L;`."
  ],
  [
    "how",
    "How do you write an object to an OutputStream?",
    null,
    [
      "new ObjectOutputStream(os).writeObject(obj)",
      "os.write(obj)",
      "ObjectWriter.write(os, obj)",
      "os.serialize(obj)"
    ],
    0,
    "Use `new ObjectOutputStream(os).writeObject(obj)`."
  ],
  [
    "how",
    "How do you read an object from an InputStream?",
    null,
    [
      "(TargetType) new ObjectInputStream(is).readObject()",
      "is.readObject()",
      "ObjectReader.read(is)",
      "is.deserialize()"
    ],
    0,
    "Use `(TargetType) new ObjectInputStream(is).readObject()`."
  ],
  [
    "how",
    "How do you prevent duplicate instances of a Singleton when deserialized?",
    null,
    [
      "Implement private Object readResolve() returning the singleton instance",
      "Mark the constructor transient",
      "Declare the singleton as an abstract class",
      "Throw an exception in writeObject()"
    ],
    0,
    "Implement `private Object readResolve()` returning the existing singleton."
  ],
  [
    "how",
    "How do you enable global serialization filtering in Java 9+?",
    null,
    [
      "Pass -Djdk.serialFilter=\"<patterns>\" on JVM startup",
      "Pass -XserialFilter",
      "Enable security in web.xml",
      "Call System.enableSerialFilter()"
    ],
    0,
    "Configure `-Djdk.serialFilter=\"<pattern>\"` on JVM startup."
  ]
]);

  // ==========================================
  // TOPIC: reflection (Reflection)
  // ==========================================
  addTheory("reflection", {
  "introduction": "Java Reflection (`java.lang.reflect`) is an API that allows inspecting and manipulating classes, fields, methods, constructors, and annotations at runtime, completely independent of compile-time knowledge. While reflection is the foundational engine behind frameworks like Spring, Hibernate, and JUnit, it incurs significant performance penalties, bypasses encapsulation, and is strictly restricted by the Java Platform Module System (JPMS) in Java 9+.",
  "sections": [
    {
      "title": "1. Core Reflection API: Class, Field, Method & Constructor",
      "summary": "Runtime metadata inspection and dynamic invocation.",
      "points": [
        "`Class<T>`: Entry point for reflection. Obtained via `obj.getClass()`, `ClassName.class`, or `Class.forName(\"pkg.Name\")`.",
        "`Field`: Inspects and modifies variable state (`field.get(obj)`, `field.set(obj, value)`).",
        "`Method`: Invokes functions dynamically (`method.invoke(obj, args...)`).",
        "`Constructor<T>`: Instantiates objects dynamically (`constructor.newInstance(args...)`). `Class.newInstance()` was deprecated in Java 9 because it swallowed checked exceptions.",
        "`getFields()` vs `getDeclaredFields()`: `getFields()` returns only `public` fields (including inherited ones); `getDeclaredFields()` returns ALL fields (public, protected, package-private, private) declared in that specific class, excluding inherited fields."
      ],
      "nuances": [
        "Invoking static methods with `method.invoke(null, args)` passes `null` as the target instance."
      ],
      "code": "Class<?> clazz = Class.forName(\"com.example.User\");\nConstructor<?> ctor = clazz.getDeclaredConstructor(String.class);\nObject user = ctor.newInstance(\"Alice\");\nMethod method = clazz.getDeclaredMethod(\"getName\");\nString name = (String) method.invoke(user);"
    },
    {
      "title": "2. Breaking Encapsulation: setAccessible(true)",
      "summary": "Accessing private members and Java 9+ Strong Encapsulation rules.",
      "points": [
        "`setAccessible(true)`: Suppresses Java language access control checks, permitting reflection to inspect and modify `private` fields and methods.",
        "Java 9 JPMS Module Barrier: In Java 9+, the JVM enforces 'Strong Encapsulation'. Reflection across module boundaries fails with `InaccessibleObjectException: Unable to make ... accessible: module java.base does not \"opens ...\" to unnamed module`.",
        "Opening Modules: Modules must explicitly declare `opens com.pkg to spring.core;` in `module-info.java` or run with `--add-opens java.base/java.lang=ALL-UNNAMED` to permit deep reflection."
      ],
      "nuances": [
        "Modifying `private static final` fields via reflection can cause undefined behavior because the JIT compiler frequently inlines primitive and String constants at compile time."
      ],
      "code": "Field privateField = User.class.getDeclaredField(\"secretKey\");\nprivateField.setAccessible(true); // Suppresses private access check\nprivateField.set(userInstance, \"NewSecret\");"
    },
    {
      "title": "3. Runtime Annotations & Performance Trade-offs",
      "summary": "How frameworks inspect metadata and why reflection is slow.",
      "points": [
        "RetentionPolicy.RUNTIME: Custom annotations MUST be annotated with `@Retention(RetentionPolicy.RUNTIME)` to be visible to reflection at runtime (default is CLASS, which is stripped at runtime).",
        "Framework Dependency Injection: Spring scans `@Autowired` / `@Component`, parses constructors and fields via reflection, and injects dependencies.",
        "Performance Costs of Reflection:",
        "  1. Dynamic Type Resolution: JVM cannot perform compile-time type verification.",
        "  2. Prevents JIT Optimizations: Reflection inhibits method inlining and escape analysis.",
        "  3. Security & Access Checks: Every call checks caller access rights unless disabled.",
        "Modern Alternative: `MethodHandle` and `VarHandle` (`java.lang.invoke`) provide JVM-optimized, type-safe, high-speed reflective access."
      ],
      "nuances": [
        "Never invoke reflection methods inside high-frequency loops; cache `Method` and `Field` references statically or generate bytecode dynamically."
      ],
      "code": "@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\npublic @interface Benchmark {}\n\n// Reading annotation via reflection:\nif (method.isAnnotationPresent(Benchmark.class)) {\n    long start = System.nanoTime();\n    method.invoke(target);\n}"
    }
  ],
  "takeaways": [
    "getDeclaredX() accesses all declared members including private ones; getX() returns only public members.",
    "Constructor.newInstance() replaces deprecated Class.newInstance().",
    "setAccessible(true) breaks private encapsulation but is strictly blocked by Java 9+ JPMS module boundaries without --add-opens.",
    "Annotations require RetentionPolicy.RUNTIME to be accessible via reflection.",
    "Reflection is slow due to dynamic lookup and disabled JIT inlining; use MethodHandles for performance."
  ]
});
  addLearning("reflection", "Reflection", 'what', [
  [
    "What is Reflection in Java?",
    "An API in `java.lang.reflect` that enables inspecting, modifying, and invoking classes, constructors, methods, and fields at runtime dynamically without compile-time knowledge.",
    "Provides the foundation for Spring, Hibernate, JUnit, and serialization frameworks.",
    "Class<?> c = obj.getClass();\nMethod m = c.getMethod(\"toString\");",
    "IoC dependency injection, ORM mapping, dynamic proxies, and testing mocks.",
    "Using reflection for normal business logic where plain OOP interfaces suffice.",
    "Reflection is the Java API that allows examining and altering runtime class and object state dynamically."
  ],
  [
    "What is the difference between `getFields()` and `getDeclaredFields()`?",
    "`getFields()` returns all `public` fields of the class including inherited fields from superclasses; `getDeclaredFields()` returns ALL fields (public, protected, package, private) declared directly in that class, excluding inherited fields.",
    "Crucial distinction when accessing private or inherited variables.",
    "Field[] publicFields = clazz.getFields();\nField[] allDeclared = clazz.getDeclaredFields();",
    "Scanning entity attributes in ORM frameworks.",
    "Calling `getFields()` and expecting it to return private fields (it only returns public).",
    "`getFields()` returns public members including inherited ones; `getDeclaredFields()` returns all access levels declared directly in that class."
  ],
  [
    "What does `field.setAccessible(true)` do?",
    "Suppresses Java language access control checks on the target `Field`, `Method`, or `Constructor`, allowing reflective access to `private` or `protected` members.",
    "Enables frameworks to inject dependencies into private fields.",
    "Field f = User.class.getDeclaredField(\"password\");\nf.setAccessible(true);\nf.set(user, \"newSecret\");",
    "Spring `@Autowired` private field injection and JUnit private method testing.",
    "Calling `setAccessible(true)` on modular JDK internals in Java 9+ without `--add-opens`.",
    "`setAccessible(true)` disables language access checks, granting reflection access to private and protected members."
  ],
  [
    "Why was `Class.newInstance()` deprecated in Java 9?",
    "Because `Class.newInstance()` bypassed compile-time exception checking by propagating any checked exception thrown by the constructor without declaring it, and it could only invoke no-arg constructors.",
    "Replaced by `clazz.getDeclaredConstructor().newInstance()`.",
    "Constructor<?> ctor = clazz.getDeclaredConstructor();\nObject obj = ctor.newInstance();",
    "Modern dynamic instantiation across all Java frameworks.",
    "Using `clazz.newInstance()` in modern Java (triggers compiler deprecation warning).",
    "`Class.newInstance()` was deprecated because it propagated undeclared checked exceptions; use `getDeclaredConstructor().newInstance()`."
  ],
  [
    "What is a `MethodHandle` in `java.lang.invoke`?",
    "A typed, directly executable reference to an underlying method or field introduced in Java 7, operating at lower level and faster speeds than traditional reflection.",
    "Enables JIT optimizations and polymorphic method invocations.",
    "MethodHandles.Lookup lookup = MethodHandles.lookup();\nMethodHandle mh = lookup.findVirtual(String.class, \"length\", MethodType.methodType(int.class));",
    "High-performance dynamic language runtimes on the JVM and modern bytecode frameworks.",
    "Treating MethodHandle as merely a syntax wrapper around Method.invoke().",
    "MethodHandle is a high-performance, strongly typed direct method reference optimized for JIT compilation."
  ],
  [
    "What retention policy is required for an annotation to be readable via reflection?",
    "`RetentionPolicy.RUNTIME` is mandatory; annotations with `RetentionPolicy.CLASS` or `SOURCE` are discarded by the compiler and cannot be read via reflection at runtime.",
    "RetentionPolicy controls annotation visibility lifecycle.",
    "@Retention(RetentionPolicy.RUNTIME)\npublic @interface MyAnnotation {}",
    "Custom framework annotations (`@Transactional`, `@Entity`, `@Test`).",
    "Forgetting `@Retention(RetentionPolicy.RUNTIME)`, causing `isAnnotationPresent()` to return false.",
    "Annotations must have `@Retention(RetentionPolicy.RUNTIME)` to remain visible to reflection at runtime."
  ],
  [
    "How do you invoke a `static` method using reflection?",
    "Pass `null` as the first instance argument to `method.invoke(null, args...)`.",
    "Since static methods belong to the class, no instance reference is needed.",
    "Method m = Math.class.getMethod(\"max\", int.class, int.class);\nint result = (int) m.invoke(null, 10, 20);",
    "Dynamic utility method dispatch and script engines.",
    "Instantiating an object just to invoke a static method reflectively.",
    "Call `method.invoke(null, args...)` passing null as the target object instance."
  ],
  [
    "What is `InaccessibleObjectException` in Java 9+?",
    "An exception thrown when reflection attempts to call `setAccessible(true)` on an unexported or unopened package across Java Platform Module System (JPMS) boundaries.",
    "Enforces strong module encapsulation.",
    "// Throws InaccessibleObjectException: module java.base does not opens java.lang to unnamed module",
    "Migrating applications to Java 9+ modular runtimes.",
    "Assuming `setAccessible(true)` can access any private JDK field in Java 9+.",
    "`InaccessibleObjectException` occurs when reflection violates Java 9+ JPMS strong encapsulation across module boundaries."
  ],
  [
    "What does `Modifier.isStatic(field.getModifiers())` do?",
    "Decodes the integer bitmask returned by `field.getModifiers()` using utility methods in `java.lang.reflect.Modifier` to determine if the field is static, final, private, etc.",
    "Inspects member modifiers reflectively.",
    "int mods = field.getModifiers();\nboolean isStatic = Modifier.isStatic(mods);\nboolean isFinal = Modifier.isFinal(mods);",
    "Excluding static or transient fields during automated serialization scanning.",
    "Parsing modifier integer bitmasks manually.",
    "`Modifier.isStatic()` checks the integer modifier bitmask to verify if a member has the static modifier."
  ],
  [
    "What is `java.lang.reflect.Proxy`?",
    "A utility class that creates dynamic proxy class instances at runtime that implement specified interfaces, dispatching all method calls to an `InvocationHandler`.",
    "Powers Spring AOP, declarative transactions (`@Transactional`), and Mockito.",
    "MyInterface proxy = (MyInterface) Proxy.newProxyInstance(\n    loader, new Class[]{MyInterface.class}, new MyInvocationHandler()\n);",
    "Spring transaction interceptors and security filters.",
    "Attempting to create a dynamic proxy for a concrete class instead of an interface (Proxy requires interfaces; CGLIB/ByteBuddy handles classes).",
    "`Proxy.newProxyInstance()` generates dynamic runtime proxy instances implementing interfaces, routing invocations to an InvocationHandler."
  ]
]);
  addLearning("reflection", "Reflection", 'why', [
  [
    "Why is reflection slower than direct method invocation?",
    "Because reflection requires dynamic string-based lookups, argument boxing/unboxing, array allocation for variable arguments, security permission checks on every call, and prevents JIT compiler optimizations like method inlining and escape analysis.",
    "Orders of magnitude slower in tight loops.",
    "// Direct call: JIT compiles to 1 CPU instruction\n// Reflection: 100+ CPU instructions with security checks",
    "Performance-critical gaming or financial loops.",
    "Calling `method.invoke()` millions of times per second inside hot loops.",
    "Reflection forces dynamic dispatch, argument boxing, and security validation while disabling JIT method inlining."
  ],
  [
    "Why did Java 9 introduce Strong Encapsulation restricting reflection?",
    "To protect internal JDK implementation details (like `Unsafe` or private string internals) from being accessed or corrupted by external code, enabling the JDK team to evolve internal code safely without breaking third-party libraries.",
    "Establishes secure, modular boundaries.",
    "// java.base internals are closed by default",
    "Modular cloud microservices security.",
    "Hacking JDK internals via reflection across modern Java versions.",
    "Strong encapsulation protects internal JDK classes from unauthorized reflection, ensuring forward compatibility and security."
  ],
  [
    "Why does modifying a `private static final` field via reflection cause undefined behavior?",
    "Because the JIT compiler and javac inline primitive and String constant values directly into call sites at compile time; changing the field in memory has zero effect on already-inlined call sites, creating inconsistent application state.",
    "JIT treats final fields as immutable constants.",
    "private static final int MAX = 10; // inlined everywhere by JIT!",
    "Security hacking and test mocking.",
    "Expecting `field.set(null, newMax)` to alter behavior in classes where the constant was already inlined.",
    "JIT inlines final constants at compile time; reflectively changing the field does not update already-inlined values."
  ],
  [
    "Why does `getDeclaredConstructor().newInstance()` handle exceptions better than `Class.newInstance()`?",
    "`Class.newInstance()` threw any checked exception directly without wrapping it, violating the declared `throws` contract and confusing exception handlers; `Constructor.newInstance()` wraps target constructor exceptions into `InvocationTargetException`.",
    "Preserves checked exception integrity.",
    "try { ctor.newInstance(); } catch (InvocationTargetException e) { Throwable cause = e.getCause(); }",
    "Framework design and clean exception handling.",
    "Using deprecated `Class.newInstance()` and encountering undeclared checked exceptions.",
    "`Constructor.newInstance()` wraps underlying exceptions in InvocationTargetException, preserving checked exception contracts."
  ],
  [
    "Why must annotations have `@Retention(RetentionPolicy.RUNTIME)` to be read reflectively?",
    "By default, annotations have `RetentionPolicy.CLASS`, meaning the compiler writes them to the `.class` file but the JVM strips them during classloading to save memory; `RetentionPolicy.RUNTIME` instructs the JVM to retain them in Metaspace.",
    "Saves JVM memory for compile-time-only annotations.",
    "@Retention(RetentionPolicy.RUNTIME) // Stored in Metaspace!",
    "Designing custom framework annotations.",
    "Omitting `@Retention` and wondering why `clazz.getAnnotation()` returns null.",
    "The default retention policy discards annotations at runtime; RetentionPolicy.RUNTIME preserves them in Metaspace for reflection."
  ],
  [
    "Why does Spring use CGLIB or ByteBuddy alongside JDK dynamic proxies?",
    "Because JDK `java.lang.reflect.Proxy` can ONLY proxy interfaces; CGLIB and ByteBuddy dynamically generate subclasses at runtime, allowing Spring to proxy concrete classes without interfaces.",
    "Enables AOP on classes that do not implement interfaces.",
    "// Spring Boot defaults to CGLIB proxying (subclassing)",
    "Spring AOP, Hibernate lazy loading, and Mockito mocks.",
    "Attempting to cast a JDK Proxy to a concrete class (throws ClassCastException).",
    "JDK dynamic proxies only work with interfaces; CGLIB and ByteBuddy subclass concrete classes dynamically."
  ],
  [
    "Why does reflection bypass compile-time type safety?",
    "Because method names and types are specified as runtime strings and arrays of `Object`; compiler cannot verify whether the method exists, whether arguments match, or whether types are compatible, deferring all errors to runtime exceptions.",
    "Shifts type checking from compile-time to runtime.",
    "clazz.getMethod(\"nonExistentMethod\"); // Compiles cleanly, crashes at runtime!",
    "Developing robust, statically typed business applications.",
    "Relying on reflection where polymorphic interfaces can achieve the same goal safely.",
    "Reflection resolves types and method signatures at runtime, eliminating compile-time safety and compiler checks."
  ],
  [
    "Why is `MethodHandle` faster than `Method.invoke()`?",
    "Because `MethodHandle` operations are recognized and optimized directly by the JIT compiler as intrinsic bytecodes (`invokebasic`), allowing full JIT inlining, type specialization, and zero boxing.",
    "Bridges functional invokedynamic performance with reflective power.",
    "// JIT inlines MethodHandle calls just like normal methods",
    "High-performance JVM language compilers and dynamic invocation.",
    "Assuming MethodHandle has the same overhead as Method.invoke().",
    "MethodHandles are treated as bytecode intrinsics by the JIT compiler, allowing direct inlining and zero boxing."
  ],
  [
    "Why is `--add-opens` needed in Java 9+ for some older frameworks?",
    "Legacy frameworks (like older Spring or Jackson) rely on accessing private fields of core JDK classes; `--add-opens` opens specific internal packages to reflection, bypassing module barriers temporarily.",
    "Migration bridge for legacy applications running on modern JDKs.",
    "java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar",
    "Deploying legacy enterprise applications on Java 17+.",
    "Using `--add-opens` as a permanent architectural pattern instead of updating libraries.",
    "--add-opens explicitly opens a module package to reflection, providing a migration bridge for legacy frameworks."
  ],
  [
    "Why does `method.invoke()` wrap the actual thrown exception in `InvocationTargetException`?",
    "To decouple reflection infrastructure errors (like `IllegalAccessException` or `IllegalArgumentException`) from the actual business exception thrown by the underlying method body.",
    "Allows callers to inspect `e.getCause()` for the original error.",
    "try { m.invoke(obj); } catch (InvocationTargetException e) { throw e.getCause(); }",
    "Building generic exception translation in RPC or REST frameworks.",
    "Catching InvocationTargetException and ignoring its underlying cause.",
    "It separates reflective dispatch failure from business exceptions thrown inside the invoked method."
  ]
]);
  addLearning("reflection", "Reflection", 'how', [
  [
    "How do you obtain a `Class` object in Java?",
    "Use `ClassName.class` (class literal), `object.getClass()` (instance method), or `Class.forName(\"pkg.ClassName\")` (dynamic string lookup).",
    "The 3 standard ways to acquire Class metadata.",
    "Class<?> c1 = String.class;\nClass<?> c2 = \"hello\".getClass();\nClass<?> c3 = Class.forName(\"java.lang.String\");",
    "Framework initialization and reflection entry points.",
    "Using `Class.forName()` with unhandled ClassNotFoundException.",
    "Use `Type.class`, `obj.getClass()`, or `Class.forName(name)`."
  ],
  [
    "How do you access and modify a `private` field using reflection?",
    "Get the field using `clazz.getDeclaredField(\"fieldName\")`, call `field.setAccessible(true)`, and call `field.set(instance, newValue)`.",
    "Suppresses access checks and writes directly to object memory.",
    "Field f = User.class.getDeclaredField(\"secret\");\nf.setAccessible(true);\nf.set(user, \"newSecret\");",
    "Unit testing private state and ORM entity mapping.",
    "Using `getField()` instead of `getDeclaredField()` for private fields.",
    "Call `clazz.getDeclaredField()`, invoke `field.setAccessible(true)`, and call `field.set()`."
  ],
  [
    "How do you invoke a `private` method with arguments reflectively?",
    "Call `clazz.getDeclaredMethod(\"methodName\", paramTypes...)`, invoke `setAccessible(true)`, and call `method.invoke(instance, args...)`.",
    "Executes private methods with runtime arguments.",
    "Method m = Service.class.getDeclaredMethod(\"calculate\", int.class, String.class);\nm.setAccessible(true);\nObject result = m.invoke(service, 42, \"test\");",
    "Testing private helper methods in JUnit test fixtures.",
    "Passing mismatched argument types causing IllegalArgumentException.",
    "Use `getDeclaredMethod()`, call `setAccessible(true)`, and execute with `method.invoke()`."
  ],
  [
    "How do you instantiate an object using a specific constructor reflectively?",
    "Call `clazz.getDeclaredConstructor(paramTypes...)`, invoke `setAccessible(true)` if private, and call `constructor.newInstance(args...)`.",
    "Safe instantiation replacing deprecated `Class.newInstance()`.",
    "Constructor<User> ctor = User.class.getDeclaredConstructor(String.class, int.class);\nUser user = ctor.newInstance(\"Alice\", 30);",
    "Dependency injection containers instantiating beans dynamically.",
    "Using `clazz.newInstance()` which cannot invoke parameterized constructors.",
    "Call `clazz.getDeclaredConstructor(types).newInstance(args)`."
  ],
  [
    "How do you inspect annotations on a class or method at runtime?",
    "Call `element.getAnnotation(AnnotationClass.class)` or `element.isAnnotationPresent(AnnotationClass.class)`.",
    "Reads runtime metadata tags.",
    "if (method.isAnnotationPresent(Transactional.class)) {\n    Transactional tx = method.getAnnotation(Transactional.class);\n    boolean readOnly = tx.readOnly();\n}",
    "Spring transaction interceptors and custom validation annotations.",
    "Checking for annotations that lack `@Retention(RetentionPolicy.RUNTIME)`.",
    "Use `element.getAnnotation(Class)` or `element.isAnnotationPresent(Class)`."
  ],
  [
    "How do you create a dynamic interface proxy using `java.lang.reflect.Proxy`?",
    "Call `Proxy.newProxyInstance(classLoader, interfacesArray, invocationHandler)`.",
    "Generates an in-memory class implementing the interfaces.",
    "MyService proxy = (MyService) Proxy.newProxyInstance(\n    MyService.class.getClassLoader(),\n    new Class<?>[]{MyService.class},\n    (p, method, args) -> {\n        System.out.println(\"Before: \" + method.getName());\n        return method.invoke(target, args);\n    }\n);",
    "Implementing AOP logging, security interceptors, and mock libraries.",
    "Passing a class instead of an interface to Proxy.newProxyInstance.",
    "Call `Proxy.newProxyInstance(loader, interfaces, invocationHandler)`."
  ],
  [
    "How do you safely extract the root cause from an `InvocationTargetException`?",
    "Catch `InvocationTargetException` and inspect `e.getCause()`.",
    "Unwraps the actual exception thrown inside the reflected method.",
    "try {\n    method.invoke(target);\n} catch (InvocationTargetException ite) {\n    Throwable rootCause = ite.getCause();\n    log.error(\"Underlying failure: \", rootCause);\n}",
    "Global exception handling in framework dispatchers.",
    "Logging only the InvocationTargetException without checking its cause.",
    "Catch `InvocationTargetException` and call `e.getCause()` to access the true business exception."
  ],
  [
    "How do you inspect generic return types of a method reflectively?",
    "Call `method.getGenericReturnType()` and inspect parameterized type arguments via `ParameterizedType`.",
    "Preserves generic metadata stored in the class constant pool signature.",
    "Type returnType = method.getGenericReturnType();\nif (returnType instanceof ParameterizedType pt) {\n    Type actual = pt.getActualTypeArguments()[0]; // e.g. String in List<String>\n}",
    "Jackson JSON deserialization and Spring REST response parsing.",
    "Assuming `method.getReturnType()` provides generic arguments (it only returns raw Class).",
    "Use `method.getGenericReturnType()` and cast to `ParameterizedType` to inspect generic arguments."
  ],
  [
    "How do you use `MethodHandles` to invoke a method at high performance?",
    "Create a `MethodHandles.Lookup`, find the target virtual method, and invoke via `.invokeExact()` or `.invoke()`.",
    "High-speed modern reflection alternative.",
    "MethodHandles.Lookup lookup = MethodHandles.lookup();\nMethodHandle mh = lookup.findVirtual(String.class, \"toUpperCase\", MethodType.methodType(String.class));\nString result = (String) mh.invokeExact(\"hello\");",
    "High-performance bytecode dispatch and dynamic framework invocation.",
    "Passing incorrect argument types to `invokeExact()` (throws WrongMethodTypeException).",
    "Use `MethodHandles.lookup().findVirtual()` and call `invokeExact()`."
  ],
  [
    "How do you open an internal JDK package to reflection using `--add-opens`?",
    "Pass `--add-opens <module>/<package>=<target-module>` on the JVM startup command line.",
    "Allows reflection to bypass strong encapsulation in modern Java.",
    "java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar",
    "Running legacy frameworks on Java 17+.",
    "Using `--add-opens` indiscriminately across all modules in production.",
    "Pass `--add-opens <module>/<package>=ALL-UNNAMED` to unlock reflection access."
  ]
]);
  addQuizzes("reflection", "Reflection", [
  [
    "output",
    "What happens when invoking a static method with method.invoke()?",
    "Method m = Math.class.getMethod(\"abs\", int.class);\nint val = (int) m.invoke(null, -42);\nSystem.out.println(val);",
    [
      "42",
      "-42",
      "Throws NullPointerException",
      "Compilation error"
    ],
    0,
    "Static methods do not require an object instance; passing null as the target in method.invoke(null, args) executes cleanly, outputting 42."
  ],
  [
    "output",
    "What is the output of inspecting an unannotated method with isAnnotationPresent() when the annotation has RetentionPolicy.CLASS?",
    "// @MyClassAnnotation has default RetentionPolicy.CLASS\nMethod m = Demo.class.getMethod(\"work\");\nSystem.out.println(m.isAnnotationPresent(MyClassAnnotation.class));",
    [
      "false",
      "true",
      "Throws NullPointerException",
      "Compilation error"
    ],
    0,
    "Annotations with RetentionPolicy.CLASS are discarded at runtime by the classloader and are not visible to reflection, returning false."
  ],
  [
    "output",
    "What exception is thrown when method.invoke() encounters an unhandled exception inside the target method?",
    "class Target { public void boom() { throw new IllegalStateException(\"Error\"); } }\nMethod m = Target.class.getMethod(\"boom\");\nm.invoke(new Target());",
    [
      "java.lang.reflect.InvocationTargetException",
      "java.lang.IllegalStateException",
      "java.lang.RuntimeException",
      "java.lang.reflect.ReflectiveOperationException"
    ],
    0,
    "Any exception thrown by the target method body is wrapped inside an InvocationTargetException."
  ],
  [
    "output",
    "What is the difference between getFields() and getDeclaredFields() for a class with one public and one private field?",
    "class Item { public int a; private int b; }\nSystem.out.println(Item.class.getFields().length + \" \" + Item.class.getDeclaredFields().length);",
    [
      "1 2",
      "2 2",
      "1 1",
      "0 2"
    ],
    0,
    "getFields() returns only public fields (1). getDeclaredFields() returns all fields declared in the class regardless of access level (2). Output is '1 2'."
  ],
  [
    "output",
    "What happens when Constructor.newInstance() is called on a private constructor without setAccessible(true)?",
    "Constructor<PrivateClass> ctor = PrivateClass.class.getDeclaredConstructor();\nctor.newInstance();",
    [
      "Throws java.lang.IllegalAccessException",
      "Instantiates successfully",
      "Throws NoSuchMethodException",
      "Throws SecurityException"
    ],
    0,
    "Calling newInstance() on a private constructor without first calling ctor.setAccessible(true) throws IllegalAccessException."
  ],
  [
    "what",
    "Which method returns all fields declared directly in a class, including private ones?",
    null,
    [
      "getDeclaredFields()",
      "getFields()",
      "getAllFields()",
      "fields()"
    ],
    0,
    "getDeclaredFields() returns all fields declared in the class regardless of visibility."
  ],
  [
    "what",
    "Which method must be called to allow reflection to access private members?",
    null,
    [
      "setAccessible(true)",
      "makePublic()",
      "overrideAccess()",
      "unlock()"
    ],
    0,
    "setAccessible(true) suppresses Java language access checks."
  ],
  [
    "what",
    "Which retention policy is required for an annotation to be readable via reflection at runtime?",
    null,
    [
      "RetentionPolicy.RUNTIME",
      "RetentionPolicy.CLASS",
      "RetentionPolicy.SOURCE",
      "RetentionPolicy.JVM"
    ],
    0,
    "RetentionPolicy.RUNTIME retains annotations in memory for reflective access."
  ],
  [
    "what",
    "Which exception wraps any exception thrown by a method invoked reflectively?",
    null,
    [
      "InvocationTargetException",
      "ReflectiveOperationException",
      "IllegalAccessException",
      "TargetException"
    ],
    0,
    "InvocationTargetException wraps exceptions thrown by the underlying method."
  ],
  [
    "what",
    "Which class generates dynamic interface proxy implementations at runtime?",
    null,
    [
      "java.lang.reflect.Proxy",
      "java.lang.reflect.Dynamic",
      "java.lang.reflect.Interceptor",
      "java.lang.reflect.Handler"
    ],
    0,
    "java.lang.reflect.Proxy creates dynamic interface proxy instances."
  ],
  [
    "why",
    "Why was Class.newInstance() deprecated in Java 9?",
    null,
    [
      "It bypassed compile-time checked exception checks and could only invoke no-arg constructors",
      "It was too slow",
      "It allocated memory outside the heap",
      "It required root permissions"
    ],
    0,
    "Class.newInstance() threw undeclared checked exceptions and lacked constructor parameter flexibility."
  ],
  [
    "why",
    "Why is reflection slower than direct bytecode method calls?",
    null,
    [
      "It requires dynamic lookup, argument boxing, security permission checks, and disables JIT inlining",
      "Because reflection runs on an emulator",
      "Because reflection uses disk I/O",
      "Because reflection runs in single-thread mode"
    ],
    0,
    "Dynamic lookups, argument boxing, and disabled JIT inlining make reflection substantially slower."
  ],
  [
    "why",
    "Why did Java 9 introduce strong encapsulation restricting reflection on JDK internals?",
    null,
    [
      "To prevent external code from depending on internal JDK details, allowing the JDK to evolve safely",
      "To stop all reflection in Java",
      "To force developers to use C++",
      "To speed up compilation"
    ],
    0,
    "Strong encapsulation protects JDK internal classes from external coupling, enabling long-term platform evolution."
  ],
  [
    "why",
    "Why does modifying private static final fields via reflection cause unpredictable bugs?",
    null,
    [
      "The JIT compiler and javac inline constant values at compile time, ignoring later memory mutations",
      "Because final fields cannot be modified",
      "It terminates the JVM",
      "It corrupts the heap pointer"
    ],
    0,
    "JIT inlines final constants into compiled machine code, making in-memory field alterations ineffective."
  ],
  [
    "why",
    "Why is MethodHandle faster than Method.invoke()?",
    null,
    [
      "MethodHandles are treated as bytecode intrinsics by the JIT compiler, allowing full inlining and zero boxing",
      "MethodHandles run on the GPU",
      "MethodHandles skip the OS kernel",
      "MethodHandles do not use memory"
    ],
    0,
    "MethodHandles are compiler intrinsics that the JIT can inline directly into native code."
  ],
  [
    "how",
    "How do you invoke a private method named 'doWork' reflectively?",
    null,
    [
      "Method m = clazz.getDeclaredMethod(\"doWork\"); m.setAccessible(true); m.invoke(instance);",
      "clazz.getMethod(\"doWork\").invoke(instance);",
      "clazz.callPrivate(\"doWork\");",
      "instance.reflect(\"doWork\");"
    ],
    0,
    "Use `getDeclaredMethod(\"doWork\")`, call `setAccessible(true)`, and invoke on the target instance."
  ],
  [
    "how",
    "How do you create an instance of a class using a constructor that takes an int?",
    null,
    [
      "clazz.getDeclaredConstructor(int.class).newInstance(42)",
      "clazz.newInstance(42)",
      "clazz.getConstructor().newInstance(42)",
      "new Class(clazz, 42)"
    ],
    0,
    "Call `clazz.getDeclaredConstructor(int.class).newInstance(42)`."
  ],
  [
    "how",
    "How do you check if a class has a specific runtime annotation?",
    null,
    [
      "clazz.isAnnotationPresent(MyAnnotation.class)",
      "clazz.hasAnnotation(MyAnnotation.class)",
      "clazz.getAnnotation() != null",
      "MyAnnotation.isAttached(clazz)"
    ],
    0,
    "Call `clazz.isAnnotationPresent(AnnotationClass.class)`."
  ],
  [
    "how",
    "How do you open an internal module package to reflection at JVM startup in Java 9+?",
    null,
    [
      "--add-opens <module>/<package>=ALL-UNNAMED",
      "--open-module <module>",
      "-Dopen.all=true",
      "--enable-reflection <module>"
    ],
    0,
    "Pass `--add-opens <module>/<package>=ALL-UNNAMED` on startup."
  ],
  [
    "how",
    "How do you invoke a static method using Method.invoke()?",
    null,
    [
      "method.invoke(null, args...)",
      "method.invokeStatic(args...)",
      "method.invoke(Class.class, args...)",
      "method.call(args...)"
    ],
    0,
    "Pass `null` as the first argument: `method.invoke(null, args...)`."
  ]
]);

})();
