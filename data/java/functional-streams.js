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
  // TOPIC: java-8-features (Java 8 Features)
  // ==========================================
  addTheory("java-8-features", {
  "introduction": "Java 8 (released March 2014) is arguably the most significant evolutionary milestone in Java's history. It transformed Java from a strictly imperative, object-oriented language into a modern multi-paradigm platform embracing functional programming constructs, enhanced API interfaces, and an immutable Date/Time model.",
  "sections": [
    {
      "title": "1. Architectural Highlights of Java 8",
      "summary": "The major functional paradigms and API enhancements introduced in Java 8.",
      "points": [
        "Lambda Expressions: Anonymous functions enabling code-as-data parameterization.",
        "Functional Interfaces: Single Abstract Method (SAM) interfaces powering lambda targets.",
        "Stream API: Declarative pipelines for data transformation, filtering, and aggregation with lazy evaluation.",
        "Default & Static Interface Methods: Permitted evolving existing interfaces (like Collection) without breaking backward compatibility.",
        "Optional<T>: Explicit type-level null safety container to reduce NullPointerExceptions.",
        "Date/Time API (java.time): Immutable, thread-safe Joda-Time inspired domain model replacing java.util.Date/Calendar.",
        "Metaspace: Replaced PermGen in the JVM memory architecture, eliminating java.lang.OutOfMemoryError: PermGen space."
      ],
      "nuances": [
        "Default methods were introduced primarily so the JDK team could add `stream()`, `parallelStream()`, and `forEach()` directly to `java.util.Collection` without breaking thousands of legacy third-party implementations."
      ],
      "code": "// Default method in Collection interface:\ndefault Stream<E> stream() {\n    return StreamSupport.stream(spliterator(), false);\n}"
    },
    {
      "title": "2. Interface Evolution: Default & Static Methods & Multiple Inheritance",
      "summary": "How Java 8 resolved interface method collisions.",
      "points": [
        "Default Methods: Methods declared with `default` providing a concrete implementation body in an interface.",
        "Static Methods: Utility methods declared inside interfaces (e.g. `Comparator.comparing()`), eliminating need for companion utility classes like `Collections` or `Paths`.",
        "Conflict Resolution Rule 1 (Class always wins): Superclass methods take precedence over any default interface methods.",
        "Conflict Resolution Rule 2 (Sub-interface wins): If two interfaces are in an inheritance hierarchy, the most specific default method wins.",
        "Conflict Resolution Rule 3 (Explicit disambiguation): If two unrelated interfaces provide identical default methods, the implementing class MUST override the method and explicitly call `InterfaceName.super.method()`."
      ],
      "nuances": [
        "Default methods cannot override methods of `java.lang.Object` (such as `equals`, `hashCode`, `toString`) because classes always win."
      ],
      "code": "interface A { default void hello() { System.out.println(\"A\"); } }\ninterface B { default void hello() { System.out.println(\"B\"); } }\nclass C implements A, B {\n    @Override\n    public void hello() {\n        A.super.hello(); // Disambiguate collision\n    }\n}"
    },
    {
      "title": "3. The Modern Date/Time API (java.time)",
      "summary": "Why java.util.Date was abandoned in favor of JSR-310 java.time types.",
      "points": [
        "Immutability: All `java.time` types (`LocalDate`, `LocalTime`, `LocalDateTime`, `ZonedDateTime`, `Instant`, `Duration`) are strictly immutable and thread-safe.",
        "Instant: Represents a machine timestamp in UTC (seconds and nanoseconds from Unix epoch).",
        "LocalDate / LocalTime: Human-readable calendar dates and times without timezone offsets.",
        "ZonedDateTime: Full date and time with timezone zone ID and daylight saving rules (e.g. `ZoneId.of(\"America/New_York\")`).",
        "DateTimeFormatter: Thread-safe formatting and parsing replacing legacy, notoriously non-thread-safe `SimpleDateFormat`."
      ],
      "nuances": [
        "Never share `SimpleDateFormat` across threads. Always use `DateTimeFormatter.ISO_LOCAL_DATE` or thread-safe custom formatters."
      ],
      "code": "LocalDate today = LocalDate.now();\nLocalDate future = today.plusDays(30); // returns new instance\nDateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"yyyy-MM-dd\");\nString text = today.format(fmt);"
    }
  ],
  "takeaways": [
    "Default interface methods enabled backward-compatible interface evolution without breaking existing implementations.",
    "Class implementation always wins over interface default methods; identical collisions require explicit Interface.super disambiguation.",
    "java.time classes are immutable and thread-safe, making them superior to mutable legacy Date and Calendar.",
    "Metaspace replaced PermGen, allocating class metadata directly from native OS memory."
  ]
});
  addLearning("java-8-features", "Java 8 Features", 'what', [
  [
    "What are the major features introduced in Java 8?",
    "Lambda expressions, Functional Interfaces, Stream API, Default/Static interface methods, Optional, java.time Date/Time API, CompletableFuture, and Metaspace replacing PermGen.",
    "These features shifted Java toward functional programming and modern concurrency.",
    "List<String> upper = list.stream().map(String::toUpperCase).collect(Collectors.toList());",
    "All modern enterprise Java applications.",
    "Treating Java 8 as merely syntax sugar rather than an architectural paradigm shift.",
    "Java 8 added Lambdas, Streams, Functional Interfaces, Default methods, Optional, java.time, and Metaspace."
  ],
  [
    "What is a default method in a Java 8 interface?",
    "A concrete method implementation inside an interface prefixed with the `default` keyword.",
    "It allows developers to add new methods to existing interfaces without breaking implementing classes.",
    "interface Repository<T> {\n    default void logAccess(T item) { System.out.println(\"Accessed: \" + item); }\n}",
    "Adding `stream()` or `forEach()` to Collection without breaking legacy frameworks.",
    "Trying to override `equals()` or `hashCode()` with default methods (forbidden).",
    "A default method provides a concrete fallback implementation directly in an interface to enable backwards-compatible API expansion."
  ],
  [
    "What are static methods in Java 8 interfaces?",
    "Methods defined with the `static` keyword inside an interface that belong to the interface itself and cannot be overridden by implementing classes.",
    "Provides a cohesive place for utility and factory methods.",
    "interface Validator {\n    static boolean isPositive(int n) { return n > 0; }\n}",
    "Factory helpers like `Comparator.comparing()` or `Stream.of()`.",
    "Invoking interface static methods using an implementing class reference (must call `InterfaceName.method()`).",
    "Static interface methods are utility helper methods associated with the interface type rather than implementing class instances."
  ],
  [
    "What is the diamond problem in Java 8 and how is it resolved?",
    "Occurs when a class implements two interfaces that provide conflicting default methods with identical signatures.",
    "The compiler enforces resolution by requiring the class to override the method and explicitly call `Interface.super.method()`.",
    "class Worker implements TaskA, TaskB {\n    public void execute() { TaskA.super.execute(); }\n}",
    "Multiple interface composition in complex domain architectures.",
    "Ignoring the compiler error and expecting runtime resolution.",
    "The diamond collision is resolved at compile time: the implementing class must override the conflicting method and specify which interface to delegate to."
  ],
  [
    "What is `java.time.Instant` in Java 8?",
    "An instantaneous point on the timeline representing UTC epoch time with nanosecond precision.",
    "Machine-oriented timestamp ideal for databases, log entries, and event sourcing.",
    "Instant now = Instant.now();\nInstant later = now.plusSeconds(3600);",
    "Storing audit timestamps in PostgreSQL `timestamptz` columns.",
    "Displaying `Instant` directly to end-users without converting to local timezone.",
    "`Instant` represents an immutable UTC timestamp from the Unix epoch with nanosecond precision for machine time."
  ],
  [
    "What is `java.time.LocalDate` in Java 8?",
    "An immutable, timezone-agnostic representation of a date (year-month-day) in the ISO calendar system.",
    "Used when time of day and timezone are irrelevant.",
    "LocalDate birthDate = LocalDate.of(1995, Month.JUNE, 15);",
    "Birthdays, anniversaries, credit card expiration dates, and bank holidays.",
    "Using `LocalDate` to track exact event occurrences across international time zones.",
    "`LocalDate` is an immutable date object storing year, month, and day without time or timezone information."
  ],
  [
    "What is `java.time.ZonedDateTime`?",
    "A complete date-time representation including timezone offset and `ZoneId` with daylight saving adjustment rules.",
    "Provides full contextual awareness for human calendar time.",
    "ZonedDateTime nyc = ZonedDateTime.now(ZoneId.of(\"America/New_York\"));",
    "Flight booking departure/arrival times across international airports.",
    "Using fixed hour offsets (like +05:00) instead of named ZoneIds (which automatically adjust for Daylight Saving).",
    "`ZonedDateTime` models an ISO date-time with a full ZoneId and automatic Daylight Saving Time rules."
  ],
  [
    "What is `DateTimeFormatter` in Java 8?",
    "An immutable, thread-safe formatter and parser for `java.time` objects.",
    "Replaces legacy `SimpleDateFormat` which was notorious for multi-threaded concurrency bugs.",
    "private static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern(\"dd/MM/yyyy\");",
    "Parsing API date strings across multi-threaded web application controllers.",
    "Creating local `DateTimeFormatter` instances repeatedly inside high-throughput loops.",
    "`DateTimeFormatter` is the immutable, thread-safe parser and formatter for all modern Java Date/Time objects."
  ],
  [
    "What is Metaspace and why did it replace PermGen in Java 8?",
    "Metaspace is the native memory area used to store class metadata, replacing the JVM-heap-constrained Permanent Generation (PermGen).",
    "Metaspace auto-expands using native OS memory by default, eliminating `java.lang.OutOfMemoryError: PermGen space`.",
    "// JVM flag: -XX:MaxMetaspaceSize=512m",
    "Enterprise apps dynamically deploying microservices, OSGi bundles, or CGLIB proxies.",
    "Assuming Metaspace is unlimited (can exhaust physical server RAM if classloader leaks exist).",
    "Metaspace stores class metadata in off-heap native memory, eliminating the fixed-size PermGen heap limit."
  ],
  [
    "What is the `java.util.function` package?",
    "A standard JDK package containing over 40 generic functional interface declarations tailored for lambda expressions and method references.",
    "Covers common signatures like Predicate, Function, Consumer, Supplier, and their primitive specializations.",
    "Predicate<String> isEmpty = String::isEmpty;\nConsumer<String> printer = System.out::println;",
    "Standardizing functional parameters across Java libraries and custom APIs.",
    "Creating redundant custom functional interfaces when a standard JDK interface exists.",
    "`java.util.function` provides standard functional interfaces (Predicate, Function, Consumer, Supplier, etc.) to standardize lambda expressions."
  ]
]);
  addLearning("java-8-features", "Java 8 Features", 'why', [
  [
    "Why were default methods introduced in Java 8?",
    "To allow library developers to evolve existing public interfaces (like `java.util.Collection`) with new functional methods like `stream()` without breaking backwards compatibility with existing implementations.",
    "Without default methods, adding any method to `List` or `Collection` would break every existing third-party implementation.",
    "default Stream<E> stream() { return StreamSupport.stream(spliterator(), false); }",
    "Extending JDK and framework interfaces across versions safely.",
    "Using default methods as a replacement for abstract classes when state is required.",
    "Default methods enable backward-compatible evolution of public interfaces by providing concrete fallback implementations."
  ],
  [
    "Why was `java.util.Date` replaced in Java 8?",
    "`java.util.Date` was mutable, not thread-safe, confusingly zero-indexed for months (January was 0), mixed date with time, and had inconsistent year representations (1900-offset).",
    "Its mutability caused severe concurrency bugs when passed or shared across threads.",
    "Date d = new Date(); d.setTime(0); // mutates shared date!",
    "Domain entity modeling and timestamping.",
    "Continuing to expose mutable Date getters/setters in entities.",
    "`java.util.Date` was mutable, prone to concurrency bugs, poorly designed (0-based months), and lacked clean timezone separation."
  ],
  [
    "Why is `SimpleDateFormat` dangerous in multi-threaded environments?",
    "`SimpleDateFormat` stores intermediate parsing state inside internal `Calendar` fields, so concurrent calls by multiple threads corrupt data or throw `NumberFormatException`.",
    "It is strictly not thread-safe.",
    "// DANGEROUS when static:\nprivate static final SimpleDateFormat sdf = new SimpleDateFormat(\"yyyy-MM-dd\");",
    "High-throughput REST API date parsing.",
    "Declaring `SimpleDateFormat` as a static member variable in a servlet or singleton.",
    "SimpleDateFormat maintains mutable calendar state internally; sharing it across threads causes state corruption and parsing crashes."
  ],
  [
    "Why does class implementation always win over interface default methods?",
    "To uphold backwards compatibility and preserve class hierarchy semantics: a class author's explicit code or superclass inheritance must never be silently overridden by newly added interface defaults.",
    "Rule: Classes beat interfaces.",
    "class Base { public void m() { System.out.println(\"Base\"); } }\ninterface I { default void m() { System.out.println(\"I\"); } }\nclass Child extends Base implements I {} // prints \"Base\"",
    "Preventing unexpected behavioral changes when upgrading external interface libraries.",
    "Believing an interface default method can override a method inherited from Object or superclasses.",
    "Class inheritance takes precedence to maintain backwards compatibility and respect class hierarchy contracts."
  ],
  [
    "Why can't default methods override `java.lang.Object` methods like `toString()` or `equals()`?",
    "Because every Java class inherits concrete implementations of `equals()`, `hashCode()`, and `toString()` from `java.lang.Object`, and class implementations always beat interface defaults.",
    "The compiler forbids default methods with signatures matching `Object` methods.",
    "// Compiler error:\ninterface Bad { default String toString() { return \"Bad\"; } }",
    "Designing clean interfaces with custom string representations.",
    "Attempting to declare default `equals()` or `hashCode()` in interfaces.",
    "Because classes always win over interfaces, and every object inherits from Object, interface defaults for Object methods would always be dead code."
  ],
  [
    "Why was PermGen removed and replaced with Metaspace?",
    "PermGen was fixed-size within the Java heap, difficult to tune, and frequently threw `OutOfMemoryError: PermGen space` during dynamic class loading or hot reloads; Metaspace allocates directly from native memory.",
    "Native memory scales dynamically up to physical RAM unless restricted.",
    "// JVM option: -XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=512m",
    "Applications using Spring, Hibernate, or bytecode enhancers that generate classes at runtime.",
    "Neglecting `-XX:MaxMetaspaceSize` on containerized microservices, leading to OS OOM-killer termination.",
    "Metaspace uses native OS memory to avoid the arbitrary heap size restrictions and frequent PermGen OOM crashes."
  ],
  [
    "Why are `java.time` classes designed as immutable value types?",
    "Immutability guarantees thread safety, eliminates defensive copying, prevents accidental state corruption, and enables safe sharing across components.",
    "Any modification method like `.plusDays()` returns a new instance rather than mutating the original.",
    "LocalDate tomorrow = today.plusDays(1); // today is unchanged",
    "Financial ledger transaction timestamps and domain events.",
    "Expecting `date.plusDays(5)` to mutate the original `date` instance in place.",
    "Immutability guarantees complete thread safety without locks and prevents bugs caused by accidental mutation."
  ],
  [
    "Why should you use `Period` for days/months and `Duration` for hours/seconds?",
    "`Period` represents date-based human calendar time (years, months, days) taking into account daylight saving changes; `Duration` represents exact machine time (seconds, nanoseconds).",
    "Adding a 24-hour `Duration` across a DST change may alter the local hour; adding a 1-day `Period` preserves local time.",
    "Period oneMonth = Period.ofMonths(1);\nDuration oneHour = Duration.ofHours(1);",
    "Subscription billing cycles vs network connection timeout calculation.",
    "Using `Duration` for monthly billing calculations where months have varying day counts.",
    "Period models human calendar units (days, months, years) aware of DST; Duration models exact machine elapsed time (seconds, nanos)."
  ],
  [
    "Why are primitive specializations (like `IntPredicate`, `LongConsumer`) provided in `java.util.function`?",
    "To eliminate the memory overhead and CPU cost of autoboxing and unboxing primitive values during high-frequency stream processing.",
    "Avoids creating millions of temporary `Integer` or `Long` wrapper objects on the heap.",
    "IntPredicate isEven = n -> n % 2 == 0; // zero boxing",
    "High-frequency trading, game engines, and big data numeric crunching.",
    "Using `Predicate<Integer>` inside high-throughput numeric stream filters.",
    "Primitive functional interfaces eliminate autoboxing overhead, dramatically improving CPU throughput and garbage collection pause times."
  ],
  [
    "Why can static interface methods not be invoked via implementing class names?",
    "To prevent ambiguity and maintain clear encapsulation: static methods belong strictly to the interface namespace where they are defined, not to implementing subtypes.",
    "Java requires invocation using `InterfaceName.staticMethod()`.",
    "Comparator<Integer> comp = Comparator.naturalOrder(); // correct",
    "Writing modular utility methods tied directly to interface contracts.",
    "Attempting to call `MyList.of()` when `of()` is defined on `List`.",
    "Static interface methods belong exclusively to the declaring interface's namespace to prevent namespace pollution and subtype confusion."
  ]
]);
  addLearning("java-8-features", "Java 8 Features", 'how', [
  [
    "How do you resolve a default method collision between two interfaces?",
    "Override the conflicting method in the implementing class and disambiguate using `InterfaceName.super.methodName()`.",
    "The compiler enforces manual disambiguation.",
    "public class Service implements Alpha, Beta {\n    @Override\n    public void execute() {\n        Alpha.super.execute(); // Explicit choice\n    }\n}",
    "Multiple interface implementation in domain services.",
    "Omitting the override, causing a compile-time collision error.",
    "Override the conflicting method in the class and explicitly invoke `InterfaceName.super.method()`."
  ],
  [
    "How do you format a `LocalDateTime` into a custom string pattern in Java 8?",
    "Create a static final `DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm:ss\")` and call `dateTime.format(formatter)`.",
    "Thread-safe and reusable across all threads.",
    "private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm:ss\");\nString formatted = LocalDateTime.now().format(FORMATTER);",
    "Formatting timestamps for JSON REST API responses.",
    "Recreating the DateTimeFormatter instance on every single request.",
    "Use `DateTimeFormatter.ofPattern()` and call `dateTime.format(formatter)`."
  ],
  [
    "How do you parse an ISO date string into a `LocalDate`?",
    "Call `LocalDate.parse(\"2026-05-20\")` or pass a custom `DateTimeFormatter` as the second argument.",
    "Throws `DateTimeParseException` if the format is invalid.",
    "LocalDate date = LocalDate.parse(\"2026-05-20\");\nLocalDate custom = LocalDate.parse(\"20/05/2026\", DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));",
    "Parsing user inputs or query parameters in web controllers.",
    "Ignoring `DateTimeParseException` leading to unhandled 500 errors.",
    "Call `LocalDate.parse(text)` for ISO-8601 strings, or `LocalDate.parse(text, formatter)` for custom formats."
  ],
  [
    "How do you convert between legacy `java.util.Date` and modern `java.time.Instant` / `LocalDateTime`?",
    "Use `date.toInstant()` to get an `Instant`, then call `instant.atZone(ZoneId.systemDefault()).toLocalDateTime()`.",
    "Bidirectional conversion bridges legacy JDBC drivers with modern code.",
    "Date legacyDate = new Date();\nInstant instant = legacyDate.toInstant();\nLocalDateTime ldt = instant.atZone(ZoneId.systemDefault()).toLocalDateTime();\nDate backToDate = Date.from(instant);",
    "Integrating with legacy database models and Hibernate 4 entities.",
    "Using deprecated Date constructors (`new Date(year, month, day)`).",
    "Call `date.toInstant().atZone(zoneId).toLocalDateTime()`, and reverse with `Date.from(instant)`."
  ],
  [
    "How do you calculate the difference between two `LocalDate` instances in days, months, and years?",
    "Use `Period.between(startDate, endDate)` or `ChronoUnit.DAYS.between(startDate, endDate)`.",
    "`Period` gives years/months/days breakdown; `ChronoUnit` gives total elapsed units.",
    "Period period = Period.between(start, end);\nlong totalDays = ChronoUnit.DAYS.between(start, end);",
    "Calculating employee tenure, loan durations, or customer age.",
    "Assuming `period.getDays()` returns total days across months (it only returns the day component).",
    "Use `Period.between()` for calendar units or `ChronoUnit.DAYS.between()` for absolute day counts."
  ],
  [
    "How do you convert a `ZonedDateTime` from UTC to a specific timezone (e.g. Asia/Kolkata)?",
    "Call `zonedDateTime.withZoneSameInstant(ZoneId.of(\"Asia/Kolkata\"))`.",
    "Adjusts the timezone offset and local time while preserving the exact instant.",
    "ZonedDateTime utcTime = ZonedDateTime.now(ZoneOffset.UTC);\nZonedDateTime istTime = utcTime.withZoneSameInstant(ZoneId.of(\"Asia/Kolkata\"));",
    "Displaying booking times to users in their local timezone.",
    "Using `withZoneSameLocal()` which changes the timezone without adjusting the instant.",
    "Call `withZoneSameInstant(targetZoneId)` to adjust the time display while preserving the point in time."
  ],
  [
    "How do you configure Metaspace limits in JVM startup parameters?",
    "Set `-XX:MetaspaceSize=size` (initial threshold) and `-XX:MaxMetaspaceSize=size` (upper ceiling) in JVM arguments.",
    "Prevents classloader leaks from consuming all host RAM in containerized environments.",
    "java -XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=256m -jar app.jar",
    "Docker and Kubernetes resource constraint definitions.",
    "Omitting `MaxMetaspaceSize` in Kubernetes pods with strict memory limits.",
    "Configure `-XX:MaxMetaspaceSize=256m` in JVM options to cap native class metadata memory usage."
  ],
  [
    "How do you define a static factory method on an interface in Java 8?",
    "Declare a `public static ReturnType methodName(args) { return ...; }` inside the interface.",
    "Provides clean instance creation without helper classes.",
    "interface UserPrincipal {\n    String getUsername();\n    static UserPrincipal of(String username) {\n        return () -> username;\n    }\n}",
    "Designing lightweight API contracts and value objects.",
    "Marking interface static methods private (only allowed in Java 9+).",
    "Declare `static ReturnType methodName(...) { ... }` directly within the interface definition."
  ],
  [
    "How do you execute an action on each element of a collection using Java 8 `forEach`?",
    "Call `collection.forEach(item -> consumer(item))` or `collection.forEach(System.out::println)`.",
    "Default method on `Iterable` accepting a `Consumer`.",
    "List<String> names = Arrays.asList(\"Alice\", \"Bob\");\nnames.forEach(name -> System.out.println(\"Hello \" + name));",
    "Iterating over collections without explicit index variables.",
    "Modifying the underlying collection inside `forEach` (causes ConcurrentModificationException).",
    "Invoke `collection.forEach(Consumer<T>)` directly on any Iterable collection."
  ],
  [
    "How do you check if a year is a leap year using Java 8 `LocalDate`?",
    "Call `date.isLeapYear()` or `Year.isLeap(yearInt)`.",
    "Built-in ISO calendar leap year calculation.",
    "boolean isLeap = LocalDate.now().isLeapYear();\nboolean leap2024 = Year.isLeap(2024);",
    "Financial interest calculation and calendar day-count conventions.",
    "Writing manual modulo 4/100/400 arithmetic checks.",
    "Call `LocalDate.now().isLeapYear()` or `Year.isLeap(year)` for built-in calendar accuracy."
  ]
]);
  addQuizzes("java-8-features", "Java 8 Features", [
  [
    "output",
    "What is printed by this default method conflict resolution code?",
    "interface A { default void show() { System.out.print(\"A\"); } }\ninterface B extends A { default void show() { System.out.print(\"B\"); } }\nclass Test implements A, B {}\npublic class Main { public static void main(String[] args) { new Test().show(); } }",
    [
      "B",
      "A",
      "AB",
      "Compilation error"
    ],
    0,
    "Rule 2: Most specific interface wins. Since B extends A, B's default method is more specific and overrides A's, printing B."
  ],
  [
    "output",
    "What happens when a class inherits a method from both a superclass and an interface?",
    "class Parent { public void greet() { System.out.print(\"Parent\"); } }\ninterface Greeter { default void greet() { System.out.print(\"Interface\"); } }\nclass Child extends Parent implements Greeter {}\npublic class Main { public static void main(String[] args) { new Child().greet(); } }",
    [
      "Parent",
      "Interface",
      "Compilation error",
      "ParentInterface"
    ],
    0,
    "Rule 1: Class always wins over interface. The method inherited from Parent takes precedence over Greeter's default method."
  ],
  [
    "output",
    "What is the output of this LocalDate mutation code?",
    "LocalDate date = LocalDate.of(2026, 1, 1);\ndate.plusDays(10);\nSystem.out.println(date.getDayOfMonth());",
    [
      "1",
      "11",
      "10",
      "Compilation error"
    ],
    0,
    "LocalDate is immutable! date.plusDays(10) returns a new LocalDate instance; the original date remains unchanged at day 1."
  ],
  [
    "output",
    "What is the result of comparing two Instants across different timezones?",
    "Instant now1 = ZonedDateTime.of(2026, 5, 1, 12, 0, 0, 0, ZoneId.of(\"UTC\")).toInstant();\nInstant now2 = ZonedDateTime.of(2026, 5, 1, 14, 0, 0, 0, ZoneId.of(\"Europe/Paris\")).toInstant();\nSystem.out.println(now1.equals(now2));",
    [
      "true",
      "false",
      "ClassCastException",
      "Compilation error"
    ],
    0,
    "Paris is UTC+2 during daylight saving. 14:00 in Paris is 12:00 in UTC. Both represent the exact same epoch instant, so equals() returns true."
  ],
  [
    "output",
    "What happens when you invoke an interface static method via an implementing instance?",
    "interface Greeter { static void sayHi() { System.out.println(\"Hi\"); } }\nclass User implements Greeter {}\n// In main:\n// User u = new User(); u.sayHi();",
    [
      "Compilation error",
      "Hi",
      "NullPointerException",
      "Runtime exception"
    ],
    0,
    "Static interface methods can ONLY be called via the interface name (Greeter.sayHi()). Calling via an implementing instance or subclass causes a compile-time error."
  ],
  [
    "what",
    "Which memory space replaced PermGen in Java 8?",
    null,
    [
      "Metaspace",
      "Code Cache",
      "Survivor Space",
      "Tenured Generation"
    ],
    0,
    "Metaspace replaced PermGen, allocating class metadata in native memory."
  ],
  [
    "what",
    "Which package contains the modern immutable Date and Time API in Java 8?",
    null,
    [
      "java.time",
      "java.util.date",
      "java.joda",
      "java.chrono"
    ],
    0,
    "The java.time package houses the modern Date and Time types introduced in Java 8."
  ],
  [
    "what",
    "Which rule takes precedence when resolving default method collisions?",
    null,
    [
      "Superclass implementation always wins over interface default methods",
      "First implemented interface wins",
      "Last implemented interface wins",
      "The interface with more methods wins"
    ],
    0,
    "Class implementations always win over interface default methods."
  ],
  [
    "what",
    "Which class provides thread-safe date formatting and parsing in Java 8?",
    null,
    [
      "DateTimeFormatter",
      "SimpleDateFormat",
      "DateFormat",
      "StringFormatter"
    ],
    0,
    "DateTimeFormatter is immutable and thread-safe, replacing SimpleDateFormat."
  ],
  [
    "what",
    "Which method must be called to disambiguate identical default methods from two interfaces?",
    null,
    [
      "InterfaceName.super.methodName()",
      "super.methodName()",
      "InterfaceName.this.methodName()",
      "this.methodName()"
    ],
    0,
    "Use InterfaceName.super.methodName() to explicitly invoke the desired interface default method."
  ],
  [
    "why",
    "Why are java.time classes like LocalDate and Instant strictly immutable?",
    null,
    [
      "To ensure thread safety without synchronization and eliminate bugs from shared state mutation",
      "To save hard drive storage",
      "Because Java 8 eliminated mutable types",
      "To prevent subclassing"
    ],
    0,
    "Immutability guarantees thread safety without synchronization locks and prevents unintended state mutation."
  ],
  [
    "why",
    "Why was SimpleDateFormat replaced by DateTimeFormatter?",
    null,
    [
      "SimpleDateFormat is not thread-safe and corrupts data when shared across threads",
      "SimpleDateFormat only supports English",
      "SimpleDateFormat was deprecated in Java 7",
      "SimpleDateFormat does not support years past 2000"
    ],
    0,
    "SimpleDateFormat is stateful and not thread-safe, leading to race conditions in concurrent apps."
  ],
  [
    "why",
    "Why can an interface default method NOT override equals() or hashCode()?",
    null,
    [
      "Because classes always take precedence over interfaces, and all classes inherit equals/hashCode from Object",
      "Because equals() is final",
      "Because hashCode() returns a primitive int",
      "To save bytecode size"
    ],
    0,
    "Since classes always beat interfaces and all objects inherit from Object, default methods for Object methods would never be called."
  ],
  [
    "why",
    "Why is Period used instead of Duration for calendar days?",
    null,
    [
      "Period accounts for variable-length months and daylight saving time adjustments",
      "Duration cannot store numbers larger than 24",
      "Period is faster to compute",
      "Duration is deprecated"
    ],
    0,
    "Period models calendar concepts (days/months/years) that account for daylight saving changes, unlike fixed-length Duration."
  ],
  [
    "why",
    "Why is Metaspace superior to PermGen under heavy dynamic class loading?",
    null,
    [
      "It allocates dynamically from native OS memory, avoiding fixed heap-bound OutOfMemoryErrors",
      "It automatically deallocates all classes immediately",
      "It runs garbage collection in 0 milliseconds",
      "It requires no CPU cycles"
    ],
    0,
    "Metaspace dynamically expands in native OS memory, eliminating fixed-boundary heap exhaustion."
  ],
  [
    "how",
    "How do you parse a date string formatted as 'dd-MM-yyyy' using Java 8?",
    null,
    [
      "LocalDate.parse(str, DateTimeFormatter.ofPattern(\"dd-MM-yyyy\"))",
      "new LocalDate(str, \"dd-MM-yyyy\")",
      "LocalDate.format(str, \"dd-MM-yyyy\")",
      "DateTimeFormatter.parse(str)"
    ],
    0,
    "Call LocalDate.parse(str, DateTimeFormatter.ofPattern(\"dd-MM-yyyy\"))."
  ],
  [
    "how",
    "How do you convert an Instant to a local date-time in the system's timezone?",
    null,
    [
      "instant.atZone(ZoneId.systemDefault()).toLocalDateTime()",
      "instant.toLocalDateTime()",
      "new LocalDateTime(instant)",
      "LocalDateTime.fromInstant(instant)"
    ],
    0,
    "Call instant.atZone(ZoneId.systemDefault()).toLocalDateTime() to contextualize UTC instant to local time."
  ],
  [
    "how",
    "How do you add 5 days to an existing LocalDate instance?",
    null,
    [
      "LocalDate newDate = date.plusDays(5)",
      "date.addDays(5)",
      "date.setDay(date.getDay() + 5)",
      "date.plusDays(5)"
    ],
    0,
    "Call date.plusDays(5) and assign the returned new instance since LocalDate is immutable."
  ],
  [
    "how",
    "How do you invoke a static method defined in interface Alpha?",
    null,
    [
      "Alpha.methodName()",
      "new Alpha().methodName()",
      "this.methodName()",
      "Alpha.super.methodName()"
    ],
    0,
    "Static interface methods must be called directly on the interface name: Alpha.methodName()."
  ],
  [
    "how",
    "How do you calculate the exact number of days between two LocalDate instances?",
    null,
    [
      "ChronoUnit.DAYS.between(startDate, endDate)",
      "endDate - startDate",
      "Period.between(startDate, endDate).getDays()",
      "startDate.compareTo(endDate)"
    ],
    0,
    "ChronoUnit.DAYS.between(start, end) calculates the absolute count of days between two dates."
  ]
]);

  // ==========================================
  // TOPIC: lambda-expressions (Lambda Expressions)
  // ==========================================
  addTheory("lambda-expressions", {
  "introduction": "Lambda expressions in Java 8 introduce anonymous functions\u2014first-class functional citizens that can be passed as arguments, returned from methods, or assigned to variables. Under the hood, Java implements lambdas using invokedynamic (JSR 292) and metafactory bootstrap mechanisms rather than generating costly anonymous inner class bytecode files.",
  "sections": [
    {
      "title": "1. Syntax, Type Inference & Target Typing",
      "summary": "How Java compilers deduce parameter types and assign lambdas to functional interface targets.",
      "points": [
        "Basic Syntax: `(parameters) -> expression` or `(parameters) -> { statements; }`.",
        "Target Typing: A lambda expression has no intrinsic type on its own; its type is inferred entirely from the context in which it appears (the target functional interface).",
        "Parameter Inference: Compiler infers parameter types from the target SAM method: `(s) -> s.length()` vs `(String s) -> s.length()`.",
        "Parentheses & Braces Rules: Parentheses are optional for a single inferred parameter (`s -> s.toUpperCase()`); braces and return keyword are optional for single-expression bodies."
      ],
      "nuances": [
        "A lambda cannot stand alone without a target type: `var f = (x, y) -> x + y;` causes a compilation error because `var` cannot infer functional interface types without explicit casting."
      ],
      "code": "Comparator<String> comp = (s1, s2) -> Integer.compare(s1.length(), s2.length());\nRunnable run = () -> System.out.println(\"Running\");"
    },
    {
      "title": "2. Variable Capture & Effectively Final Rule",
      "summary": "Rules governing access to local and enclosing variables.",
      "points": [
        "Variable Capture: Lambdas can capture local variables from their enclosing lexical scope.",
        "Effectively Final Rule: Any local variable referenced inside a lambda MUST be `final` or effectively final (never reassigned after initialization).",
        "Instance & Static Variables: Unlike local variables, instance fields (`this.field`) and static fields can be freely read and modified inside a lambda.",
        "Why Effectively Final?: Local variables live on the thread stack and are destroyed when the method returns, whereas lambdas may execute asynchronously on another thread heap. Java copies captured primitives/references by value; permitting mutation would create confusing desynchronization between stack and heap."
      ],
      "nuances": [
        "To mutate a counter inside a lambda, developers often wrap the value in an array (`int[] counter = {0}`) or an `AtomicInteger` (both capture reference values, not primitives)."
      ],
      "code": "int port = 8080; // effectively final\nRunnable server = () -> System.out.println(\"Listening on \" + port);\n// port = 9000; // Uncommenting causes: local variables referenced from a lambda must be final or effectively final"
    },
    {
      "title": "3. Internal Implementation: invokedynamic vs Anonymous Inner Classes",
      "summary": "How JVM optimizes lambda execution using LambdaMetafactory.",
      "points": [
        "No Anonymous Class Files: Inner classes generate extra `.class` files (e.g. `Main$1.class`) on disk and eagerly allocate new instances upon creation.",
        "invokedynamic Bytecode: Compilers emit an `invokedynamic` instruction referencing `LambdaMetafactory.metafactory()`.",
        "Runtime Generation: The JVM spins up a lightweight call site class at runtime only when first encountered and caches it.",
        "Non-capturing Lambdas: A non-capturing lambda (referencing no local variables) is instantiated exactly ONCE as a singleton, eliminating heap allocation overhead on subsequent invocations.",
        "`this` Reference Scope: In an anonymous inner class, `this` refers to the inner class instance. In a lambda, `this` refers to the enclosing class instance (lexical scoping)."
      ],
      "nuances": [
        "Lambdas do not introduce a new variable scope: declaring a parameter with the same name as an enclosing local variable causes a compile-time duplicate variable error."
      ],
      "code": "// Inside MyService class:\nRunnable r = () -> {\n    System.out.println(this.getClass().getSimpleName()); // Prints \"MyService\", NOT a generated lambda class!\n};"
    }
  ],
  "takeaways": [
    "Lambdas rely on target typing; their type is inferred from the assigned functional interface context.",
    "Local variables captured by lambdas must be final or effectively final because Java captures by value.",
    "Lambdas are compiled using invokedynamic and LambdaMetafactory, avoiding disk .class pollution and enabling runtime optimizations.",
    "In a lambda, 'this' refers lexically to the enclosing class instance, unlike anonymous inner classes."
  ]
});
  addLearning("lambda-expressions", "Lambda Expressions", 'what', [
  [
    "What is a lambda expression in Java 8?",
    "An anonymous function\u2014a block of code that accepts parameters, executes logic, and can return a value without an explicit class or method name.",
    "It implements a functional interface cleanly without anonymous inner class boilerplate.",
    "List<Integer> list = Arrays.asList(1, 2, 3);\nlist.forEach(n -> System.out.println(n));",
    "Event handlers, stream filtering, sorting comparisons, and thread execution.",
    "Assuming a lambda creates an anonymous `.class` file on disk.",
    "A lambda expression is an anonymous function implementing a Single Abstract Method interface, compiled via invokedynamic."
  ],
  [
    "What does 'effectively final' mean in Java?",
    "A local variable whose value is never modified after its initialization, even if it is not explicitly declared with the `final` keyword.",
    "Java allows lambdas to capture effectively final variables.",
    "int timeout = 5000; // not declared final, but never reassigned\nRunnable r = () -> System.out.println(timeout);",
    "Passing configuration variables into background asynchronous tasks.",
    "Reassigning a captured local variable later in the method body.",
    "A variable is effectively final if it is assigned exactly once and its value never changes thereafter."
  ],
  [
    "What is the syntax structure of a lambda expression?",
    "`parameter list -> body`. For example: `() -> 42`, `x -> x * 2`, or `(x, y) -> { int sum = x + y; return sum; }`.",
    "Consists of parameters, the arrow operator (`->`), and a single expression or block body.",
    "BinaryOperator<Integer> add = (a, b) -> a + b;",
    "Concise parameterization across collections and streams.",
    "Using both curly braces and omitting the `return` keyword for returning expressions.",
    "The syntax consists of parameter declarations, the arrow token `->`, and an expression or statement block."
  ],
  [
    "What is target typing in Java lambdas?",
    "The compiler mechanism where the type of a lambda expression is deduced from the type of the variable, parameter, or return type expected in the context.",
    "A lambda has no standalone type without a target functional interface context.",
    "Callable<String> c = () -> \"done\";\nSupplier<String> s = () -> \"done\";",
    "Overload resolution in method arguments.",
    "Attempting to assign a lambda to `Object o = () -> {};` (fails without explicit casting).",
    "Target typing is the compiler inference process that matches a lambda to the expected functional interface."
  ],
  [
    "How does the `this` keyword behave inside a lambda vs an anonymous inner class?",
    "In a lambda, `this` refers to the enclosing class instance (lexical scoping); in an anonymous inner class, `this` refers to the inner class instance itself.",
    "Lambdas do not introduce a new object scope.",
    "class Foo {\n    void test() {\n        Runnable r1 = () -> System.out.println(this); // prints Foo instance\n    }\n}",
    "Accessing outer class methods and fields without boilerplate `OuterClass.this` qualification.",
    "Expecting `this` inside a lambda to refer to the generated lambda instance.",
    "In a lambda, `this` resolves to the enclosing class instance; in an inner class, it refers to the anonymous instance."
  ],
  [
    "What is a non-capturing lambda?",
    "A lambda expression that does not reference any local variables from its enclosing scope.",
    "The JVM can optimize non-capturing lambdas by instantiating a single cached singleton instance.",
    "Consumer<String> printer = s -> System.out.println(s); // non-capturing",
    "High-frequency stream pipelines where object allocations must be minimized.",
    "Assuming all lambdas allocate memory on every execution.",
    "A non-capturing lambda accesses no enclosing local variables and is safely reused as a singleton by the JVM."
  ],
  [
    "What is a method reference in Java 8?",
    "A shorthand syntax (`Class::method` or `instance::method`) for a lambda that simply forwards its arguments directly to an existing method.",
    "Improves readability when a lambda does nothing but call a named method.",
    "Function<String, Integer> f = String::length; // equivalent to s -> s.length()",
    "Stream mapping, filtering, and object construction (`ClassName::new`).",
    "Using method references when argument transformations or multiple expressions are required.",
    "A method reference is a compact lambda syntax that delegates directly to an existing named method or constructor."
  ],
  [
    "What are the 4 kinds of method references in Java 8?",
    "1. Static method reference (`Class::staticMethod`), 2. Bound instance method reference (`instance::method`), 3. Unbound instance method reference (`Class::instanceMethod`), 4. Constructor reference (`Class::new`).",
    "They cover all common delegation patterns.",
    "Double::parseDouble; System.out::println; String::toUpperCase; ArrayList::new;",
    "Stream map/filter operations and factory supply chains.",
    "Confusing bound instance references (closed over an object) with unbound references (first arg becomes receiver).",
    "The 4 types are: static method, instance method of an existing object, instance method of an arbitrary object, and constructor references."
  ],
  [
    "Can a lambda expression throw checked exceptions?",
    "A lambda can throw checked exceptions ONLY IF the target functional interface's abstract method explicitly declares that checked exception in its `throws` clause.",
    "Standard interfaces like `Function`, `Consumer`, and `Predicate` do not declare checked exceptions.",
    "interface FileOpener { void open() throws IOException; }\nFileOpener f = () -> new FileReader(\"test.txt\");",
    "File I/O or network operations wrapped in custom functional interfaces.",
    "Throwing checked `IOException` inside a standard `java.util.function.Consumer` without try-catch.",
    "A lambda can throw checked exceptions only if its target SAM method declares them in its throws clause."
  ],
  [
    "What is `LambdaMetafactory` in Java bytecode?",
    "A standard JDK bootstrap class used by `invokedynamic` to generate and link call sites that create lambda functional interface instances at runtime.",
    "Replaces compile-time inner class file generation with dynamic JVM linkage.",
    "// JVM bytecode: invokedynamic #2, 0:apply:()Ljava/util/function/Function;",
    "JVM internals and high-performance bytecode engineering.",
    "Believing the javac compiler creates separate class files for every lambda.",
    "LambdaMetafactory is the runtime bootstrap mechanism invoked by invokedynamic to dynamically link and instantiate lambdas."
  ]
]);
  addLearning("lambda-expressions", "Lambda Expressions", 'why', [
  [
    "Why must local variables accessed in a lambda be final or effectively final?",
    "Because local variables reside on the thread stack and vanish when the enclosing method terminates, while lambdas can execute asynchronously on the heap. Java copies captured primitives by value; allowing mutation would cause data divergence between stack and heap.",
    "Java captures values, not variable references, preventing memory corruption.",
    "int count = 10; Runnable r = () -> System.out.println(count);",
    "Asynchronous task execution on background thread pools.",
    "Attempting to increment an int counter directly inside a `forEach` lambda.",
    "Java captures stack variables by value; enforcing effectively final ensures consistent values between stack and heap lifetimes."
  ],
  [
    "Why did Java choose `invokedynamic` instead of anonymous inner classes for lambdas?",
    "Anonymous inner classes create extra `.class` files on disk, slow down classloading, eagerly consume PermGen/Metaspace, and force heap allocation per invocation. `invokedynamic` generates classes lazily at runtime and caches singletons for non-capturing lambdas.",
    "Dramatically reduces JAR size, startup time, and memory footprint.",
    "// Bytecode instruction: invokedynamic",
    "Frameworks processing millions of stream lambdas per second.",
    "Thinking lambdas are merely syntactic sugar for anonymous inner classes.",
    "invokedynamic avoids classfile bloat, enables JVM JIT optimizations, and reuses singleton instances for non-capturing lambdas."
  ],
  [
    "Why doesn't a lambda introduce a new variable scope?",
    "Lambdas are lexically scoped\u2014they share the exact same variable scope as the enclosing method. This prevents variable shadowing bugs common in inner classes.",
    "Declaring a parameter with an existing local variable name causes a compiler error.",
    "int x = 10;\n// Consumer<Integer> c = x -> System.out.println(x); // Error: variable x is already defined!",
    "Clean, bug-free variable resolution.",
    "Shadowing enclosing variables inside lambdas.",
    "Lambdas share lexical scope with their enclosing block to prevent confusing variable shadowing."
  ],
  [
    "Why can't you use `var` to declare a lambda without casting?",
    "Because `var` uses local variable type inference, while lambdas use target typing. A lambda has no intrinsic type on its own and requires a target type context to infer its functional interface.",
    "The compiler cannot deduce which SAM interface to instantiate.",
    "// Compiler error:\n// var action = () -> System.out.println(\"Hi\");\n// Correct:\nRunnable action = () -> System.out.println(\"Hi\");",
    "Modern Java 10+ code formatting.",
    "Writing `var f = x -> x * 2;` and wondering why javac rejects it.",
    "Lambdas have no standalone type and depend on target typing, which conflicts with var's requirement for concrete initializers."
  ],
  [
    "Why does `(a, b) -> a.compareTo(b)` convert cleanly to `String::compareTo`?",
    "Because in an unbound instance method reference (`Class::instanceMethod`), the compiler maps the first argument (`a`) to the method invocation receiver (`a.compareTo(...)`) and the remaining argument (`b`) as the parameter.",
    "Clean syntax reduction for binary comparator functions.",
    "Comparator<String> comp = String::compareTo;",
    "Sorting strings, numbers, or domain entities in stream pipelines.",
    "Believing String::compareTo is calling a static method on String.",
    "Java maps the first lambda argument as the target object instance and subsequent arguments as method parameters."
  ],
  [
    "Why is an array (`int[] holder = {0}`) or `AtomicInteger` used to mutate state inside a lambda?",
    "Because the array reference itself is effectively final (the reference pointer never changes), while the internal contents of the array/atomic container on the heap can be mutated freely.",
    "Bypasses the effectively final limitation for mutable accumulators.",
    "int[] sum = {0};\nlist.forEach(n -> sum[0] += n);",
    "Accumulating sums or flags in legacy callbacks.",
    "Using non-atomic arrays in multi-threaded concurrent lambdas (creates race conditions).",
    "The container reference remains effectively final while its internal heap memory is modified."
  ],
  [
    "Why does casting disambiguate overloaded methods accepting functional interfaces?",
    "When a method has overloads like `submit(Runnable)` and `submit(Callable<T>)`, a lambda returning a value can match Callable, but a void lambda might be ambiguous; explicit casting specifies the intended target type.",
    "Guarantees exact target interface selection for javac.",
    "executor.submit((Runnable) () -> doWork());",
    "Calling overloaded methods in concurrent executors or reactive streams.",
    "Leaving ambiguous lambdas uncast in overloaded method calls.",
    "Casting provides explicit target typing, resolving ambiguity when multiple overloads accept compatible functional interfaces."
  ],
  [
    "Why is a constructor reference like `ArrayList::new` equivalent to `() -> new ArrayList<>()`?",
    "Because constructor references map functional interface arguments directly to matching constructors via target type signature matching.",
    "Supplier<List<T>> maps to no-arg constructor; Function<Integer, List<T>> maps to initial-capacity constructor.",
    "Supplier<List<String>> listSupplier = ArrayList::new;",
    "Factory patterns and Collector supply functions.",
    "Passing constructor references with mismatched parameter counts.",
    "Constructor references map the functional interface's abstract parameter list directly to matching class constructors."
  ],
  [
    "Why do serializable lambdas require special attention?",
    "A lambda can be serialized only if its target interface extends `java.io.Serializable` (e.g. `(Runnable & Serializable)`), but deserialization depends on fragile synthetic class names that can break across compiler versions.",
    "Capturing lambdas serialize all captured enclosing state.",
    "Runnable r = (Runnable & java.io.Serializable) () -> System.out.println(\"Hi\");",
    "Distributed computing engines like Apache Spark or Apache Flink.",
    "Serializing lambdas that capture non-serializable outer class instances.",
    "Lambdas require explicit intersection type serialization and capture outer class state, risking serialization failures across JVMs."
  ],
  [
    "Why does `Stream.filter(Objects::nonNull)` read better than `x -> x != null`?",
    "It communicates domain intent declaratively using tested standard library methods and avoids lambda expression compilation and invocation noise.",
    "Standard method references are cleaner, standardized, and self-documenting.",
    "list.stream().filter(Objects::nonNull).forEach(System.out::println);",
    "Filtering out null elements in clean production pipelines.",
    "Writing verbose explicit null comparison lambdas repeatedly.",
    "Objects::nonNull conveys semantic intent clearly and utilizes pre-existing tested JDK utility methods."
  ]
]);
  addLearning("lambda-expressions", "Lambda Expressions", 'how', [
  [
    "How do you sort a list of objects by a specific field using a lambda and method reference?",
    "Use `list.sort(Comparator.comparing(Person::getAge))` or `list.sort((p1, p2) -> p1.getName().compareTo(p2.getName()))`.",
    "In-place list sorting using Java 8 Comparator utilities.",
    "employees.sort(Comparator.comparing(Employee::getSalary).reversed());",
    "Displaying tabulated or sorted reports in API endpoints.",
    "Writing verbose custom comparator classes with manual null checks.",
    "Call `list.sort(Comparator.comparing(Entity::getField))` for concise, readable sorting."
  ],
  [
    "How do you mutate a counter variable from within a `forEach` lambda safely?",
    "Use an `AtomicInteger` or `LongAdder` declared outside the lambda; invoke `counter.incrementAndGet()` inside.",
    "Thread-safe and satisfies the effectively final reference requirement.",
    "AtomicInteger count = new AtomicInteger(0);\nlist.forEach(item -> { if (item.isValid()) count.incrementAndGet(); });",
    "Counting matching elements in batch data traversals.",
    "Using a primitive `int count = 0;` and attempting `count++` inside the lambda.",
    "Declare an `AtomicInteger` outside the lambda and call `.incrementAndGet()` within the body."
  ],
  [
    "How do you convert a lambda that throws a checked exception to work with standard functional interfaces?",
    "Wrap the checked call in a try-catch block inside the lambda and rethrow as `RuntimeException`, or write a wrapper helper method.",
    "Standard interfaces like `Function` do not declare checked exceptions.",
    "Function<String, String> safeRead = path -> {\n    try { return Files.readString(Path.of(path)); }\n    catch (IOException e) { throw new UncheckedIOException(e); }\n};",
    "File I/O or network serialization inside stream operations.",
    "Expecting standard `Function` or `Consumer` to allow unhandled `IOException`.",
    "Catch the checked exception inside the lambda body and rethrow it wrapped in an unchecked RuntimeException."
  ],
  [
    "How do you write a constructor method reference with an initial capacity parameter?",
    "Assign `ArrayList::new` to a `Function<Integer, List<T>>` target interface.",
    "The single integer argument maps directly to `new ArrayList<>(initialCapacity)`.",
    "Function<Integer, List<String>> factory = ArrayList::new;\nList<String> list = factory.apply(100);",
    "Factory abstractions pre-allocating collection buffers.",
    "Using `Supplier<List<T>>` when you need to pass an initial size argument.",
    "Assign `ClassName::new` to a `Function<Integer, ClassName>` target interface."
  ],
  [
    "How do you compose two comparators using lambdas (e.g. sort by name, then by age)?",
    "Use `Comparator.comparing(Person::getName).thenComparing(Person::getAge)`.",
    "Chains secondary comparison criteria cleanly.",
    "Comparator<User> comp = Comparator.comparing(User::getLastName)\n    .thenComparing(User::getFirstName)\n    .thenComparingInt(User::getAge);",
    "Multi-column sorting in data tables and database query simulations.",
    "Writing nested ternary comparison expressions.",
    "Chain `Comparator.comparing()` with `.thenComparing()` for multi-attribute sorting."
  ],
  [
    "How do you create an intersection type cast for a serializable lambda?",
    "Cast the lambda to an intersection type using `&`: `(Runnable & Serializable) () -> System.out.println(\"Hi\")`.",
    "Satisfies multiple interface contracts simultaneously.",
    "Serializable task = (Runnable & Serializable) () -> System.out.println(\"Serialized\");",
    "Submitting serialized lambdas across network sockets in Apache Spark.",
    "Casting to `Serializable` alone without the functional interface type.",
    "Use intersection cast syntax `(FunctionalInterface & Serializable) () -> ...`."
  ],
  [
    "How do you access the outer class's `this` from inside a nested lambda?",
    "Simply write `OuterClass.this` if disambiguation is required, though unqualified `this` already refers to the outer class.",
    "Lambdas do not shadow `this`.",
    "public class Service {\n    void register() {\n        Runnable r = () -> System.out.println(Service.this.hashCode());\n    }\n}",
    "Registering callbacks that require outer class reference pointers.",
    "Confusing outer `this` with inner class `this`.",
    "Use `OuterClass.this` or direct unqualified `this` to refer to the enclosing class."
  ],
  [
    "How do you pass a method reference to a static method?",
    "Use `ClassName::staticMethodName` matching the target functional interface parameter and return types.",
    "Clean delegation without lambda parameters.",
    "List<Integer> numbers = strings.stream().map(Integer::parseInt).collect(Collectors.toList());",
    "Parsing strings or converting data types.",
    "Including parentheses like `Integer::parseInt()` (method references have no parentheses).",
    "Write `ClassName::staticMethod` without parentheses or arguments."
  ],
  [
    "How do you write a multi-statement lambda expression?",
    "Enclose the statements in curly braces `{ ... }`, end statements with semicolons, and use explicit `return` if returning a value.",
    "Allows complex logic inside lambda bodies.",
    "Predicate<String> validator = s -> {\n    if (s == null) return false;\n    String trimmed = s.trim();\n    return !trimmed.isEmpty() && trimmed.length() <= 50;\n};",
    "Input validation and multi-step sanity checks.",
    "Omitting the `return` keyword inside a curly-brace block that must return a value.",
    "Wrap the body in `{ ... }`, end statements with semicolons, and include explicit `return`."
  ],
  [
    "How do you pass a lambda to a custom method expecting a functional interface?",
    "Define the method parameter using the functional interface type, and pass a matching lambda at the call site.",
    "Enables strategy pattern with zero boilerplate classes.",
    "public void executeWithRetry(Runnable task, int retries) {\n    for (int i = 0; i < retries; i++) {\n        try { task.run(); return; } catch (Exception e) {}\n    }\n}\n// Call site:\nexecuteWithRetry(() -> callExternalService(), 3);",
    "Custom retry loops, transaction templates, and metric timers.",
    "Creating explicit interface implementation classes for one-off invocations.",
    "Declare the method parameter as a functional interface and pass the lambda directly."
  ]
]);
  addQuizzes("lambda-expressions", "Lambda Expressions", [
  [
    "output",
    "What is printed by this lambda execution?",
    "int factor = 2;\njava.util.function.Function<Integer, Integer> multiplier = n -> n * factor;\nSystem.out.println(multiplier.apply(5));",
    [
      "10",
      "5",
      "2",
      "Compilation error"
    ],
    0,
    "factor is effectively final and captured by the lambda. multiplier.apply(5) computes 5 * 2 = 10."
  ],
  [
    "output",
    "What happens when an effectively final variable is reassigned after being captured by a lambda?",
    "int count = 10;\nRunnable r = () -> System.out.println(count);\ncount = 20;\nr.run();",
    [
      "Compilation error: local variables referenced from a lambda must be final or effectively final",
      "Prints 10",
      "Prints 20",
      "Runtime exception"
    ],
    0,
    "Reassigning count breaks its effectively final status, causing a compile-time error at the point of lambda capture."
  ],
  [
    "output",
    "What is the output of this Comparator method reference sort?",
    "List<String> list = new ArrayList<>(Arrays.asList(\"banana\", \"apple\", \"pear\"));\nlist.sort(Comparator.comparing(String::length));\nSystem.out.println(list.get(0));",
    [
      "pear",
      "apple",
      "banana",
      "null"
    ],
    0,
    "pear has length 4, apple 5, banana 6. Sorting by length places 'pear' first at index 0."
  ],
  [
    "output",
    "What does 'this' print inside this lambda?",
    "class Demo {\n    void show() {\n        Runnable r = () -> System.out.println(this.getClass().getSimpleName());\n        r.run();\n    }\n}\nnew Demo().show();",
    [
      "Demo",
      "Demo$1",
      "Lambda",
      "Object"
    ],
    0,
    "Lambdas are lexically scoped; 'this' refers to the enclosing instance of Demo, printing 'Demo'."
  ],
  [
    "output",
    "What happens with this variable declaration inside a lambda?",
    "int val = 100;\n// java.util.function.Consumer<Integer> c = val -> System.out.println(val);",
    [
      "Compilation error: variable val is already defined in the scope",
      "Prints 100",
      "Shadows outer val cleanly",
      "Runtime exception"
    ],
    0,
    "Lambdas share lexical scope with the enclosing method. Declaring a parameter named 'val' causes a duplicate variable compilation error."
  ],
  [
    "what",
    "Which JVM bytecode instruction is generated to bootstrap lambda expressions?",
    null,
    [
      "invokedynamic",
      "invokevirtual",
      "invokespecial",
      "invokeinterface"
    ],
    0,
    "Java uses invokedynamic with LambdaMetafactory to dynamically bootstrap lambdas."
  ],
  [
    "what",
    "What constraint must a local variable satisfy to be referenced inside a lambda?",
    null,
    [
      "Must be final or effectively final",
      "Must be static",
      "Must be volatile",
      "Must be a primitive"
    ],
    0,
    "Captured local variables must be final or effectively final."
  ],
  [
    "what",
    "What is the method reference equivalent of `s -> s.toLowerCase()`?",
    null,
    [
      "String::toLowerCase",
      "String.toLowerCase",
      "toLowerCase::String",
      "s::toLowerCase"
    ],
    0,
    "String::toLowerCase is the unbound instance method reference equivalent."
  ],
  [
    "what",
    "Which method reference kind is `ArrayList::new`?",
    null,
    [
      "Constructor reference",
      "Static method reference",
      "Bound instance reference",
      "Super method reference"
    ],
    0,
    "ArrayList::new is a constructor reference."
  ],
  [
    "what",
    "Can a lambda expression directly implement multiple unrelated interfaces without intersection casting?",
    null,
    [
      "No, a lambda target must be a single functional interface",
      "Yes, separated by commas",
      "Yes, using the implements keyword",
      "Only if both interfaces are empty"
    ],
    0,
    "A lambda can only match a single functional interface target (unless using intersection type casting)."
  ],
  [
    "why",
    "Why can't local variables captured by lambdas be mutated?",
    null,
    [
      "Because Java copies local stack variables by value; allowing mutation would desynchronize stack and heap memory",
      "Because CPU registers do not support writes",
      "Because the garbage collector forbids it",
      "To save battery power"
    ],
    0,
    "Java captures stack variables by value; allowing mutation would cause divergence between stack and heap lifetimes."
  ],
  [
    "why",
    "Why are non-capturing lambdas faster and more memory-efficient than capturing lambdas?",
    null,
    [
      "The JVM can instantiate a single singleton instance and reuse it across all executions with zero heap allocations",
      "They run on the GPU",
      "They bypass the JVM verifier",
      "They do not execute bytecode"
    ],
    0,
    "Non-capturing lambdas do not hold state and are reused as cached singletons, avoiding repeated heap allocations."
  ],
  [
    "why",
    "Why doesn't a lambda expression have its own 'this' scope?",
    null,
    [
      "Because it is lexically scoped to the enclosing class to prevent confusing inner class shadowing bugs",
      "Because lambdas have no memory",
      "Because 'this' is a reserved keyword forbidden in Java 8",
      "To allow multiple inheritance"
    ],
    0,
    "Lambdas adopt lexical scoping so 'this' consistently refers to the enclosing class instance."
  ],
  [
    "why",
    "Why does `var` fail when initializing a lambda expression without a cast?",
    null,
    [
      "Local variable type inference cannot determine the target functional interface of a lambda",
      "var only works with primitives",
      "Lambdas are not valid Java statements",
      "var is only for loops"
    ],
    0,
    "Lambdas rely on target typing; var requires an explicit expression type, causing an inference deadlock."
  ],
  [
    "why",
    "Why is `AtomicInteger` commonly used when accumulating values inside a forEach lambda?",
    null,
    [
      "The AtomicInteger reference remains effectively final while its internal counter can be mutated safely",
      "It makes the loop run 10x faster",
      "It converts the list to a stream",
      "It prevents checked exceptions"
    ],
    0,
    "The reference pointer is effectively final, while internal heap memory can be updated."
  ],
  [
    "how",
    "How do you write a lambda that accepts two integers and returns their sum?",
    null,
    [
      "(a, b) -> a + b",
      "a, b -> a + b",
      "(int a, b) => a + b",
      "-> a + b"
    ],
    0,
    "(a, b) -> a + b is the standard concise lambda syntax."
  ],
  [
    "how",
    "How do you chain multiple sorting criteria on a list of employees using method references?",
    null,
    [
      "list.sort(Comparator.comparing(Employee::getDepartment).thenComparing(Employee::getSalary))",
      "list.sort(Employee::getDepartment, Employee::getSalary)",
      "list.orderBy(Employee::getDepartment)",
      "list.sort().then(Employee::getSalary)"
    ],
    0,
    "Chain Comparator.comparing() with .thenComparing()."
  ],
  [
    "how",
    "How do you handle a checked exception inside a lambda passed to Stream.map()?",
    null,
    [
      "Catch the checked exception inside the lambda body and rethrow it as an unchecked RuntimeException",
      "Add throws Exception to the Stream.map() call",
      "Ignore the exception with @SneakyThrows on the lambda",
      "Streams automatically suppress checked exceptions"
    ],
    0,
    "Wrap the call in try-catch and throw an unchecked RuntimeException (or UncheckedIOException)."
  ],
  [
    "how",
    "How do you pass a constructor reference that creates an array of a specific size?",
    null,
    [
      "String[]::new",
      "new String[]",
      "Array::new",
      "String::new[]"
    ],
    0,
    "String[]::new is an array constructor reference matching IntFunction<String[]>."
  ],
  [
    "how",
    "How do you cast a lambda to be both Runnable and Serializable?",
    null,
    [
      "(Runnable & Serializable) () -> doWork()",
      "(Runnable, Serializable) () -> doWork()",
      "new Runnable & Serializable () -> doWork()",
      "(Runnable + Serializable) () -> doWork()"
    ],
    0,
    "Use the intersection cast syntax `(Runnable & Serializable)`."
  ]
]);

  // ==========================================
  // TOPIC: functional-interfaces (Functional Interfaces)
  // ==========================================
  addTheory("functional-interfaces", {
  "introduction": "A Functional Interface in Java is an interface that declares exactly one abstract method (SAM - Single Abstract Method). It serves as the formal target type for lambda expressions and method references. Java 8 introduced the `@FunctionalInterface` annotation and the `java.util.function` package containing 40+ standardized functional types.",
  "sections": [
    {
      "title": "1. SAM Principle & @FunctionalInterface Annotation",
      "summary": "Rules defining what constitutes a valid functional interface.",
      "points": [
        "Single Abstract Method (SAM): Must declare exactly ONE abstract method.",
        "Object Class Methods Exempt: Abstract methods that override public methods of `java.lang.Object` (such as `boolean equals(Object obj)`) DO NOT count toward the SAM limit (e.g. `Comparator` declares `compare` and overrides `equals`, but is still a functional interface).",
        "Default & Static Methods Exempt: An interface may contain any number of default and static methods without violating SAM.",
        "`@FunctionalInterface` Annotation: Optional but highly recommended; instructs the compiler to verify SAM compliance and causes compilation failure if violated."
      ],
      "nuances": [
        "An interface with zero abstract methods is a Marker Interface (e.g. `Serializable`); an interface with two abstract methods is a standard interface; neither can be targeted by a lambda."
      ],
      "code": "@FunctionalInterface\npublic interface StringTransformer {\n    String transform(String input); // Single Abstract Method\n    default void log(String s) { System.out.println(s); } // Allowed\n    static boolean isValid(String s) { return s != null; } // Allowed\n    boolean equals(Object obj); // Overrides Object, does not count against SAM\n}"
    },
    {
      "title": "2. The 4 Core Functional Interfaces",
      "summary": "The four fundamental signatures from which all standard functional interfaces derive.",
      "points": [
        "1. `Predicate<T>`: `boolean test(T t)` \u2014 Evaluates a condition; used in filtering (`filter(p)`).",
        "2. `Function<T, R>`: `R apply(T t)` \u2014 Transforms input `T` into output `R`; used in mapping (`map(f)`).",
        "3. `Consumer<T>`: `void accept(T t)` \u2014 Accepts input for side-effects without returning a value; used in `forEach(c)`.",
        "4. `Supplier<T>`: `T get()` \u2014 Produces a value without accepting input; used in factory generation and lazy evaluation (`orElseGet(s)`)."
      ],
      "nuances": [
        "Bi-variants exist for two inputs: `BiPredicate<T, U>`, `BiFunction<T, U, R>`, and `BiConsumer<T, U>`. There is no `BiSupplier` because a supplier takes no arguments."
      ],
      "code": "Predicate<String> isLong = s -> s.length() > 5;\nFunction<String, Integer> lengthFn = String::length;\nConsumer<String> logger = System.out::println;\nSupplier<Double> random = Math::random;"
    },
    {
      "title": "3. Specializations: Unary/Binary Operators & Primitive Types",
      "summary": "Optimized variants for homogeneous types and primitive zero-boxing.",
      "points": [
        "`UnaryOperator<T>`: Extends `Function<T, T>` where argument and return types are identical (e.g. `String::trim`).",
        "`BinaryOperator<T>`: Extends `BiFunction<T, T, T>` where both inputs and the result share the same type (e.g. `Integer::sum`).",
        "Primitive Specializations: Boxed types introduce GC and CPU costs. Java provides `IntPredicate`, `LongPredicate`, `DoublePredicate`, `IntFunction<R>`, `ToIntFunction<T>`, `IntToLongFunction`, `IntConsumer`, `IntSupplier`, etc.",
        "Composition Methods: `and()`, `or()`, `negate()` on Predicate; `andThen()`, `compose()` on Function."
      ],
      "nuances": [
        "`f.andThen(g)` executes `f` first then `g` (`g(f(x))`); `f.compose(g)` executes `g` first then `f` (`f(g(x))`)"
      ],
      "code": "UnaryOperator<String> cleaner = s -> s.trim().toLowerCase();\nIntPredicate isEven = n -> n % 2 == 0; // zero boxing\nFunction<Integer, Integer> times2 = x -> x * 2;\nFunction<Integer, Integer> plus3 = x -> x + 3;\n// compose: (x + 3) * 2\nFunction<Integer, Integer> combined = times2.compose(plus3);\nSystem.out.println(combined.apply(5)); // 16"
    }
  ],
  "takeaways": [
    "A functional interface has exactly one abstract method; Object methods and default/static methods do not count.",
    "@FunctionalInterface provides compile-time safety against accidental method additions.",
    "The 4 pillars are Predicate (boolean test), Function (R apply), Consumer (void accept), and Supplier (T get).",
    "Use primitive specializations (IntPredicate, LongConsumer) to avoid autoboxing overhead in performance-critical code."
  ]
});
  addLearning("functional-interfaces", "Functional Interfaces", 'what', [
  [
    "What is a Functional Interface in Java?",
    "An interface that contains exactly one abstract method (Single Abstract Method or SAM), qualifying it as a target for lambda expressions and method references.",
    "It may contain any number of default and static methods.",
    "@FunctionalInterface public interface Transformer<T> { T transform(T input); }",
    "Event listeners, thread runners, and stream pipeline stages.",
    "Declaring two abstract methods in an interface intended for lambdas.",
    "A Functional Interface is an interface with exactly one abstract method, acting as the target type for lambdas."
  ],
  [
    "What does the `@FunctionalInterface` annotation do?",
    "A compiler-informative annotation that forces the compiler to verify that the annotated interface has exactly one abstract method, failing with an error if it does not.",
    "Documents intent and prevents accidental addition of abstract methods.",
    "@FunctionalInterface public interface Validator { boolean validate(String s); }",
    "API contract design in enterprise libraries.",
    "Believing an interface cannot be functional without `@FunctionalInterface` (annotation is optional).",
    "@FunctionalInterface instructs the compiler to validate SAM compliance, throwing a compile error if invalid."
  ],
  [
    "What is `Predicate<T>` in `java.util.function`?",
    "A functional interface whose abstract method is `boolean test(T t)`, used to evaluate conditional boolean logic against an input.",
    "Commonly passed to `Stream.filter()`.",
    "Predicate<String> notEmpty = s -> s != null && !s.isEmpty();",
    "Filtering user lists, validation checks, and rule engines.",
    "Using `Function<T, Boolean>` instead of `Predicate<T>` (wastes autoboxing).",
    "`Predicate<T>` represents a boolean-valued function of one argument via `boolean test(T t)`."
  ],
  [
    "What is `Function<T, R>` in `java.util.function`?",
    "A functional interface whose abstract method is `R apply(T t)`, representing a transformation from argument `T` to result `R`.",
    "Commonly passed to `Stream.map()`.",
    "Function<User, String> getName = User::getName;",
    "Transforming DTOs to entities, parsing data types, and mapping streams.",
    "Using `Function` when no return value is needed (use Consumer instead).",
    "`Function<T, R>` accepts one argument and produces a result via `R apply(T t)`."
  ],
  [
    "What is `Consumer<T>` in `java.util.function`?",
    "A functional interface whose abstract method is `void accept(T t)`, representing an operation that takes an input and performs side effects without returning a value.",
    "Commonly passed to `Iterable.forEach()` and `Stream.peek()`.",
    "Consumer<String> printer = s -> System.out.println(\"Log: \" + s);",
    "Writing to logs, updating UI elements, and persisting records.",
    "Expecting Consumer to return a modified copy of the input.",
    "`Consumer<T>` accepts a single input and returns no result via `void accept(T t)`."
  ],
  [
    "What is `Supplier<T>` in `java.util.function`?",
    "A functional interface whose abstract method is `T get()`, taking no arguments and returning a newly generated or retrieved instance of `T`.",
    "Powers lazy evaluation patterns like `Optional.orElseGet()`.",
    "Supplier<LocalDateTime> nowSupplier = LocalDateTime::now;",
    "Lazy initialization, factory generation, and random number generation.",
    "Calling the supplier eagerly rather than passing it as a lazy callback.",
    "`Supplier<T>` accepts no arguments and supplies a result via `T get()`."
  ],
  [
    "What is `UnaryOperator<T>`?",
    "A specialization of `Function<T, T>` where the input argument and return value are of the exact same type `T`.",
    "Extends `Function<T, T>` directly.",
    "UnaryOperator<String> trimmer = String::trim;",
    "String transformations, mathematical increments, and list element replacements via `list.replaceAll()`.",
    "Writing verbose `Function<String, String>` when `UnaryOperator<String>` is available.",
    "`UnaryOperator<T>` is a Function where argument and return types are identical."
  ],
  [
    "What is `BinaryOperator<T>`?",
    "A specialization of `BiFunction<T, T, T>` where both input arguments and the return value are of the same type `T`.",
    "Used in reduction operations like `Stream.reduce()`.",
    "BinaryOperator<Integer> adder = Integer::sum;",
    "Mathematical aggregation, accumulating values, and finding min/max.",
    "Using `BiFunction<Integer, Integer, Integer>` instead of `BinaryOperator<Integer>`.",
    "`BinaryOperator<T>` is a BiFunction where both operands and the result share the same type."
  ],
  [
    "Why does `Comparator` qualify as a functional interface despite declaring multiple methods?",
    "Because `Comparator` has only one abstract method: `int compare(T o1, T o2)`. Its second declared abstract method, `boolean equals(Object obj)`, overrides a public method of `java.lang.Object`, which is explicitly excluded from SAM count.",
    "All Java objects inherit `equals` from Object anyway.",
    "Comparator<Integer> comp = (a, b) -> a.compareTo(b);",
    "Sorting collections and priority queue ordering.",
    "Assuming any interface with two declared abstract methods cannot be a functional interface.",
    "Methods overriding `java.lang.Object` public methods do not count against the SAM limit."
  ],
  [
    "What are primitive functional interfaces like `IntPredicate` and `ToLongFunction`?",
    "Specialized interfaces in `java.util.function` that operate directly on primitive types (`int`, `long`, `double`) to avoid autoboxing overhead.",
    "Eliminates heap allocation of wrapper objects.",
    "IntPredicate isPositive = n -> n > 0;\nToIntFunction<String> len = String::length;",
    "High-throughput financial and scientific calculations.",
    "Using generic `Predicate<Integer>` in tight performance loops.",
    "Primitive functional interfaces eliminate autoboxing by working directly on raw primitive values."
  ]
]);
  addLearning("functional-interfaces", "Functional Interfaces", 'why', [
  [
    "Why do abstract methods overriding `java.lang.Object` not count against the SAM rule?",
    "Because every concrete implementing class is guaranteed to inherit an implementation of `equals()`, `hashCode()`, and `toString()` from `java.lang.Object`; therefore, declaring them abstract in an interface never requires a lambda to provide an implementation for them.",
    "The lambda only needs to implement the single non-Object abstract method.",
    "@FunctionalInterface public interface MySam { void execute(); boolean equals(Object o); }",
    "Interfaces like `Comparator` that document object comparison semantics.",
    "Believing declaring `equals()` in an interface breaks `@FunctionalInterface`.",
    "Because every class inherits implementations from Object, such methods are already fulfilled and do not count toward SAM."
  ],
  [
    "Why does `Function` have both `compose()` and `andThen()`?",
    "`andThen(after)` executes the caller function first and then the parameter function (`g(f(x))`), while `compose(before)` executes the parameter function first and then the caller function (`f(g(x))`).",
    "Allows mathematical function pipeline chaining in both natural and reverse reading order.",
    "Function<Integer, Integer> f = x -> x * 2;\nFunction<Integer, Integer> g = x -> x + 3;\n// f.andThen(g).apply(5) -> (5*2)+3 = 13\n// f.compose(g).apply(5) -> (5+3)*2 = 16",
    "Building composable processing pipelines and validation workflows.",
    "Confusing the order of execution between `andThen` and `compose`.",
    "`andThen` executes left-to-right (`g(f(x))`), while `compose` executes right-to-left (`f(g(x))`)."
  ],
  [
    "Why is `Optional.orElseGet(Supplier<T>)` better than `Optional.orElse(T)` for expensive computations?",
    "`orElse()` evaluates its argument eagerly every time, even if the Optional contains a value; `orElseGet()` evaluates the Supplier lazily only when the Optional is actually empty.",
    "Saves expensive CPU cycles, database queries, and memory allocations.",
    "User u = optUser.orElseGet(() -> database.fetchDefaultUser()); // lazy",
    "Fetching fallback database records or computing cryptographic hashes.",
    "Calling `opt.orElse(computeExpensiveFallback())` and executing the expensive method needlessly.",
    "`orElseGet` defers evaluation via a Supplier, executing expensive fallback logic only when the Optional is empty."
  ],
  [
    "Why is there no `BiSupplier` in Java?",
    "Because a Supplier accepts zero input arguments and returns a value; 'Bi' implies two input arguments. Since there are no inputs to double, a `BiSupplier` concept is meaningless.",
    "Two suppliers can simply be called independently.",
    "Supplier<String> s1 = () -> \"A\"; Supplier<String> s2 = () -> \"B\";",
    "Designing consistent functional libraries.",
    "Searching for `BiSupplier` in `java.util.function`.",
    "Suppliers take no arguments; 'Bi' denotes two input parameters, making a BiSupplier logically nonexistent."
  ],
  [
    "Why do Predicates have `and()`, `or()`, and `negate()` default methods?",
    "To enable boolean logic composition without nesting verbose ternary expressions or writing complex single-line lambdas.",
    "Produces clean, highly readable declarative filter chains.",
    "Predicate<String> valid = isNotNull.and(isNotEmpty).and(isAlphabetic);",
    "Complex validation rules and search filter builders.",
    "Writing monolithic lambdas with multiple `&&` and `||` operators that are hard to unit test.",
    "Default composition methods allow small, single-purpose predicates to be combined cleanly into complex validation rules."
  ],
  [
    "Why did Java 8 introduce `DoubleBinaryOperator` instead of just using `BinaryOperator<Double>`?",
    "To prevent autoboxing each `double` primitive into a `java.lang.Double` heap object during numeric computations.",
    "Autoboxing in loops creates millions of short-lived objects, triggering garbage collection thrashing.",
    "DoubleBinaryOperator add = (d1, d2) -> d1 + d2; // zero heap allocations",
    "High-performance scientific simulations and graphics rendering.",
    "Using boxed streams for mathematical matrix operations.",
    "Primitive operators eliminate boxing overhead, maximizing CPU throughput and minimizing GC pauses."
  ],
  [
    "Why does `@FunctionalInterface` exist if an interface is functional without it?",
    "To provide compile-time enforcement and documentation: it prevents another developer from accidentally adding a second abstract method to the interface, which would silently break all lambdas using it.",
    "Catches breaking API changes during compilation.",
    "@FunctionalInterface public interface Task { void run(); }",
    "Shared libraries and enterprise API design.",
    "Omitting the annotation on public interfaces intended for functional usage.",
    "It guarantees compile-time validation of SAM compliance and protects against accidental breaking changes."
  ],
  [
    "Why does `Consumer.andThen(Consumer)` exist?",
    "To chain side-effect actions sequentially on the same input object (e.g. log the object, then save it to database).",
    "Executes the first consumer, then the second consumer.",
    "Consumer<Order> processOrder = auditLogger.andThen(databaseSaver);",
    "Pipeline event processing and multi-sink dispatching.",
    "Using `andThen` on Consumers expecting a transformed return value.",
    "`Consumer.andThen` chains multiple side-effect operations in sequence on the same input object."
  ],
  [
    "Why does `Predicate.isEqual(Object targetRef)` exist as a static method?",
    "It returns a `Predicate` that tests if an input argument is equal to `targetRef` according to `Objects.equals()`, handling nulls cleanly.",
    "Avoids writing manual null-safe comparison lambdas.",
    "Predicate<String> isAdmin = Predicate.isEqual(\"ADMIN\");\nboolean check = isAdmin.test(role);",
    "Filtering collections for specific target values.",
    "Writing `s -> s != null && s.equals(\"ADMIN\")` manually.",
    "`Predicate.isEqual` provides a null-safe, reusable equality predicate using `Objects.equals()`."
  ],
  [
    "Why is `Function.identity()` preferred over `x -> x`?",
    "It communicates semantic intent that an element is being returned unchanged, and can be optimized as a singleton by the JVM.",
    "Cleaner and self-documenting in Map collectors.",
    "Map<Long, User> map = users.stream().collect(Collectors.toMap(User::getId, Function.identity()));",
    "Collecting stream elements into Maps keyed by an entity identifier.",
    "Writing `x -> x` repeatedly in stream collectors.",
    "`Function.identity()` explicitly signals an identity mapping and is self-documenting and reusable."
  ]
]);
  addLearning("functional-interfaces", "Functional Interfaces", 'how', [
  [
    "How do you combine two predicates using `and()` and `or()`?",
    "Call `predicate1.and(predicate2)` or `predicate1.or(predicate2)`.",
    "Creates a new compound predicate short-circuiting as appropriate.",
    "Predicate<String> nonNull = Objects::nonNull;\nPredicate<String> nonBlank = s -> !s.isBlank();\nPredicate<String> valid = nonNull.and(nonBlank);\nboolean result = valid.test(\"hello\");",
    "Input validation pipelines for user registration.",
    "Nesting multiple manual boolean conditions in a single unwieldy lambda.",
    "Call `p1.and(p2)` or `p1.or(p2)` to create composable, readable compound predicates."
  ],
  [
    "How do you create a custom Functional Interface with a default method?",
    "Annotate the interface with `@FunctionalInterface`, declare one abstract method, and add any default or static methods.",
    "Enforces SAM while providing helper functionality.",
    "@FunctionalInterface\npublic interface Encryptor {\n    byte[] encrypt(byte[] data);\n    default String encryptHex(byte[] data) {\n        return HexFormat.of().formatHex(encrypt(data));\n    }\n}",
    "Security utilities and domain service contracts.",
    "Declaring two abstract methods inside an interface annotated with `@FunctionalInterface`.",
    "Declare exactly one abstract method alongside default methods under `@FunctionalInterface`."
  ],
  [
    "How do you negate a predicate using `negate()` or `Predicate.not()` (Java 11)?",
    "Call `predicate.negate()` or use Java 11's `Predicate.not(String::isBlank)`.",
    "Inverts the boolean evaluation cleanly.",
    "Predicate<String> isNotBlank = Predicate.not(String::isBlank);\nList<String> valid = list.stream().filter(isNotBlank).collect(Collectors.toList());",
    "Filtering out invalid or inactive records from streams.",
    "Writing `s -> !s.isBlank()` when `Predicate.not()` is cleaner.",
    "Use `predicate.negate()` or `Predicate.not(methodReference)` to cleanly invert condition logic."
  ],
  [
    "How do you chain functions with `andThen()` to build a transformation pipeline?",
    "Call `function1.andThen(function2).andThen(function3)`.",
    "Data flows sequentially from function 1 through 3.",
    "Function<String, String> trim = String::trim;\nFunction<String, String> upper = String::toUpperCase;\nFunction<String, String> pipeline = trim.andThen(upper);\nString result = pipeline.apply(\"   java 8   \"); // \"JAVA 8\"",
    "Text normalization, sanitization, and ETL pipelines.",
    "Using `compose()` when intuitive left-to-right processing order is intended.",
    "Chain functions using `.andThen(nextFunction)` to execute operations in left-to-right sequence."
  ],
  [
    "How do you convert a `List<Person>` to a `Map<Long, Person>` using `Function.identity()`?",
    "Use `list.stream().collect(Collectors.toMap(Person::getId, Function.identity()))`.",
    "Maps the object's ID to the object itself.",
    "Map<Long, User> userMap = users.stream()\n    .collect(Collectors.toMap(User::getId, Function.identity()));",
    "Creating in-memory lookup caches from database query results.",
    "Writing `user -> user` instead of standard `Function.identity()`.",
    "Use `Collectors.toMap(Entity::getId, Function.identity())` to key entities by their IDs."
  ],
  [
    "How do you use `IntConsumer` to process primitive integers without boxing?",
    "Declare an `IntConsumer` and pass it to an `IntStream.forEach()`.",
    "Executes on raw `int` values with zero wrapper allocation.",
    "IntConsumer printer = n -> System.out.println(\"Number: \" + n);\nIntStream.rangeClosed(1, 10).forEach(printer);",
    "High-performance numeric array iteration.",
    "Using `Consumer<Integer>` on primitive streams, causing boxing on every element.",
    "Pass an `IntConsumer` to an `IntStream` to consume primitive integers without boxing overhead."
  ],
  [
    "How do you lazily initialize an expensive object using `Supplier`?",
    "Store the `Supplier<T>` and invoke `.get()` only when the object is actually requested for the first time.",
    "Defers object creation until genuinely required.",
    "public class LazyService {\n    private final Supplier<Connection> connSupplier = this::createConnection;\n    public void doWork() {\n        Connection conn = connSupplier.get();\n    }\n}",
    "Database connection pools, expensive configuration parsers.",
    "Eagerly initializing resources in constructors that may never be used.",
    "Hold a `Supplier<T>` reference and call `.get()` at the moment of actual usage."
  ],
  [
    "How do you replace multiple elements in a `List` using `UnaryOperator`?",
    "Call `list.replaceAll(operator)` on any mutable `List`.",
    "In-place transformation of all elements using a functional operator.",
    "List<String> names = new ArrayList<>(Arrays.asList(\"alice\", \"bob\"));\nnames.replaceAll(String::toUpperCase); // [\"ALICE\", \"BOB\"]",
    "Sanitizing strings or adjusting numerical values in bulk collections.",
    "Iterating with an index loop and calling `list.set(i, val)` manually.",
    "Call `list.replaceAll(unaryOperator)` to transform list elements in place."
  ],
  [
    "How do you create a factory method that uses `Supplier` to instantiate objects?",
    "Accept a `Supplier<T>` parameter in the factory method and call `supplier.get()` inside.",
    "Enables caller-configurable instantiation strategies.",
    "public <T> T retryUntilSuccess(Supplier<T> task, int maxTries) {\n    for (int i = 0; i < maxTries; i++) {\n        try { return task.get(); } catch (Exception e) {}\n    }\n    throw new RuntimeException(\"Failed after retries\");\n}",
    "Resilient HTTP client retry templates and transactional executors.",
    "Passing concrete instances that are evaluated before the retry loop begins.",
    "Accept `Supplier<T>` as a parameter to defer and repeat object generation on demand."
  ],
  [
    "How do you test a `BiPredicate` with two different argument types?",
    "Instantiate `BiPredicate<T, U>` and call `.test(arg1, arg2)`.",
    "Evaluates a condition across two related objects.",
    "BiPredicate<List<String>, String> contains = List::contains;\nboolean hasAdmin = contains.test(rolesList, \"ADMIN\");",
    "Role-based access checks, key-value validation, and cache lookups.",
    "Creating custom two-parameter interfaces when `BiPredicate` already exists.",
    "Use `BiPredicate<T, U>` and call `biPredicate.test(val1, val2)` to evaluate two inputs."
  ]
]);
  addQuizzes("functional-interfaces", "Functional Interfaces", [
  [
    "output",
    "What is printed by this Function compose execution?",
    "java.util.function.Function<Integer, Integer> f1 = x -> x * 2;\njava.util.function.Function<Integer, Integer> f2 = x -> x + 3;\nSystem.out.println(f1.compose(f2).apply(4));",
    [
      "14",
      "11",
      "24",
      "7"
    ],
    0,
    "compose executes f2 first: (4 + 3) = 7, then f1: (7 * 2) = 14."
  ],
  [
    "output",
    "What is printed by this Predicate chaining code?",
    "java.util.function.Predicate<String> p1 = s -> s.length() > 3;\njava.util.function.Predicate<String> p2 = s -> s.startsWith(\"J\");\nSystem.out.println(p1.and(p2).test(\"Java\"));",
    [
      "true",
      "false",
      "NullPointerException",
      "Compilation error"
    ],
    0,
    "'Java' has length 4 (>3 is true) and starts with 'J' (true). true && true evaluates to true."
  ],
  [
    "output",
    "What happens when an interface annotated with @FunctionalInterface has no abstract methods?",
    "@FunctionalInterface\ninterface EmptyInterface {}\n// What happens at compile time?",
    [
      "Compilation error: No abstract method found in interface",
      "Compiles cleanly as a marker interface",
      "Compiles but warns at runtime",
      "Runtime exception"
    ],
    0,
    "@FunctionalInterface requires exactly one abstract method; having zero causes a compile-time error."
  ],
  [
    "output",
    "What is the output of this UnaryOperator replaceAll code?",
    "List<String> list = new ArrayList<>(Arrays.asList(\"a\", \"b\"));\nlist.replaceAll(s -> s + \"!\");\nSystem.out.println(list);",
    [
      "[\"a!\", \"b!\"]",
      "[\"a\", \"b\"]",
      "[\"!a\", \"!b\"]",
      "Compilation error"
    ],
    0,
    "list.replaceAll applies the UnaryOperator to each element in place, resulting in ['a!', 'b!']."
  ],
  [
    "output",
    "What is the output of this Supplier evaluation?",
    "int[] val = {10};\njava.util.function.Supplier<Integer> s = () -> val[0]++;\ns.get();\nSystem.out.println(s.get() + \" \" + val[0]);",
    [
      "11 12",
      "10 11",
      "12 12",
      "11 11"
    ],
    0,
    "First s.get() returns 10 and increments val[0] to 11. Second s.get() returns 11 and increments val[0] to 12. Prints '11 12'."
  ],
  [
    "what",
    "Which functional interface represents an operation that takes an argument and returns nothing?",
    null,
    [
      "Consumer<T>",
      "Supplier<T>",
      "Function<T, R>",
      "Predicate<T>"
    ],
    0,
    "Consumer<T> defines void accept(T t), returning nothing."
  ],
  [
    "what",
    "Which functional interface represents a supplier of results that accepts no arguments?",
    null,
    [
      "Supplier<T>",
      "Consumer<T>",
      "Callable<T>",
      "Function<Void, T>"
    ],
    0,
    "Supplier<T> defines T get(), accepting zero arguments."
  ],
  [
    "what",
    "Which interface extends Function<T, T> where input and output types are identical?",
    null,
    [
      "UnaryOperator<T>",
      "BinaryOperator<T>",
      "IdentityFunction<T>",
      "BiFunction<T, T>"
    ],
    0,
    "UnaryOperator<T> specializes Function<T, T> for identical input/output types."
  ],
  [
    "what",
    "Do abstract methods overriding public methods of java.lang.Object count toward SAM count?",
    null,
    [
      "No, they are explicitly excluded from the SAM count",
      "Yes, they count as abstract methods",
      "Only equals() counts",
      "Only toString() counts"
    ],
    0,
    "Methods overriding java.lang.Object public methods do not count against the SAM limit."
  ],
  [
    "what",
    "Which method on Predicate inverts its boolean outcome?",
    null,
    [
      "negate()",
      "reverse()",
      "not()",
      "invert()"
    ],
    0,
    "predicate.negate() returns a predicate that represents the logical negation."
  ],
  [
    "why",
    "Why should you prefer IntPredicate over Predicate<Integer>?",
    null,
    [
      "To avoid autoboxing overhead and garbage collection pressure in performance-sensitive loops",
      "Because Predicate<Integer> cannot evaluate negative numbers",
      "IntPredicate supports concurrency while Predicate does not",
      "Predicate<Integer> is deprecated"
    ],
    0,
    "IntPredicate avoids autoboxing primitives into heap objects, boosting performance."
  ],
  [
    "why",
    "Why is @FunctionalInterface recommended even though it is optional?",
    null,
    [
      "It forces the compiler to verify the interface has exactly one abstract method, preventing accidental breakages",
      "It makes methods run 2x faster",
      "It enables bytecode compression",
      "It makes all methods final"
    ],
    0,
    "The annotation provides compile-time protection against accidental additions of abstract methods."
  ],
  [
    "why",
    "Why does f1.andThen(f2) differ from f1.compose(f2)?",
    null,
    [
      "andThen runs f1 then f2; compose runs f2 then f1",
      "andThen runs in parallel while compose runs sequentially",
      "compose is deprecated",
      "andThen only works on Strings"
    ],
    0,
    "andThen executes left-to-right (f1 then f2); compose executes right-to-left (f2 then f1)."
  ],
  [
    "why",
    "Why is Optional.orElseGet() preferred over Optional.orElse() for expensive calls?",
    null,
    [
      "orElseGet() is evaluated lazily only when the Optional is empty, whereas orElse() evaluates eagerly",
      "orElseGet() is thread-safe while orElse() is not",
      "orElse() throws NullPointerException",
      "orElseGet() caches the value in Redis"
    ],
    0,
    "orElseGet() defers evaluation through a Supplier, executing fallback code only if empty."
  ],
  [
    "why",
    "Why is there no PrimitiveSupplier for boolean?",
    null,
    [
      "BooleanSupplier exists in java.util.function with boolean getAsBoolean()",
      "Booleans cannot be supplied",
      "Java forbids boolean interfaces",
      "Boolean is not a primitive"
    ],
    0,
    "BooleanSupplier exists specifically with `boolean getAsBoolean()`."
  ],
  [
    "how",
    "How do you create a compound predicate checking if a string is non-null and not empty?",
    null,
    [
      "Predicate<String> p = ((Predicate<String>) Objects::nonNull).and(s -> !s.isEmpty())",
      "Predicate<String> p = Objects::nonNull + (!s.isEmpty())",
      "Predicate<String> p = Predicate.both(Objects::nonNull, s -> !s.isEmpty())",
      "Predicate<String> p = Objects::nonNull.with(!s.isEmpty())"
    ],
    0,
    "Chain predicates using the `.and()` default method."
  ],
  [
    "how",
    "How do you apply a Function to an argument in Java?",
    null,
    [
      "function.apply(argument)",
      "function.call(argument)",
      "function.run(argument)",
      "function.execute(argument)"
    ],
    0,
    "Call `function.apply(argument)` to execute a Function."
  ],
  [
    "how",
    "How do you extract an entity's ID to a Map using Collectors.toMap with the entity as the value?",
    null,
    [
      "Collectors.toMap(Entity::getId, Function.identity())",
      "Collectors.toMap(Entity::getId, this)",
      "Collectors.toMap(Entity::getId, null)",
      "Collectors.toMap(Entity::getId, Entity::new)"
    ],
    0,
    "Use `Function.identity()` as the value mapper."
  ],
  [
    "how",
    "How do you evaluate a BiFunction with two arguments?",
    null,
    [
      "biFunction.apply(arg1, arg2)",
      "biFunction.run(arg1, arg2)",
      "biFunction.call(arg1, arg2)",
      "biFunction.accept(arg1, arg2)"
    ],
    0,
    "Call `biFunction.apply(arg1, arg2)` on a BiFunction."
  ],
  [
    "how",
    "How do you consume a stream of integers using a specialized primitive consumer?",
    null,
    [
      "intStream.forEach((IntConsumer) n -> process(n))",
      "intStream.consume(n -> process(n))",
      "intStream.accept(n -> process(n))",
      "intStream.forEachInt(n -> process(n))"
    ],
    0,
    "Pass an IntConsumer lambda to `intStream.forEach()`."
  ]
]);

  // ==========================================
  // TOPIC: stream-api (Stream API)
  // ==========================================
  addTheory("stream-api", {
  "introduction": "The Java 8 Stream API is a declarative sequence of elements supporting sequential and parallel aggregate operations. Streams do not store data; they convey elements from a source through a computational pipeline of intermediate transformations, terminating in an aggregate result or side effect with lazy evaluation.",
  "sections": [
    {
      "title": "1. Stream Pipeline Architecture: Intermediate vs Terminal Operations",
      "summary": "How stream operations are categorized, fused, and executed lazily.",
      "points": [
        "Intermediate Operations: Return a new `Stream<T>` and are strictly LAZY. They do not process elements until a terminal operation is invoked (e.g. `filter`, `map`, `flatMap`, `distinct`, `sorted`, `peek`, `limit`, `skip`).",
        "Terminal Operations: Initiate element traversal, trigger computation, produce a non-stream result (or side effect), and CLOSE the stream (e.g. `collect`, `forEach`, `reduce`, `count`, `anyMatch`, `findFirst`, `toArray`).",
        "One-Time Use Rule: A stream can be traversed ONLY ONCE. Calling a method on an already-terminated or operated-upon stream throws `IllegalStateException: stream has already been operated upon or closed`.",
        "Short-Circuiting Operations: Can complete computation without examining all elements (intermediate: `limit()`; terminal: `findFirst()`, `findAny()`, `anyMatch()`, `allMatch()`, `noneMatch()`)."
      ],
      "nuances": [
        "Intermediate operations are fused into a single loop pass (loop fusion). Elements are pulled on-demand by the terminal operation one at a time, avoiding intermediate collection allocations."
      ],
      "code": "List<String> names = Arrays.asList(\"Alice\", \"Bob\", \"Charlie\");\nList<String> result = names.stream()\n    .filter(s -> { System.out.println(\"Filtering: \" + s); return s.length() > 3; }) // Lazy!\n    .map(String::toUpperCase)\n    .limit(1) // Short-circuits after finding 1 match\n    .collect(Collectors.toList());"
    },
    {
      "title": "2. map() vs flatMap()",
      "summary": "The critical distinction between 1-to-1 transformation and 1-to-many flattening.",
      "points": [
        "`map(Function<T, R>)`: Performs a one-to-one transformation. For each input element of type `T`, it produces exactly one output element of type `R`. Input `Stream<T>` becomes `Stream<R>`.",
        "`flatMap(Function<T, Stream<R>>)`: Performs a one-to-many transformation and flattens nested streams into a single un-nested stream. For each input element `T`, it produces a `Stream<R>`, and all produced streams are concatenated into a single `Stream<R>`.",
        "Classic Use Cases: Flattening a `List<Order>` where each order has `List<Item>` into a `Stream<Item>`; or tokenizing sentences into a stream of words."
      ],
      "nuances": [
        "If your mapping function returns a `Collection` or `Stream`, using `map()` produces `Stream<List<R>>`, whereas `flatMap(c -> c.stream())` produces `Stream<R>`."
      ],
      "code": "List<List<String>> nested = Arrays.asList(\n    Arrays.asList(\"a\", \"b\"),\n    Arrays.asList(\"c\", \"d\")\n);\nList<String> flat = nested.stream()\n    .flatMap(List::stream)\n    .collect(Collectors.toList()); // [\"a\", \"b\", \"c\", \"d\"]"
    },
    {
      "title": "3. Advanced Reductions & Collectors",
      "summary": "Grouping, partitioning, aggregating, and joining data using java.util.stream.Collectors.",
      "points": [
        "`Collectors.groupingBy()`: Groups elements into a `Map<K, List<V>>` by a classifier function. Supports downstream collectors (e.g. `groupingBy(classifier, counting())` or `groupingBy(classifier, toSet())`).",
        "`Collectors.partitioningBy()`: Specialized grouping that partitions elements into exactly two groups (`Map<Boolean, List<T>>`) based on a `Predicate`.",
        "`Collectors.toMap()`: Collects elements into a `Map<K, V>`. MUST provide a merge function `(v1, v2) -> v1` if duplicate keys may exist, otherwise throws `IllegalStateException: Duplicate key`.",
        "`Collectors.joining()`: Concatenates stream strings with optional delimiter, prefix, and suffix.",
        "Parallel Streams: `parallelStream()` splits data across `ForkJoinPool.commonPool()`. Effective for large, stateless, compute-heavy collections with Spliterators that split evenly (like `ArrayList`), but harmful for I/O tasks or poorly splittable sources (like `LinkedList`)."
      ],
      "nuances": [
        "Avoid using `parallelStream()` for tasks that block on I/O or access shared mutable state without thread safety."
      ],
      "code": "// Grouping employees by department and counting headcount:\nMap<String, Long> headCount = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDepartment, Collectors.counting()));\n\n// Safe toMap with collision resolver:\nMap<String, User> map = users.stream()\n    .collect(Collectors.toMap(User::getEmail, Function.identity(), (oldVal, newVal) -> newVal));"
    }
  ],
  "takeaways": [
    "Intermediate operations are lazy and fused; they only run when a terminal operation triggers the pipeline.",
    "Streams cannot be reused; operating on a closed stream throws IllegalStateException.",
    "Use map for 1-to-1 transforms and flatMap for 1-to-many flattening.",
    "Always supply a merge function to Collectors.toMap() when key duplicates are possible.",
    "Parallel streams use ForkJoinPool.commonPool() and are only beneficial for large CPU-bound datasets."
  ]
});
  addLearning("stream-api", "Stream API", 'what', [
  [
    "What is a Stream in Java 8?",
    "A declarative sequence of elements supporting aggregate operations (filtering, mapping, reduction) that conveys elements from a data source through a computational pipeline without mutating the source.",
    "It does not store elements and supports lazy evaluation and optional parallelism.",
    "List<String> highScores = scores.stream().filter(s -> s > 90).map(String::valueOf).collect(Collectors.toList());",
    "Transforming and filtering collections, in-memory reporting, and data aggregation.",
    "Thinking a Stream is a data structure like a List or Set that stores data in memory.",
    "A Stream is a pipeline of computational operations carrying data from a source through lazy intermediate steps to a terminal result."
  ],
  [
    "What is the difference between intermediate and terminal operations?",
    "Intermediate operations (e.g. `filter`, `map`) are lazy and return a new `Stream`; terminal operations (e.g. `collect`, `forEach`, `reduce`) initiate element processing and close the stream, returning a concrete result or void.",
    "Intermediate operations never run without a terminal operation.",
    "Stream<String> s = list.stream().filter(x -> x.length() > 2); // intermediate, does not execute yet\ns.forEach(System.out::println); // terminal, executes pipeline",
    "Building dynamic query filters conditionally before executing the query.",
    "Believing intermediate operations iterate over elements immediately upon invocation.",
    "Intermediate operations configure lazy transformation stages; terminal operations trigger execution and terminate the stream."
  ],
  [
    "What happens if you attempt to reuse a closed Stream?",
    "Java throws an `IllegalStateException: stream has already been operated upon or closed`.",
    "Streams are single-use traversals that cannot be rewound or restarted once a terminal operation has run.",
    "Stream<String> s = list.stream();\ns.count();\ns.findFirst(); // Throws IllegalStateException!",
    "Defensive coding when passing streams across method boundaries.",
    "Passing a raw stream instance into multiple methods expecting each to read it.",
    "A Stream can only be consumed once; subsequent operations throw IllegalStateException."
  ],
  [
    "What is `flatMap()` in Java Streams?",
    "An intermediate operation that transforms each element into a stream of zero or more elements and flattens all generated streams into a single continuous stream (`Stream<R>`).",
    "Flattens nested structures (e.g. `Stream<List<T>>` -> `Stream<T>`).",
    "List<String> words = sentences.stream()\n    .flatMap(s -> Arrays.stream(s.split(\" \")))\n    .collect(Collectors.toList());",
    "Extracting line items from a collection of orders or tags from articles.",
    "Using `map()` when each element produces a collection, resulting in nested collections.",
    "`flatMap()` transforms each element into a stream and merges (flattens) all individual streams into one."
  ],
  [
    "What are short-circuiting stream operations?",
    "Operations that can produce a final result or terminate processing without traversing all elements of an infinite or large stream.",
    "Intermediate: `limit(n)`; Terminal: `findFirst()`, `findAny()`, `anyMatch()`, `allMatch()`, `noneMatch()`.",
    "boolean hasAdmin = users.stream().anyMatch(User::isAdmin); // stops as soon as first admin is found",
    "Checking for existence or optimizing searches in large datasets.",
    "Iterating entire collections when checking for simple element existence.",
    "Short-circuiting operations abort stream traversal early as soon as the outcome can be definitively determined."
  ],
  [
    "What does `Collectors.groupingBy()` do?",
    "A terminal collector that groups stream elements according to a classification function, returning a `Map<K, List<T>>` or `Map<K, DownstreamResult>`.",
    "Supports multi-level grouping and downstream aggregations.",
    "Map<Department, List<Employee>> byDept = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDepartment));",
    "Categorizing sales by region, transactions by currency, or logs by severity.",
    "Manually iterating a collection with an imperative `for` loop and updating a map.",
    "`Collectors.groupingBy` partitions stream items into a Map grouped by a classifier function."
  ],
  [
    "What is the difference between `Collectors.groupingBy()` and `Collectors.partitioningBy()`?",
    "`groupingBy()` groups elements by any classifier returning arbitrary keys (`Map<K, List<T>>`); `partitioningBy()` splits elements by a boolean `Predicate` into exactly two keys: `true` and `false` (`Map<Boolean, List<T>>`).",
    "`partitioningBy()` is an optimized binary split.",
    "Map<Boolean, List<Student>> passedVsFailed = students.stream()\n    .collect(Collectors.partitioningBy(s -> s.getGrade() >= 60));",
    "Splitting active vs inactive accounts, or passing vs failing test runs.",
    "Using `groupingBy` with a boolean function when `partitioningBy` is more expressive and efficient.",
    "`partitioningBy` specializes grouping into exactly two boolean partitions (`true` and `false`)."
  ],
  [
    "What is `Stream.reduce()`?",
    "A terminal operation that combines all stream elements into a single accumulated result using an associative accumulation function (and optional identity value).",
    "Forms the foundation of sum, min, max, and count operations.",
    "int sum = numbers.stream().reduce(0, (a, b) -> a + b);\nOptional<Integer> max = numbers.stream().reduce(Integer::max);",
    "Computing totals, running balances, or concatenating complex domain states.",
    "Using mutable accumulators inside `reduce()` instead of `collect()`.",
    "`reduce()` aggregates stream elements into a single value using an associative binary accumulator."
  ],
  [
    "What is the difference between `findFirst()` and `findAny()`?",
    "`findFirst()` returns the very first element in the stream according to encounter order; `findAny()` returns any element non-deterministically, which allows maximal parallelism in parallel streams.",
    "In sequential streams, both usually return the first element.",
    "Optional<String> first = list.parallelStream().filter(s -> s.startsWith(\"A\")).findAny();",
    "High-throughput parallel search where any matching element satisfies the query.",
    "Using `findFirst()` on massive parallel streams when any match would suffice (forces coordination overhead).",
    "`findFirst()` strictly respects encounter order; `findAny()` allows parallel streams to return whichever match finishes first."
  ],
  [
    "What is `peek()` in Java Streams and what is its primary purpose?",
    "An intermediate operation that performs an action (via `Consumer<T>`) on each element as it is consumed from the pipeline, intended strictly for debugging purposes.",
    "It does not alter the stream elements.",
    "list.stream()\n    .filter(s -> s.length() > 3)\n    .peek(s -> System.out.println(\"Filtered: \" + s))\n    .map(String::toUpperCase)\n    .collect(Collectors.toList());",
    "Inspecting elements between intermediate transformation stages in development.",
    "Using `peek()` to modify external business state (side effects should happen in `forEach()`).",
    "`peek()` executes an action on each element primarily for pipeline debugging without modifying the stream."
  ]
]);
  addLearning("stream-api", "Stream API", 'why', [
  [
    "Why are intermediate stream operations lazy?",
    "To optimize performance through loop fusion and short-circuiting: elements are pulled through the pipeline only when demanded by the terminal operation, avoiding multiple intermediate iterations and memory allocations.",
    "Enables infinite streams to exist without memory exhaustion.",
    "Stream.iterate(0, n -> n + 1).filter(n -> n % 2 == 0).limit(5); // processes only 10 elements",
    "Processing huge log files line-by-line without loading the whole file into RAM.",
    "Assuming each intermediate method call creates and populates a new in-memory collection.",
    "Laziness allows the JVM to fuse operations into a single pass and evaluate only the elements needed by the terminal operation."
  ],
  [
    "Why does `Collectors.toMap()` throw `IllegalStateException` on duplicate keys by default?",
    "Because `Collectors.toMap(keyMapper, valueMapper)` uses a throwing merge policy `(u, v) -> { throw new IllegalStateException(String.format(\"Duplicate key %s\", u)); }` to prevent silent data loss when duplicate keys collide.",
    "Forces developers to explicitly define conflict resolution rules.",
    "// Safe duplicate handling:\nCollectors.toMap(User::getRole, User::getName, (existing, replacement) -> existing);",
    "Building lookups where duplicate entities must be resolved or deduplicated.",
    "Assuming `toMap()` silently overwrites existing keys like `Map.put()` does.",
    "Default toMap throws on collisions to protect against silent data loss; use a 3-argument merge function to resolve duplicates."
  ],
  [
    "Why can a Stream not be reused after a terminal operation executes?",
    "Because a stream does not store data; it is an ephemeral cursor over an underlying data source. Traversing it consumes the data iteration state, and resetting it would require caching all elements, violating memory guarantees.",
    "Enforces lightweight streaming guarantees.",
    "Supplier<Stream<String>> streamSupplier = () -> list.stream(); // pattern to recreate streams",
    "Writing reusable functional query patterns.",
    "Storing a Stream in an instance field and calling operations on it repeatedly.",
    "Streams are ephemeral traversal pipelines with no internal storage; once consumed, they cannot be rewound."
  ],
  [
    "Why is `parallelStream()` not always faster than a sequential `stream()`?",
    "Parallel streams incur significant overhead from splitting datasets into spliterators, distributing tasks to ForkJoinPool threads, context switching, and merging partial results; for small datasets or I/O operations, this overhead dwarfs sequential execution.",
    "Rule of thumb: N * Q should be > 10,000 (where N = element count, Q = work per element).",
    "list.parallelStream().map(this::heavyCpuCalculation).collect(Collectors.toList());",
    "Heavy mathematical matrix transformations on multi-core servers.",
    "Using `parallelStream()` for simple 20-element list iterations or blocking database calls.",
    "Parallel streams incur thread dispatch and splitting overhead; small datasets or blocking I/O run slower than sequential loops."
  ],
  [
    "Why does `LinkedList` perform poorly with `parallelStream()` compared to `ArrayList`?",
    "`ArrayList` is backed by a contiguous array, allowing `Spliterator` to split work into equal sub-ranges in O(1) time (`range / 2`). `LinkedList` requires O(n) pointer traversal to find the midpoint, destroying parallel decomposition efficiency.",
    "`ArrayList` provides optimal `Spliterator.SUBSIZED` splitting.",
    "new ArrayList<>(data).parallelStream()... // Excellent parallel splitting",
    "High-performance parallel data processing architectures.",
    "Using `LinkedList` as a data source for multi-threaded parallel stream computation.",
    "ArrayList splits evenly in O(1) time by index, whereas LinkedList requires O(n) node traversal to split, negating parallel gains."
  ],
  [
    "Why is `reduce()` with an identity value preferred over parameterless `reduce()`?",
    "Because `reduce(identity, accumulator)` guarantees a non-null return value of type `T` even if the stream is empty, whereas parameterless `reduce(accumulator)` must return `Optional<T>` to account for empty streams.",
    "Eliminates empty-check boilerplate when an identity element exists.",
    "int sum = numbers.stream().reduce(0, Integer::sum); // returns int directly",
    "Summing numbers where 0 is the natural mathematical identity.",
    "Using 0 as identity for multiplication (which would always result in 0; 1 is the multiplicative identity).",
    "With an identity value, the result is guaranteed and typed directly as T; without identity, Optional<T> is returned."
  ],
  [
    "Why should you use `mapToInt()` instead of `map()` when working with numerical streams?",
    "Because `mapToInt(ToIntFunction)` returns an `IntStream` which provides specialized primitive methods (`sum()`, `average()`, `summaryStatistics()`) and completely eliminates autoboxing overhead.",
    "Avoids thousands of `java.lang.Integer` allocations.",
    "int totalAge = users.stream().mapToInt(User::getAge).sum();",
    "Calculating aggregate metrics, averages, and statistical totals.",
    "Writing `users.stream().map(User::getAge).reduce(0, Integer::sum);` (boxes every int).",
    "`mapToInt()` yields an IntStream with native mathematical aggregates and zero boxing overhead."
  ],
  [
    "Why is `Stream.concat()` preferred over flattening multiple collections?",
    "`Stream.concat(s1, s2)` creates a lazily evaluated concatenated stream without combining the underlying collections into memory first.",
    "Preserves memory when streaming two large sources together.",
    "Stream<String> combined = Stream.concat(streamA, streamB);",
    "Combining active and archived records for unified search queries.",
    "Allocating a new `ArrayList` and calling `addAll()` just to iterate both lists.",
    "`Stream.concat()` lazily merges two streams without allocating an intermediate collection."
  ],
  [
    "Why does `Stream.sorted()` require buffering all elements into memory?",
    "Because sorting is a stateful intermediate operation: the minimum or maximum element could be the very last element in the stream, so no element can be emitted until the entire stream is consumed and sorted.",
    "Breaks streaming pipeline pipelining and cannot be used on infinite streams.",
    "list.stream().sorted().limit(5); // must consume entire list before emitting 5 items",
    "Ranking and sorting query results in memory.",
    "Calling `sorted()` on an infinite stream (causes OutOfMemoryError or infinite hang).",
    "Sorting is stateful; the full dataset must be observed before the first sorted element can be emitted."
  ],
  [
    "Why should stream operations avoid modifying external mutable state inside lambdas?",
    "Mutating external variables inside stream lambdas creates race conditions in parallel streams, breaks functional idempotency, and violates stream API contracts.",
    "Streams should be purely functional pipelines without side effects.",
    "// BAD:\nList<String> results = new ArrayList<>();\nstream.forEach(results::add); // Not thread-safe in parallel!\n// GOOD:\nList<String> results = stream.collect(Collectors.toList());",
    "Thread-safe concurrent data transformations.",
    "Populating an external ArrayList using `forEach()`.",
    "Side-effects violate functional design and cause severe concurrency bugs in parallel streams; always use collect()."
  ]
]);
  addLearning("stream-api", "Stream API", 'how', [
  [
    "How do you convert a `List<Order>` with nested `List<Item>` into a flat `List<Item>`?",
    "Call `orders.stream().flatMap(order -> order.getItems().stream()).collect(Collectors.toList())`.",
    "Flattens child collections into a single stream.",
    "List<Item> allItems = orders.stream()\n    .flatMap(order -> order.getItems().stream())\n    .collect(Collectors.toList());",
    "E-commerce order fulfillment and line-item extraction.",
    "Using `map()` which produces `List<List<Item>>`.",
    "Use `.flatMap(order -> order.getItems().stream())` to flatten child collections."
  ],
  [
    "How do you group a list of transactions by currency and calculate the total amount per currency?",
    "Use `Collectors.groupingBy(Transaction::getCurrency, Collectors.summingDouble(Transaction::getAmount))`.",
    "Downstream collector performs numeric summation during grouping.",
    "Map<Currency, Double> totalByCurrency = transactions.stream()\n    .collect(Collectors.groupingBy(\n        Transaction::getCurrency,\n        Collectors.summingDouble(Transaction::getAmount)\n    ));",
    "Financial balance sheets and sales aggregation dashboards.",
    "Iterating the grouped map in a second pass to calculate sums.",
    "Chain `Collectors.groupingBy(classifier, Collectors.summingDouble(mapper))`."
  ],
  [
    "How do you resolve key collisions when using `Collectors.toMap()`?",
    "Pass a third merge function argument: `(existingValue, newValue) -> existingValue` or `newValue`.",
    "Tells the collector which value to preserve upon collision.",
    "Map<String, Employee> emailMap = employees.stream()\n    .collect(Collectors.toMap(\n        Employee::getEmail,\n        Function.identity(),\n        (existing, replacement) -> existing // Keep first on collision\n    ));",
    "Deduplicating incoming CSV rows or customer record streams.",
    "Omitting the merge function and encountering runtime Duplicate Key exceptions.",
    "Provide a BiFunction merge resolver as the third argument to `Collectors.toMap()`."
  ],
  [
    "How do you find the first non-null element matching a condition in a Stream?",
    "Use `.filter(Objects::nonNull).filter(predicate).findFirst()` which returns an `Optional<T>`.",
    "Short-circuits immediately upon encountering the first match.",
    "Optional<User> admin = users.stream()\n    .filter(Objects::nonNull)\n    .filter(User::isAdmin)\n    .findFirst();",
    "User authentication and priority service discovery.",
    "Calling `.collect(Collectors.toList()).get(0)` which processes the whole stream.",
    "Chain `.filter(predicate).findFirst()` to short-circuit upon the first valid element."
  ],
  [
    "How do you generate a comma-separated String from a stream of strings with prefix and suffix?",
    "Use `stream.collect(Collectors.joining(\", \", \"[\", \"]\"))`.",
    "Efficient string building without trailing comma cleanups.",
    "List<String> tags = Arrays.asList(\"java\", \"spring\", \"docker\");\nString formatted = tags.stream().collect(Collectors.joining(\", \", \"Tags: [\", \"]\"));\n// \"Tags: [java, spring, docker]\"",
    "Formatting SQL IN clauses, CSV exports, or log summaries.",
    "Using StringBuilder with manual comma checks inside a loop.",
    "Use `Collectors.joining(delimiter, prefix, suffix)`."
  ],
  [
    "How do you partition a collection into two lists based on a boolean condition?",
    "Use `stream.collect(Collectors.partitioningBy(predicate))`.",
    "Returns a `Map<Boolean, List<T>>` containing both true and false partitions.",
    "Map<Boolean, List<Order>> partitioned = orders.stream()\n    .collect(Collectors.partitioningBy(Order::isPaid));\nList<Order> paidOrders = partitioned.get(true);\nList<Order> unpaidOrders = partitioned.get(false);",
    "Splitting eligible vs ineligible accounts or success vs error responses.",
    "Filtering the stream twice with opposite conditions (wastes CPU).",
    "Use `Collectors.partitioningBy(predicate)` for an efficient single-pass binary split."
  ],
  [
    "How do you compute summary statistics (count, sum, min, average, max) on a numeric stream?",
    "Call `.mapToInt()` and then `.summaryStatistics()` on the resulting `IntStream`.",
    "Produces an `IntSummaryStatistics` object containing all five metrics in a single pass.",
    "IntSummaryStatistics stats = scores.stream()\n    .mapToInt(Integer::intValue)\n    .summaryStatistics();\nSystem.out.printf(\"Avg: %.2f, Max: %d%n\", stats.getAverage(), stats.getMax());",
    "Analytics dashboards, grading systems, and performance telemetry.",
    "Running separate streams to calculate sum, min, and max independently.",
    "Invoke `.mapToInt().summaryStatistics()` to collect all numeric metrics in one pass."
  ],
  [
    "How do you process elements in batches or pagination using `skip()` and `limit()`?",
    "Chain `.skip(pageIndex * pageSize).limit(pageSize)` onto the stream.",
    "Enables in-memory pagination over collections.",
    "int page = 2, size = 10;\nList<Item> pageItems = items.stream()\n    .skip((long) page * size)\n    .limit(size)\n    .collect(Collectors.toList());",
    "Paginated REST API responses for in-memory collections.",
    "Using subList which can throw IndexOutOfBoundsException if bounds exceed size.",
    "Use `.skip(offset).limit(limit)` for safe in-memory pagination."
  ],
  [
    "How do you collect stream elements into an unmodifiable List in Java 10+ / Java 8?",
    "In Java 10+, call `stream.toList()` or `Collectors.toUnmodifiableList()`; in Java 8, wrap with `Collections.unmodifiableList(stream.collect(Collectors.toList()))`.",
    "Guarantees caller cannot mutate returned collection.",
    "List<String> immutable = names.stream()\n    .collect(Collectors.collectingAndThen(Collectors.toList(), Collections::unmodifiableList));",
    "Defensive copying in public domain API methods.",
    "Assuming `Collectors.toList()` returns an unmodifiable list (it returns a standard mutable ArrayList).",
    "Use `Collectors.toUnmodifiableList()` or `Collectors.collectingAndThen(toList, unmodifiableList)`."
  ],
  [
    "How do you recreate a stream safely to perform multiple operations on the same data source?",
    "Store a `Supplier<Stream<T>>` factory lambda and call `supplier.get()` whenever a new stream is needed.",
    "Each `.get()` call produces a brand new unconsumed stream instance.",
    "Supplier<Stream<String>> supplier = () -> list.stream();\nlong count = supplier.get().filter(s -> s.startsWith(\"A\")).count();\nOptional<String> first = supplier.get().findFirst();",
    "Reusable query templates and multi-stage testing assertions.",
    "Passing a single Stream instance into multiple terminal consumer methods.",
    "Wrap stream creation in a `Supplier<Stream<T>>` and invoke `.get()` for each traversal."
  ]
]);
  addQuizzes("stream-api", "Stream API", [
  [
    "output",
    "What is printed by this stream laziness demonstration?",
    "List<String> list = Arrays.asList(\"A\", \"B\", \"C\");\nStream<String> s = list.stream().filter(x -> {\n    System.out.print(x);\n    return true;\n});\nSystem.out.print(\"End\");",
    [
      "End",
      "ABCEnd",
      "EndABC",
      "Compilation error"
    ],
    0,
    "Intermediate operations are lazy! Because no terminal operation was called on stream s, the filter lambda is never executed. Only 'End' is printed."
  ],
  [
    "output",
    "What happens when a terminal operation is called twice on the same stream?",
    "Stream<String> s = Arrays.asList(\"a\", \"b\").stream();\ns.forEach(System.out::print);\ns.forEach(System.out::print);",
    [
      "Prints ab then throws IllegalStateException",
      "Prints abab",
      "Prints ab then null",
      "Compilation error"
    ],
    0,
    "Streams can only be consumed once. The first forEach prints 'ab'; the second call throws IllegalStateException: stream has already been operated upon or closed."
  ],
  [
    "output",
    "What is the output of this flatMap code?",
    "List<List<Integer>> nums = Arrays.asList(Arrays.asList(1, 2), Arrays.asList(3, 4));\nlong count = nums.stream().flatMap(List::stream).count();\nSystem.out.println(count);",
    [
      "4",
      "2",
      "8",
      "Compilation error"
    ],
    0,
    "flatMap flattens the two sub-lists of size 2 into a single continuous stream of 4 integers. count() evaluates to 4."
  ],
  [
    "output",
    "What happens when duplicate keys are collected with Collectors.toMap() without a merge function?",
    "List<String> words = Arrays.asList(\"apple\", \"apricot\", \"banana\");\n// words.stream().collect(Collectors.toMap(s -> s.charAt(0), s -> s));",
    [
      "Throws IllegalStateException: Duplicate key",
      "Overwrites 'apple' with 'apricot'",
      "Silently ignores 'apricot'",
      "Compilation error"
    ],
    0,
    "Both 'apple' and 'apricot' produce the key 'a'. Without a merge function, Collectors.toMap throws IllegalStateException upon key collision."
  ],
  [
    "output",
    "What is the output of this limit and peek combination?",
    "Stream.of(1, 2, 3, 4, 5)\n    .filter(n -> n % 2 != 0)\n    .peek(System.out::print)\n    .limit(2)\n    .count();",
    [
      "13",
      "12345",
      "135",
      "1"
    ],
    0,
    "The filter allows 1 and 3. After finding 2 matching elements, limit(2) short-circuits. peek prints 1 and 3, outputting '13'."
  ],
  [
    "what",
    "Which operation is an intermediate stream operation?",
    null,
    [
      "filter()",
      "count()",
      "collect()",
      "findFirst()"
    ],
    0,
    "filter() is an intermediate operation that returns a Stream<T> lazily."
  ],
  [
    "what",
    "Which operation triggers execution of a stream pipeline?",
    null,
    [
      "Terminal operation",
      "Intermediate operation",
      "Creation operation",
      "Short-circuit operation"
    ],
    0,
    "Terminal operations initiate execution and produce results."
  ],
  [
    "what",
    "Which method flattens a Stream<List<T>> into a Stream<T>?",
    null,
    [
      "flatMap()",
      "map()",
      "flatten()",
      "reduce()"
    ],
    0,
    "flatMap() flattens nested streams or collections into a single stream."
  ],
  [
    "what",
    "Which collector partitions stream items into a Map with Boolean keys?",
    null,
    [
      "Collectors.partitioningBy()",
      "Collectors.groupingBy()",
      "Collectors.toMap()",
      "Collectors.binarySplit()"
    ],
    0,
    "Collectors.partitioningBy() partitions elements based on a Predicate into true/false keys."
  ],
  [
    "what",
    "Which exception is thrown when attempting to operate on an already-closed stream?",
    null,
    [
      "IllegalStateException",
      "ConcurrentModificationException",
      "NoSuchElementException",
      "UnsupportedOperationException"
    ],
    0,
    "Reusing a consumed stream throws IllegalStateException."
  ],
  [
    "why",
    "Why are stream intermediate operations evaluated lazily?",
    null,
    [
      "To optimize performance by fusing operations and processing only elements required by the terminal operation",
      "Because Java 8 runs on slower CPU architectures",
      "To prevent multithreading",
      "To enforce immutability of primitive types"
    ],
    0,
    "Laziness permits loop fusion and avoids computing elements that short-circuiting operations can skip."
  ],
  [
    "why",
    "Why should you pass a merge function to Collectors.toMap()?",
    null,
    [
      "To prevent IllegalStateException from being thrown when duplicate keys collide",
      "To make the map thread-safe",
      "To enable natural ordering",
      "To sort the map by value"
    ],
    0,
    "A merge function defines collision resolution to prevent duplicate key exceptions."
  ],
  [
    "why",
    "Why does parallelStream() sometimes run slower than sequential stream() for small datasets?",
    null,
    [
      "The overhead of task splitting, thread scheduling, and merging results exceeds the computation time",
      "Parallel streams use only 1 thread on small lists",
      "Parallel streams disable JIT compilation",
      "Small lists cannot be split"
    ],
    0,
    "Splitting, thread coordination, and recombination overhead outweigh the execution cost of small datasets."
  ],
  [
    "why",
    "Why does ArrayList split better than LinkedList in parallel streams?",
    null,
    [
      "ArrayList spliterators split by index in O(1) time while LinkedList requires O(n) node traversal",
      "LinkedList does not implement Collection",
      "ArrayList elements are synchronized",
      "LinkedList forbids streams"
    ],
    0,
    "ArrayList can be bisected instantly by index; LinkedList requires sequential node stepping."
  ],
  [
    "why",
    "Why should stream pipelines avoid mutating shared external variables?",
    null,
    [
      "It causes race conditions and data corruption when executed in parallel streams",
      "The compiler forbids variable references",
      "It terminates the JVM",
      "It forces garbage collection"
    ],
    0,
    "Mutating external state violates functional purity and causes race conditions in parallel streams."
  ],
  [
    "how",
    "How do you join a stream of strings with a comma delimiter?",
    null,
    [
      "stream.collect(Collectors.joining(\", \"))",
      "stream.join(\", \")",
      "String.join(stream, \", \")",
      "stream.reduce(\", \")"
    ],
    0,
    "Use `Collectors.joining(\", \")` to concatenate strings with delimiters."
  ],
  [
    "how",
    "How do you convert a Stream to a List in Java 8?",
    null,
    [
      "stream.collect(Collectors.toList())",
      "stream.toList()",
      "List.from(stream)",
      "stream.asList()"
    ],
    0,
    "In Java 8, use `stream.collect(Collectors.toList())`."
  ],
  [
    "how",
    "How do you obtain the maximum value from a stream of integers?",
    null,
    [
      "stream.reduce(Integer::max) or stream.max(Integer::compare)",
      "stream.getHighest()",
      "stream.top()",
      "stream.sort().first()"
    ],
    0,
    "Call `stream.max(Integer::compare)` or `stream.reduce(Integer::max)`."
  ],
  [
    "how",
    "How do you calculate summary statistics for a collection of double values?",
    null,
    [
      "stream.mapToDouble(Double::doubleValue).summaryStatistics()",
      "stream.getSummary()",
      "stream.stats()",
      "DoubleStatistics.of(stream)"
    ],
    0,
    "Convert to DoubleStream via `mapToDouble()` and invoke `.summaryStatistics()`."
  ],
  [
    "how",
    "How do you count the number of elements matching a predicate in a stream?",
    null,
    [
      "stream.filter(predicate).count()",
      "stream.count(predicate)",
      "stream.matchCount(predicate)",
      "stream.collect(Collectors.count(predicate))"
    ],
    0,
    "Filter by the predicate and call the terminal `.count()` method."
  ]
]);

  // ==========================================
  // TOPIC: optional (Optional)
  // ==========================================
  addTheory("optional", {
  "introduction": "java.util.Optional<T> is a single-value container introduced in Java 8 that either contains a non-null value or is empty. It was designed specifically as a method return type to explicitly convey the possibility of 'no result' to API consumers, eliminating ambiguous null return values and reducing NullPointerExceptions.",
  "sections": [
    {
      "title": "1. Creation, Inspection & Safe Extraction",
      "summary": "Factory methods and functional accessors that replace null checks.",
      "points": [
        "Creation Factories:",
        "  - `Optional.of(val)`: Returns an Optional containing `val`. Throws `NullPointerException` immediately if `val` is null.",
        "  - `Optional.ofNullable(val)`: Returns an Optional containing `val` if non-null, or `Optional.empty()` if null.",
        "  - `Optional.empty()`: Returns a cached singleton empty Optional.",
        "Safe Extraction:",
        "  - `orElse(fallback)`: Returns value if present, else returns fallback (eager evaluation).",
        "  - `orElseGet(Supplier)`: Returns value if present, else invokes supplier lazily (lazy evaluation).",
        "  - `orElseThrow()`: Returns value if present, else throws `NoSuchElementException` (or custom exception via `orElseThrow(Supplier)`)."
      ],
      "nuances": [
        "Calling `opt.get()` without checking `opt.isPresent()` is a severe anti-pattern that defeats the purpose of Optional by substituting `NoSuchElementException` for `NullPointerException`."
      ],
      "code": "Optional<User> opt = Optional.ofNullable(userRepository.findById(id));\nUser user = opt.orElseGet(() -> createDefaultUser()); // Lazy evaluation\nUser required = opt.orElseThrow(() -> new UserNotFoundException(id));"
    },
    {
      "title": "2. Functional Transformations: map, flatMap, and filter",
      "summary": "Processing optional values fluently without conditional branching.",
      "points": [
        "`filter(Predicate<T>)`: If value is present and matches predicate, returns same Optional; otherwise returns `Optional.empty()`.",
        "`map(Function<T, U>)`: If value is present, applies function to value. If mapping function returns null, returns `Optional.empty()`. Returns `Optional<U>`.",
        "`flatMap(Function<T, Optional<U>>)`: Monadic bind. If the mapping function itself returns an `Optional<U>`, `flatMap` flattens it to `Optional<U>` (preventing `Optional<Optional<U>>`).",
        "`ifPresent(Consumer<T>)`: Executes consumer action only if value is present.",
        "`ifPresentOrElse(Consumer, Runnable)` (Java 9): Executes consumer if present, else executes fallback runnable action."
      ],
      "nuances": [
        "Safe deep navigation: Chaining `map` and `flatMap` cleanly navigates deep object graphs (e.g. `order.getAddress().getCity()`) without a single nested `if (x != null)` check."
      ],
      "code": "String city = Optional.ofNullable(order)\n    .map(Order::getCustomer)\n    .flatMap(Customer::getAddress) // getAddress returns Optional<Address>\n    .map(Address::getCity)\n    .orElse(\"Unknown\");"
    },
    {
      "title": "3. Optional Anti-Patterns & Best Practices",
      "summary": "Rules for using Optional correctly as intended by the Java language architects.",
      "points": [
        "Anti-Pattern 1: Optional as Method Parameters. Never accept `Optional<T>` as a method parameter; it forces callers to wrap arguments in `Optional.ofNullable()` and complicates validation.",
        "Anti-Pattern 2: Optional as Class Fields. `Optional` is NOT `Serializable`! Using Optional as entity fields breaks JPA/Hibernate, JSON serializers (Jackson), and Java serialization.",
        "Anti-Pattern 3: Wrapping Collections in Optional. Never return `Optional<List<T>>` or `Optional<Map<K, V>>`. Return an empty collection (`Collections.emptyList()`) instead.",
        "Anti-Pattern 4: Using Optional for Simple Local Variables. Using Optional where a plain `if (x != null)` suffices adds unnecessary heap allocation overhead.",
        "Primary Purpose: Optional is designed strictly as a METHOD RETURN TYPE for library/service APIs to indicate that a return value may legitimately be absent."
      ],
      "nuances": [
        "Brian Goetz (Java Language Architect): 'Optional is intended to provide a limited mechanism for library method return types where there needed to be a clear way to represent \"no result\".'"
      ],
      "code": "// BAD:\npublic void updateProfile(Optional<String> nickname) {} // Anti-pattern!\nprivate Optional<String> middleName; // Anti-pattern! Not Serializable!\n\n// GOOD:\npublic Optional<User> findUserById(long id) { ... }\npublic List<Order> findOrders() { return Collections.emptyList(); } // Never Optional<List>"
    }
  ],
  "takeaways": [
    "Optional is intended strictly as a method return type to signal the potential absence of a value.",
    "Never call get() without isPresent(); prefer orElse, orElseGet, or orElseThrow.",
    "Use orElseGet() for expensive fallback operations to ensure lazy evaluation.",
    "Never use Optional for method parameters, class fields, or to wrap collections."
  ]
});
  addLearning("optional", "Optional", 'what', [
  [
    "What is `Optional<T>` in Java 8?",
    "A container object in `java.util` that may or may not contain a non-null value of type `T`, used primarily as a method return type to represent absence of result without using null.",
    "It provides fluent functional methods to handle present and missing values.",
    "Optional<String> name = Optional.ofNullable(getName());\nSystem.out.println(name.orElse(\"Anonymous\"));",
    "Repository query methods (`findById`), service lookup returns, and cache lookups.",
    "Using `Optional` everywhere as a replacement for all null references throughout code.",
    "`Optional<T>` is a value-based container indicating whether a non-null value is present or absent."
  ],
  [
    "What is the difference between `Optional.of()` and `Optional.ofNullable()`?",
    "`Optional.of(value)` throws `NullPointerException` immediately if `value` is null; `Optional.ofNullable(value)` safely returns `Optional.empty()` if `value` is null.",
    "Use `of()` when a null value would represent a programming bug.",
    "Optional<String> s1 = Optional.of(\"valid\"); // throws NPE if null\nOptional<String> s2 = Optional.ofNullable(maybeNull); // returns empty if null",
    "Wrapping verified constants vs wrapping uncertain database query results.",
    "Using `Optional.of()` on unvalidated external inputs, causing unexpected NPEs.",
    "`Optional.of()` rejects null values with NullPointerException; `Optional.ofNullable()` converts null to Optional.empty()."
  ],
  [
    "What is `Optional.empty()`?",
    "A method that returns a cached, singleton empty `Optional` instance containing no value.",
    "Zero memory allocation when representing absent values.",
    "public Optional<User> findByEmail(String email) {\n    if (email == null) return Optional.empty();\n    // ...\n}",
    "Returning missing results from search services.",
    "Returning `null` from a method whose return type is `Optional<T>`.",
    "`Optional.empty()` returns a shared singleton instance representing an empty Optional container."
  ],
  [
    "What is the difference between `orElse()` and `orElseGet()`?",
    "`orElse(fallback)` evaluates its argument eagerly on every call; `orElseGet(Supplier)` evaluates the supplier lazily ONLY when the Optional is empty.",
    "`orElseGet` avoids costly computations when a value is present.",
    "String name = opt.orElseGet(() -> fetchDefaultNameFromDb());",
    "Supplying fallbacks that involve database queries, network calls, or object allocations.",
    "Using `orElse(expensiveCall())` where the expensive method executes even when value is present.",
    "`orElse` evaluates eagerly; `orElseGet` evaluates lazily via a Supplier only when the Optional is empty."
  ],
  [
    "What does `Optional.orElseThrow()` do?",
    "Returns the contained value if present; otherwise throws `NoSuchElementException` (in Java 10+) or a custom exception supplied via `orElseThrow(Supplier)`.",
    "Standard pattern for unwrapping mandatory entities in REST controllers.",
    "User user = userRepository.findById(id)\n    .orElseThrow(() -> new ResourceNotFoundException(\"User not found: \" + id));",
    "Validating required entities in Spring Boot controllers before processing requests.",
    "Catching NoSuchElementException manually instead of letting domain exceptions propagate.",
    "`orElseThrow()` extracts the value or throws an exception (default NoSuchElementException) if absent."
  ],
  [
    "What is the difference between `map()` and `flatMap()` in Optional?",
    "`map(Function<T, U>)` transforms value `T` to `U` and wraps the result in `Optional<U>`; `flatMap(Function<T, Optional<U>>)` flattens the result if the mapper function itself returns an `Optional<U>`.",
    "Prevents nested `Optional<Optional<U>>` containers.",
    "Optional<String> city = optUser\n    .flatMap(User::getAddress) // getAddress() returns Optional<Address>\n    .map(Address::getCity);",
    "Chaining getters that return Optionals in domain models.",
    "Using `map()` on a getter that returns an Optional, resulting in nested Optionals.",
    "`map()` wraps the mapped result in an Optional; `flatMap()` expects the mapper to return an Optional and flattens it."
  ],
  [
    "What does `Optional.ifPresent()` do?",
    "Executes a specified `Consumer<T>` action if a value is present; does nothing if the Optional is empty.",
    "Provides clean side-effect execution without manual `if (opt.isPresent())` blocks.",
    "optUser.ifPresent(u -> notificationService.notify(u));",
    "Sending notifications, triggering telemetry events, or updating caches when data exists.",
    "Using `ifPresent` with an empty block or trying to return values from it.",
    "`ifPresent(Consumer)` executes the provided callback only if the container holds a non-null value."
  ],
  [
    "What does `Optional.filter()` do?",
    "Evaluates the contained value against a `Predicate`; returns the same Optional if the predicate passes, or `Optional.empty()` if it fails or if the Optional was already empty.",
    "Inline conditional filtering without nested if-statements.",
    "Optional<User> adult = optUser.filter(u -> u.getAge() >= 18);",
    "Enforcing business constraints on retrieved objects before further processing.",
    "Calling `filter()` and expecting it to throw an exception if the condition fails.",
    "`filter(Predicate)` retains the Optional if the value matches the predicate, otherwise returns Optional.empty()."
  ],
  [
    "What is `ifPresentOrElse()` introduced in Java 9?",
    "A method taking two arguments: a `Consumer<T>` executed if present, and a `Runnable` executed if empty.",
    "Provides an idiomatic functional if-else construct for Optionals.",
    "optUser.ifPresentOrElse(\n    user -> renderProfile(user),\n    () -> renderGuestView()\n);",
    "Rendering UI components or handling fallback logging.",
    "Writing imperative `if (opt.isPresent()) ... else ...` blocks in Java 9+.",
    "`ifPresentOrElse(action, emptyAction)` executes the action if present, or the fallback runnable if empty."
  ],
  [
    "What does `Optional.stream()` introduced in Java 9 do?",
    "Converts the Optional into a `Stream<T>` containing either one element (if present) or zero elements (if empty).",
    "Enables seamless flatMapping over streams of Optionals.",
    "List<User> activeUsers = userIds.stream()\n    .map(repo::findById) // Stream<Optional<User>>\n    .flatMap(Optional::stream) // Stream<User> (empty Optionals filtered out!)\n    .collect(Collectors.toList());",
    "Filtering and unwrapping collections of Optionals in stream pipelines.",
    "Writing manual `.filter(Optional::isPresent).map(Optional::get)` chains.",
    "`Optional.stream()` converts an Optional into a Stream of 0 or 1 elements, ideal for stream flattening."
  ]
]);
  addLearning("optional", "Optional", 'why', [
  [
    "Why was Optional designed strictly as a method return type?",
    "To provide an explicit, type-level indicator to callers that a method may legitimately yield no result, compelling them to consider the absent case without relying on error-prone null checks.",
    "Brian Goetz confirmed it was never intended as a general-purpose replacement for references.",
    "public Optional<Customer> findByTaxId(String taxId);",
    "Designing clean, self-documenting public library APIs.",
    "Using Optional as field types in domain entities.",
    "Optional was designed as an explicit API return type so callers actively handle absent results."
  ],
  [
    "Why is using `Optional` as a class field or entity attribute an anti-pattern?",
    "Because `Optional` does not implement `java.io.Serializable`, meaning any class declaring an `Optional` field cannot be serialized by Java serialization, RMI, distributed caches, or Hibernate/JPA frameworks.",
    "Increases object header overhead (16-24 bytes extra per field) on the heap.",
    "// BAD:\nclass Person { private Optional<String> middleName; }",
    "Designing domain entities and DTOs.",
    "Using Optional fields in Hibernate entities and encountering serialization failures.",
    "Optional is not Serializable and adds heap overhead; use nullable fields with Optional getters instead."
  ],
  [
    "Why is passing `Optional` as a method parameter an anti-pattern?",
    "It complicates method signatures, forces callers to wrap values using `Optional.ofNullable()`, and requires the method to check both if the parameter is null AND if the Optional is empty.",
    "Violates clean API design.",
    "// BAD:\npublic void search(Optional<String> query) {}\n// GOOD:\npublic void search(String query) { if (query != null) ... }",
    "Designing service method signatures.",
    "Forcing API callers to write `service.search(Optional.of(\"term\"))`.",
    "It burdens callers with wrapping arguments and forces methods to check for both null parameter references and empty Optionals."
  ],
  [
    "Why should you never wrap collections in an Optional (`Optional<List<T>>`)?",
    "Because collections already possess a standard, natural representation for absence: an empty collection (`Collections.emptyList()`). Wrapping a collection in an Optional introduces double-wrapping and forces callers into redundant unwrap layers.",
    "Clean convention: Always return an empty collection rather than null or Optional.",
    "// BAD: Optional<List<Item>>\n// GOOD:\npublic List<Item> getItems() { return items != null ? items : Collections.emptyList(); }",
    "Repository and service collection query design.",
    "Returning `Optional.of(emptyList)` or returning `null` instead of empty collections.",
    "Collections already represent absence cleanly via empty collections; wrapping in Optional adds redundant layers."
  ],
  [
    "Why is calling `opt.get()` without checking `opt.isPresent()` an anti-pattern?",
    "Because calling `.get()` on an empty Optional throws `NoSuchElementException`, merely replacing a `NullPointerException` with another unchecked runtime crash and destroying the safety benefits of Optional.",
    "Defeats the foundational purpose of Optional.",
    "// BAD:\nUser u = opt.get(); // Throws NoSuchElementException if empty!\n// GOOD:\nUser u = opt.orElseThrow(() -> new EntityNotFoundException());",
    "Production code quality and SonarQube compliance.",
    "Assuming `.get()` is a safe standard unwrap method.",
    "Calling get() blindly on an empty Optional causes NoSuchElementException, completely undermining Optional's purpose."
  ],
  [
    "Why is `orElseGet()` preferred over `orElse()` when creating new objects?",
    "Because `orElse(new HeavyObject())` instantiates `HeavyObject` eagerly on every invocation regardless of whether the Optional contains a value; `orElseGet(HeavyObject::new)` instantiates it only if empty.",
    "Prevents unnecessary heap allocations and constructor side effects.",
    "User u = opt.orElseGet(User::new); // created only when needed",
    "Database entity lookups with fallback creation.",
    "Writing `opt.orElse(new ArrayList<>())` inside a tight loop, creating thousands of throwaway lists.",
    "`orElseGet` uses a Supplier to defer object creation lazily until the fallback is actually required."
  ],
  [
    "Why does `Optional.ofNullable(null)` not throw an exception while `Optional.of(null)` does?",
    "Because `ofNullable()` was designed as a safe bridge from legacy nullable APIs, converting null into `Optional.empty()`, while `of()` asserts that the argument must non-null as a precondition check.",
    "Provides distinct semantics for safe bridging vs strict contracts.",
    "Optional<String> safe = Optional.ofNullable(legacyApi.getNullableValue());",
    "Interfacing with external third-party SDKs that return null.",
    "Using `Optional.of()` on variables that might legitimately be null.",
    "`ofNullable()` safely converts null to empty; `of()` enforces a non-null precondition throwing NullPointerException."
  ],
  [
    "Why does `flatMap()` prevent nested Optionals?",
    "Because if a mapping function returns an `Optional<U>`, standard `map()` wraps that return in another Optional, producing `Optional<Optional<U>>`. `flatMap()` extracts the inner Optional directly.",
    "Matches the monadic bind operation in category theory.",
    "Optional<String> zip = optUser.flatMap(User::getAddress).flatMap(Address::getZipCode);",
    "Navigating domain models where relationships are modeled with Optional-returning getters.",
    "Trying to call methods on an `Optional<Optional<T>>` without unwrapping twice.",
    "`flatMap()` flattens nested Optionals by unwrapping the inner Optional returned by the mapping function."
  ],
  [
    "Why is returning `null` from a method that returns `Optional<T>` considered disastrous?",
    "Because callers explicitly rely on the return type `Optional<T>` to never be null, expecting to safely chain methods like `.isPresent()` or `.orElse()`. Returning `null` directly triggers the exact `NullPointerException` Optional was created to eliminate.",
    "Violates API contracts catastrophically.",
    "// DISASTROUS:\npublic Optional<User> findUser() { return null; } // NEVER do this!\n// CORRECT:\npublic Optional<User> findUser() { return Optional.empty(); }",
    "Enterprise API design standards.",
    "Returning null instead of `Optional.empty()` in fallback branches.",
    "Returning null from an Optional-returning method blindsides callers and causes immediate NullPointerExceptions."
  ],
  [
    "Why did Java 9 introduce `Optional.or()`?",
    "To allow chaining fallback `Optional` suppliers if the primary Optional is empty, returning another `Optional<T>` rather than unwrapping to a raw value.",
    "Enables cascading cache lookup chains.",
    "Optional<Data> result = memoryCache.get(key)\n    .or(() -> redisCache.get(key))\n    .or(() -> database.get(key));",
    "Multi-tiered caching systems (L1 -> L2 -> DB).",
    "Using nested ternary `opt1.isPresent() ? opt1 : opt2` expressions.",
    "`Optional.or()` allows chaining fallback Optional suppliers without eagerly unwrapping the value."
  ]
]);
  addLearning("optional", "Optional", 'how', [
  [
    "How do you safely extract a value from an Optional with a default fallback?",
    "Call `optional.orElse(defaultValue)` or `optional.orElseGet(() -> computeDefault())`.",
    "Extracts the value if present, or returns the default without throwing exceptions.",
    "String role = optRole.orElse(\"GUEST\");",
    "Providing sensible defaults in configuration lookups.",
    "Calling `optional.get()` without checking `optional.isPresent()`.",
    "Use `optional.orElse(fallback)` or `optional.orElseGet(supplier)` to safely unwrap with a fallback."
  ],
  [
    "How do you transform an Optional value safely using `map()`?",
    "Call `optional.map(mappingFunction)`.",
    "If present, applies function and returns `Optional<R>`; if empty, returns `Optional.empty()`.",
    "Optional<String> upper = optName.map(String::toUpperCase);",
    "Transforming DTO properties or converting strings to uppercase.",
    "Writing manual `if (opt.isPresent()) Optional.of(opt.get().toUpperCase())`.",
    "Call `optional.map(mapper)` to transform the value if present, yielding a new Optional."
  ],
  [
    "How do you navigate a deep object graph (e.g. Order -> Customer -> Address -> City) without NPEs?",
    "Chain `.map()` and `.flatMap()` from `Optional.ofNullable(order)`.",
    "Short-circuits to `Optional.empty()` if any intermediate property is null.",
    "String city = Optional.ofNullable(order)\n    .map(Order::getCustomer)\n    .map(Customer::getAddress)\n    .map(Address::getCity)\n    .orElse(\"Default City\");",
    "Parsing deep JSON responses or JPA entity associations.",
    "Writing 4 nested `if (a != null && a.getB() != null ...)` checks.",
    "Chain `.map()` calls from `Optional.ofNullable()` to traverse nested properties safely."
  ],
  [
    "How do you execute an action only when an Optional contains a value?",
    "Call `optional.ifPresent(Consumer<T>)`.",
    "Runs the callback action cleanly without condition boilerplate.",
    "optEmail.ifPresent(email -> emailService.sendWelcome(email));",
    "Dispatching messages, updating telemetry, or logging events.",
    "Using `if (opt.isPresent()) send(opt.get())`.",
    "Call `optional.ifPresent(action)` to execute logic strictly when a value is present."
  ],
  [
    "How do you throw a specific custom business exception when an Optional is empty?",
    "Call `optional.orElseThrow(() -> new CustomNotFoundException(\"Item not found\"))`.",
    "Unwraps the value or throws the custom exception via a Supplier.",
    "Account acc = accountRepo.findById(id)\n    .orElseThrow(() -> new AccountNotFoundException(\"Invalid ID: \" + id));",
    "Spring Boot REST controller error handling with `@ExceptionHandler`.",
    "Catching NoSuchElementException and rethrowing as CustomNotFoundException.",
    "Call `.orElseThrow(CustomException::new)` to throw domain-specific exceptions upon absence."
  ],
  [
    "How do you filter a stream of `Optional<T>` to extract only present values in Java 8 vs Java 9+?",
    "In Java 8, use `.filter(Optional::isPresent).map(Optional::get)`; in Java 9+, use `.flatMap(Optional::stream)`.",
    "Unwraps all present values into a clean stream.",
    "// Java 9+:\nList<User> users = optionalUsers.stream()\n    .flatMap(Optional::stream)\n    .collect(Collectors.toList());",
    "Processing batch repository lookup results.",
    "Leaving empty Optionals in streams causing downstream NPEs.",
    "In Java 9+, use `.flatMap(Optional::stream)`; in Java 8, use `.filter(Optional::isPresent).map(Optional::get)`."
  ],
  [
    "How do you chain multiple Optional fallbacks in Java 9+ using `or()`?",
    "Call `firstOptional.or(() -> secondOptionalSupplier)`.",
    "Returns the first non-empty Optional in the chain.",
    "Optional<Config> config = getLocalConfig()\n    .or(this::getEnvConfig)\n    .or(this::getDefaultConfig);",
    "Multi-layered configuration cascades and fallback strategies.",
    "Writing verbose nested if-else ladders to check multiple fallback sources.",
    "Chain `.or(supplier)` to lazily evaluate fallback Optionals until one is non-empty."
  ],
  [
    "How do you conditionally reject an Optional value using `filter()`?",
    "Call `optional.filter(Predicate<T>)`.",
    "Retains the value if it satisfies the predicate, else returns `Optional.empty()`.",
    "Optional<Employee> seniorDev = optEmployee\n    .filter(e -> e.getYearsExperience() >= 5)\n    .filter(e -> \"Engineering\".equals(e.getDepartment()));",
    "Validating entity eligibility before processing transactions.",
    "Unwrapping the value first and running an imperative if-check.",
    "Use `optional.filter(predicate)` to discard values that fail business validation."
  ],
  [
    "How do you safely wrap an uncertain return value from a legacy library that might be null?",
    "Wrap the call using `Optional.ofNullable(legacyLibrary.fetchSomething())`.",
    "Converts a potentially null reference into a safe Optional container.",
    "Optional<String> result = Optional.ofNullable(legacyMap.get(key));",
    "Integrating modern Java 8+ services with legacy third-party JARs.",
    "Using `Optional.of()` and crashing with NullPointerException on null returns.",
    "Wrap the legacy invocation with `Optional.ofNullable(result)`."
  ],
  [
    "How do you write a model getter that returns an Optional for an optional field?",
    "Declare the private field as a normal nullable type, and return `Optional.ofNullable(field)` in the getter.",
    "Preserves serializability while providing a null-safe caller API.",
    "public class User {\n    private String middleName; // Normal field, Serializable!\n    public Optional<String> getMiddleName() {\n        return Optional.ofNullable(middleName);\n    }\n}",
    "Designing clean, serializable JPA entity models with optional fields.",
    "Declaring `private Optional<String> middleName` as a field (breaks serialization).",
    "Store the field as a plain nullable reference and return `Optional.ofNullable(field)` from the getter."
  ]
]);
  addQuizzes("optional", "Optional", [
  [
    "output",
    "What happens when Optional.of(null) is executed?",
    "String s = null;\nOptional<String> opt = Optional.of(s);\nSystem.out.println(opt.isPresent());",
    [
      "Throws NullPointerException",
      "Prints false",
      "Prints true",
      "Compilation error"
    ],
    0,
    "Optional.of() enforces that the argument is non-null and throws NullPointerException immediately if null."
  ],
  [
    "output",
    "What is the output of this Optional orElse vs orElseGet evaluation?",
    "public class Test {\n    static String fallback() { System.out.print(\"F\"); return \"F\"; }\n    public static void main(String[] args) {\n        Optional<String> opt = Optional.of(\"A\");\n        opt.orElse(fallback());\n        opt.orElseGet(() -> fallback());\n    }\n}",
    [
      "F",
      "FF",
      "Empty",
      "Compilation error"
    ],
    0,
    "orElse() evaluates its argument eagerly, so fallback() runs and prints 'F'. orElseGet() evaluates lazily only if empty; since opt has 'A', the supplier is never called. Total output is 'F'."
  ],
  [
    "output",
    "What is printed by this Optional flatMap chain?",
    "Optional<String> opt = Optional.of(\"hello\")\n    .flatMap(s -> Optional.of(s.toUpperCase()))\n    .filter(s -> s.length() > 3);\nSystem.out.println(opt.orElse(\"default\"));",
    [
      "HELLO",
      "hello",
      "default",
      "null"
    ],
    0,
    "'hello' is converted to 'HELLO' via flatMap, length 5 passes filter (> 3), printing 'HELLO'."
  ],
  [
    "output",
    "What happens when get() is called on an empty Optional?",
    "Optional<String> empty = Optional.empty();\nSystem.out.println(empty.get());",
    [
      "Throws NoSuchElementException",
      "Throws NullPointerException",
      "Prints null",
      "Prints empty"
    ],
    0,
    "Calling get() on an empty Optional throws java.util.NoSuchElementException: No value present."
  ],
  [
    "output",
    "What is the result of converting an empty Optional to a Stream in Java 9+?",
    "Optional<String> opt = Optional.empty();\nlong count = opt.stream().count();\nSystem.out.println(count);",
    [
      "0",
      "1",
      "Throws NullPointerException",
      "Compilation error"
    ],
    0,
    "In Java 9+, Optional.stream() converts an empty Optional into an empty Stream of size 0."
  ],
  [
    "what",
    "What was the primary design purpose of Optional in Java 8?",
    null,
    [
      "To serve as a method return type explicitly representing absence of a result",
      "To replace all null references throughout Java code",
      "To serialize objects to JSON",
      "To enable multi-threading"
    ],
    0,
    "Optional was designed strictly as an API return type to signal that a result may be absent."
  ],
  [
    "what",
    "Which factory method safely handles potentially null values by returning Optional.empty()?",
    null,
    [
      "Optional.ofNullable()",
      "Optional.of()",
      "Optional.empty()",
      "Optional.create()"
    ],
    0,
    "Optional.ofNullable() returns Optional.empty() if the input is null."
  ],
  [
    "what",
    "Which method lazily evaluates a fallback value using a Supplier only if the Optional is empty?",
    null,
    [
      "orElseGet()",
      "orElse()",
      "orElseThrow()",
      "or()"
    ],
    0,
    "orElseGet(Supplier) evaluates lazily only when the Optional is empty."
  ],
  [
    "what",
    "Which method flattens nested Optionals produced by a mapping function?",
    null,
    [
      "flatMap()",
      "map()",
      "filter()",
      "flatten()"
    ],
    0,
    "flatMap() flattens nested Optional<Optional<U>> into Optional<U>."
  ],
  [
    "what",
    "Which method executed in Java 9 handles both present and empty outcomes in one call?",
    null,
    [
      "ifPresentOrElse()",
      "ifPresent()",
      "orElse()",
      "handle()"
    ],
    0,
    "ifPresentOrElse(Consumer, Runnable) handles both branches."
  ],
  [
    "why",
    "Why should you never declare an Optional as an instance field in an entity class?",
    null,
    [
      "Optional is not Serializable and adds unnecessary memory overhead to every instance",
      "Because Java forbids Optional fields",
      "It slows down CPU clock speed",
      "Optional fields cannot be private"
    ],
    0,
    "Optional does not implement Serializable and causes issues with JPA, Hibernate, and serialization."
  ],
  [
    "why",
    "Why is Optional<List<T>> considered an anti-pattern?",
    null,
    [
      "Collections already represent absence cleanly via an empty collection",
      "Lists cannot be placed inside Optionals",
      "Optional<List<T>> throws ClassCastException",
      "It is deprecated in Java 11"
    ],
    0,
    "Returning an empty list represents absence naturally without double-wrapping."
  ],
  [
    "why",
    "Why is orElseGet() preferred over orElse() for database lookups?",
    null,
    [
      "orElse() executes the database call eagerly even if the Optional already contains a value",
      "orElseGet() is cached in memory",
      "orElse() does not support lambda expressions",
      "orElseGet() runs in a separate thread"
    ],
    0,
    "orElse() evaluates its parameter eagerly, causing unnecessary database queries."
  ],
  [
    "why",
    "Why should Optional never be used as a method parameter type?",
    null,
    [
      "It forces callers to wrap values in Optionals and requires checking for both null parameter and empty container",
      "Java compilers reject it",
      "It causes stack overflows",
      "It disables method overloading"
    ],
    0,
    "It burdens callers with wrapping arguments and forces methods to check for both null parameter references and empty containers."
  ],
  [
    "why",
    "Why does returning null from an Optional-returning method violate best practices?",
    null,
    [
      "Callers rely on the method never returning null and will immediately encounter NullPointerExceptions",
      "The JVM terminates",
      "It fails SonarQube build",
      "It converts null to zero"
    ],
    0,
    "Callers invoke Optional methods expecting an object; returning null triggers unexpected NullPointerExceptions."
  ],
  [
    "how",
    "How do you extract a value from an Optional or throw an EntityNotFoundException if empty?",
    null,
    [
      "opt.orElseThrow(() -> new EntityNotFoundException(\"Missing\"))",
      "opt.throwIfEmpty(new EntityNotFoundException(\"Missing\"))",
      "opt.getOrThrow(EntityNotFoundException::new)",
      "opt.expect(EntityNotFoundException::new)"
    ],
    0,
    "Use `opt.orElseThrow(EntityNotFoundException::new)`."
  ],
  [
    "how",
    "How do you execute a logging action only if an Optional has a value?",
    null,
    [
      "opt.ifPresent(val -> log.info(\"Value: \" + val))",
      "opt.forEach(val -> log.info(\"Value: \" + val))",
      "opt.apply(val -> log.info(\"Value: \" + val))",
      "opt.accept(val -> log.info(\"Value: \" + val))"
    ],
    0,
    "Call `opt.ifPresent(Consumer)`."
  ],
  [
    "how",
    "How do you safely extract a city string from order -> customer -> address -> city?",
    null,
    [
      "Optional.ofNullable(order).map(Order::getCustomer).map(Customer::getAddress).map(Address::getCity).orElse(\"Unknown\")",
      "order.getCustomer().getAddress().getCity()",
      "Optional.of(order).get().getCity()",
      "order.getCity()"
    ],
    0,
    "Chain `.map()` calls from `Optional.ofNullable(order)` with an `.orElse()` fallback."
  ],
  [
    "how",
    "How do you convert an Optional<User> to a Stream<User> in Java 9+?",
    null,
    [
      "optUser.stream()",
      "Stream.of(optUser)",
      "optUser.toStream()",
      "StreamSupport.stream(optUser)"
    ],
    0,
    "In Java 9+, simply call `optUser.stream()`."
  ],
  [
    "how",
    "How do you design a model with an optional field that remains Serializable?",
    null,
    [
      "Store a nullable field and return Optional.ofNullable(field) from the getter",
      "Declare the field as transient Optional<String>",
      "Mark the class @OptionalField",
      "Store Optional in a static variable"
    ],
    0,
    "Declare the field as a standard nullable reference and wrap it in `Optional.ofNullable()` in the getter."
  ]
]);

})();
