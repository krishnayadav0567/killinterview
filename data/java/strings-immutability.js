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
  // TOPIC: string-string-pool (String and String Pool)
  // ==========================================
  addTheory("string-string-pool", {
  "introduction": "Strings in Java are immutable, sequence-based value objects stored on the heap. To optimize memory consumption, the JVM maintains a special internal cache called the String Constant Pool (SCP). Understanding string interning, immutability guarantees, and the differences between String, StringBuilder, and StringBuffer is vital for Java interviews.",
  "sections": [
    {
      "title": "1. Why String is Immutable in Java",
      "summary": "String immutability is an intentional foundational design choice in Java.",
      "points": [
        "Security: Strings carry network sockets, file paths, database URLs, and credentials. Mutability would allow attackers to alter paths after security checks (time-of-check to time-of-use flaw).",
        "Thread Safety: Immutable objects are inherently thread-safe and can be shared freely across threads without synchronization.",
        "Caching Hash Code: String caches its 32-bit `hash` field upon first calculation, making Map key lookups and Set membership O(1) without recalculation.",
        "Class Loading: JVM class loaders use String names to locate and verify classes; mutable strings could hijack class loading dynamically."
      ],
      "nuances": [
        "String immutability can be bypassed using aggressive reflection via `setAccessible(true)` on `value` field in Java 8 and earlier, but Java 9+ Modules strictly block this."
      ],
      "code": "String s1 = \"Java\";\ns1.concat(\" 21\"); // Returns a new String; s1 remains \"Java\""
    },
    {
      "title": "2. String Constant Pool (SCP) & Interning",
      "summary": "The JVM deduplicates identical string literals in the String Constant Pool.",
      "points": [
        "The String Constant Pool is located in the Java Heap memory (moved from PermGen in Java 7).",
        "String literals are automatically interned into the pool during class loading.",
        "`new String(\"hello\")` allocates a new object on the heap outside the pool, referencing the pooled literal.",
        "`s.intern()` searches the pool; if an equal string exists, its pool reference is returned; otherwise, `s` is added to the pool."
      ],
      "nuances": [
        "`\"a\" + \"b\"` is optimized at compile time to `\"ab\"` (constant folding), so it refers to the pooled literal."
      ],
      "code": "String s1 = \"hello\";\nString s2 = new String(\"hello\");\nSystem.out.println(s1 == s2); // false (different heap addresses)\nSystem.out.println(s1 == s2.intern()); // true (both point to SCP)"
    },
    {
      "title": "3. String vs StringBuilder vs StringBuffer",
      "summary": "Choose the right buffer based on mutability, thread safety, and execution throughput.",
      "points": [
        "String: Immutable, creates new objects on modification, best for stable text and map keys.",
        "StringBuilder: Mutable, not synchronized, fastest for single-threaded string concatenation in loops.",
        "StringBuffer: Mutable, synchronized on every method, thread-safe but introduces unnecessary lock contention.",
        "Java 9 Compact Strings: Replaced `char[]` (2 bytes/char) with `byte[]` + `coder` flag (LATIN1 uses 1 byte/char), cutting memory in half."
      ],
      "nuances": [
        "The compiler optimizes `+` concatenation in simple statements using invokedynamic (Java 9+ StringConcatFactory) or StringBuilder, but explicit StringBuilder is still mandatory inside loops."
      ],
      "code": "StringBuilder sb = new StringBuilder();\nfor (int i = 0; i < 1000; i++) sb.append(i);\nString result = sb.toString();"
    }
  ],
  "takeaways": [
    "String is immutable for security, thread safety, hashcode caching, and string pooling.",
    "The String Constant Pool resides in the main Java heap; `intern()` explicitly retrieves or registers pooled references.",
    "Always use StringBuilder (not +) in loops, and prefer String for immutable domain attributes and Map keys."
  ]
});
  addLearning("string-string-pool", "String and String Pool", 'what', [
  [
    "What is the String Constant Pool (SCP) in Java?",
    "The String Constant Pool is a dedicated memory cache in the Java Heap where the JVM stores unique string literal instances.",
    "It avoids duplicate String objects by sharing single canonical instances for identical literals across the application.",
    "String a = \"text\"; String b = \"text\"; // a and b point to the same pooled instance",
    "Saving megabytes of memory in web servers processing recurring text payloads.",
    "Believing the SCP still resides in PermGen (it was moved to the Heap in Java 7).",
    "The String Constant Pool is a heap-allocated cache that stores a single shared instance of each string literal to optimize memory."
  ],
  [
    "What does String.intern() do?",
    "intern() checks if the string exists in the String Constant Pool; if present, it returns the pooled reference; otherwise, it adds the string to the pool and returns its reference.",
    "It allows runtime-generated strings (e.g. from user input or databases) to be deduplicated in memory.",
    "String pooled = dynamicString.intern();",
    "De-duplicating millions of repetitive dictionary strings or country codes in memory.",
    "Overusing intern() on high-cardinality random strings, which bloats the pool table.",
    "intern() ensures a string is placed in the String Constant Pool and returns the shared canonical pool reference."
  ],
  [
    "How many objects are created by `String s = new String(\"hello\");`?",
    "Two objects are created: one in the String Constant Pool for the literal `\"hello\"` (if not already present), and one on the general heap created by `new String()`.",
    "If `\"hello\"` was already in the pool from previous code, only one object (on the general heap) is created.",
    "String s = new String(\"hello\");",
    "Explaining memory allocation in technical interviews.",
    "Saying 'always two' without clarifying whether the literal was already pooled.",
    "It creates two objects if the literal isn't already pooled (one in the SCP, one on the heap), or one object if already pooled."
  ],
  [
    "What is the difference between String, StringBuilder, and StringBuffer?",
    "String is immutable; StringBuilder is mutable and non-synchronized (fastest); StringBuffer is mutable and thread-safe via synchronized methods.",
    "StringBuilder is preferred for single-threaded concatenation; StringBuffer is rarely needed in modern Java.",
    "StringBuilder sb = new StringBuilder(); sb.append(\"a\");",
    "High-performance JSON serializers, log formatters, and query builders.",
    "Using StringBuffer in single-threaded code because 'it is safer'.",
    "String is immutable; StringBuilder is mutable and fast for single threads; StringBuffer is synchronized and thread-safe but slower."
  ],
  [
    "What is Compact Strings in Java 9?",
    "Compact Strings is an internal JVM optimization that replaced String's `char[]` with `byte[]` and a 1-byte encoding flag (`coder`).",
    "If a string contains only ISO-8859-1/Latin-1 characters, it stores 1 byte per character instead of 2 bytes, reducing string heap memory by up to 50%.",
    "Transparent JVM feature; no code changes required.",
    "Immediate 10-15% heap footprint reduction for enterprise microservices.",
    "Thinking Compact Strings changes String API or breaks UTF-16 characters.",
    "Compact Strings stores Latin-1 characters in 1 byte instead of 2 bytes using a byte array, halving String memory usage for ASCII text."
  ],
  [
    "What is String Deduplication in G1GC?",
    "String Deduplication (`-XX:+UseStringDeduplication`) is a G1GC feature that inspects long-lived String objects during GC and replaces duplicate `byte[]` arrays with a single shared array.",
    "Unlike SCP, it works on dynamic runtime strings without requiring manual `intern()` calls.",
    "Enabled via JVM flag: `java -XX:+UseG1GC -XX:+UseStringDeduplication`",
    "Memory optimization for enterprise applications holding large collections of duplicate string data.",
    "Assuming it modifies string references (it only deduplicates the internal character byte arrays).",
    "String Deduplication is a G1GC optimization that points identical String objects to the same underlying character array during garbage collection."
  ],
  [
    "What is constant folding in string concatenation?",
    "Constant folding is a compiler optimization where expressions involving string literals (e.g. `\"a\" + \"b\" + 1`) are evaluated at compile time into a single literal (`\"ab1\"`).",
    "The resulting string is placed directly into the class constant pool, incurring zero runtime concatenation overhead.",
    "String s = \"hello \" + \"world\"; // Compiled directly as String s = \"hello world\";",
    "Writing readable multi-line constant strings in source code without runtime performance loss.",
    "Expecting non-final variables to be folded at compile time.",
    "Constant folding evaluates concatenated string literals at compile time, storing a single merged literal in the bytecode constant pool."
  ],
  [
    "How does Java 9+ implement string concatenation with variables?",
    "Java 9 replaced StringBuilder bytecode concatenation with `invokedynamic` calling `StringConcatFactory.makeConcatWithConstants()`.",
    "This decouples bytecode from the concatenation strategy, allowing future JVM runtime optimizations without recompilation.",
    "String s = \"User: \" + name + \" Age: \" + age;",
    "Standard application string formatting.",
    "Assuming Java 9+ still generates new StringBuilder().append() bytecode instructions.",
    "Java 9+ uses invokedynamic and StringConcatFactory to dynamically optimize string concatenation at runtime."
  ],
  [
    "What is the difference between `==` and `.equals()` for Strings?",
    "`==` checks if both string references point to the exact same memory address on the heap; `.equals()` checks if both strings contain the same character sequence.",
    "Two distinct String objects on the heap can have `==` evaluate to false while `.equals()` evaluates to true.",
    "String a = new String(\"cat\"); String b = new String(\"cat\"); a == b (false), a.equals(b) (true)",
    "Comparing usernames, tokens, or query parameters in business logic.",
    "Using `==` to compare dynamic strings (e.g. `if (username == \"admin\")`).",
    "`==` compares object reference memory addresses; `.equals()` compares character sequence contents."
  ],
  [
    "Why does String override hashCode() and equals()?",
    "To adhere to the general hashCode/equals contract: two String objects with the same characters produce identical hash codes.",
    "This allows String objects to be reliably used as keys in HashMaps and elements in HashSets.",
    "Map<String, User> cache = new HashMap<>(); cache.put(\"u123\", user);",
    "Dictionary lookups, caching layers, and database primary key mapping.",
    "Using custom mutable objects as Map keys without proper hashCode/equals implementations.",
    "String overrides equals() to compare characters and hashCode() to compute a deterministic polynomial hash for reliable Map key lookups."
  ]
]);
  addLearning("string-string-pool", "String and String Pool", 'why', [
  [
    "Why is String immutable in Java?",
    "For security (parameters cannot be tampered with after validation), thread safety (safe to share across threads), caching of hash code (O(1) Map lookups), and String Constant Pool sharing.",
    "If String were mutable, security checks on file paths or socket connections could be subverted by another thread altering the string after validation.",
    "final class String implements Serializable, Comparable<String>, CharSequence",
    "Core Java platform security and high-throughput concurrent architecture.",
    "Saying 'just to save memory' (memory pooling is an effect, but security and correctness are the primary drivers).",
    "String is immutable to guarantee security checks cannot be subverted, provide thread safety without synchronization, and cache hash codes for Maps."
  ],
  [
    "Why did Java move the String Constant Pool from PermGen to Heap in Java 7?",
    "PermGen had a fixed, small size and was rarely garbage collected, causing frequent `java.lang.OutOfMemoryError: PermGen space` when many strings were interned.",
    "Moving SCP to the standard Heap allows interned strings to be reclaimed during normal Young/Old Generation garbage collection cycles.",
    "jmap -heap shows StringTable within Heap space.",
    "Preventing OOM crashes in large-scale server applications using string interning.",
    "Believing modern Java still has PermGen (PermGen was completely removed in Java 8 and replaced by Metaspace).",
    "SCP was moved to the Heap in Java 7 so interned strings can be garbage collected like normal heap objects, preventing PermGen OutOfMemoryErrors."
  ],
  [
    "Why should `+` concatenation NOT be used inside loops?",
    "Each iteration creates a new StringBuilder (or String object), copies previous characters, and discards the old buffer, resulting in quadratic O(n^2) time complexity and massive memory churn.",
    "Using an explicit `StringBuilder` outside the loop appends characters in linear O(n) time with minimal allocations.",
    "StringBuilder sb = new StringBuilder(); for (...) sb.append(item);",
    "Building large CSV files, XML/JSON documents, or query strings.",
    "Writing `String s = \"\"; for (...) s += item;`.",
    "Using `+` inside loops creates new intermediate objects on every iteration, leading to O(n^2) performance degradation and heavy GC pressure."
  ],
  [
    "Why does String cache its hash code?",
    "Because Strings are immutable, their character sequence never changes, meaning their hash code is guaranteed to remain constant throughout their lifetime.",
    "String computes `hash` lazily on the first call to `hashCode()` and caches it in a private `int hash` field, making subsequent calls instant O(1) returns.",
    "public int hashCode() { if (hash == 0 && value.length > 0) { /* compute and store */ } return hash; }",
    "High-frequency HashMap lookups in routing tables, caches, and web frameworks.",
    "Recalculating hash codes repeatedly in custom mutable classes.",
    "String caches its hash code because its immutability guarantees the hash will never change, speeding up Map lookups significantly."
  ],
  [
    "Why does `String.replace()` not modify the original String?",
    "Because String is immutable; all String transformation methods (replace, toLowerCase, substring, trim) construct and return a brand-new String object.",
    "The original String object on the heap remains completely untouched.",
    "String s = \"cat\"; s.replace('c', 'b'); // s is STILL \"cat\"!",
    "Functional programming paradigms and safe concurrent data sharing.",
    "Calling `str.trim();` and assuming `str` was updated in place.",
    "String methods never mutate the receiver; they always construct and return a new String containing the modified characters."
  ],
  [
    "Why is `char[]` preferred over `String` for passwords?",
    "Strings are immutable and interned or retained in memory until garbage collected, leaving plain-text credentials exposed to heap dump inspection.",
    "A `char[]` can be explicitly overwritten with zeros (`Arrays.fill(password, '0')`) immediately after authentication, wiping credentials from memory.",
    "char[] pwd = console.readPassword(); // wipe: Arrays.fill(pwd, '0');",
    "Banking, authentication services, and compliance with PCI-DSS security standards.",
    "Storing passwords in String variables or logging them in debug output.",
    "Char arrays can be explicitly zeroed out in memory immediately after use, whereas immutable Strings linger on the heap until GC."
  ],
  [
    "Why does String implement Comparable<String>?",
    "To define natural lexicographical ordering, allowing String collections to be automatically sorted using `Collections.sort()` and stored in TreeMaps/TreeSets.",
    "The `compareTo()` method compares characters sequentially by their Unicode code point values.",
    "int result = \"apple\".compareTo(\"banana\"); // negative",
    "Sorting customer names, alphabetical product listings, and binary searches.",
    "Using `<` or `>` operators on Strings (not supported in Java).",
    "String implements Comparable to provide natural alphabetical/lexicographic sorting in Collections, TreeMaps, and sorting algorithms."
  ],
  [
    "Why was StringBuffer largely superseded by StringBuilder in Java 5?",
    "StringBuffer synchronizes every single method for thread safety, which introduces unnecessary lock acquisition overhead in single-threaded contexts.",
    "In 99% of string construction scenarios, buffers are created, populated, and converted to String within a single method stack frame where synchronization is redundant.",
    "StringBuilder provides identical APIs without synchronized methods.",
    "Modern high-throughput application code.",
    "Continuing to use StringBuffer in local variables out of legacy habit.",
    "StringBuilder provides identical mutable string operations without synchronization overhead, running significantly faster in single-threaded code."
  ],
  [
    "Why is the String class declared `final`?",
    "To prevent subclasses from overriding String methods and breaking immutability guarantees or subverting security checks.",
    "If String were open for inheritance, a malicious subclass like `MutableString` could be passed to security APIs and mutate after verification.",
    "public final class String { ... }",
    "Securing JVM class loading, filesystem access, and network sockets.",
    "Assuming final was added only for compiler optimization.",
    "String is final to prevent subclasses from overriding methods, mutating internal character state, and subverting platform security."
  ],
  [
    "Why does `\"hello\".substring(0, 2)` allocate a new byte array in Java 7+?",
    "Prior to Java 7u6, `substring()` shared the original String's internal `char[]` with offset and length pointers, which caused memory leaks if a tiny substring kept a huge parent string in memory.",
    "Java 7u6+ copies the required characters into a new array so the large parent string can be garbage collected independently.",
    "Prevents memory leaks when extracting small tokens from large multi-megabyte documents.",
    "Parsing large text files, log processing, and web scraping.",
    "Thinking substring() creates zero new memory allocations.",
    "Modern Java copies characters in substring() to prevent small derived strings from pinning massive parent character arrays in memory."
  ]
]);
  addLearning("string-string-pool", "String and String Pool", 'how', [
  [
    "How do you efficiently concatenate strings in a loop?",
    "Instantiate a `StringBuilder` before the loop, call `sb.append()` on each iteration, and invoke `sb.toString()` after the loop completes.",
    "Optionally pre-size the StringBuilder capacity if the approximate final length is known to prevent internal array resizing.",
    "StringBuilder sb = new StringBuilder(estimatedSize);\nfor (String item : items) sb.append(item).append(\",\");\nString result = sb.toString();",
    "Building SQL queries, CSV rows, and dynamic HTML/JSON payloads.",
    "Using `str += item;` inside the loop body.",
    "Instantiate a StringBuilder outside the loop, append elements inside the loop, and call toString() at the end."
  ],
  [
    "How do you compare two strings for case-insensitive equality?",
    "Use `str1.equalsIgnoreCase(str2)` or `str1.compareToIgnoreCase(str2) == 0`.",
    "This avoids allocating new strings with `.toLowerCase()` or `.toUpperCase()` before comparing.",
    "if (input.equalsIgnoreCase(\"yes\")) { ... }",
    "Handling user commands, HTTP header matching, and permissive form input validation.",
    "Writing `if (str1.toLowerCase().equals(str2.toLowerCase()))` (allocates 2 unnecessary strings!).",
    "Use `equalsIgnoreCase()` to compare strings without case sensitivity and without allocating temporary lowercase copies."
  ],
  [
    "How does String.intern() improve memory efficiency in high-cardinality applications?",
    "When loading recurring strings (e.g. country codes, state names, status values), call `.intern()` to reuse existing pooled instances.",
    "Instead of 10 million distinct String objects in memory, all records reference the exact same 50 pooled instances.",
    "this.country = rawCountry.intern();",
    "Financial ledger processing, in-memory analytics caches, and master data management.",
    "Interning millions of unique strings (UUIDs, timestamps) which exhausts StringTable memory.",
    "Call `.intern()` on recurring dynamic strings so all instances share a single canonical reference in the String Constant Pool."
  ],
  [
    "How do you safely split a string without regex performance overhead?",
    "For single-character delimiters, consider using `indexOf` or a custom tokenizer, or use `Pattern.compile(\",\").split(str)` instead of `str.split(\",\")` in hot loops.",
    "`String.split()` recompiles the regex pattern on every single call.",
    "private static final Pattern COMMA_PATTERN = Pattern.compile(\",\");\nString[] tokens = COMMA_PATTERN.split(csvLine);",
    "High-throughput log ingestors and stock market feed parsers.",
    "Calling `line.split(\",\")` millions of times in a loop.",
    "Pre-compile regex patterns with `Pattern.compile()` or use fast character index loops to avoid repeated regex compilation."
  ],
  [
    "How do you join a collection of strings with a delimiter in modern Java?",
    "Use `String.join(\", \", list)` or `Collectors.joining(\", \")` in Stream pipelines, or use `StringJoiner`.",
    "These APIs handle prefix, suffix, and delimiter placement cleanly without trailing commas.",
    "String csv = String.join(\",\", tags);\nString formatted = list.stream().collect(Collectors.joining(\", \", \"[\", \"]\"));",
    "Formatting CSV data, building SQL IN clauses, and creating human-readable display lists.",
    "Manually looping and writing conditional logic to strip the trailing comma.",
    "Use `String.join(delimiter, elements)` or `Collectors.joining(delimiter)` to combine strings cleanly."
  ],
  [
    "How does String calculate its hashCode internally?",
    "It iterates over characters using the polynomial formula: `s[0]*31^(n-1) + s[1]*31^(n-2) + ... + s[n-1]`.",
    "The multiplier 31 is chosen because it is prime and can be optimized by the compiler into a bit-shift and subtraction: `31 * i == (i << 5) - i`.",
    "int h = 0; for (byte v : value) { h = 31 * h + (v & 0xff); }",
    "Foundational understanding of hash distribution in hash-based collections (HashMap, HashSet).",
    "Assuming String uses memory addresses or random seeds for its hash.",
    "String uses polynomial hashing with multiplier 31, which provides excellent distribution and compiles to fast bit-shifts."
  ],
  [
    "How do you convert a String to a byte array and back safely?",
    "Always specify an explicit `StandardCharsets.UTF_8` charset parameter; never rely on the platform default charset.",
    "Relying on platform defaults causes data corruption when code moves between Windows and Linux servers.",
    "byte[] bytes = text.getBytes(StandardCharsets.UTF_8);\nString restored = new String(bytes, StandardCharsets.UTF_8);",
    "Network socket communication, file persistence, and cryptographic hashing.",
    "Calling `str.getBytes()` or `new String(bytes)` without specifying a Charset.",
    "Always pass `StandardCharsets.UTF_8` to `getBytes()` and the String constructor to ensure consistent multi-platform encoding."
  ],
  [
    "How do you check if a String is empty or whitespace-only in Java 11+?",
    "Use `str.isBlank()` to check if a string is empty or contains only whitespace; use `str.isEmpty()` to check if length is 0.",
    "`isBlank()` is faster and cleaner than writing `str.trim().isEmpty()` because it does not allocate a trimmed string.",
    "if (name != null && !name.isBlank()) { ... }",
    "Form validation, API request payload verification, and configuration parsing.",
    "Writing `str.trim().length() == 0` (creates unnecessary temporary string objects).",
    "Use `str.isBlank()` to test for whitespace-only strings without allocating temporary trimmed copies."
  ],
  [
    "How do you strip leading and trailing whitespace efficiently in Java 11+?",
    "Use `str.strip()`, `str.stripLeading()`, or `str.stripTrailing()`.",
    "Unlike legacy `trim()`, `strip()` is Unicode-aware (handling non-breaking and Unicode spaces) and performs better.",
    "String clean = rawInput.strip();",
    "Sanitizing user input in internationalized web applications.",
    "Using legacy `trim()` which only recognizes ASCII spaces <= U+0020.",
    "Use `str.strip()` in Java 11+ for Unicode-aware, allocation-efficient whitespace removal."
  ],
  [
    "How do you repeat a String in Java 11+?",
    "Call `str.repeat(count)` directly on the string instance.",
    "It allocates a single appropriately sized byte array internally, executing far faster than loop concatenation.",
    "String separator = \"=\".repeat(50);",
    "Formatting CLI outputs, table borders, and padding strings.",
    "Writing loops with StringBuilder to repeat a character or string.",
    "Use `str.repeat(count)` to duplicate a string efficiently in a single operation."
  ]
]);
  addQuizzes("string-string-pool", "String and String Pool", [
  [
    "output",
    "What is the output of this code?",
    "String s1 = \"hello\";\nString s2 = \"hello\";\nString s3 = new String(\"hello\");\nSystem.out.println((s1 == s2) + \" \" + (s1 == s3) + \" \" + (s1 == s3.intern()));",
    [
      "true false true",
      "true true true",
      "false false true",
      "true false false"
    ],
    0,
    "s1 and s2 reference the same literal in the String Constant Pool (s1 == s2 is true). s3 is allocated on the heap (s1 == s3 is false). s3.intern() returns the pooled instance (s1 == s3.intern() is true)."
  ],
  [
    "output",
    "What is the output of this constant folding code?",
    "String a = \"java\";\nString b = \"ja\" + \"va\";\nString c = \"ja\";\nString d = c + \"va\";\nSystem.out.println((a == b) + \" \" + (a == d));",
    [
      "true false",
      "true true",
      "false false",
      "Compilation error"
    ],
    0,
    "\"ja\" + \"va\" is folded at compile time into \"java\" and pooled (a == b is true). c + \"va\" involves a non-final variable, so it is computed at runtime on the heap (a == d is false)."
  ],
  [
    "output",
    "What happens when this string modification code runs?",
    "String str = \"interview\";\nstr.toUpperCase();\nstr.substring(0, 5);\nSystem.out.println(str);",
    [
      "interview",
      "INTERVIEW",
      "INTER",
      "Compilation error"
    ],
    0,
    "Strings are immutable. Methods like toUpperCase() and substring() return brand-new strings; because their return values were discarded, str remains 'interview'."
  ],
  [
    "output",
    "What is the output of this code with StringBuffer and StringBuilder?",
    "StringBuilder sb1 = new StringBuilder(\"test\");\nStringBuilder sb2 = new StringBuilder(\"test\");\nSystem.out.println((sb1 == sb2) + \" \" + sb1.equals(sb2));",
    [
      "false false",
      "false true",
      "true true",
      "true false"
    ],
    0,
    "StringBuilder does NOT override equals() from java.lang.Object; it inherits reference identity comparison. Since sb1 and sb2 are distinct objects, both == and equals() evaluate to false."
  ],
  [
    "output",
    "What is printed by this string replace code?",
    "String s = \"123\";\ns = s.concat(\"456\");\ns.replace(\"123\", \"999\");\nSystem.out.println(s);",
    [
      "123456",
      "999456",
      "999",
      "123"
    ],
    0,
    "concat produces '123456' which is reassigned to s. The replace call returns '999456' but is not assigned back to s, so s remains '123456'."
  ],
  [
    "what",
    "Where is the String Constant Pool located in modern Java (Java 7+)?",
    null,
    [
      "In the Java Heap",
      "In PermGen",
      "In Metaspace",
      "In the CPU L1 cache"
    ],
    0,
    "Since Java 7, the String Constant Pool resides directly within the main Java Heap memory."
  ],
  [
    "what",
    "Which method explicitly moves a dynamic String reference to the String Constant Pool?",
    null,
    [
      "intern()",
      "pool()",
      "cache()",
      "freeze()"
    ],
    0,
    "The `intern()` method places or retrieves the canonical string from the String Constant Pool."
  ],
  [
    "what",
    "What is the primary architectural difference between StringBuilder and StringBuffer?",
    null,
    [
      "StringBuffer is thread-safe with synchronized methods; StringBuilder is not synchronized",
      "StringBuilder stores characters on disk",
      "StringBuffer is immutable",
      "StringBuilder is deprecated"
    ],
    0,
    "StringBuffer synchronizes its methods for thread safety, whereas StringBuilder is unsynchronized and faster."
  ],
  [
    "what",
    "Which internal optimization introduced in Java 9 stores Latin-1 characters in 1 byte instead of 2 bytes?",
    null,
    [
      "Compact Strings",
      "Compressed Oops",
      "String Deduplication",
      "Escape Analysis"
    ],
    0,
    "Compact Strings replaces char[] with byte[] and encodes single-byte ISO-8859-1 characters in 1 byte."
  ],
  [
    "what",
    "Why does String implement the Serializable and Comparable interfaces?",
    null,
    [
      "To allow network/disk serialization and natural alphabetical sorting",
      "To allow dynamic bytecode editing",
      "To make all strings static",
      "To bypass memory limits"
    ],
    0,
    "Serializable enables network/file transmission, while Comparable provides natural lexicographical sorting."
  ],
  [
    "why",
    "Why is String immutable in Java?",
    null,
    [
      "For security validation, thread safety, hash code caching, and pool sharing",
      "Because the CPU cannot process mutable text",
      "To prevent strings from having methods",
      "Because JVM garbage collectors only collect immutable objects"
    ],
    0,
    "Immutability ensures security parameters cannot be altered after validation, provides thread safety, and caches hash codes."
  ],
  [
    "why",
    "Why should passwords be stored in char[] rather than String?",
    null,
    [
      "char[] contents can be explicitly overwritten with zeros to erase credentials from memory",
      "Strings cannot contain numbers",
      "char[] uses 4x less memory",
      "String passwords cause compiler warnings"
    ],
    0,
    "Char arrays can be wiped with zeros immediately after authentication, whereas immutable Strings remain on the heap until GC."
  ],
  [
    "why",
    "Why is `+` string concatenation in a loop an anti-pattern?",
    null,
    [
      "It creates intermediate objects on every iteration, causing O(n^2) performance degradation and GC pressure",
      "It throws ConcurrentModificationException",
      "It corrupts character encodings",
      "It prevents garbage collection completely"
    ],
    0,
    "Concatenation in loops repeatedly allocates new buffers and copies characters, resulting in quadratic runtime."
  ],
  [
    "why",
    "Why was the String Constant Pool moved out of PermGen in Java 7?",
    null,
    [
      "To allow interned strings to be garbage collected and avoid PermGen OutOfMemoryErrors",
      "Because PermGen was too fast",
      "To disable String.intern()",
      "To prevent class loading"
    ],
    0,
    "Moving SCP to the heap allows interned strings to be reclaimed by standard GC, preventing fixed-size PermGen exhaustion."
  ],
  [
    "why",
    "Why does `StringBuilder.equals()` return false for two instances with the same text?",
    null,
    [
      "StringBuilder does not override equals() from Object, so it compares reference identity",
      "StringBuilder text is encrypted",
      "Because StringBuilder is mutable",
      "It throws an exception instead"
    ],
    0,
    "StringBuilder inherits Object's default equals() method, which compares memory addresses rather than character contents."
  ],
  [
    "how",
    "How do you convert a string to a byte array using standard UTF-8 encoding in Java?",
    null,
    [
      "str.getBytes(StandardCharsets.UTF_8)",
      "str.getBytes() without arguments",
      "str.toByteArray()",
      "(byte[]) str"
    ],
    0,
    "Always pass `StandardCharsets.UTF_8` to `getBytes()` to ensure consistent cross-platform encoding."
  ],
  [
    "how",
    "How do you test if a string is empty or contains only whitespace without allocating new strings in Java 11+?",
    null,
    [
      "Use str.isBlank()",
      "Use str.trim().isEmpty()",
      "Use str.length() == 0",
      "Use str.equals(\"\")"
    ],
    0,
    "Java 11 `isBlank()` checks for empty or whitespace-only characters without allocating temporary trimmed strings."
  ],
  [
    "how",
    "How can you pre-allocate a StringBuilder to avoid internal array resizing?",
    null,
    [
      "Pass the expected character capacity to the constructor: new StringBuilder(capacity)",
      "Call sb.grow(size)",
      "StringBuilder cannot be pre-sized",
      "Set JVM flag -XX:StringBuilderSize"
    ],
    0,
    "Passing an integer capacity to `new StringBuilder(int capacity)` avoids costly internal array reallocation."
  ],
  [
    "how",
    "How do you join multiple strings with a separator like comma in modern Java?",
    null,
    [
      "Use String.join(\",\", elements) or Collectors.joining(\",\")",
      "Use a loop with substring",
      "Use Arrays.toString(arr)",
      "Cast to StringBuilder"
    ],
    0,
    "`String.join()` and `Collectors.joining()` combine strings cleanly with delimiters and no trailing commas."
  ],
  [
    "how",
    "How do you configure G1GC to deduplicate identical String byte arrays automatically?",
    null,
    [
      "Pass -XX:+UseG1GC -XX:+UseStringDeduplication at JVM launch",
      "Call System.gc() in code",
      "Use String.deduplicate()",
      "Set -XX:StringCache=true"
    ],
    0,
    "The JVM option `-XX:+UseStringDeduplication` enables background string deduplication in the G1 garbage collector."
  ]
]);

  // ==========================================
  // TOPIC: immutable-classes (Immutable Classes)
  // ==========================================
  addTheory("immutable-classes", {
  "introduction": "An immutable class is a class whose instances cannot be modified after construction. All state is permanently fixed at creation. Immutable objects are inherently thread-safe, simple to reason about, can be shared without defensive copying, and serve as ideal keys for HashMaps and HashSets.",
  "sections": [
    {
      "title": "1. The Five Rules of Immutability",
      "summary": "Standard recipe to design a robust immutable class in Java.",
      "points": [
        "1. Declare the class as `final` so subclasses cannot override methods and introduce mutable state.",
        "2. Make all fields `private` and `final` to enforce access control and prevent reassignment.",
        "3. Do not provide any mutator methods (no setters).",
        "4. Perform deep defensive copying in constructor for all incoming mutable parameters (Date, List, Map, arrays).",
        "5. Return defensive copies or unmodifiable wrappers in accessors for all mutable internal references."
      ],
      "nuances": [
        "Java 14+ Records create shallowly immutable classes; if a Record component is a mutable List or Date, defensive copies are still mandatory in the canonical constructor and accessor!"
      ],
      "code": "public final class Person {\n    private final String name;\n    private final List<String> hobbies;\n    public Person(String name, List<String> hobbies) {\n        this.name = name;\n        this.hobbies = List.copyOf(hobbies); // Defensive copy\n    }\n    public List<String> getHobbies() { return hobbies; } // List.copyOf is unmodifiable\n}"
    },
    {
      "title": "2. Shallow vs Deep Immutability",
      "summary": "A class with final fields is NOT immutable if those fields point to mutable objects.",
      "points": [
        "Shallow Immutability: The reference pointers cannot change, but the objects they point to can still be modified (e.g. `final List<Item> list` allows `list.add()`).",
        "Deep Immutability: The entire object graph reachable from the instance is completely frozen and cannot be altered.",
        "Always wrap internal collections using `Collections.unmodifiableList()` or `List.copyOf()` (Java 10+).",
        "Avoid legacy mutable types like `java.util.Date`; prefer modern immutable types like `java.time.LocalDate` and `Instant`."
      ],
      "nuances": [
        "`final` only guarantees reference constancy, never object state immutability."
      ],
      "code": "// Not deeply immutable without defensive copying:\npublic record Order(String id, Date orderDate) {\n    // orderDate.setTime(...) can still mutate the internal date!\n}"
    }
  ],
  "takeaways": [
    "Mark the class final, make all fields private final, and never provide mutators.",
    "Perform deep defensive copying on mutable inputs in constructors and accessors.",
    "Use modern immutable types (Instant, LocalDate, Records) to simplify immutable designs."
  ]
});
  addLearning("immutable-classes", "Immutable Classes", 'what', [
  [
    "What is an immutable class in Java?",
    "An immutable class is a class whose state cannot be changed in any way after its instance is constructed.",
    "All internal fields are permanently fixed at creation, making the object read-only throughout its lifetime.",
    "String, Integer, BigDecimal, UUID, and LocalDate.",
    "Safe data transfer objects, message payloads, and concurrent domain models.",
    "Believing making all fields `final` is sufficient for immutability without checking mutable reference fields.",
    "An immutable class is a class whose object state cannot be modified once instantiated."
  ],
  [
    "What are the 5 rules for creating an immutable class in Java?",
    "1. Declare class final. 2. Make all fields private and final. 3. Provide no setters. 4. Defensively copy mutable constructor parameters. 5. Return defensive copies in accessors.",
    "Following these rules ensures neither subclasses nor external callers can mutate state.",
    "public final class ImmutableClass { ... }",
    "Designing value objects, security tokens, and cache keys.",
    "Forgetting defensive copying for mutable fields like Date or List.",
    "Class final, fields private final, no setters, defensive copy in constructor, defensive copy in getters."
  ],
  [
    "What is the difference between shallow and deep immutability?",
    "Shallow immutability means field references cannot be reassigned; deep immutability means the entire object graph reachable from those fields is also unmodifiable.",
    "A final List reference is shallowly immutable, but calling `list.add()` mutates its internal state unless deeply protected.",
    "final List<String> list = new ArrayList<>(); // shallowly immutable, but elements can be added!",
    "Architecting thread-safe domain entities and caches.",
    "Assuming final fields automatically make their contents immutable.",
    "Shallow immutability locks reference pointers; deep immutability ensures the referenced objects themselves cannot be mutated."
  ],
  [
    "Are Java Records completely immutable by default?",
    "Java Records are shallowly immutable: their components are private final fields without setters.",
    "However, if a Record component is a mutable object (like a Date or ArrayList), callers can still mutate that object unless defensive copying is explicitly added.",
    "public record User(String id, List<String> roles) {}",
    "Modern DTOs and value carriers.",
    "Assuming Records automatically deep-freeze mutable collections or arrays.",
    "Records are shallowly immutable; mutable components still require defensive copies in compact constructors."
  ],
  [
    "What is the purpose of defensive copying in an immutable class?",
    "It creates independent duplicates of mutable arguments so external callers cannot retain references and mutate internal class state after construction.",
    "It protects the class from caller-side post-instantiation mutations.",
    "this.dates = new ArrayList<>(dates);",
    "Protecting arrays, Dates, and collections in financial ledgers and security models.",
    "Assigning constructor parameter lists directly to private final fields.",
    "Defensive copying isolates internal state from external caller mutations by creating independent clones."
  ],
  [
    "Why are immutable objects inherently thread-safe?",
    "Because their state cannot be modified after construction, multiple threads can read their fields concurrently without any synchronization or risk of race conditions.",
    "They cannot be observed in an inconsistent or partially mutated state.",
    "String and java.time objects shared freely across thread pools.",
    "High-concurrency systems, event buses, and asynchronous workflows.",
    "Adding synchronized blocks to read methods of immutable classes.",
    "Immutable objects are thread-safe because their state cannot change, eliminating race conditions without requiring locks."
  ],
  [
    "Can an immutable class contain mutable private fields?",
    "Yes, as long as those mutable fields are completely encapsulated and never exposed, modified, or leaked to callers after construction.",
    "For example, String contains a mutable private `int hash` field that is lazily computed and cached.",
    "private int hash; // lazily cached hash code in immutable String",
    "Performance caching (memoization) within immutable objects.",
    "Allowing the cached field to affect observable object equality.",
    "Yes, an immutable class can use internal private mutable fields for caching as long as observable state remains strictly immutable."
  ],
  [
    "What is the Builder pattern's role in creating immutable objects?",
    "The Builder pattern allows complex immutable objects with many mandatory and optional fields to be constructed step-by-step and validated before instantiation.",
    "The target class constructor is kept private, and the Builder's `build()` method creates the final immutable object.",
    "User u = new User.Builder(\"id1\").email(\"a@b.com\").build();",
    "HTTP requests, domain entities, and complex system configurations.",
    "Providing setters on the target class instead of using a builder.",
    "The Builder pattern collects and validates parameters before constructing an immutable object with private constructors."
  ],
  [
    "What modern Java time classes are immutable?",
    "All classes in the `java.time` package (LocalDate, LocalTime, LocalDateTime, Instant, ZonedDateTime, Duration) are strictly immutable.",
    "They completely replaced the legacy mutable `java.util.Date` and `Calendar` classes in Java 8.",
    "LocalDate today = LocalDate.now(); LocalDate tomorrow = today.plusDays(1); // today is unchanged",
    "Enterprise dates, scheduling engines, and transaction timestamps.",
    "Continuing to use `java.util.Date` in new Java code.",
    "All java.time classes are immutable, replacing legacy mutable Date and Calendar classes."
  ],
  [
    "Can an immutable class be subclassed?",
    "No, immutable classes should be declared `final` or have their constructors made private with static factory methods to prevent subclassing.",
    "A subclass could introduce mutable fields and mutable methods, violating immutability when accessed polymorphically.",
    "public final class Coordinate { ... }",
    "Security-critical value objects and Map keys.",
    "Leaving an immutable class open for extension.",
    "Immutable classes must prevent subclassing (via final or private constructors) so subclasses cannot introduce mutable state."
  ]
]);
  addLearning("immutable-classes", "Immutable Classes", 'why', [
  [
    "Why are immutable objects ideal keys for HashMap and HashSet?",
    "Because their state never changes, their `hashCode()` remains strictly constant throughout their lifetime.",
    "If a mutable object is used as a Map key and mutated after insertion, its hashCode changes, making it impossible to locate in the map (memory leak).",
    "Map<UserId, Account> map = new HashMap<>();",
    "Caching layers, lookup tables, and index structures.",
    "Using mutable entities with mutable IDs as Map keys.",
    "Immutable keys guarantee a constant hashCode, preventing keys from getting lost inside HashMaps due to bucket displacement."
  ],
  [
    "Why is declaring an immutable class `final` mandatory?",
    "If the class is not final, a subclass can override accessors or add mutable state, violating immutability guarantees when upcast to the superclass.",
    "Callers expecting immutable behavior could receive a mutable subclass instance that changes unpredictably.",
    "public final class Money { ... }",
    "Preventing subtle data tampering and polymorphic contract violations.",
    "Leaving value object classes non-final.",
    "Declaring the class final prevents subclasses from introducing mutable state or overriding accessors."
  ],
  [
    "Why does `Collections.unmodifiableList()` provide shallow protection only?",
    "It returns an unmodifiable wrapper around the backing list; if external code still holds a reference to the backing list, modifying the backing list mutates the unmodifiable view!",
    "Use `List.copyOf()` (Java 10+) instead, which creates a truly independent, unmodifiable deep copy.",
    "List<String> unmodifiable = List.copyOf(inputList);",
    "Secure collection exposure in enterprise APIs.",
    "Relying on Collections.unmodifiableList when the caller retains the original list reference.",
    "Unmodifiable views reflect mutations made to the underlying list; `List.copyOf()` creates an independent unmodifiable snapshot."
  ],
  [
    "Why should `java.util.Date` never be used in modern immutable classes?",
    "`java.util.Date` is notoriously mutable: anyone with a reference can call `.setTime()` and alter the timestamp in place.",
    "Always use `java.time.Instant` or `java.time.LocalDate`, which are completely immutable by design.",
    "private final Instant timestamp; // immutable",
    "Financial ledgers, audit records, and security timestamps.",
    "Using Date fields without defensive copying in constructors and getters.",
    "java.util.Date has mutable setters like setTime(); modern immutable classes should use java.time.Instant instead."
  ],
  [
    "Why do immutable objects simplify concurrent programming?",
    "Because immutable objects cannot be modified, they eliminate data races, race conditions, and deadlocks without requiring any synchronization locks.",
    "Threads can read the same instance simultaneously with zero synchronization overhead.",
    "Sharing configuration snapshots or pricing tables across thread pools.",
    "High-throughput asynchronous microservices.",
    "Synchronizing read-only access to immutable objects.",
    "Immutable objects eliminate shared mutable state, removing concurrency race conditions and synchronization overhead."
  ],
  [
    "Why can immutable objects be safely cached and shared (Flyweight pattern)?",
    "Since their state never changes, multiple callers can share the exact same instance without worrying that another caller will alter it.",
    "This enables caching instances (like `Boolean.TRUE`, `Integer.valueOf(1)`, or `BigDecimal.ZERO`) to save massive heap memory.",
    "public static final BigInteger ZERO = new BigInteger(new int[0], 0);",
    "Memory optimization in math libraries, string pools, and status code registries.",
    "Cloning immutable objects unnecessarily.",
    "Because immutable instances cannot be modified, a single instance can be shared globally across callers without side effects."
  ],
  [
    "Why does mutating an object used as a HashSet element cause a silent memory leak?",
    "When the object mutates, its hashCode changes. When `set.remove(obj)` or `set.contains(obj)` is called, the Set searches the new bucket index and cannot find the object.",
    "The object becomes unremovable and trapped in the Set forever, causing a memory leak.",
    "Set<MutableKey> set = new HashSet<>(); key.name = \"changed\"; set.contains(key); // returns false!",
    "Debugging ghost objects in long-running caches and sets.",
    "Using mutable objects inside Sets.",
    "Mutating an element changes its hash bucket, making it unfindable by remove() and permanently trapping it in the Set."
  ],
  [
    "Why does the Builder pattern typically validate state in `build()` rather than in setters?",
    "Validating in setters only checks individual parameters in isolation, but business invariants often depend on combinations of multiple fields (e.g. `startDate < endDate`).",
    "Validating in `build()` guarantees that the complete parameter set satisfies all cross-field invariants before creating the immutable object.",
    "public Order build() { if (start.isAfter(end)) throw ...; return new Order(this); }",
    "Domain entity validation with multi-field invariants.",
    "Allowing incomplete or mutually contradictory parameters to construct an object.",
    "Validating in build() ensures all cross-field constraints and invariants are satisfied before the immutable instance is allocated."
  ],
  [
    "Why does `List.copyOf()` represent a superior choice over `Collections.unmodifiableList()` for immutability?",
    "`List.copyOf()` creates an independent unmodifiable copy that does not reflect future mutations to the source list, and rejects null elements.",
    "If the input list is already an unmodifiable copy, `List.copyOf()` recognizes this and returns it directly without redundant copying.",
    "this.items = List.copyOf(items);",
    "Modern immutable API design in Java 10+.",
    "Using Collections.unmodifiableList when callers retain write access to the underlying list.",
    "`List.copyOf()` creates an independent unmodifiable snapshot and optimizes away redundant copies if already immutable."
  ],
  [
    "Why are persistent data structures paired with immutable objects?",
    "Persistent data structures (like Clojure/Vavr collections) return a new collection upon modification that shares internal tree nodes with the original collection.",
    "This achieves structural sharing, making 'modifications' of immutable collections fast (O(log n)) without copying all elements.",
    "Vavr List or Vector.",
    "Functional programming and high-performance immutable state machines.",
    "Copying an entire 100,000-element array on every single modification.",
    "Persistent data structures share unchanged nodes between versions, making modifications to immutable collections fast and memory-efficient."
  ]
]);
  addLearning("immutable-classes", "Immutable Classes", 'how', [
  [
    "How do you create an immutable class containing a Date field?",
    "In the constructor, assign `this.date = new Date(inputDate.getTime())`; in the getter, return `new Date(this.date.getTime())`.",
    "Alternatively, refactor the field to modern immutable `java.time.Instant` to eliminate manual defensive copying.",
    "public final class Event {\n    private final Date timestamp;\n    public Event(Date d) { this.timestamp = new Date(d.getTime()); }\n    public Date getTimestamp() { return new Date(this.timestamp.getTime()); }\n}",
    "Maintaining legacy codebases that cannot yet migrate to java.time.",
    "Assigning or returning the Date reference directly.",
    "Make defensive copies using `new Date(date.getTime())` in both constructor and getter."
  ],
  [
    "How do you implement an immutable Record with a mutable List component?",
    "Use the compact constructor to assign an unmodifiable copy (`List.copyOf(items)`), and override the accessor to return it.",
    "The compact constructor guarantees that null is rejected and a defensive copy is stored.",
    "public record Order(String id, List<String> items) {\n    public Order {\n        items = List.copyOf(items); // Defensive copy in compact constructor\n    }\n}",
    "Modern Java 16+ DTOs and immutable domain events.",
    "Allowing records to hold raw mutable ArrayList references.",
    "Use the compact constructor to reassign the component to `List.copyOf(items)`."
  ],
  [
    "How do you implement the 'With-er' pattern for immutable object updates?",
    "Create methods prefixed with `with` (e.g. `withName`, `withBalance`) that return a brand-new instance with the requested field modified and all other fields copied.",
    "This is the immutable equivalent of a setter.",
    "public User withEmail(String newEmail) {\n    return new User(this.id, this.name, newEmail);\n}",
    "Functional domain entities and configuration updates.",
    "Mutating internal fields inside with-methods.",
    "Return a new instance of the class with the target field updated and other fields preserved."
  ],
  [
    "How do you properly implement equals() and hashCode() in an immutable class?",
    "Compute equality by comparing all significant state fields; compute hashCode using `Objects.hash(fields)` or prime multipliers.",
    "Since fields are immutable, hashCode can optionally be cached in a private field for instant repeated lookups.",
    "@Override public boolean equals(Object o) {\n    if (this == o) return true;\n    if (!(o instanceof Money m)) return false;\n    return amount.equals(m.amount) && currency.equals(m.currency);\n}",
    "Value objects used in collections and map keys.",
    "Including non-significant or mutable fields in hashCode/equals.",
    "Compare all significant fields in equals() and compute hashCode consistently over the exact same fields."
  ],
  [
    "How do you create an immutable class with optional fields using Builder?",
    "Define a static nested `Builder` class with matching fields and fluent setter methods; make the target class constructor private accepting the builder.",
    "The `build()` method validates required fields and constructs the final immutable instance.",
    "public static class Builder {\n    private final String id; // required\n    private String notes;   // optional\n    public Builder(String id) { this.id = Objects.requireNonNull(id); }\n    public Builder notes(String n) { this.notes = n; return this; }\n    public Config build() { return new Config(this); }\n}",
    "Constructing complex configurations and domain objects.",
    "Exposing public constructors alongside the builder.",
    "Use a private constructor that takes the Builder after validating required fields in `build()`."
  ],
  [
    "How do you create an immutable class containing an array field?",
    "In the constructor, clone the array (`this.arr = arr.clone()`); in the accessor, return a clone (`return this.arr.clone()`).",
    "Because arrays in Java are always mutable, direct reference exposure breaks immutability.",
    "public final class Token {\n    private final byte[] bytes;\n    public Token(byte[] b) { this.bytes = b.clone(); }\n    public byte[] getBytes() { return this.bytes.clone(); }\n}",
    "Security tokens, cryptographic digests, and byte buffers.",
    "Returning `this.bytes` directly from the getter.",
    "Clone the array in the constructor and return a clone in the getter to prevent external array mutation."
  ],
  [
    "How do you achieve lazy evaluation within an immutable class?",
    "Declare a private non-final field to cache the expensive result, and compute it conditionally inside the accessor under synchronization or volatile reads.",
    "Because the result depends solely on immutable state, recalculation always produces the exact same value.",
    "private volatile String formatted;\npublic String getFormatted() {\n    if (formatted == null) synchronized(this) { if (formatted == null) formatted = compute(); }\n    return formatted;\n}",
    "Caching formatted strings, complex hashes, or cryptographic signatures.",
    "Allowing lazy initialization to mutate observable domain state.",
    "Cache the computed result in a private volatile field on first access; immutability guarantees the result is deterministic."
  ],
  [
    "How do you design a thread-safe immutable configuration cache?",
    "Store configurations in an immutable object; to update configurations, construct a new immutable instance and swap the reference using a `volatile` pointer or `AtomicReference`.",
    "Readers read the volatile reference with zero locks; writers publish complete atomic updates.",
    "private volatile AppConfig config = new AppConfig(...);\npublic void updateConfig(NewSettings s) { this.config = new AppConfig(s); }",
    "Microservice live-reloading configuration managers.",
    "Mutating shared configuration fields directly across threads.",
    "Hold the immutable configuration in a volatile reference and replace the entire object atomically on updates."
  ],
  [
    "How do you serialize an immutable class safely?",
    "Implement `Serializable`, declare `serialVersionUID`, and provide a `readResolve()` method to return cached or validated instances if necessary.",
    "Alternatively, use a Serialization Proxy pattern to prevent bypass of constructors during deserialization.",
    "private Object writeReplace() { return new SerializationProxy(this); }",
    "Caching distributed domain models in Hazelcast or Redis.",
    "Allowing deserialization to bypass constructor invariant validation.",
    "Use the Serialization Proxy pattern or validate fields in readObject() to protect invariants during deserialization."
  ],
  [
    "How do you refactor an existing mutable JavaBean into an immutable class?",
    "1. Remove all setter methods. 2. Mark the class `final`. 3. Make all fields `private final`. 4. Pass all values via a constructor or Builder. 5. Add defensive copying for collections/arrays.",
    "Replace mutator calls in client code with 'with-er' methods that return new instances.",
    "Refactor: `user.setName(\"Bob\")` -> `user = user.withName(\"Bob\")`.",
    "Modernizing legacy enterprise codebases for reactive and concurrent architectures.",
    "Leaving setters intact while marking fields final.",
    "Remove setters, mark class and fields final, initialize state via constructor/builder, and use defensive copies for mutable types."
  ]
]);
  addQuizzes("immutable-classes", "Immutable Classes", [
  [
    "output",
    "What happens when this immutable class code runs?",
    "final class DateHolder {\n    private final java.util.Date date;\n    public DateHolder(java.util.Date d) { this.date = d; }\n    public java.util.Date getDate() { return date; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.Date d = new java.util.Date(1000L);\n        DateHolder h = new DateHolder(d);\n        d.setTime(5000L);\n        System.out.println(h.getDate().getTime());\n    }\n}",
    [
      "5000",
      "1000",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Because DateHolder failed to make a defensive copy in its constructor, mutating `d` directly mutated the internal state, printing 5000."
  ],
  [
    "output",
    "What is the output of this properly encapsulated immutable class?",
    "final class SafeHolder {\n    private final java.util.Date date;\n    public SafeHolder(java.util.Date d) { this.date = new java.util.Date(d.getTime()); }\n    public java.util.Date getDate() { return new java.util.Date(this.date.getTime()); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.Date d = new java.util.Date(1000L);\n        SafeHolder h = new SafeHolder(d);\n        d.setTime(5000L);\n        h.getDate().setTime(9999L);\n        System.out.println(h.getDate().getTime());\n    }\n}",
    [
      "1000",
      "5000",
      "9999",
      "Compilation error"
    ],
    0,
    "Defensive copying in both constructor and getter shields internal state from mutations, so the original timestamp (1000) is preserved."
  ],
  [
    "output",
    "What happens when mutating this Record list component?",
    "record Team(String name, java.util.List<String> members) {}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.List<String> m = new java.util.ArrayList<>();\n        m.add(\"Alice\");\n        Team t = new Team(\"A\", m);\n        t.members().add(\"Bob\");\n        System.out.println(t.members().size());\n    }\n}",
    [
      "2",
      "1",
      "UnsupportedOperationException",
      "Compilation error"
    ],
    0,
    "Records are only shallowly immutable; because the canonical constructor was not overridden with List.copyOf(), external code can mutate the ArrayList, printing 2."
  ],
  [
    "output",
    "What happens when mutating this compact constructor Record?",
    "record SafeTeam(String name, java.util.List<String> members) {\n    SafeTeam {\n        members = java.util.List.copyOf(members);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.List<String> m = new java.util.ArrayList<>();\n        m.add(\"Alice\");\n        SafeTeam t = new SafeTeam(\"A\", m);\n        t.members().add(\"Bob\");\n    }\n}",
    [
      "UnsupportedOperationException",
      "Runs and prints nothing",
      "2",
      "Compilation error"
    ],
    0,
    "List.copyOf() produces an unmodifiable list; calling .add(\"Bob\") throws an UnsupportedOperationException."
  ],
  [
    "output",
    "What is the output of this 'With-er' pattern code?",
    "final class Point {\n    final int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    Point withX(int newX) { return new Point(newX, this.y); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Point p1 = new Point(1, 2);\n        Point p2 = p1.withX(5);\n        System.out.println(p1.x + \" \" + p2.x);\n    }\n}",
    [
      "1 5",
      "5 5",
      "1 1",
      "Compilation error"
    ],
    0,
    "The withX method leaves p1 unchanged (x=1) and returns a new Point p2 with x=5, printing '1 5'."
  ],
  [
    "what",
    "Which of the following is NOT one of the 5 rules for creating an immutable class?",
    null,
    [
      "Make all methods static",
      "Declare the class final",
      "Make all fields private and final",
      "Do not provide mutator methods (setters)"
    ],
    0,
    "Making all methods static is NOT a rule of immutability; immutable classes have instance methods."
  ],
  [
    "what",
    "What type of copy should be created when passing a mutable list to an immutable class constructor?",
    null,
    [
      "Defensive copy",
      "Shallow pointer copy",
      "Transient copy",
      "Reference copy"
    ],
    0,
    "A defensive copy ensures the immutable class owns its own independent, unalterable data."
  ],
  [
    "what",
    "Which Java package contains exclusively immutable date and time classes?",
    null,
    [
      "java.time",
      "java.util",
      "java.sql",
      "java.text"
    ],
    0,
    "The `java.time` package (introduced in Java 8) contains exclusively immutable date/time classes."
  ],
  [
    "what",
    "What happens if a mutable object used as a key in a HashMap has its fields modified after insertion?",
    null,
    [
      "Its hashCode changes, making it unfindable in the map and causing a memory leak",
      "The HashMap automatically updates its bucket index",
      "The JVM throws ConcurrentModificationException",
      "The key is automatically removed"
    ],
    0,
    "Changing the key's state changes its hash code, stranding the entry in the wrong bucket where get() cannot find it."
  ],
  [
    "what",
    "What design pattern is most commonly used to construct complex immutable objects with optional fields?",
    null,
    [
      "Builder pattern",
      "Observer pattern",
      "Singleton pattern",
      "Decorator pattern"
    ],
    0,
    "The Builder pattern separates construction logic from representation, cleanly assembling immutable objects."
  ],
  [
    "why",
    "Why must an immutable class be declared final?",
    null,
    [
      "To prevent subclasses from overriding methods and introducing mutable state",
      "Because final classes run 10x faster in the JVM",
      "To enable garbage collection",
      "Because the compiler requires all classes with final fields to be final"
    ],
    0,
    "If not final, a subclass could extend the class, override accessors, and introduce mutable fields."
  ],
  [
    "why",
    "Why does `List.copyOf()` provide stronger immutability than `Collections.unmodifiableList()`?",
    null,
    [
      "List.copyOf creates an independent copy that is unaffected by subsequent changes to the source list",
      "List.copyOf encrypts elements",
      "Collections.unmodifiableList is deprecated",
      "List.copyOf only works on strings"
    ],
    0,
    "UnmodifiableList is only a view; modifying the underlying source list changes the view. List.copyOf creates an independent snapshot."
  ],
  [
    "why",
    "Why are immutable objects inherently thread-safe?",
    null,
    [
      "Their state cannot change after construction, eliminating data races without locks",
      "They are executed on a dedicated background thread",
      "They are stored in thread-local storage",
      "They cannot be accessed by more than one thread"
    ],
    0,
    "Thread safety issues arise from concurrent mutation; since immutable objects cannot be mutated, they are inherently thread-safe."
  ],
  [
    "why",
    "Why can an immutable class lazily compute and cache its hashCode?",
    null,
    [
      "Because its fields never change, the calculated hash code is guaranteed to remain constant forever",
      "Because Java forces all classes to cache hash codes",
      "To prevent hashCode() from returning negative numbers",
      "To allow hash codes to be shared across JVMs"
    ],
    0,
    "Because fields are immutable, the hash code is deterministic and can be safely calculated once and cached."
  ],
  [
    "why",
    "Why should an immutable class clone incoming array parameters?",
    null,
    [
      "Arrays in Java are always mutable, so external callers could alter array elements after construction",
      "Because arrays cannot be assigned to final fields",
      "To convert the array to a List",
      "To prevent OutOfMemoryError"
    ],
    0,
    "Arrays are always mutable; without cloning, callers can mutate array elements through their retained reference."
  ],
  [
    "how",
    "How do you protect a mutable array field in an immutable class accessor?",
    null,
    [
      "Return a clone of the array: return array.clone();",
      "Return the array directly",
      "Cast the array to Object",
      "Make the array public"
    ],
    0,
    "Returning `array.clone()` ensures callers receive an independent copy and cannot mutate the internal array."
  ],
  [
    "how",
    "How do you update a single field in an immutable object using clean API design?",
    null,
    [
      "Provide a 'with-er' method (e.g. withName) that returns a new instance with the updated field",
      "Call a setter method",
      "Use reflection to modify the final field",
      "Re-instantiate with default values"
    ],
    0,
    "With-er methods construct and return a new instance with the specified field modified, preserving immutability."
  ],
  [
    "how",
    "How do you ensure a Java Record with a List component is truly deeply immutable?",
    null,
    [
      "Use a compact constructor that reassigns the component using List.copyOf()",
      "Mark the Record as final",
      "Records are always deeply immutable automatically",
      "Make the List transient"
    ],
    0,
    "Overriding the compact constructor with `List.copyOf(items)` ensures defensive copying for the list component."
  ],
  [
    "how",
    "How do you handle multi-field invariant validation in an immutable Builder?",
    null,
    [
      "Validate all cross-field constraints inside the build() method before creating the instance",
      "Validate in the class finalize() method",
      "Validate in individual builder setters",
      "Let the JVM throw NullPointerException"
    ],
    0,
    "Validating in `build()` ensures all fields are present and mutually consistent before constructing the final immutable object."
  ],
  [
    "how",
    "How do you achieve thread-safe configuration updates using immutable classes?",
    null,
    [
      "Store the immutable config in a volatile reference and replace the entire object on update",
      "Synchronize every getter in the immutable class",
      "Use a mutable singleton",
      "Store the config on disk and read it on every request"
    ],
    0,
    "Replacing an immutable instance held in a volatile reference publishes atomic, lock-free updates to all threads."
  ]
]);

})();
