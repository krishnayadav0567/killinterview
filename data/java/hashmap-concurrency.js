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
  // TOPIC: hashmap (HashMap)
  // ==========================================
  addTheory("hashmap", {
  "introduction": "HashMap is the most extensively tested data structure in Java interviews. It implements the Map interface using a hash table. In Java 8, its internal architecture was overhauled to use balanced Red-Black Trees for collision handling alongside linked lists, guaranteeing O(log n) worst-case performance during severe hash collisions.",
  "sections": [
    {
      "title": "1. Internal Architecture: Buckets, Hash Spreading & Indexing",
      "summary": "How HashMap computes the bucket array index from an object's hashCode.",
      "points": [
        "Internal table: `Node<K, V>[] table` whose length is always a power of 2 (default 16).",
        "Hash Spreading Function: `(key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16)`. It XORs the upper 16 bits with the lower 16 bits to ensure all bits contribute to the bucket index when the table is small.",
        "Index Calculation: `index = (n - 1) & hash`. When table length `n` is a power of 2, `(n - 1)` is a bitmask of all 1s (e.g. 15 is 00001111 in binary), making modulo equivalent to an ultra-fast bitwise AND operation.",
        "Null Key: Null keys are always placed in bucket 0 with hash code 0."
      ],
      "nuances": [
        "If table length were not a power of 2, bitwise `&` could not be used and expensive modulo `%` would be required."
      ],
      "code": "static final int hash(Object key) {\n    int h;\n    return (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16);\n}\n// Bucket index: i = (table.length - 1) & hash;"
    },
    {
      "title": "2. Collision Handling: LinkedList to Red-Black Tree (Java 8)",
      "summary": "Java 8 converts collision buckets into balanced trees when chains grow too long.",
      "points": [
        "Separate Chaining: Elements landing in the same bucket form a linked list (`Node<K, V>`).",
        "Treeify Threshold: When a bucket chain reaches 8 nodes (`TREEIFY_THRESHOLD = 8`) AND the total table capacity is at least 64 (`MIN_TREEIFY_CAPACITY = 64`), the bucket is converted into a Red-Black Tree (`TreeNode<K, V>`).",
        "If capacity is under 64, it doubles the table instead of treeifying.",
        "Untreeify Threshold: When deletions or resizes shrink the tree to 6 nodes (`UNTREEIFY_THRESHOLD = 6`), it converts back to a linked list.",
        "Search complexity improves from O(n) in linked lists to O(log n) in Red-Black Trees during heavy collisions."
      ],
      "nuances": [
        "TreeNode objects consume roughly twice the memory of standard linked list Nodes, which is why treeification is delayed until chain length 8."
      ],
      "code": "// Thresholds in source code:\nstatic final int TREEIFY_THRESHOLD = 8;\nstatic final int UNTREEIFY_THRESHOLD = 6;\nstatic final int MIN_TREEIFY_CAPACITY = 64;"
    },
    {
      "title": "3. Resizing & Rehashing Optimization",
      "summary": "Capacity doubles when threshold is exceeded, moving nodes without recomputing hashes.",
      "points": [
        "Resizing triggers when `size > capacity * loadFactor` (default load factor is 0.75; 16 * 0.75 = 12 elements).",
        "Capacity doubles: `newCap = oldCap << 1` (e.g. 16 -> 32 -> 64).",
        "No Hash Recomputation: In Java 8, because capacity doubles, the new bitmask has one extra bit. Elements either stay at the same index (`(e.hash & oldCap) == 0`) or move to `oldIndex + oldCap`.",
        "Why HashMap is NOT thread-safe: Concurrent writes cause silent data loss; in Java 7, concurrent resizing created circular linked lists resulting in 100% CPU infinite loops."
      ],
      "nuances": [
        "Java 8 fixed the circular linked list infinite loop bug by preserving node order during resizes (tail-insertion instead of head-insertion), but concurrent writes still cause corruption."
      ],
      "code": "// Java 8 resize bit check:\nif ((e.hash & oldCap) == 0) {\n    // stays at old index\n} else {\n    // moves to oldIndex + oldCap\n}"
    }
  ],
  "takeaways": [
    "Bucket index is computed using `(n - 1) & hash`, where hash spreads upper bits via `h ^ (h >>> 16)`.",
    "Bucket chains convert to Red-Black Trees when length reaches 8 and table size >= 64, giving O(log n) worst-case lookup.",
    "Resizing doubles capacity; Java 8 uses `e.hash & oldCap` to partition elements without recomputing hash codes."
  ]
});
  addLearning("hashmap", "HashMap", 'what', [
  [
    "What is a HashMap in Java?",
    "HashMap is a hash table-based implementation of the `Map` interface that stores key-value pairs.",
    "It allows one null key and multiple null values, offers O(1) amortized lookup, and makes no ordering guarantees.",
    "Map<String, User> map = new HashMap<>();",
    "In-memory caching, indexing, symbol tables, and dictionary lookups.",
    "Assuming HashMap maintains insertion order (use LinkedHashMap).",
    "HashMap is an unsynchronized hash table providing fast O(1) key-value mapping with treeified collision resolution."
  ],
  [
    "What is the purpose of the bit-shift hash function `(h = key.hashCode()) ^ (h >>> 16)`?",
    "It XORs the higher 16 bits of the hash code into the lower 16 bits (hash spreading).",
    "Because table lengths are powers of 2, small tables only use the lowest bits for indexing; spreading high bits downward prevents collisions when only high bits vary.",
    "int hash = (h = key.hashCode()) ^ (h >>> 16);",
    "Preventing hash collisions in small tables.",
    "Assuming the JVM uses raw hashCode() directly as the array index.",
    "It spreads higher-order bits into lower bits to ensure all bits influence bucket selection in small tables, minimizing collisions."
  ],
  [
    "Why must HashMap capacity always be a power of 2?",
    "Because when capacity `n` is a power of 2, the bitwise expression `(n - 1) & hash` is mathematically equivalent to `hash % n`.",
    "Bitwise AND executes in a single CPU cycle, whereas modulo division requires dozens of CPU cycles.",
    "For n=16: n-1 is 15 (00001111). hash & 15 keeps the lowest 4 bits.",
    "High-throughput bitwise optimization in core JVM data structures.",
    "Believing HashMap uses modulo `%` for index calculation.",
    "A power-of-2 capacity allows computing bucket index via fast bitwise AND `(n - 1) & hash` instead of slow modulo division."
  ],
  [
    "What is the `TREEIFY_THRESHOLD` in HashMap?",
    "It is the chain length threshold (set to 8) at which a linked list bucket is converted into a balanced Red-Black Tree (`TreeNode`).",
    "Treeification only occurs if total table capacity is also at least 64 (`MIN_TREEIFY_CAPACITY`); otherwise, the table is resized.",
    "static final int TREEIFY_THRESHOLD = 8;",
    "Preventing Denial-of-Service (DoS) attacks from malicious hash collisions.",
    "Assuming buckets treeify immediately at 8 regardless of table capacity.",
    "TREEIFY_THRESHOLD is 8: when a bucket chain reaches 8 nodes and capacity >= 64, it converts to a Red-Black Tree."
  ],
  [
    "What is the `UNTREEIFY_THRESHOLD` in HashMap?",
    "It is the threshold (set to 6) at which a Red-Black Tree bucket is converted back into a linked list during resizing or deletion.",
    "The gap between 8 (treeify) and 6 (untreeify) prevents frequent thrashing between list and tree if elements bounce around 7.",
    "static final int UNTREEIFY_THRESHOLD = 6;",
    "Hysteresis optimization in collection resizing.",
    "Believing the untreeify threshold is 7.",
    "UNTREEIFY_THRESHOLD is 6: when a tree shrinks to 6 nodes, it converts back to a linked list to save memory."
  ],
  [
    "What is the default load factor of HashMap, and why was 0.75 chosen?",
    "The default load factor is 0.75.",
    "It represents a statistically optimal trade-off between time complexity (avoiding collisions) and space complexity (avoiding wasted empty memory), derived from Poisson distribution.",
    "static final float DEFAULT_LOAD_FACTOR = 0.75f;",
    "Tuning cache capacity and memory usage.",
    "Setting load factor to 1.0 (causes excessive collisions) or 0.25 (wastes 75% memory).",
    "The default load factor is 0.75, chosen based on Poisson distribution to balance minimal collisions with low memory overhead."
  ],
  [
    "How does HashMap resolve collisions in Java 8?",
    "It uses separate chaining with hybrid structures: buckets start as singly linked lists, and convert to Red-Black Trees when length reaches 8 and table capacity >= 64.",
    "Tree nodes improve worst-case search complexity from O(n) to O(log n).",
    "Node<K, V> next vs TreeNode<K, V> left, right, parent",
    "Protecting applications against catastrophic hash collision slowdowns.",
    "Thinking Java 8 uses open addressing (linear probing).",
    "Java 8 uses separate chaining with linked lists that convert to balanced Red-Black Trees when bucket length reaches 8."
  ],
  [
    "What is the time complexity of `get()` and `put()` in HashMap?",
    "Amortized O(1) constant time under normal hash distribution; O(log n) worst-case in Java 8 (due to Red-Black Trees); O(n) worst-case in Java 7 (linked list).",
    "Index calculation and bucket access are immediate.",
    "map.put(key, val); // O(1)",
    "Designing O(1) dictionary and cache lookups.",
    "Saying worst-case in Java 8 is O(n) (it is O(log n) because of treeification).",
    "Amortized O(1) constant time; worst-case in Java 8 is O(log n) due to Red-Black Trees."
  ],
  [
    "Why does `key == null` always map to bucket 0 in HashMap?",
    "Because null does not have a `hashCode()` method, calling `null.hashCode()` would throw NullPointerException.",
    "HashMap handles null explicitly by defining `hash = 0`, placing it in bucket 0.",
    "if (key == null) return putForNullKey(val);",
    "Allowing null keys in business logic.",
    "Assuming null keys are stored outside the table.",
    "Null keys are explicitly assigned a hash of 0 and stored in bucket 0 to avoid NullPointerExceptions."
  ],
  [
    "What happens when `map.put(key, val)` is called with an existing key?",
    "HashMap navigates to the bucket, iterates through nodes comparing `(p.hash == hash && (p.key == key || key.equals(p.key)))`.",
    "When a match is found, it replaces the old value with the new value and returns the old value.",
    "String old = map.put(\"key\", \"newVal\");",
    "Updating dictionary entries in place.",
    "Assuming put() creates a new node for existing keys.",
    "It traverses the bucket, finds the matching key via hash and equals(), overwrites the value, and returns the old value."
  ]
]);
  addLearning("hashmap", "HashMap", 'why', [
  [
    "Why must both `equals()` and `hashCode()` be overridden when using custom keys in HashMap?",
    "HashMap uses `hashCode()` to determine the bucket index, and `equals()` to find the exact key in that bucket.",
    "If `hashCode()` is not overridden, two logically equal objects land in different buckets and `get()` returns null; if `equals()` is not overridden, `get()` fails to match the key inside the bucket.",
    "Equal objects must have identical hash codes.",
    "The #1 most frequently asked Java interview question.",
    "Overriding only one of the two methods.",
    "If hashCode differs, equal keys land in different buckets; if equals is not overridden, keys inside the same bucket cannot be matched."
  ],
  [
    "Why did Java 8 introduce Red-Black Trees for HashMap collision handling?",
    "To protect web servers and enterprise applications from Hash Collision Denial-of-Service (HashDoS) attacks.",
    "Attackers could craft thousands of requests with identical hash codes, creating an O(n) linked list that caused 100% CPU exhaustion; Red-Black Trees bound lookup time to O(log n).",
    "TreeNode<K, V> implements Red-Black Tree invariants.",
    "Application security and high-load resilience.",
    "Assuming treeification was added solely for normal benign workloads.",
    "Red-Black Trees bound collision lookup to O(log n), mitigating HashDoS vulnerability attacks and heavy collision slowdowns."
  ],
  [
    "Why is HashMap NOT thread-safe, and what was the Java 7 infinite loop bug?",
    "HashMap methods are completely unsynchronized; concurrent writes can corrupt bucket pointers and cause silent data loss.",
    "In Java 7, resizing used head-insertion (`newTable[i] = e; e.next = newTable[i]`), which reversed node order; concurrent resizes could rewire pointers circularly (`A.next = B; B.next = A`), causing an infinite loop and 100% CPU lockup.",
    "Java 8 switched to tail-insertion to prevent circular loops, but concurrent access still causes data loss.",
    "Concurrency safety in production servers.",
    "Using HashMap across multiple threads without ConcurrentHashMap.",
    "Unsynchronized concurrent resizes in Java 7 caused circular linked lists and 100% CPU; Java 8 prevents loops but still suffers silent data corruption."
  ],
  [
    "Why does Java 8 resize without recomputing hash codes?",
    "Because table capacity doubles (multiplies by 2), the bitmask `(newCap - 1)` adds exactly one new high bit.",
    "Checking `(e.hash & oldCap) == 0` tells you whether that bit is 0 (stays at old index) or 1 (moves to `oldIndex + oldCap`), avoiding all hash recomputation.",
    "if ((e.hash & oldCap) == 0) loTail = e; else hiTail = e;",
    "Resizing performance optimization in large maps.",
    "Assuming Java 8 recalculates `key.hashCode()` during resizes.",
    "Doubling capacity means an element either stays at oldIndex or moves to oldIndex + oldCap based on a single bit check, avoiding re-hashing."
  ],
  [
    "Why should keys in HashMap be immutable?",
    "If a key's fields mutate after insertion into a HashMap, its `hashCode()` changes.",
    "When `map.get(key)` is subsequently called, it searches the new hash bucket and fails to find the entry, creating an unretrievable ghost entry and a memory leak.",
    "Always use String, Integer, UUID, or immutable Records as Map keys.",
    "Memory leak prevention in long-lived caches.",
    "Using mutable JPA entities with mutable fields as HashMap keys.",
    "Mutating a key changes its hash code, misplacing it relative to its bucket and making it permanently unretrievable."
  ],
  [
    "Why does `MIN_TREEIFY_CAPACITY` exist before treeification occurs?",
    "If the table is small (< 64 buckets), hash collisions are usually due to insufficient capacity rather than pathological hash collisions.",
    "Resizing the table spreads elements across more buckets with lower memory overhead than allocating expensive `TreeNode` objects.",
    "if (tab == null || (n = tab.length) < MIN_TREEIFY_CAPACITY) resize();",
    "Memory and CPU trade-off tuning.",
    "Expecting a 16-bucket HashMap to treeify when chain reaches 8.",
    "Resizing a small table spreads elements across buckets more efficiently than allocating heavy TreeNode objects."
  ],
  [
    "Why is `loadFactor = 0.75` considered the golden standard?",
    "At loadFactor 0.75, according to Poisson probability distribution, the probability of any bucket chain reaching length 8 is less than one in ten million (0.00000006).",
    "It minimizes collision frequency while keeping memory waste below 25%.",
    "Statistical equilibrium between time and space.",
    "Tuning large in-memory caches.",
    "Modifying loadFactor without mathematical justification.",
    "0.75 achieves statistical equilibrium under Poisson distribution, making collisions of length 8 exceptionally rare while conserving memory."
  ],
  [
    "Why does HashMap use tail-insertion instead of head-insertion in Java 8?",
    "Head-insertion in Java 7 reversed the order of nodes in the linked list during resizing, which caused circular pointer loops when multiple threads resized simultaneously.",
    "Tail-insertion in Java 8 preserves the original node order during resizing, eliminating the circular loop bug.",
    "loTail.next = null; hiTail.next = null;",
    "Bytecode stability and concurrent defect mitigation.",
    "Assuming tail-insertion makes HashMap thread-safe (it does not!).",
    "Tail-insertion preserves node order during resizing, eliminating the race condition that caused circular pointer loops in Java 7."
  ],
  [
    "Why does HashMap implement Map but not Collection?",
    "Collection models a bag of individual elements, whereas Map models key-to-value associations.",
    "Map methods (`put(K, V)`, `containsKey(K)`, `get(K)`) operate on pairs, which cannot be reconciled with `Collection.add(E)`.",
    "Map provides collection views via `keySet()`, `values()`, and `entrySet()`.",
    "Object-oriented interface segregation.",
    "Attempting to iterate over a Map directly without using entrySet().",
    "Map models key-value associations requiring distinct pair-based operations that do not conform to Collection's single-element contract."
  ],
  [
    "Why are `entrySet()` iterations faster than `keySet()` with `map.get(key)`?",
    "`keySet()` requires iterating through keys and then calling `map.get(key)` on every iteration, incurring a second O(1) hash calculation and bucket lookup for each entry.",
    "`entrySet()` iterates over the internal nodes directly, retrieving both key and value in a single operation with zero extra lookups.",
    "for (Map.Entry<K, V> e : map.entrySet()) { e.getKey(); e.getValue(); }",
    "High-performance data iteration in service layers.",
    "Writing `for (K key : map.keySet()) { V val = map.get(key); }`.",
    "entrySet() accesses internal nodes directly in one pass, avoiding redundant hash lookups required by keySet() + get()."
  ]
]);
  addLearning("hashmap", "HashMap", 'how', [
  [
    "How do you compute the initial capacity for a HashMap to prevent rehashing?",
    "Divide the expected number of entries by the load factor (0.75) and add 1: `int cap = (int) (expectedEntries / 0.75f) + 1`.",
    "Pass this capacity to `new HashMap<>(cap)`.",
    "Map<String, User> map = new HashMap<>((int) (1000 / 0.75f) + 1);",
    "Batch data ingestion and large cache loading.",
    "Writing `new HashMap<>(1000)` which rehashes when reaching 750 items.",
    "Calculate `(expected / 0.75f) + 1` to pre-size the table and eliminate all intermediate resize operations."
  ],
  [
    "How do you iterate through a HashMap efficiently in Java 8+?",
    "Use `map.forEach((k, v) -> ...)` for functional traversal, or iterate over `map.entrySet()` in a foreach loop.",
    "Never iterate over `keySet()` and call `map.get(key)`.",
    "map.forEach((k, v) -> System.out.println(k + \"=\" + v));\nfor (Map.Entry<String, User> e : map.entrySet()) { ... }",
    "Everyday service development and log output.",
    "Using keySet() followed by get() inside loops.",
    "Use `map.forEach((k, v) -> ...)` or loop over `map.entrySet()` to access keys and values without redundant lookups."
  ],
  [
    "How do you sort a HashMap by values in Java 8+?",
    "Stream `map.entrySet()`, sort using `Map.Entry.comparingByValue()`, and collect into a `LinkedHashMap`.",
    "LinkedHashMap preserves the sorted order.",
    "Map<String, Integer> sorted = map.entrySet().stream()\n    .sorted(Map.Entry.comparingByValue())\n    .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));",
    "Leaderboards, frequency counting, and sorted reporting.",
    "Collecting back into a standard HashMap (destroys sorted order!).",
    "Stream entrySet(), sort with `Map.Entry.comparingByValue()`, and collect into a `LinkedHashMap`."
  ],
  [
    "How do you handle default values in HashMap in Java 8+?",
    "Use `map.getOrDefault(key, defaultValue)` or `map.computeIfAbsent(key, k -> computeValue(k))`.",
    "Avoid checking `if (!map.containsKey(key))` manually.",
    "int count = map.getOrDefault(\"counter\", 0);\nList<Order> list = map.computeIfAbsent(userId, k -> new ArrayList<>());",
    "Grouping, frequency counters, and multi-maps.",
    "Writing verbose if-else containsKey checks.",
    "Use `getOrDefault(key, default)` for fallback values, and `computeIfAbsent()` to populate missing values lazily."
  ],
  [
    "How do you implement a frequency counter using `map.merge()` in Java 8+?",
    "Use `map.merge(key, 1, Integer::sum)`.",
    "If key is absent, it inserts 1; if present, it applies the sum bifunction to add 1.",
    "for (String word : words) {\n    frequencyMap.merge(word, 1, Integer::sum);\n}",
    "Word frequency counting, vote tallies, analytics.",
    "Writing verbose containsKey checks or manual get-add-put loops.",
    "Use `map.merge(key, 1, Integer::sum)` to atomically initialize or increment count values."
  ],
  [
    "How do you create an immutable Map in Java 9+?",
    "Use `Map.of(k1, v1, k2, v2)` (up to 10 pairs) or `Map.ofEntries(Map.entry(k1, v1), ...)` or `Map.copyOf(existingMap)`.",
    "Returns an unmodifiable, null-hostile, compact Map.",
    "Map<String, String> config = Map.of(\"host\", \"localhost\", \"port\", \"8080\");",
    "Static configurations, constant lookup tables.",
    "Passing duplicate keys or null keys/values to Map.of() (throws exception).",
    "Use `Map.of(...)` or `Map.copyOf()` to construct unmodifiable, null-safe immutable maps."
  ],
  [
    "How do you build a multi-map (Map of Lists) cleanly in Java 8+?",
    "Use `map.computeIfAbsent(key, k -> new ArrayList<>()).add(value)`.",
    "Atomically creates the list if missing and appends the value in one statement.",
    "map.computeIfAbsent(departmentId, k -> new ArrayList<>()).add(employee);",
    "Grouping items by category, user, or date.",
    "Checking if list is null, instantiating new ArrayList, putting into map, then adding.",
    "Use `map.computeIfAbsent(key, k -> new ArrayList<>()).add(val)` to manage multi-maps cleanly."
  ],
  [
    "How do you remove an entry from a HashMap conditionally in Java 8+?",
    "Use `map.remove(key, expectedValue)`.",
    "Removes the entry only if the key is currently mapped to the specified value, returning a boolean status.",
    "boolean removed = map.remove(\"token\", \"expiredToken\");",
    "Optimistic locking and atomic cache invalidation.",
    "Checking `get(key).equals()` followed by `remove(key)` (not atomic!).",
    "Use `map.remove(key, expectedValue)` to remove an entry conditionally and atomically."
  ],
  [
    "How do you create a synchronized thread-safe HashMap?",
    "Use `Collections.synchronizedMap(new HashMap<>())` for simple locking, or prefer `ConcurrentHashMap` for high concurrency.",
    "Manual synchronization is mandatory when iterating over synchronizedMap.",
    "Map<String, String> syncMap = Collections.synchronizedMap(new HashMap<>());",
    "Legacy multi-threaded architectures.",
    "Iterating over synchronizedMap without wrapping in a synchronized block.",
    "Wrap with `Collections.synchronizedMap()` or use `ConcurrentHashMap` for high-throughput concurrency."
  ],
  [
    "How do you inspect HashMap bucket distribution with Java Flight Recorder or profilers?",
    "Inspect allocation flame graphs for `HashMap$Node` and check GC pause times; use reflection or debug hooks in test environments to inspect `table.length` and collision chain depths.",
    "High collision depths indicate poor hashCode distribution or hash attack.",
    "Field f = HashMap.class.getDeclaredField(\"table\"); f.setAccessible(true);",
    "Performance audits and collision profiling.",
    "Assuming all HashMaps distribute keys uniformly without profiling.",
    "Inspect internal table capacity and collision lengths using profilers or reflection to verify hash distribution."
  ]
]);
  addQuizzes("hashmap", "HashMap", [
  [
    "output",
    "What is the output of this HashMap key equals/hashCode code?",
    "class Key {\n    String name;\n    Key(String n) { name = n; }\n    public boolean equals(Object o) { return (o instanceof Key k) && name.equals(k.name); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        java.util.Map<Key, String> map = new java.util.HashMap<>();\n        map.put(new Key(\"A\"), \"Val\");\n        System.out.println(map.get(new Key(\"A\")));\n    }\n}",
    [
      "null",
      "Val",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Key overrides equals() but fails to override hashCode(). The two Key instances have different Object hashCodes, landing in different buckets, so map.get() returns null."
  ],
  [
    "output",
    "What is the output of this HashMap merge code?",
    "java.util.Map<String, Integer> map = new java.util.HashMap<>();\nmap.merge(\"apple\", 1, Integer::sum);\nmap.merge(\"apple\", 2, Integer::sum);\nSystem.out.println(map.get(\"apple\"));",
    [
      "3",
      "1",
      "2",
      "Compilation error"
    ],
    0,
    "First merge inserts 1. Second merge finds key present and applies Integer::sum (1 + 2 = 3), printing 3."
  ],
  [
    "output",
    "What happens when passing duplicate keys to Map.of()?",
    "java.util.Map<String, Integer> map = java.util.Map.of(\"A\", 1, \"A\", 2);\nSystem.out.println(map.size());",
    [
      "IllegalArgumentException: duplicate key: A",
      "1",
      "2",
      "Compilation error"
    ],
    0,
    "Java 9+ Map.of() strictly rejects duplicate keys and throws IllegalArgumentException at instantiation."
  ],
  [
    "output",
    "What is the output of this computeIfAbsent code?",
    "java.util.Map<String, String> map = new java.util.HashMap<>();\nmap.put(\"A\", \"Alpha\");\nmap.computeIfAbsent(\"A\", k -> \"Beta\");\nmap.computeIfAbsent(\"B\", k -> \"Beta\");\nSystem.out.println(map.get(\"A\") + \" \" + map.get(\"B\"));",
    [
      "Alpha Beta",
      "Beta Beta",
      "Alpha Alpha",
      "Compilation error"
    ],
    0,
    "computeIfAbsent only computes if the key is absent. Since 'A' is present, its value remains 'Alpha'; 'B' is absent, so it maps to 'Beta'."
  ],
  [
    "output",
    "What is the output of null key and value in HashMap?",
    "java.util.Map<String, String> map = new java.util.HashMap<>();\nmap.put(null, \"NullKey\");\nmap.put(\"A\", null);\nSystem.out.println(map.get(null) + \" \" + map.containsKey(\"A\"));",
    [
      "NullKey true",
      "NullKey false",
      "null true",
      "NullPointerException"
    ],
    0,
    "HashMap permits one null key (stored in bucket 0) and multiple null values; containsKey(\"A\") returns true."
  ],
  [
    "what",
    "What formula does HashMap use to compute bucket index from hash code when capacity is n?",
    null,
    [
      "(n - 1) & hash",
      "hash % n",
      "hash * n",
      "hash ^ n"
    ],
    0,
    "When n is a power of 2, `(n - 1) & hash` computes the bucket index via fast bitwise AND."
  ],
  [
    "what",
    "At what chain length does a HashMap bucket convert from a linked list to a Red-Black Tree in Java 8?",
    null,
    [
      "8",
      "16",
      "6",
      "10"
    ],
    0,
    "When bucket chain reaches 8 (`TREEIFY_THRESHOLD`) and capacity >= 64, it treeifies."
  ],
  [
    "what",
    "What is the worst-case search time complexity of a HashMap in Java 8 during severe collisions?",
    null,
    [
      "O(log n)",
      "O(n)",
      "O(1)",
      "O(n^2)"
    ],
    0,
    "Red-Black Tree buckets guarantee worst-case lookup in O(log n) time."
  ],
  [
    "what",
    "What is the default initial capacity and load factor of a HashMap in Java?",
    null,
    [
      "Capacity 16, Load Factor 0.75",
      "Capacity 10, Load Factor 0.5",
      "Capacity 32, Load Factor 0.8",
      "Capacity 8, Load Factor 0.75"
    ],
    0,
    "The default initial capacity is 16 and default load factor is 0.75."
  ],
  [
    "what",
    "What does HashMap's hash function do to reduce collisions in small tables?",
    null,
    [
      "XORs the upper 16 bits into the lower 16 bits via (h ^ (h >>> 16))",
      "Multiplies by a prime number",
      "Encrypts the hash with MD5",
      "Takes the absolute value"
    ],
    0,
    "The hash spreading function XORs upper bits with lower bits so all bits contribute to small bucket indexes."
  ],
  [
    "why",
    "Why must keys used in HashMap be immutable?",
    null,
    [
      "If a key mutates, its hashCode changes, making it impossible to locate in the map and causing a memory leak",
      "Because HashMap requires final classes",
      "Because the JVM stores keys in ROM",
      "To allow keys to be serialized"
    ],
    0,
    "Mutating a key changes its hash code, misplacing the entry relative to its bucket and making it unfindable."
  ],
  [
    "why",
    "Why did Java 8 switch from head-insertion to tail-insertion during HashMap resizes?",
    null,
    [
      "To preserve node ordering and prevent circular linked list infinite loops caused by concurrent resizes in Java 7",
      "To make insertion O(1)",
      "Because tail-insertion uses less memory",
      "To allow backward iteration"
    ],
    0,
    "Tail-insertion maintains original node order during resizing, eliminating the circular pointer loop bug of Java 7."
  ],
  [
    "why",
    "Why is `entrySet()` iteration preferred over `keySet()` with `map.get(key)`?",
    null,
    [
      "entrySet accesses internal nodes directly in one pass without redundant hash calculations and bucket lookups",
      "keySet is deprecated in Java 17",
      "entrySet is synchronized",
      "entrySet uses 50% less heap"
    ],
    0,
    "entrySet() accesses pre-existing node pairs directly, avoiding a second O(1) hash lookup per element."
  ],
  [
    "why",
    "Why does HashMap require total capacity to be at least 64 before treeifying a bucket?",
    null,
    [
      "In small tables, resizing spreads elements more efficiently than allocating heavy TreeNode objects",
      "Because Red-Black Trees require 64 nodes",
      "To prevent class loading errors",
      "Because 64 is a prime number"
    ],
    0,
    "If capacity < 64, resizing is cheaper and spreads elements across more buckets without tree overhead."
  ],
  [
    "why",
    "Why is HashMap NOT safe to use across multiple threads?",
    null,
    [
      "Unsynchronized concurrent writes cause race conditions, missing updates, and data corruption",
      "Because HashMap is an abstract class",
      "Because threads cannot access the heap",
      "HashMap throws ThreadDeathException"
    ],
    0,
    "HashMap lacks internal synchronization; concurrent writes cause race conditions and silent data loss."
  ],
  [
    "how",
    "How do you pre-size a HashMap to store 600 items without triggering a resize (load factor 0.75)?",
    null,
    [
      "Pass 801 to the constructor: new HashMap<>(801)",
      "new HashMap<>(600)",
      "new HashMap<>(16)",
      "new HashMap<>(1024)"
    ],
    0,
    "Capacity = `(600 / 0.75f) + 1 = 801`. Pre-sizing to 801 prevents any resizing."
  ],
  [
    "how",
    "How do you atomically compute and insert a value if a key is missing in Java 8+?",
    null,
    [
      "map.computeIfAbsent(key, k -> computeValue(k))",
      "if (!map.containsKey(key)) map.put(key, val)",
      "map.putIfAbsent(key, val)",
      "map.getOrDefault(key, val)"
    ],
    0,
    "`computeIfAbsent()` computes and inserts the value only if the key is not already present."
  ],
  [
    "how",
    "How do you increment a word counter in a map in a single atomic-like line in Java 8+?",
    null,
    [
      "map.merge(word, 1, Integer::sum)",
      "map.put(word, map.get(word) + 1)",
      "map.compute(word, (k, v) -> v + 1)",
      "map.increment(word)"
    ],
    0,
    "`map.merge(word, 1, Integer::sum)` cleanly initializes or increments count values."
  ],
  [
    "how",
    "How do you sort a Map by its keys in natural order?",
    null,
    [
      "Pass the map to a TreeMap: new TreeMap<>(map)",
      "Call Collections.sort(map)",
      "Use map.sortKeys()",
      "Call Arrays.sort(map.keySet())"
    ],
    0,
    "Passing the map to a `TreeMap` sorts entries by keys according to natural Comparable order."
  ],
  [
    "how",
    "How do you safely remove an entry from a map only if it currently holds a specific value?",
    null,
    [
      "Call map.remove(key, expectedValue)",
      "Check get(key).equals(val) then call remove(key)",
      "Use map.computeIfPresent()",
      "Use map.clear()"
    ],
    0,
    "`map.remove(key, value)` removes the entry only if the key is currently mapped to the given value."
  ]
]);

  // ==========================================
  // TOPIC: concurrenthashmap (ConcurrentHashMap)
  // ==========================================
  addTheory("concurrenthashmap", {
  "introduction": "ConcurrentHashMap is a highly concurrent, thread-safe implementation of the Map interface. It delivers high-throughput concurrent reads and writes without locking the entire map. In Java 8, it was completely re-architected to eliminate Java 7's Segment locks, switching to lock-free Compare-And-Swap (CAS) for empty buckets and synchronized locks on individual bucket head nodes for collisions.",
  "sections": [
    {
      "title": "1. Java 7 Segments vs Java 8 CAS + Synchronized",
      "summary": "The architectural leap from segment-based locking to node-level locking.",
      "points": [
        "Java 7: Used an array of 16 Segment locks (each extending ReentrantLock). Writing to a bucket locked 1/16th of the map.",
        "Java 8: Eliminated Segments completely. If a bucket is empty, it uses lock-free hardware CAS (`compareAndSet`) to insert the head node.",
        "If a bucket is occupied, it synchronizes ONLY on the head node of that specific bucket (`synchronized(node)`), leaving all other buckets unlocked.",
        "Reads (`get()`) are completely lock-free: bucket node values and `next` pointers are declared `volatile`."
      ],
      "nuances": [
        "ConcurrentHashMap achieves near single-threaded read performance while scaling linearly with CPU cores for concurrent writes."
      ],
      "code": "// Java 8 lock-free CAS on empty bucket:\nelse if (casTabAt(tab, i, None, new Node<K,V>(hash, key, value, null))) break;\n// Java 8 lock only on bucket head:\nsynchronized (f) { /* insert or treeify */ }"
    },
    {
      "title": "2. Why Null Keys and Null Values Are Strictly Prohibited",
      "summary": "Permitting null creates fatal ambiguities in concurrent execution.",
      "points": [
        "In a single-threaded HashMap, `map.get(key) == null` can be disambiguated by calling `map.containsKey(key)` to determine if the key is missing or mapped to null.",
        "In a concurrent map, between the call to `map.get(key)` and `map.containsKey(key)`, another thread could have added or removed the key!",
        "Therefore, `null` cannot be safely distinguished from absent keys in multi-threaded environments.",
        "Attempting to insert a null key or null value throws `NullPointerException` immediately."
      ],
      "nuances": [
        "Doug Lea explicitly designed ConcurrentHashMap to reject null to prevent subtle race condition bugs."
      ],
      "code": "ConcurrentMap<String, String> map = new ConcurrentHashMap<>();\n// map.put(null, \"val\"); // Throws NullPointerException!\n// map.put(\"key\", null); // Throws NullPointerException!"
    },
    {
      "title": "3. Concurrent Size Tracking via Striped Counters",
      "summary": "Size tracking uses LongAdder-style striped counter cells to prevent thread contention.",
      "points": [
        "`size()` cannot simply increment a single volatile counter because high-frequency writes would bottleneck on cache coherency.",
        "It uses a `baseCount` field and an array of `CounterCell[]` objects (striped counters inspired by LongAdder).",
        "Threads update different cells using CAS; `mappingCount()` or `size()` sums the base count and all cells.",
        "`mappingCount()` returns a `long`, preferred over `size()` (which is cast to `int` and caps at Integer.MAX_VALUE)."
      ],
      "nuances": [
        "`size()` returns an estimate representing the count at the moment of reading; it does not block concurrent writers."
      ],
      "code": "long count = map.mappingCount(); // Preferred over map.size()"
    }
  ],
  "takeaways": [
    "Java 8 uses CAS for empty buckets and locks only the individual bucket head node for collisions.",
    "Reads are completely non-blocking via volatile node pointers.",
    "Null keys and null values are strictly prohibited to prevent race conditions during membership checks.",
    "Use mappingCount() for accurate large-scale size estimation."
  ]
});
  addLearning("concurrenthashmap", "ConcurrentHashMap", 'what', [
  [
    "What is a ConcurrentHashMap in Java?",
    "ConcurrentHashMap is a thread-safe, high-concurrency implementation of the `ConcurrentMap` interface in `java.util.concurrent`.",
    "It allows multiple threads to read and write concurrently without locking the entire map and without throwing `ConcurrentModificationException`.",
    "ConcurrentMap<String, User> cache = new ConcurrentHashMap<>();",
    "In-memory caching, user session registries, and high-throughput thread-safe lookups.",
    "Believing ConcurrentHashMap locks the entire map like Hashtable or Collections.synchronizedMap.",
    "ConcurrentHashMap is a high-throughput, thread-safe hash map that allows concurrent lock-free reads and bucket-level write locking."
  ],
  [
    "How does ConcurrentHashMap differ from Hashtable and Collections.synchronizedMap?",
    "Hashtable and Collections.synchronizedMap synchronize every method on a single global lock, bottlenecking all threads; ConcurrentHashMap locks only the individual bucket being written to.",
    "Reads in ConcurrentHashMap are completely lock-free, supporting massive concurrent read throughput.",
    "ConcurrentHashMap scales linearly with CPU cores; Hashtable degrades under multi-threaded contention.",
    "High-concurrency web servers.",
    "Using Hashtable or Collections.synchronizedMap in modern multi-threaded code.",
    "Hashtable locks the entire map with a single mutex; ConcurrentHashMap uses lock-free CAS and bucket-level locks."
  ],
  [
    "How does Java 8 ConcurrentHashMap differ from Java 7?",
    "Java 7 used 16 `Segment` locks (ReentrantLock) locking 1/16th of the map; Java 8 removed Segments entirely and locks only the head node of individual buckets.",
    "Java 8 uses lock-free hardware CAS for empty buckets, synchronizes only on the head node for collisions, and treeifies long buckets into Red-Black Trees.",
    "Segment[] array removed; uses Node<K, V>[] table like standard HashMap.",
    "Modern JVM architecture optimization.",
    "Assuming Java 8 still uses Segment locks.",
    "Java 7 locked segments (1/16th of table); Java 8 uses lock-free CAS for empty buckets and synchronizes on individual bucket head nodes."
  ],
  [
    "Why does ConcurrentHashMap NOT allow null keys or null values?",
    "Because `map.get(key) == null` cannot be safely disambiguated from an absent key in a multi-threaded environment.",
    "In standard HashMap, you can call `containsKey(key)` to verify, but in concurrent code, another thread could mutate the map between `get()` and `containsKey()`.",
    "map.put(\"k\", null); // Throws NullPointerException!",
    "Eliminating ambiguous null state in concurrent programming.",
    "Expecting ConcurrentHashMap to accept null like HashMap.",
    "Null is forbidden because concurrent threads could alter the map between get() and containsKey(), making null indistinguishable from missing keys."
  ],
  [
    "How do reads (`get()`) work in ConcurrentHashMap without locking?",
    "The `value` field and the `next` pointer in every `Node` are declared `volatile`.",
    "Volatile reads guarantee that changes made by any writing thread are immediately visible to reading threads via the Java Memory Model without locks.",
    "volatile V val; volatile Node<K,V> next;",
    "High-throughput non-blocking read caches.",
    "Assuming get() acquires a read lock.",
    "Reads are completely lock-free because internal node values and next pointers are declared volatile, ensuring immediate memory visibility."
  ],
  [
    "What is `mappingCount()` in ConcurrentHashMap?",
    "`mappingCount()` returns the number of mappings as a `long`, superseding `size()` which returns an `int`.",
    "It is designed for large concurrent maps whose element count may exceed `Integer.MAX_VALUE` (2.14 billion).",
    "long count = map.mappingCount();",
    "Big-data in-memory caches.",
    "Using `map.size()` which caps at Integer.MAX_VALUE and truncates large counts.",
    "`mappingCount()` returns the total mappings as a 64-bit long, preventing integer overflow in massive maps."
  ],
  [
    "How does ConcurrentHashMap track size under high concurrency without bottlenecking?",
    "It uses a striped counter architecture inspired by `LongAdder`, consisting of a `baseCount` and an array of `CounterCell[]` objects.",
    "Threads update different cells using CAS, minimizing CPU cache line contention; `mappingCount()` sums the base and all cells.",
    "MappingCount = baseCount + sum(CounterCell[i])",
    "High-frequency concurrent metric counters.",
    "Assuming size is tracked using a single AtomicLong (which bottlenecks under contention).",
    "It uses striped CounterCell arrays updated via CAS to track size without thread contention, summing cells on demand."
  ],
  [
    "Are iterators in ConcurrentHashMap fail-fast?",
    "No, iterators in ConcurrentHashMap are weakly consistent (fail-safe).",
    "They never throw `ConcurrentModificationException` and reflect the state of the map at or after the iterator was constructed.",
    "Iterator<String> it = map.keySet().iterator(); // Safe during concurrent writes",
    "Concurrent auditing, logging, and background cache eviction.",
    "Expecting iterators to provide an exact atomic snapshot of the entire map at a single point in time.",
    "Iterators are weakly consistent and never throw ConcurrentModificationException, safely traversing during concurrent writes."
  ],
  [
    "What is `computeIfAbsent()` in ConcurrentHashMap?",
    "`computeIfAbsent(key, mappingFunction)` atomically computes and inserts a value if the key is not already present, locking only that bucket during computation.",
    "It guarantees that the mapping function is executed at most once per key across all competing threads.",
    "map.computeIfAbsent(userId, k -> fetchUserFromDatabase(k));",
    "Thread-safe cache loading and single-flight request deduplication.",
    "Executing long-running I/O inside computeIfAbsent (can block other keys in the same bucket).",
    "`computeIfAbsent()` atomically calculates and inserts a value only if missing, executing the function at most once per key."
  ],
  [
    "What is `ConcurrentHashMap.newKeySet()`?",
    "It returns a thread-safe `Set` backed by a ConcurrentHashMap instance.",
    "It provides a modern, high-performance alternative to `Collections.synchronizedSet(new HashSet<>())`.",
    "Set<String> activeSessions = ConcurrentHashMap.newKeySet();",
    "Thread-safe unique sets and event subscriber registries.",
    "Using synchronizedSet which bottlenecks on a single global lock.",
    "`ConcurrentHashMap.newKeySet()` creates a high-performance thread-safe Set backed by a ConcurrentHashMap."
  ]
]);
  addLearning("concurrenthashmap", "ConcurrentHashMap", 'why', [
  [
    "Why did Java 8 eliminate Segment locks in ConcurrentHashMap?",
    "Segment locks incurred high memory overhead and were limited to a fixed concurrency level (default 16), meaning at most 16 threads could write simultaneously.",
    "Locking individual bucket heads scales concurrency directly with table capacity (thousands of concurrent writers) with much lower memory footprint.",
    "Concurrency level in Java 8 equals the number of buckets.",
    "Massive multi-core CPU scalability.",
    "Thinking Java 8 reduced concurrency (it dramatically increased write concurrency).",
    "Segment locks wasted memory and capped concurrency; locking individual bucket heads scales write concurrency directly with table size."
  ],
  [
    "Why does ConcurrentHashMap lock only the head node of a bucket during insertion?",
    "All collisions in that bucket must be chained to the head node; locking the head node ensures serialized updates to that specific chain while leaving all other buckets completely unlocked.",
    "Other threads can write to different buckets concurrently without any contention.",
    "synchronized(f) { /* f is the first node in bucket */ }",
    "Fine-grained bucket-level lock striping.",
    "Locking the entire table during bucket collisions.",
    "Locking the bucket head serializes updates to that specific collision chain without blocking threads accessing other buckets."
  ],
  [
    "Why are long-running I/O operations inside `computeIfAbsent()` dangerous in ConcurrentHashMap?",
    "Because `computeIfAbsent` holds the lock on that bucket's head node while executing the mapping function.",
    "If the mapping function performs slow network or database I/O, all other threads attempting to access or write to that same bucket are blocked.",
    "Keep mapping functions short, purely computational, and free of blocking I/O.",
    "High-throughput cache design.",
    "Calling remote microservices inside computeIfAbsent lambdas.",
    "computeIfAbsent holds a lock on the bucket head; blocking I/O inside the lambda stalls all concurrent operations on that bucket."
  ],
  [
    "Why is `Collections.synchronizedMap()` inferior to ConcurrentHashMap for concurrent applications?",
    "`Collections.synchronizedMap()` wraps all read and write methods in a single global `synchronized(mutex)` lock, allowing only ONE thread to access the map at any time.",
    "ConcurrentHashMap allows unlimited concurrent lock-free readers and thousands of concurrent writers.",
    "SynchronizedMap throughput collapses under multi-core concurrency.",
    "Enterprise architectural review standards.",
    "Defaulting to synchronizedMap in concurrent systems.",
    "SynchronizedMap bottlenecks all threads on a single lock; ConcurrentHashMap provides lock-free reads and striped bucket writes."
  ],
  [
    "Why can `ConcurrentHashMap.size()` return an approximate count under heavy concurrent writes?",
    "Acquiring a global lock to freeze all threads just to count elements would destroy concurrent throughput.",
    "Instead, it reads `baseCount` and cell counters optimistically while other threads continue writing, providing an accurate, near-real-time count without blocking.",
    "mappingCount() balances accuracy with non-blocking performance.",
    "High-frequency monitoring and telemetry.",
    "Assuming size() acquires a global stop-the-world lock.",
    "Size is counted optimistically without stopping concurrent writes, delivering high throughput at the cost of a transiently approximate count."
  ],
  [
    "Why does ConcurrentHashMap use CAS for empty buckets instead of synchronized?",
    "Lock-free hardware Compare-And-Swap (CAS) executes in a few CPU cycles at the hardware memory controller level without context switching or kernel lock overhead.",
    "Since empty buckets have no contention on existing nodes, CAS places the head node instantly and lock-free.",
    "casTabAt(tab, i, None, node)",
    "High-performance low-level concurrent algorithm design.",
    "Assuming all writes in ConcurrentHashMap use synchronized.",
    "CAS allows inserting into empty buckets in nanoseconds without acquiring OS locks or incurring context switch overhead."
  ],
  [
    "Why does ConcurrentHashMap treeify long collision chains into Red-Black Trees?",
    "Just like standard HashMap, long collision chains degrade lookup from O(1) to O(n).",
    "Treeification bounds worst-case concurrent lookup and lock time to O(log n), preventing single-bucket lock starvation.",
    "TreeBins maintain Red-Black Tree invariants under lock.",
    "Resilience against hash attacks and heavy collision keys.",
    "Assuming ConcurrentHashMap only uses linked lists.",
    "Treeification bounds collision traversal to O(log n), reducing lock hold time and preventing performance collapse under collisions."
  ],
  [
    "Why does `putIfAbsent()` represent a critical atomic primitive in ConcurrentHashMap?",
    "In standard HashMap, checking `if (!map.containsKey(k)) map.put(k, v)` is a non-atomic composite operation subject to race conditions where two threads can both see key absent.",
    "`putIfAbsent()` performs check-and-insert atomically under the bucket lock.",
    "String existing = map.putIfAbsent(key, initialValue);",
    "Thread-safe cache initialization and singleton registration.",
    "Writing manual containsKey followed by put in multi-threaded code.",
    "putIfAbsent executes check-and-insert atomically under bucket synchronization, preventing race conditions between competing threads."
  ],
  [
    "Why are `Entry` objects in ConcurrentHashMap immutable compared to standard HashMap?",
    "`Map.Entry` instances returned by ConcurrentHashMap iterators prevent external callers from mutating values directly via `entry.setValue()` without going through the map's concurrency controls.",
    "It prevents callers from corrupting internal volatile references.",
    "for (Map.Entry<K, V> e : map.entrySet()) { ... }",
    "Protecting concurrent map invariants.",
    "Calling setValue() on concurrent entries.",
    "Concurrent entries protect internal volatile state by prohibiting uncontrolled direct value mutations."
  ],
  [
    "Why does ConcurrentHashMap support parallel bulk operations (forEach, search, reduce) in Java 8?",
    "Java 8 introduced parallel stream-like methods that accept a `parallelismThreshold` to divide map partitions across the `ForkJoinPool`.",
    "Allows executing map-wide searches, aggregations, and transformations concurrently across multiple CPU cores.",
    "map.reduceValues(1000, Double::sum);",
    "Parallel in-memory data analytics.",
    "Writing single-threaded for-loops to aggregate massive concurrent maps.",
    "Parallel bulk operations leverage ForkJoinPool to process large map partitions across multi-core CPUs in parallel."
  ]
]);
  addLearning("concurrenthashmap", "ConcurrentHashMap", 'how', [
  [
    "How do you implement an atomic check-and-update in ConcurrentHashMap in Java 8+?",
    "Use `map.compute(key, (k, v) -> (v == null) ? 1 : v + 1)` or `map.merge(key, 1, Integer::sum)`.",
    "Both execute atomically under bucket synchronization without external locks.",
    "map.merge(userId, 1L, Long::sum);",
    "Thread-safe vote counters, rate limiters, inventory tallies.",
    "Writing `map.put(key, map.get(key) + 1)` (causes race conditions and lost updates!).",
    "Use `map.compute()` or `map.merge()` to perform atomic check-and-update operations under bucket synchronization."
  ],
  [
    "How do you use `computeIfAbsent()` to build a thread-safe cache?",
    "Pass a mapping function that computes the value only if missing: `map.computeIfAbsent(key, k -> loadFromDb(k))`.",
    "Guarantees the expensive loader runs at most once per key across all concurrent threads.",
    "User user = userCache.computeIfAbsent(id, this::loadUserFromDatabase);",
    "Thread-safe in-memory caching and connection initialization.",
    "Writing manual double-checked locking maps.",
    "Invoke `computeIfAbsent(key, loader)` to populate missing cache keys atomically with zero race conditions."
  ],
  [
    "How do you safely iterate through a ConcurrentHashMap while other threads write to it?",
    "Simply iterate using a foreach loop or iterator; it uses weakly consistent iterators that never throw ConcurrentModificationException.",
    "No external synchronization is required.",
    "for (Map.Entry<String, String> e : concurrentMap.entrySet()) {\n    process(e.getKey(), e.getValue());\n}",
    "Background cleanup workers, cache inspection, and status broadcasting.",
    "Synchronizing on the ConcurrentHashMap during iteration (unnecessary and locks nothing).",
    "Iterate normally with foreach or iterators; ConcurrentHashMap provides weakly consistent, non-throwing traversal."
  ],
  [
    "How do you execute parallel aggregation on a ConcurrentHashMap in Java 8+?",
    "Call `map.reduceValues(parallelismThreshold, reducer)` or `map.forEach(parallelismThreshold, action)`.",
    "If the map size exceeds the threshold, the operation splits across the common ForkJoinPool in parallel.",
    "long totalBalance = accountMap.reduceValuesToLong(1000, Account::getBalance, 0L, Long::sum);",
    "In-memory real-time analytics and financial reconciliation.",
    "Writing manual multi-threaded partition algorithms.",
    "Use `reduceValues()`, `search()`, or `forEach()` passing a parallelism threshold to execute parallel computations."
  ],
  [
    "How do you replace a value conditionally in ConcurrentHashMap?",
    "Use `map.replace(key, oldValue, newValue)`.",
    "Atomically replaces the value only if the key is currently mapped to `oldValue` (Compare-And-Swap semantics).",
    "boolean updated = map.replace(\"state\", \"PENDING\", \"COMPLETED\");",
    "Optimistic concurrency control and distributed state transitions.",
    "Calling get() followed by put() (subject to race condition overwrites).",
    "Use `map.replace(key, expectedOld, new)` to perform atomic optimistic state updates."
  ],
  [
    "How do you remove an entry conditionally in ConcurrentHashMap?",
    "Use `map.remove(key, value)`.",
    "Atomically removes the entry only if the key is mapped to the exact specified value.",
    "boolean removed = map.remove(\"lock_id\", myOwnerToken);",
    "Distributed locks and optimistic cache invalidation.",
    "Checking equality and calling remove separately.",
    "Use `map.remove(key, expectedValue)` to delete an entry atomically only if its value matches."
  ],
  [
    "How do you create a thread-safe Set using ConcurrentHashMap?",
    "Call `ConcurrentHashMap.newKeySet()` or `ConcurrentHashMap.newKeySet(initialCapacity)`.",
    "Returns a Set backed by a ConcurrentHashMap with full concurrent capabilities.",
    "Set<String> activeUsers = ConcurrentHashMap.newKeySet();",
    "Thread-safe deduplication, active user registries.",
    "Using Collections.synchronizedSet(new HashSet<>()).",
    "Call `ConcurrentHashMap.newKeySet()` to create a high-throughput, concurrent Set."
  ],
  [
    "How do you avoid lock contention in `computeIfAbsent` during slow I/O?",
    "Compute the value asynchronously outside the map (e.g. using CompletableFuture), or store `CompletableFuture<V>` in the ConcurrentHashMap.",
    "The bucket lock is held for only a nanosecond while inserting the uncompleted Future, while slow I/O runs outside the map lock.",
    "ConcurrentMap<String, CompletableFuture<Data>> cache = new ConcurrentHashMap<>();\ncache.computeIfAbsent(key, k -> CompletableFuture.supplyAsync(() -> fetchSlowData(k)));",
    "Ultra-high-throughput caching layers and single-flight HTTP proxy caches.",
    "Running 2-second database queries directly inside computeIfAbsent lambdas.",
    "Store `CompletableFuture<V>` as map values so the bucket lock releases immediately while I/O executes asynchronously."
  ],
  [
    "How do you tune initial capacity and concurrency level in ConcurrentHashMap in Java 8?",
    "Pass the initial capacity and load factor to `new ConcurrentHashMap<>(capacity, loadFactor)`.",
    "In Java 8, `concurrencyLevel` parameter is only an initial sizing hint, as concurrency scales dynamically with table buckets.",
    "ConcurrentMap<String, Object> map = new ConcurrentHashMap<>(1000, 0.75f);",
    "Pre-sizing large enterprise caches.",
    "Assuming concurrencyLevel still restricts writers to 16.",
    "Pre-size by passing expected capacity to the constructor to prevent early resizes."
  ],
  [
    "How do you convert a standard HashMap into a ConcurrentHashMap safely?",
    "Pass the existing map to the ConcurrentHashMap constructor: `new ConcurrentHashMap<>(oldMap)`.",
    "Ensure the original map does not contain null keys or null values, as ConcurrentHashMap will throw NullPointerException.",
    "oldMap.entrySet().removeIf(e -> e.getKey() == null || e.getValue() == null);\nConcurrentMap<K, V> concurrent = new ConcurrentHashMap<>(oldMap);",
    "Migrating legacy single-threaded services to multi-threaded execution.",
    "Passing a map containing nulls into ConcurrentHashMap.",
    "Sanitize null keys and values from the source map, then pass it to `new ConcurrentHashMap<>(sourceMap)`."
  ]
]);
  addQuizzes("concurrenthashmap", "ConcurrentHashMap", [
  [
    "output",
    "What happens when inserting null into ConcurrentHashMap?",
    "java.util.concurrent.ConcurrentMap<String, String> map = new java.util.concurrent.ConcurrentHashMap<>();\ntry {\n    map.put(null, \"A\");\n} catch (NullPointerException e) {\n    System.out.print(\"NPE1 \");\n}\ntry {\n    map.put(\"B\", null);\n} catch (NullPointerException e) {\n    System.out.print(\"NPE2\");\n}",
    [
      "NPE1 NPE2",
      "NPE1",
      "NPE2",
      "Runs and prints nothing"
    ],
    0,
    "ConcurrentHashMap strictly prohibits both null keys and null values, throwing NullPointerException in both cases."
  ],
  [
    "output",
    "What is the output of this atomic merge counter code across threads?",
    "java.util.concurrent.ConcurrentMap<String, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();\nmap.put(\"hits\", 0);\nmap.merge(\"hits\", 1, Integer::sum);\nmap.merge(\"hits\", 5, Integer::sum);\nSystem.out.println(map.get(\"hits\"));",
    [
      "6",
      "5",
      "1",
      "0"
    ],
    0,
    "merge applies Integer::sum atomically, updating hits from 0 to 1, and then from 1 to 6."
  ],
  [
    "output",
    "What is the output of this conditional replace code?",
    "java.util.concurrent.ConcurrentMap<String, String> map = new java.util.concurrent.ConcurrentHashMap<>();\nmap.put(\"status\", \"INIT\");\nboolean r1 = map.replace(\"status\", \"ACTIVE\", \"DONE\");\nboolean r2 = map.replace(\"status\", \"INIT\", \"DONE\");\nSystem.out.println(r1 + \" \" + r2 + \" \" + map.get(\"status\"));",
    [
      "false true DONE",
      "true true DONE",
      "false false INIT",
      "Compilation error"
    ],
    0,
    "r1 fails because current value is 'INIT' (not 'ACTIVE'), returning false. r2 succeeds because value matches 'INIT', updating to 'DONE' and returning true."
  ],
  [
    "output",
    "What is the output of this ConcurrentHashMap iteration mutation code?",
    "java.util.concurrent.ConcurrentMap<String, String> map = new java.util.concurrent.ConcurrentHashMap<>();\nmap.put(\"A\", \"1\");\nmap.put(\"B\", \"2\");\nfor (String key : map.keySet()) {\n    if (key.equals(\"A\")) map.remove(key);\n}\nSystem.out.println(map.size());",
    [
      "1",
      "2",
      "ConcurrentModificationException",
      "Compilation error"
    ],
    0,
    "Iterators in ConcurrentHashMap are weakly consistent and never throw ConcurrentModificationException; the removal succeeds, leaving size 1."
  ],
  [
    "output",
    "What happens when putIfAbsent is called on an existing key?",
    "java.util.concurrent.ConcurrentMap<String, String> map = new java.util.concurrent.ConcurrentHashMap<>();\nmap.put(\"env\", \"PROD\");\nString old = map.putIfAbsent(\"env\", \"DEV\");\nSystem.out.println(old + \" \" + map.get(\"env\"));",
    [
      "PROD PROD",
      "null DEV",
      "DEV PROD",
      "Compilation error"
    ],
    0,
    "putIfAbsent finds 'env' already present, so it does not overwrite 'PROD' and returns the existing value 'PROD'."
  ],
  [
    "what",
    "What concurrency mechanism does Java 8 ConcurrentHashMap use to insert into an empty bucket?",
    null,
    [
      "Lock-free hardware Compare-And-Swap (CAS)",
      "ReentrantLock",
      "synchronized on entire map",
      "ReadWriteLock"
    ],
    0,
    "Java 8 uses lock-free hardware CAS (`casTabAt`) to insert the head node of empty buckets."
  ],
  [
    "what",
    "What lock does Java 8 ConcurrentHashMap acquire when inserting into an occupied bucket with collisions?",
    null,
    [
      "synchronized on the bucket's head node",
      "Global table lock",
      "Segment lock",
      "StampedLock"
    ],
    0,
    "It synchronizes strictly on the head node of that specific collision bucket, leaving other buckets unlocked."
  ],
  [
    "what",
    "Why are null keys and null values forbidden in ConcurrentHashMap?",
    null,
    [
      "Null values make it impossible to distinguish between missing keys and keys mapped to null in concurrent code",
      "Because null takes up extra memory",
      "Because null keys crash the JIT compiler",
      "Null keys are deprecated in Java 17"
    ],
    0,
    "In concurrent code, another thread could mutate the map between get() and containsKey(), making null ambiguous."
  ],
  [
    "what",
    "Which method returns a 64-bit count of mappings in ConcurrentHashMap to prevent integer overflow?",
    null,
    [
      "mappingCount()",
      "size()",
      "totalSize()",
      "longCount()"
    ],
    0,
    "`mappingCount()` returns the total number of mappings as a 64-bit long."
  ],
  [
    "what",
    "How are reads (`get()`) implemented in ConcurrentHashMap without acquiring locks?",
    null,
    [
      "Internal node values and next pointers are declared volatile",
      "Reads acquire optimistic stamped locks",
      "Reads copy the table on each lookup",
      "Reads are synchronized in native code"
    ],
    0,
    "Declaring node values and next pointers volatile guarantees immediate visibility to reading threads without locks."
  ],
  [
    "why",
    "Why was the Segment-based architecture of Java 7 replaced in Java 8 ConcurrentHashMap?",
    null,
    [
      "To eliminate segment memory overhead and scale write concurrency directly with bucket count",
      "Because ReentrantLock was deprecated",
      "To allow null keys",
      "Because Java 7 segments caused memory leaks"
    ],
    0,
    "Java 8 bucket-level synchronization scales write concurrency to thousands of threads with much less memory."
  ],
  [
    "why",
    "Why should long-running I/O operations be avoided inside `computeIfAbsent()`?",
    null,
    [
      "The bucket's head node is locked during computation, blocking all other threads accessing that bucket",
      "It crashes the ForkJoinPool",
      "It causes an immediate OutOfMemoryError",
      "I/O is forbidden in lambdas"
    ],
    0,
    "The bucket head lock is held during computation; slow I/O blocks all competing threads accessing that bucket."
  ],
  [
    "why",
    "Why is `Collections.synchronizedMap()` rarely used in modern high-concurrency systems?",
    null,
    [
      "It serializes all reads and writes behind a single global lock, bottlenecking throughput",
      "It does not support iteration",
      "It cannot store strings",
      "It is incompatible with Spring"
    ],
    0,
    "A single global lock creates severe thread contention, while ConcurrentHashMap offers lock-free reads and striped writes."
  ],
  [
    "why",
    "Why does ConcurrentHashMap use striped CounterCells to track its size?",
    null,
    [
      "To avoid CPU cache line contention on a single shared counter during concurrent writes",
      "To store counts on disk",
      "Because int is limited to 16 bits",
      "To support serialization"
    ],
    0,
    "Striped counter cells distribute updates across multiple cache lines, eliminating thread contention."
  ],
  [
    "why",
    "Why are ConcurrentHashMap iterators described as 'weakly consistent' rather than fail-fast?",
    null,
    [
      "They iterate over the live table without locking or throwing ConcurrentModificationException",
      "They only return every second element",
      "They fail on write operations",
      "They require manual synchronization"
    ],
    0,
    "Weakly consistent iterators traverse the live data structure safely without throwing ConcurrentModificationException."
  ],
  [
    "how",
    "How do you atomically increment a counter in a ConcurrentHashMap?",
    null,
    [
      "map.merge(key, 1, Integer::sum) or map.compute(key, (k, v) -> v == null ? 1 : v + 1)",
      "map.put(key, map.get(key) + 1)",
      "map.increment(key)",
      "map.get(key)++"
    ],
    0,
    "`map.merge(key, 1, Integer::sum)` performs an atomic increment under bucket synchronization."
  ],
  [
    "how",
    "How do you create a thread-safe Set backed by ConcurrentHashMap in Java 8+?",
    null,
    [
      "ConcurrentHashMap.newKeySet()",
      "new ConcurrentHashSet()",
      "Collections.unmodifiableSet(new HashSet<>())",
      "new HashSet<>(ConcurrentHashMap)"
    ],
    0,
    "`ConcurrentHashMap.newKeySet()` creates a thread-safe Set backed by a ConcurrentHashMap."
  ],
  [
    "how",
    "How do you atomically update a value only if it currently matches an expected state?",
    null,
    [
      "Call map.replace(key, expectedOldValue, newValue)",
      "Call map.put(key, newValue)",
      "Check map.get() then call map.put()",
      "Use map.computeIfPresent()"
    ],
    0,
    "`map.replace(key, expectedOld, new)` performs an atomic Compare-And-Swap replacement."
  ],
  [
    "how",
    "How do you atomically initialize a missing value using a factory function in ConcurrentHashMap?",
    null,
    [
      "Call map.computeIfAbsent(key, mappingFunction)",
      "Check containsKey then put",
      "Use map.putIfAbsent(key, new Object())",
      "Call map.getOrDefault()"
    ],
    0,
    "`computeIfAbsent()` atomically computes and inserts the value only if missing."
  ],
  [
    "how",
    "How do you perform a parallel reduction on values in a ConcurrentHashMap across CPU cores?",
    null,
    [
      "Call map.reduceValues(parallelismThreshold, reducer)",
      "Use a sequential for-loop",
      "Wrap the map in parallelStream()",
      "Call Collections.reduce(map)"
    ],
    0,
    "`map.reduceValues(parallelismThreshold, reducer)` splits map partitions across the ForkJoinPool in parallel."
  ]
]);

  // ==========================================
  // TOPIC: synchronization (Synchronization)
  // ==========================================
  addTheory("synchronization", {
  "introduction": "Synchronization in Java controls concurrent access to shared mutable resources by multiple threads. Every Java object possesses an intrinsic lock (monitor). Using synchronized blocks or methods enforces mutual exclusion and memory visibility, preventing race conditions and thread interference.",
  "sections": [
    {
      "title": "1. Monitors & Synchronized Blocks vs Methods",
      "summary": "Synchronized blocks on private final lock objects are preferred over synchronized methods.",
      "points": [
        "Every Java object has an internal monitor (intrinsic lock).",
        "Synchronized methods lock on `this` (instance methods) or `Class.class` (static methods).",
        "Synchronized blocks allow fine-grained locking on a dedicated `private final Object lock = new Object();`, preventing external callers from locking on your instance.",
        "Reentrancy: A thread that already holds a monitor can enter another synchronized block protected by the same monitor without deadlocking."
      ],
      "nuances": [
        "Synchronizing on boxed types (like Integer or String) is dangerous because cached instances share locks across unrelated code."
      ],
      "code": "private final Object lock = new Object();\npublic void transfer() {\n    synchronized(lock) {\n        // Critical section protected by dedicated lock\n    }\n}"
    },
    {
      "title": "2. Inter-Thread Communication: wait(), notify(), notifyAll()",
      "summary": "Rules and mechanics for coordinating thread execution using monitors.",
      "points": [
        "Must be called inside a synchronized block on the monitor being waited on; otherwise, throws `IllegalMonitorStateException`.",
        "`wait()` releases the monitor lock and suspends the thread into WAITING or TIMED_WAITING state.",
        "`sleep()` pauses execution but RETAINS the monitor lock (does not release it).",
        "Always call `wait()` inside a `while` loop, never an `if` statement, to guard against spurious wakeups.",
        "Prefer `notifyAll()` over `notify()` to prevent lost wakeups and thread starvation."
      ],
      "nuances": [
        "Spurious wakeups can wake a thread from wait() even when no notify was issued, which is why the condition must always be re-checked in a while loop."
      ],
      "code": "synchronized (lock) {\n    while (!condition) {\n        lock.wait(); // Releases lock, re-acquires on wake\n    }\n    // perform action\n    lock.notifyAll();\n}"
    }
  ],
  "takeaways": [
    "Use synchronized blocks on private final lock objects rather than synchronized methods.",
    "wait() releases the monitor lock; sleep() holds the lock.",
    "Always call wait() inside a while loop to protect against spurious wakeups; prefer notifyAll() over notify()."
  ]
});
  addLearning("synchronization", "Synchronization", 'what', [
  [
    "What is synchronization in Java?",
    "Synchronization is the coordination of multiple threads accessing shared mutable state, enforcing mutual exclusion so only one thread executes a critical section at a time.",
    "It prevents race conditions, thread interference, and memory consistency errors.",
    "synchronized(lock) { count++; }",
    "Banking transactions, inventory updates, and thread-safe caches.",
    "Assuming synchronization is only about locking (it also enforces memory visibility).",
    "Synchronization enforces mutual exclusion on critical sections using object monitors and guarantees memory visibility."
  ],
  [
    "What is an intrinsic lock (monitor) in Java?",
    "An intrinsic lock (monitor) is an internal synchronization lock built into every Java object on the heap.",
    "A thread must acquire the object's monitor before entering a synchronized block protected by that object.",
    "synchronized(this) { ... }",
    "Foundation of all Java synchronized primitives.",
    "Thinking primitives (int, boolean) have monitors (only objects have monitors).",
    "An intrinsic lock is an internal mutex built into every Java object that serializes thread access to synchronized blocks."
  ],
  [
    "What is the difference between a synchronized method and a synchronized block?",
    "A synchronized method locks the entire method on `this` (or `Class` for static methods); a synchronized block locks only a specific critical section on any designated object.",
    "Synchronized blocks minimize lock hold time and allow using private lock objects to prevent external lock contention.",
    "public void m() { synchronized(lock) { ... } }",
    "High-throughput services minimizing lock contention.",
    "Locking the entire method when only one line touches shared state.",
    "Synchronized methods lock the whole method on `this`; synchronized blocks lock minimal critical code on designated objects."
  ],
  [
    "What is lock reentrancy?",
    "Reentrancy means that if a thread already holds an intrinsic lock, it can enter other synchronized blocks or methods protected by the same lock without deadlocking itself.",
    "The JVM increments an internal recursion count when entering and decrements it when exiting; the lock is fully released when the count hits zero.",
    "synchronized void a() { b(); } synchronized void b() { ... }",
    "Subclass methods calling `super.method()` inside synchronized contexts.",
    "Fearing that calling another synchronized method on the same object will deadlock.",
    "Reentrancy allows a thread holding a monitor to re-enter synchronized blocks on the same monitor without self-deadlock."
  ],
  [
    "What is the difference between `wait()` and `sleep()` in Java?",
    "`wait()` is an Object method that releases the monitor lock and waits for a notify; `sleep()` is a Thread method that pauses the thread while retaining all acquired locks.",
    "`wait()` requires being in a synchronized context; `sleep()` can be called anywhere.",
    "lock.wait(); vs Thread.sleep(1000);",
    "Coordinating thread producers and consumers vs simple time delays.",
    "Calling Thread.sleep() inside a synchronized block expecting other threads to enter (sleep holds the lock!).",
    "wait() releases the monitor lock and coordinates threads; sleep() pauses execution while keeping the lock held."
  ],
  [
    "Why must `wait()`, `notify()`, and `notifyAll()` be called inside a synchronized context?",
    "Because they manipulate the object's monitor wait-set; calling them without holding the monitor throws `IllegalMonitorStateException` at runtime.",
    "This prevents race conditions where a notify is sent between the condition check and the wait call (lost wakeup).",
    "synchronized(lock) { lock.wait(); }",
    "Guaranteed thread coordination safety.",
    "Calling wait() outside synchronized blocks.",
    "They manipulate monitor wait-sets; calling them without holding the monitor throws IllegalMonitorStateException."
  ],
  [
    "What is a spurious wakeup in Java multithreading?",
    "A spurious wakeup occurs when a waiting thread wakes up from `wait()` without having received an explicit `notify()` or `notifyAll()` signal from another thread.",
    "Because OS-level thread schedulers can wake threads spontaneously, conditions must always be re-checked in a `while` loop.",
    "while (!condition) { lock.wait(); }",
    "Production-grade multi-threaded queue design.",
    "Using `if (!condition) wait();` instead of `while`.",
    "A spurious wakeup is when a thread wakes from wait() without a notify signal, requiring condition verification in a while loop."
  ],
  [
    "What is the difference between `notify()` and `notifyAll()`?",
    "`notify()` wakes up a single arbitrarily chosen thread waiting on the object's monitor; `notifyAll()` wakes up all threads waiting on that monitor.",
    "If multiple threads wait for different conditions, `notify()` can wake the wrong thread leading to a deadlock; `notifyAll()` is much safer.",
    "lock.notifyAll();",
    "Producer-consumer queues with multiple workers.",
    "Using notify() when multiple consumer threads have different wait conditions.",
    "notify() wakes one arbitrary thread; notifyAll() wakes all waiting threads, preventing lost signals and deadlock."
  ],
  [
    "What are the 6 thread states in Java (`Thread.State`)?",
    "NEW (created, not started), RUNNABLE (executing or ready), BLOCKED (waiting for monitor lock), WAITING (waiting indefinitely via wait/join), TIMED_WAITING (waiting with timeout via sleep/wait), and TERMINATED (finished).",
    "Inspected via `thread.getState()` or thread dumps (`jstack`).",
    "Thread.State state = t.getState();",
    "Debugging thread deadlocks and profiling JVM performance.",
    "Confusing BLOCKED (waiting for synchronized lock) with WAITING (waiting for notify/join).",
    "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED."
  ],
  [
    "What is a deadlock, and what are its 4 required conditions (Coffman conditions)?",
    "A deadlock is a situation where two or more threads are permanently blocked, each waiting for a lock held by the other.",
    "The 4 conditions are: 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, and 4. Circular Wait.",
    "Thread 1 holds A, waits for B; Thread 2 holds B, waits for A.",
    "Designing lock hierarchies that prevent circular wait conditions.",
    "Acquiring locks in arbitrary, inconsistent order across different methods.",
    "Deadlock is when threads permanently block each other; prevented by breaking circular wait through consistent lock ordering."
  ]
]);
  addLearning("synchronization", "Synchronization", 'why', [
  [
    "Why should synchronized blocks lock on `private final Object` instead of `this`?",
    "Locking on `this` exposes the lock to external client code, allowing malicious or poorly written external callers to synchronize on your instance and cause unintended deadlocks.",
    "A `private final Object lock = new Object();` is completely encapsulated and impossible for external classes to lock on.",
    "private final Object lock = new Object();",
    "Enterprise library and SDK design.",
    "Synchronizing on `this` in public classes.",
    "Private lock objects encapsulate synchronization, preventing external callers from acquiring your monitor and causing deadlocks."
  ],
  [
    "Why must `wait()` ALWAYS be called inside a `while` loop instead of an `if` statement?",
    "Two reasons: 1. Spurious wakeups can wake the thread when the condition is still false. 2. In a multi-consumer setup, another thread might wake up first and consume the resource before this thread gets CPU time.",
    "A `while` loop re-checks the condition upon waking; an `if` statement proceeds blindly into corrupted state.",
    "while (queue.isEmpty()) { lock.wait(); }",
    "Core concurrency question asked at every tech interview.",
    "Writing `if (queue.isEmpty()) wait();`.",
    "A while loop re-evaluates the condition upon waking, protecting against spurious wakeups and race conditions with other threads."
  ],
  [
    "Why is `notifyAll()` generally preferred over `notify()`?",
    "`notify()` wakes only one thread; if that thread cannot proceed because its condition is still false, it goes back to sleep and the remaining threads are never notified (lost signal deadlock).",
    "`notifyAll()` wakes all waiting threads, guaranteeing that whichever thread can actually proceed will run.",
    "lock.notifyAll();",
    "Robust producer-consumer queues and thread pools.",
    "Using notify() to optimize performance, accidentally creating starvation deadlocks.",
    "notifyAll() prevents lost signals by waking all waiting threads so eligible threads can proceed."
  ],
  [
    "Why is synchronizing on boxed types (like `Integer` or `String`) dangerous?",
    "Because the JVM caches wrapper values (-128..127) and string literals in pools; two completely unrelated classes synchronizing on `\"lock\"` or `Integer.valueOf(1)` share the exact same monitor lock!",
    "This causes unexpected lock contention and mysterious application-wide deadlocks.",
    "Avoid: `synchronized(\"MY_LOCK\")`",
    "Preventing bizarre distributed deadlocks.",
    "Synchronizing on String tokens or Integer IDs.",
    "Boxed primitives and string literals are shared across the JVM via caches/pools, causing unrelated code to contend on the same lock."
  ],
  [
    "Why does lock acquisition order prevent deadlocks?",
    "Breaking the Circular Wait condition: if all threads always acquire locks in the exact same global order (e.g. Lock A before Lock B), a circular dependency where Thread 1 holds A waiting for B while Thread 2 holds B waiting for A is mathematically impossible.",
    "Order locks by unique IDs or System.identityHashCode.",
    "if (acc1.id < acc2.id) { synchronized(acc1) { synchronized(acc2) { ... } } }",
    "Banking transfer operations and multi-resource transactions.",
    "Acquiring locks in random order based on method arguments.",
    "Consistent lock acquisition order eliminates circular wait, making deadlocks mathematically impossible."
  ],
  [
    "Why does `Thread.yield()` not release intrinsic locks?",
    "`yield()` is only a hint to the thread scheduler that the current thread is willing to pause; it does not alter lock ownership in any way.",
    "The thread continues to hold all acquired monitors while the scheduler re-evaluates priorities.",
    "Thread.yield();",
    "Cooperative scheduling in legacy systems.",
    "Using yield() as a synchronization or lock-release mechanism.",
    "yield() only suggests relinquishing the CPU; it does not release any acquired monitor locks."
  ],
  [
    "Why does Java not support thread stop (`thread.stop()`)?",
    "`Thread.stop()` was deprecated in Java 1.2 because it forcibly killed the thread, causing it to instantly unlock all monitors it held.",
    "This left shared objects in half-mutated, corrupted states, causing unpredictable crashes across other threads.",
    "Use cooperative interruption (`thread.interrupt()`) instead.",
    "Clean thread shutdown architecture.",
    "Calling thread.stop() in modern Java.",
    "Thread.stop() forcibly unlocks all monitors, leaving shared state corrupted; cooperative interruption must be used instead."
  ],
  [
    "Why is coarse-grained locking bad for concurrency?",
    "Coarse-grained locking puts large sections of code under a single lock, forcing all threads into a serialized queue and destroying multi-core CPU parallelism.",
    "Fine-grained locking locks only the minimum critical state needed, allowing multiple threads to execute concurrently on non-conflicting data.",
    "Locking individual cache buckets vs locking the entire cache.",
    "High-throughput database engines and web servers.",
    "Marking entire classes or services synchronized.",
    "Coarse-grained locks force threads into single-file queues, killing multi-core parallelism and degrading throughput."
  ],
  [
    "Why does biased locking exist in HotSpot JVM?",
    "Statistically, most intrinsic locks are only ever acquired by a single thread throughout their lifetime.",
    "Biased locking optimizes this by biasing the lock toward that thread via CAS in the object header, allowing subsequent acquisitions with zero atomic instructions.",
    "HotSpot JVM optimization (enabled historically; disabled by default in Java 15+ due to de-bias pause costs).",
    "JVM runtime internal performance.",
    "Assuming every synchronized block requires expensive OS mutexes.",
    "Biased locking eliminates atomic lock operations when an object monitor is repeatedly acquired by the same single thread."
  ],
  [
    "Why does `Thread.join()` use `wait()` under the hood?",
    "In the HotSpot JVM, when a thread terminates, its internal native cleanup calls `notifyAll()` on its own Thread object.",
    "`join()` synchronizes on the target Thread instance and calls `wait()` inside a loop until `isAlive()` returns false.",
    "thread.join();",
    "Coordinating thread termination.",
    "Synchronizing on Thread instances in application code (conflicts with JVM join notifications).",
    "The JVM notifies all waiters on the Thread instance when it terminates, allowing join() to wait for completion via wait()."
  ]
]);
  addLearning("synchronization", "Synchronization", 'how', [
  [
    "How do you implement a thread-safe Producer-Consumer pattern using wait() and notifyAll()?",
    "Use a bounded queue protected by a lock object; producers wait in a while loop while full; consumers wait in a while loop while empty.",
    "After producing, notifyAll; after consuming, notifyAll.",
    "class BoundedBuffer {\n    private final Queue<Item> q = new LinkedList<>();\n    private final int cap = 10;\n    public synchronized void put(Item item) throws InterruptedException {\n        while (q.size() == cap) wait();\n        q.add(item);\n        notifyAll();\n    }\n    public synchronized Item get() throws InterruptedException {\n        while (q.isEmpty()) wait();\n        Item item = q.poll();\n        notifyAll();\n        return item;\n    }\n}",
    "Asynchronous worker queues and event ingestion buffers.",
    "Using `if` instead of `while` for queue size checks.",
    "Use synchronized methods on a bounded buffer, waiting in while loops when full/empty, and signaling via notifyAll()."
  ],
  [
    "How do you transfer money between two BankAccounts safely without deadlocks?",
    "Sort the two accounts by their unique account ID and acquire the locks in that deterministic order.",
    "Regardless of which account is the source or destination, both threads always acquire the lower-ID account lock first.",
    "Account first = acc1.id < acc2.id ? acc1 : acc2;\nAccount second = acc1.id < acc2.id ? acc2 : acc1;\nsynchronized(first) {\n    synchronized(second) {\n        acc1.withdraw(amt); acc2.deposit(amt);\n    }\n}",
    "Banking systems, distributed transactions, and database row locking.",
    "Acquiring `synchronized(from) { synchronized(to) { ... } }` directly (causes deadlock!).",
    "Order the locks by account ID and always acquire the lower-ID lock first to eliminate circular wait deadlocks."
  ],
  [
    "How do you detect a deadlock in a running Java application?",
    "Generate a thread dump using `jstack <pid>`, visual tools like JConsole/VisualVM, or invoke `ThreadMXBean.findDeadlockedThreads()` programmatically.",
    "Thread dumps print a dedicated 'Found one Java-level deadlock' section showing blocked threads and locked monitor addresses.",
    "jstack 12345 > dump.txt",
    "Production incident response and post-mortem analysis.",
    "Restarting servers blindly without capturing a thread dump.",
    "Generate a thread dump using `jstack` or VisualVM to inspect conflicting lock addresses and stack traces."
  ],
  [
    "How do you interrupt a thread properly in Java?",
    "Call `thread.interrupt()`; inside the thread's run loop, periodically check `Thread.currentThread().isInterrupted()` and exit cleanly.",
    "If catching `InterruptedException`, either rethrow it or restore the interrupted flag via `Thread.currentThread().interrupt()`.",
    "while (!Thread.currentThread().isInterrupted()) {\n    try { doWork(); Thread.sleep(100); } catch (InterruptedException e) {\n        Thread.currentThread().interrupt(); // Restore flag!\n        break;\n    }\n}",
    "Graceful shutdown of worker threads and executors.",
    "Swallowing InterruptedException without restoring the interrupted status flag.",
    "Check `isInterrupted()` in loops, and restore the flag via `Thread.currentThread().interrupt()` when catching InterruptedException."
  ],
  [
    "How do you create a reentrant read-write lock using `java.util.concurrent.locks.ReentrantReadWriteLock`?",
    "Instantiate `ReentrantReadWriteLock`; acquire `readLock().lock()` for read operations and `writeLock().lock()` for write operations.",
    "Multiple readers can read concurrently, but writers acquire exclusive access.",
    "ReentrantReadWriteLock rw = new ReentrantReadWriteLock();\nrw.readLock().lock(); try { return data; } finally { rw.readLock().unlock(); }",
    "Read-heavy in-memory caches.",
    "Forgetting to unlock in a finally block.",
    "Use `rwLock.readLock()` for shared reads and `rwLock.writeLock()` for exclusive writes, always unlocking in finally blocks."
  ],
  [
    "How do you use Condition variables instead of wait/notify?",
    "Use `Lock.newCondition()`; call `condition.await()` instead of `wait()`, and `condition.signal()` or `condition.signalAll()` instead of `notify()`.",
    "Allows having multiple separate wait-sets on a single lock (e.g. `notFull` and `notEmpty`), eliminating spurious wakeups across producers and consumers.",
    "Lock lock = new ReentrantLock();\nCondition notEmpty = lock.newCondition();\nCondition notFull = lock.newCondition();",
    "Custom thread-safe queues and resource pools.",
    "Using wait() on a Condition object (must call await()).",
    "Use `Condition.await()` and `signal()` on explicit ReentrantLocks to maintain distinct producer and consumer wait-sets."
  ],
  [
    "How do you implement a double-checked locking singleton with synchronization?",
    "Declare the instance variable `private static volatile Singleton instance`; check if null, synchronize on the class, check if null again, and instantiate.",
    "The `volatile` keyword is mandatory to prevent instruction reordering from publishing a half-initialized object.",
    "if (instance == null) {\n    synchronized(Singleton.class) {\n        if (instance == null) instance = new Singleton();\n    }\n}",
    "Lazy singleton initialization.",
    "Omitting the `volatile` keyword on the instance variable.",
    "Use double-checked null checks with a `volatile` instance variable and a synchronized block on the class."
  ],
  [
    "How do you use CountDownLatch to wait for multiple threads to complete?",
    "Instantiate `new CountDownLatch(count)`; worker threads call `latch.countDown()` upon finishing, and the master thread calls `latch.await()` to block until count hits 0.",
    "Cannot be reset (use CyclicBarrier if reuse is needed).",
    "CountDownLatch latch = new CountDownLatch(5);\n// workers execute latch.countDown()\nlatch.await(); // waits for all 5 to complete",
    "Coordinating parallel task startup or completion.",
    "Calling await() without handling timeouts.",
    "Initialize `CountDownLatch(n)`, workers call `countDown()`, and the coordinator blocks on `latch.await()`."
  ],
  [
    "How do you use Semaphore to limit concurrent access to a resource?",
    "Instantiate `new Semaphore(permits)`; threads call `acquire()` before accessing the resource and `release()` in a finally block after finishing.",
    "Limits maximum concurrent access to a fixed number of permits.",
    "Semaphore sem = new Semaphore(3); // max 3 concurrent threads\nsem.acquire(); try { execute(); } finally { sem.release(); }",
    "Rate limiting, connection pooling, and throttling API calls.",
    "Forgetting to release the permit in a finally block.",
    "Use `Semaphore(permits)` to restrict concurrent access, calling `acquire()` before and `release()` in finally."
  ],
  [
    "How do you implement a graceful thread shutdown hook in Java?",
    "Register a shutdown thread using `Runtime.getRuntime().addShutdownHook(new Thread(cleanupTask))`.",
    "The JVM executes all registered hooks when receiving a SIGTERM signal before exiting.",
    "Runtime.getRuntime().addShutdownHook(new Thread(() -> {\n    pool.shutdown();\n    db.close();\n}));",
    "Graceful container shutdown in Kubernetes and Docker.",
    "Performing heavy, blocking, or non-terminating operations in shutdown hooks.",
    "Register a cleanup thread with `Runtime.getRuntime().addShutdownHook()` to close connections during SIGTERM."
  ]
]);
  addQuizzes("synchronization", "Synchronization", [
  [
    "output",
    "What happens when calling wait() without a synchronized block?",
    "public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Object lock = new Object();\n        lock.wait();\n    }\n}",
    [
      "IllegalMonitorStateException",
      "Waits indefinitely",
      "NullPointerException",
      "Compilation error"
    ],
    0,
    "Calling wait() without holding the object's monitor throws IllegalMonitorStateException immediately."
  ],
  [
    "output",
    "What is the output of this reentrant synchronization code?",
    "class ReentrantDemo {\n    synchronized void m1() {\n        System.out.print(\"m1 \");\n        m2();\n    }\n    synchronized void m2() {\n        System.out.print(\"m2 \");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new ReentrantDemo().m1();\n    }\n}",
    [
      "m1 m2 ",
      "Deadlock",
      "m1 ",
      "IllegalMonitorStateException"
    ],
    0,
    "Java intrinsic locks are reentrant: the thread already holds the monitor on the instance, so it can enter m2() without deadlocking, printing 'm1 m2 '."
  ],
  [
    "output",
    "What is the output of this static vs instance lock code?",
    "class LockDemo {\n    static synchronized void s1() { System.out.print(\"S1 \"); }\n    synchronized void i1() { System.out.print(\"I1 \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        LockDemo.s1();\n        new LockDemo().i1();\n    }\n}",
    [
      "S1 I1 ",
      "Deadlock",
      "I1 S1 ",
      "Compilation error"
    ],
    0,
    "Static synchronized methods lock on the Class object (LockDemo.class), while instance synchronized methods lock on the instance (this); they do not contend with each other, printing 'S1 I1 '."
  ],
  [
    "output",
    "What happens when an interrupted thread sleeps?",
    "public class Main {\n    public static void main(String[] args) {\n        Thread.currentThread().interrupt();\n        try {\n            Thread.sleep(1000);\n            System.out.println(\"Slept\");\n        } catch (InterruptedException e) {\n            System.out.println(\"Caught\");\n        }\n    }\n}",
    [
      "Caught",
      "Slept",
      "Waits 1 second then prints Caught",
      "Compilation error"
    ],
    0,
    "Thread.sleep() immediately checks the interrupted status flag; because it is already set, it clears the flag and throws InterruptedException immediately."
  ],
  [
    "output",
    "What is the output of this interrupted flag restoration code?",
    "public class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread(() -> {\n            try {\n                Thread.sleep(5000);\n            } catch (InterruptedException e) {\n                System.out.print(Thread.currentThread().isInterrupted() + \" \");\n                Thread.currentThread().interrupt();\n                System.out.print(Thread.currentThread().isInterrupted());\n            }\n        });\n        t.start();\n        t.interrupt();\n    }\n}",
    [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    0,
    "When InterruptedException is thrown, the JVM clears the interrupted flag (isInterrupted() returns false). Calling interrupt() restores the flag (returns true), printing 'false true'."
  ],
  [
    "what",
    "What internal mechanism does every Java object possess to support synchronization?",
    null,
    [
      "An intrinsic lock (monitor)",
      "A volatile pointer",
      "A thread pool",
      "A semaphore"
    ],
    0,
    "Every Java object has an intrinsic lock, also known as a monitor."
  ],
  [
    "what",
    "What exception is thrown when `wait()` is called outside a synchronized block?",
    null,
    [
      "IllegalMonitorStateException",
      "InterruptedException",
      "IllegalStateException",
      "NullPointerException"
    ],
    0,
    "Calling wait(), notify(), or notifyAll() without holding the monitor throws IllegalMonitorStateException."
  ],
  [
    "what",
    "What is the key difference between `Thread.sleep()` and `Object.wait()`?",
    null,
    [
      "wait() releases the monitor lock, whereas sleep() holds the lock",
      "sleep() releases the lock",
      "wait() cannot be interrupted",
      "sleep() requires a synchronized block"
    ],
    0,
    "wait() releases the lock so other threads can enter; sleep() holds all acquired locks."
  ],
  [
    "what",
    "Why must `wait()` always be called inside a `while` loop?",
    null,
    [
      "To protect against spurious wakeups and verify the condition is still true upon waking",
      "Because Java does not allow if statements with wait()",
      "To create an infinite loop",
      "To prevent class loading errors"
    ],
    0,
    "A while loop re-checks the condition upon waking, safeguarding against spurious wakeups and race conditions."
  ],
  [
    "what",
    "Which thread state represents a thread waiting to acquire an intrinsic monitor lock held by another thread?",
    null,
    [
      "BLOCKED",
      "WAITING",
      "TIMED_WAITING",
      "RUNNABLE"
    ],
    0,
    "A thread is in the BLOCKED state when waiting to enter a synchronized block or method."
  ],
  [
    "why",
    "Why should synchronized blocks lock on private final objects rather than `this`?",
    null,
    [
      "It encapsulates the lock, preventing external code from locking on the instance and causing deadlocks",
      "Private objects compile to faster bytecode",
      "Locking on this is deprecated in Java 17",
      "To prevent garbage collection of the lock"
    ],
    0,
    "Private lock objects cannot be accessed by external classes, preventing accidental lock contention or deadlock."
  ],
  [
    "why",
    "Why is synchronizing on a `String` literal considered an anti-pattern?",
    null,
    [
      "String literals are interned in a shared pool, causing unrelated classes to contend on the exact same lock",
      "Strings cannot have monitors",
      "String synchronization throws ClassCastException",
      "Strings are immutable"
    ],
    0,
    "String literals share instances across the JVM, leading to accidental application-wide lock contention."
  ],
  [
    "why",
    "Why does `notifyAll()` prevent lost-signal deadlocks compared to `notify()`?",
    null,
    [
      "It wakes all waiting threads, guaranteeing that any thread whose condition is satisfied can proceed",
      "notifyAll() executes in parallel",
      "notifyAll() bypasses monitor checks",
      "notifyAll() runs in native code"
    ],
    0,
    "notifyAll() avoids lost signals where notify() wakes a thread that cannot proceed while leaving the eligible thread asleep."
  ],
  [
    "why",
    "Why was `Thread.stop()` deprecated in Java?",
    null,
    [
      "It forcibly unlocks all monitors, leaving shared objects in corrupted, half-mutated states",
      "Because it is too slow",
      "It only worked on single-core CPUs",
      "It causes OutOfMemoryError"
    ],
    0,
    "Thread.stop() forcibly terminates the thread, releasing locks without completing critical updates and corrupting state."
  ],
  [
    "why",
    "Why does ordering lock acquisitions eliminate deadlocks?",
    null,
    [
      "It breaks the Circular Wait condition; all threads acquire locks in the same sequence",
      "It turns locks into semaphores",
      "It disables context switching",
      "It allows threads to share locks"
    ],
    0,
    "Consistent lock acquisition ordering mathematically eliminates the possibility of circular wait."
  ],
  [
    "how",
    "How do you implement a safe double-checked locking singleton?",
    null,
    [
      "Use a volatile instance variable and synchronize on the Class object during creation",
      "Synchronize the getInstance() method directly",
      "Use an anonymous inner class",
      "Mark the constructor volatile"
    ],
    0,
    "Double-checked locking requires a `volatile` instance variable to prevent instruction reordering."
  ],
  [
    "how",
    "How do you coordinate worker threads to wait for each other at a common barrier repeatedly?",
    null,
    [
      "Use java.util.concurrent.CyclicBarrier",
      "Use CountDownLatch",
      "Use Thread.sleep()",
      "Use Semaphore"
    ],
    0,
    "CyclicBarrier allows a set of threads to wait for each other at a common barrier point repeatedly."
  ],
  [
    "how",
    "How do you check if the current thread has been interrupted without clearing its interrupted flag?",
    null,
    [
      "Thread.currentThread().isInterrupted()",
      "Thread.interrupted()",
      "Thread.isAlive()",
      "Thread.getStatus()"
    ],
    0,
    "`isInterrupted()` inspects the flag; static `Thread.interrupted()` inspects and clears the flag."
  ],
  [
    "how",
    "How do you restrict concurrent access to a resource to at most 5 threads?",
    null,
    [
      "Use java.util.concurrent.Semaphore with 5 permits",
      "Use a synchronized block",
      "Use CountDownLatch(5)",
      "Use volatile int count = 5"
    ],
    0,
    "A Semaphore initialized with 5 permits limits concurrent access to 5 threads."
  ],
  [
    "how",
    "How do you wake up all threads waiting on a monitor safely?",
    null,
    [
      "Call lock.notifyAll() inside a synchronized block on that monitor",
      "Call Thread.notifyAll()",
      "Call System.notify()",
      "Interrupt all threads"
    ],
    0,
    "`notifyAll()` invoked on the monitor object inside a synchronized block wakes all waiting threads."
  ]
]);

  // ==========================================
  // TOPIC: volatile-atomic (Volatile and Atomic Classes)
  // ==========================================
  addTheory("volatile-atomic", {
  "introduction": "The Java Memory Model (JMM) defines how threads interact through memory. Due to CPU caches and compiler instruction reordering, updates made by one thread may not be immediately visible to others. The volatile keyword guarantees visibility and ordering, while atomic classes in java.util.concurrent.atomic leverage hardware Compare-And-Swap (CAS) to provide lock-free atomicity.",
  "sections": [
    {
      "title": "1. The Java Memory Model: Visibility & Reordering",
      "summary": "Modern CPUs use L1/L2 caches and reorder instructions; JMM formalizes memory visibility.",
      "points": [
        "Visibility Problem: A write by Thread 1 to a variable may remain in CPU L1/L2 cache and never reach main memory, so Thread 2 reading from another core sees stale data indefinitely.",
        "Instruction Reordering: The compiler, JIT, and CPU hardware reorder instructions to maximize pipeline throughput, as long as single-threaded behavior (as-if-serial) is preserved.",
        "The volatile keyword enforces two things: 1. Direct reads and writes to main memory (visibility). 2. Inserts memory barriers (fences) preventing reordering across the volatile access (Happens-Before relationship).",
        "What volatile does NOT do: Volatile does NOT provide atomicity! `count++` is three distinct operations (read, increment, write); if two threads execute `count++` on a volatile int, race conditions still cause lost updates."
      ],
      "nuances": [
        "Volatile is suitable for single-writer flags or status indicators, but insufficient for read-modify-write compound operations."
      ],
      "code": "private volatile boolean running = true; // Guaranteed visible to all threads\npublic void stop() { running = false; }"
    },
    {
      "title": "2. Lock-Free Hardware CAS & Atomic Classes",
      "summary": "Compare-And-Swap (CAS) enables lock-free atomic updates directly in CPU hardware.",
      "points": [
        "CAS is a single CPU instruction (`cmpxchg` on x86) that takes an expected value and a new value: if the memory contains the expected value, it updates it to the new value atomically.",
        "`AtomicInteger`, `AtomicLong`, `AtomicBoolean`, `AtomicReference` implement lock-free operations using CAS loops.",
        "ABA Problem: A value changes from A to B and back to A; CAS succeeds even though the value changed in between. Resolved using `AtomicStampedReference` (which pairs values with an integer version/stamp).",
        "`LongAdder` & `DoubleAdder`: Under high multi-threaded contention, AtomicLong bottlenecks on cache coherency. LongAdder uses striped internal cells, allowing threads to update different cells without contention."
      ],
      "nuances": [
        "Use LongAdder for high-frequency write metrics/counters; use AtomicLong when an exact sequential sequence or compareAndSet is required."
      ],
      "code": "AtomicInteger counter = new AtomicInteger(0);\ncounter.incrementAndGet(); // Lock-free atomic increment via CAS\n\nLongAdder adder = new LongAdder(); // High-throughput striped counter\nadder.increment();"
    }
  ],
  "takeaways": [
    "volatile guarantees memory visibility and prevents instruction reordering, but does NOT guarantee atomicity for compound operations like count++.",
    "Atomic classes use hardware CAS to achieve lock-free thread-safe updates without thread suspension.",
    "Prefer LongAdder over AtomicLong in high-concurrency write-heavy metrics collection to eliminate cache line contention."
  ]
});
  addLearning("volatile-atomic", "Volatile and Atomic Classes", 'what', [
  [
    "What does the `volatile` keyword do in Java?",
    "The `volatile` keyword guarantees that reads and writes to that variable go directly to main memory, ensuring immediate visibility across all threads and preventing instruction reordering.",
    "It establishes a Happens-Before relationship in the Java Memory Model.",
    "private volatile boolean shutdownRequested;",
    "Stop flags, status indicators, and double-checked locking instances.",
    "Assuming volatile makes `count++` thread-safe (it does not!).",
    "`volatile` guarantees memory visibility across threads and prevents compiler/CPU instruction reordering."
  ],
  [
    "Why is `count++` not thread-safe even if `count` is declared `volatile`?",
    "`count++` is a compound operation consisting of three distinct bytecode steps: 1. Read count from memory, 2. Increment value in CPU register, 3. Write value back to memory.",
    "Two threads can read the same value simultaneously, increment it, and write back, losing one update.",
    "volatile int count = 0; // count++ causes race condition",
    "Understanding atomicity vs visibility in interviews.",
    "Believing volatile provides atomic operations.",
    "count++ is a three-step read-modify-write operation; volatile only guarantees visibility, not mutual exclusion during the steps."
  ],
  [
    "What is Compare-And-Swap (CAS)?",
    "CAS is an atomic hardware-level CPU instruction that compares the contents of a memory location with a given expected value, and modifies it to a new value only if they match.",
    "If another thread modified the value, CAS fails and returns false, allowing the caller to retry in a loop without acquiring OS locks.",
    "`cmpxchg` instruction on x86 processors.",
    "Foundational mechanism behind all Java atomic classes and concurrent data structures.",
    "Assuming CAS requires kernel context switching (CAS executes entirely in user-space hardware).",
    "CAS is an atomic CPU instruction that updates a memory location only if it matches an expected value, enabling lock-free algorithms."
  ],
  [
    "What are the Atomic classes in Java?",
    "Classes in `java.util.concurrent.atomic` (`AtomicInteger`, `AtomicLong`, `AtomicBoolean`, `AtomicReference`) that provide lock-free, thread-safe operations on single variables using CAS.",
    "They provide atomic methods like `incrementAndGet()`, `compareAndSet()`, and `updateAndGet()`.",
    "AtomicInteger idGenerator = new AtomicInteger();",
    "Sequence number generation, reference swaps, metrics, and state machines.",
    "Using synchronized blocks when a simple AtomicInteger is sufficient.",
    "Atomic classes provide lock-free atomic operations on single variables using hardware CAS instructions."
  ],
  [
    "What is the ABA problem in concurrent programming?",
    "The ABA problem occurs when thread 1 reads value A, thread 2 changes A to B and then back to A, and thread 1 executes CAS; the CAS succeeds because the value is still A, unaware that state changed in between.",
    "In pointer-based structures, this can cause dangling references or memory reuse bugs.",
    "Resolved in Java using `AtomicStampedReference`.",
    "Lock-free stacks and linked queue memory recycling.",
    "Assuming primitive integer counters suffer from the ABA problem (affects object pointer structures).",
    "The ABA problem occurs when a value changes from A to B and back to A, causing CAS to succeed without detecting intermediate mutations."
  ],
  [
    "What is `AtomicStampedReference`?",
    "It is an atomic class that pairs an object reference with an integer version/stamp, updating both atomically using CAS.",
    "It eliminates the ABA problem by ensuring that even if the reference returns to A, the stamp has incremented.",
    "AtomicStampedReference<Node> ref = new AtomicStampedReference<>(head, 0);",
    "Lock-free linked stacks and memory management.",
    "Using AtomicReference when ABA mutation detection is required.",
    "`AtomicStampedReference` pairs a reference with a version stamp to prevent the ABA problem in lock-free algorithms."
  ],
  [
    "What is `LongAdder` and how does it differ from `AtomicLong`?",
    "`LongAdder` is a high-concurrency counter (Java 8+) that uses an array of striped cell counters to distribute writes across threads, while `AtomicLong` forces all threads to contend on a single variable.",
    "Under heavy multi-threaded contention, AtomicLong wastes CPU cycles on failing CAS retries; LongAdder scales linearly with threads.",
    "LongAdder hits = new LongAdder(); hits.increment();",
    "High-throughput metric collectors, web analytics, request counters.",
    "Using LongAdder when you need an exact sequential sequence generator (use AtomicLong for sequences).",
    "`LongAdder` stripes counts across multiple cell variables to eliminate CPU cache line contention, vastly outperforming AtomicLong under heavy write load."
  ],
  [
    "What is a Memory Barrier (Memory Fence)?",
    "A memory barrier is a hardware CPU instruction that enforces an ordering constraint on memory operations before and after the barrier.",
    "The JVM inserts memory barriers (LoadLoad, LoadStore, StoreStore, StoreLoad) when compiling volatile reads and writes to prevent hardware reordering.",
    "Inserted automatically by JIT compiler.",
    "Low-level JVM hardware memory coherence.",
    "Writing memory barriers manually in Java (handled transparently by the JVM).",
    "A memory barrier is a CPU instruction that prevents hardware and compiler reordering of memory reads and writes across the barrier."
  ],
  [
    "What is the Happens-Before relationship in the Java Memory Model?",
    "It is a formal guarantee that memory writes by one action are guaranteed to be visible to another action.",
    "For example: A unlock on a monitor happens-before every subsequent lock on the same monitor; a write to a volatile variable happens-before every subsequent read of that variable.",
    "JMM specification Section 17.4.5.",
    "Reasoning about concurrent program correctness without deadlocks.",
    "Assuming statements in code execute in strict source-code order across threads without synchronization.",
    "The Happens-Before relationship guarantees that updates made by one thread are visibly observed by another thread without data races."
  ],
  [
    "What is `VarHandle` in Java 9+?",
    "`VarHandle` is a dynamic, strongly typed reference to a variable that provides fine-grained access modes (plain, opaque, release/acquire, volatile) and atomic CAS operations.",
    "It is the modern, safe, high-performance replacement for `sun.misc.Unsafe` field updates.",
    "private static final VarHandle VALUE;\nVALUE.compareAndSet(this, expected, update);",
    "Advanced low-level library and framework development (used inside java.util.concurrent).",
    "Using VarHandle for simple everyday application code (use Atomic classes instead).",
    "`VarHandle` is Java 9's safe, standardized replacement for Unsafe, providing fine-grained memory access modes and atomic CAS operations."
  ]
]);
  addLearning("volatile-atomic", "Volatile and Atomic Classes", 'why', [
  [
    "Why does instruction reordering occur in the JVM and CPU?",
    "CPUs and JIT compilers reorder independent instructions to optimize instruction pipelining, utilize idle CPU execution units, and avoid memory bus stalls.",
    "Reordering preserves single-threaded behavior (as-if-serial semantics), but can cause catastrophic race conditions in multi-threaded code unless memory barriers are present.",
    "JMM volatile and synchronized insert fences to limit reordering.",
    "Modern CPU superscalar execution architectures.",
    "Assuming instructions always execute in literal source code order in hardware.",
    "Instruction reordering maximizes CPU pipelining and throughput, but must be constrained by volatile/synchronized to protect concurrent memory integrity."
  ],
  [
    "Why does `AtomicLong` degrade under heavy multi-threaded write contention?",
    "All threads attempt to CAS update the exact same 64-bit memory address on the heap, triggering CPU cache line bouncing (MESI protocol invalidations).",
    "Most threads fail their CAS attempts and spin in continuous retry loops, burning 100% CPU time without making forward progress.",
    "Solved by using `LongAdder`.",
    "High-throughput telemetry and request counting.",
    "Using AtomicLong in high-frequency multi-threaded metric collectors.",
    "AtomicLong suffers from CPU cache line contention and spinning CAS retries when dozens of threads update the same memory location simultaneously."
  ],
  [
    "Why is `volatile` required in Double-Checked Locking singletons?",
    "The instruction `instance = new Singleton()` involves three steps: 1. Allocate memory, 2. Run constructor, 3. Assign reference to instance.",
    "Without `volatile`, the CPU can reorder steps 2 and 3, publishing the reference to `instance` BEFORE the constructor finishes running! Another thread reading instance sees a non-null, half-initialized object.",
    "volatile enforces a StoreStore barrier ensuring constructor completes before reference is published.",
    "Classic concurrency interview question.",
    "Writing double-checked locking without the volatile keyword.",
    "Volatile prevents instruction reordering between object construction and reference assignment, ensuring threads never observe half-initialized objects."
  ],
  [
    "Why are atomic classes called 'lock-free' instead of 'wait-free'?",
    "Lock-free means at least one thread in the system makes forward progress at any time, but individual threads may fail their CAS and loop repeatedly.",
    "Wait-free is a stronger guarantee where EVERY thread makes forward progress in a bounded number of steps without spinning.",
    "Atomic classes use CAS loops (`while (!compareAndSet(...))`).",
    "Theoretical concurrent algorithm classification.",
    "Calling AtomicInteger wait-free.",
    "Atomic classes are lock-free because system-wide progress is guaranteed, but individual threads may spin in CAS retry loops."
  ],
  [
    "Why can a 64-bit `long` or `double` read/write be non-atomic on 32-bit JVMs?",
    "On 32-bit architectures, writing a 64-bit value requires two separate 32-bit write operations (high 32 bits, then low 32 bits).",
    "Another thread reading concurrently can observe a 'word tearing' corruption where high bits are new and low bits are old.",
    "Declaring `volatile long` or `volatile double` forces the JVM to treat 64-bit reads/writes as atomic even on 32-bit CPUs.",
    "Low-level system architecture and 32-bit embedded JVMs.",
    "Assuming all primitive writes are atomic by default.",
    "On 32-bit JVMs, 64-bit longs/doubles require two write operations; volatile guarantees atomic 64-bit reads and writes."
  ],
  [
    "Why does `LongAccumulator` extend `LongAdder`?",
    "`LongAdder` only supports addition (`sum()`), whereas `LongAccumulator` allows passing any arbitrary binary operator function (like `Math.max`, `Math.min`, multiplication).",
    "It applies striped cell distribution to any associative, commutative operation.",
    "LongAccumulator max = new LongAccumulator(Long::max, 0L);",
    "High-throughput concurrent statistics (tracking max latency, min price).",
    "Using synchronized blocks to find maximum latency across threads.",
    "LongAccumulator generalizes LongAdder's striped concurrency to support arbitrary binary mathematical functions like max or multiply."
  ],
  [
    "Why does `AtomicReferenceFieldUpdater` exist alongside `AtomicReference`?",
    "Creating an `AtomicReference` object for every node in a linked structure allocates an extra wrapper object on the heap for every single node.",
    "`AtomicReferenceFieldUpdater` is a single static helper that performs CAS directly on a `volatile` field in the target class, saving massive memory.",
    "private static final AtomicReferenceFieldUpdater<Node, Node> NEXT = ...",
    "High-performance data structures (ConcurrentLinkedQueue, Netty).",
    "Allocating millions of AtomicReference wrappers.",
    "AtomicReferenceFieldUpdater performs atomic CAS directly on volatile fields, eliminating the object allocation overhead of AtomicReference wrappers."
  ],
  [
    "Why is `AtomicBoolean` useful for one-time initialization flags?",
    "It allows multiple threads to attempt initialization concurrently while guaranteeing that exactly ONE thread executes the setup via `compareAndSet(false, true)`.",
    "Eliminates synchronized blocks for one-time initialization checks.",
    "if (initialized.compareAndSet(false, true)) { doOneTimeInit(); }",
    "Circuit breakers, resource connection setup, graceful shutdown triggers.",
    "Using a volatile boolean with `if (!init) { init = true; }` (has a race condition!).",
    "compareAndSet(false, true) executes check-and-set atomically in hardware, guaranteeing only one thread performs one-time initialization."
  ],
  [
    "Why does `ThreadLocalRandom` outperform `java.util.Random` in concurrent code?",
    "`java.util.Random` shares an internal `AtomicLong` seed across all threads, causing massive CAS contention and performance collapse under concurrency.",
    "`ThreadLocalRandom` maintains an independent seed inside each thread's Thread object, achieving completely lock-free, zero-contention random number generation.",
    "int r = ThreadLocalRandom.current().nextInt(100);",
    "Monte Carlo simulations, load balancing, randomized retry backoffs.",
    "Sharing a single java.util.Random instance across worker thread pools.",
    "java.util.Random bottlenecks on a shared atomic seed; ThreadLocalRandom gives each thread its own independent seed with zero contention."
  ],
  [
    "Why does `lazySet()` exist in atomic classes?",
    "`set()` performs a volatile write (with expensive StoreLoad memory barrier); `lazySet()` performs a relaxed write with only a StoreStore barrier.",
    "It guarantees that previous writes are ordered, but allows the write to become visible to other threads eventually (within a few nanoseconds) rather than immediately, saving CPU cycles.",
    "atomicRef.lazySet(null);",
    "High-performance lock-free queues (Disruptor, Netty, JCTools).",
    "Using lazySet when immediate visibility is strictly required.",
    "lazySet() provides a relaxed write that avoids expensive memory fences when immediate visibility is not strictly required."
  ]
]);
  addLearning("volatile-atomic", "Volatile and Atomic Classes", 'how', [
  [
    "How do you implement an atomic counter without synchronized blocks?",
    "Use `AtomicInteger` or `AtomicLong` and invoke `incrementAndGet()` or `addAndGet()`.",
    "The operation executes in hardware using atomic CAS instructions without acquiring locks.",
    "AtomicLong counter = new AtomicLong();\nlong val = counter.incrementAndGet();",
    "Request counters, sequence IDs, and performance metrics.",
    "Using `volatile int count; count++;` (causes lost updates).",
    "Use `AtomicInteger.incrementAndGet()` to update counters atomically using lock-free hardware CAS."
  ],
  [
    "How do you use `AtomicReference` to update state atomically?",
    "Call `compareAndSet(expectedState, newState)` in a loop, or use `updateAndGet(fn)` in Java 8+.",
    "Guarantees that state is only updated if another thread hasn't modified it in the meantime.",
    "AtomicReference<State> state = new AtomicReference<>(State.IDLE);\nstate.updateAndGet(curr -> (curr == State.IDLE) ? State.BUSY : curr);",
    "State machines, lock-free queues, and circuit breaker patterns.",
    "Getting the reference and setting it separately without CAS.",
    "Use `atomicRef.updateAndGet(fn)` or `compareAndSet()` to perform atomic lock-free state transitions."
  ],
  [
    "How do you implement an atomic rate limiter using `LongAdder`?",
    "Maintain a `LongAdder` for the current second window; call `increment()` and verify if `sum()` exceeds the threshold.",
    "Reset the counter when the second rolls over.",
    "LongAdder requests = new LongAdder();\nrequests.increment();\nif (requests.sum() > MAX_RPS) reject();",
    "API gateway rate limiting and DDoS mitigation.",
    "Using single AtomicInteger under heavy 100,000+ RPS contention.",
    "Use `LongAdder.increment()` and `sum()` to track request rates across multiple threads with minimal contention."
  ],
  [
    "How do you prevent the ABA problem using `AtomicStampedReference`?",
    "Initialize with the object and an initial integer stamp; when updating, verify both the expected reference AND the expected stamp.",
    "Every update increments the stamp, ensuring intermediate changes are detected.",
    "AtomicStampedReference<Node> ref = new AtomicStampedReference<>(head, 0);\nint[] stamp = new int[1];\nNode curr = ref.get(stamp);\nboolean updated = ref.compareAndSet(curr, next, stamp[0], stamp[0] + 1);",
    "Lock-free memory reuse and lock-free linked stacks.",
    "Using plain AtomicReference in systems where nodes are recycled.",
    "Use `AtomicStampedReference.compareAndSet(expectedRef, newRef, expectedStamp, newStamp)` to validate versions alongside references."
  ],
  [
    "How do you implement a non-blocking spin lock using `AtomicBoolean`?",
    "Create an `AtomicBoolean lock = new AtomicBoolean(false)`; in lock(), spin calling `while (!lock.compareAndSet(false, true))`.",
    "In unlock(), set the lock to false: `lock.set(false)`.",
    "public void lock() { while (!state.compareAndSet(false, true)) { Thread.onSpinWait(); } }\npublic void unlock() { state.set(false); }",
    "Ultra-low-latency spin locks held for under 100 nanoseconds.",
    "Using spin locks for operations that perform slow I/O (burns 100% CPU!).",
    "Use an `AtomicBoolean` with a CAS loop (`compareAndSet(false, true)`) and `Thread.onSpinWait()` for short-duration spin locks."
  ],
  [
    "How does `Thread.onSpinWait()` optimize CAS retry loops in Java 9+?",
    "It hints to the CPU that the thread is in a busy-wait spin loop, allowing the processor to optimize power consumption and reduce core pipeline stalls.",
    "Translates to the `PAUSE` instruction on x86 processors.",
    "while (!flag.compareAndSet(false, true)) {\n    Thread.onSpinWait(); // CPU pause hint\n}",
    "High-performance spin locks and low-latency ring buffers.",
    "Writing empty `while(!cas)` loops without CPU pause hints.",
    "Call `Thread.onSpinWait()` inside CAS spin loops to execute the hardware PAUSE instruction and reduce pipeline stalls."
  ],
  [
    "How do you track max values across multiple threads using `LongAccumulator`?",
    "Instantiate `new LongAccumulator(Long::max, Long.MIN_VALUE)`; call `accumulate(val)` from concurrent threads, and inspect `get()`.",
    "Uses striped cells to track maximum values without lock contention.",
    "LongAccumulator maxLatency = new LongAccumulator(Long::max, 0L);\nmaxLatency.accumulate(responseLatency);",
    "Latency monitoring and financial high-water mark tracking.",
    "Using synchronized blocks to update maximum values.",
    "Use `new LongAccumulator(Long::max, initial)` and call `accumulate(val)` for lock-free maximum value tracking."
  ],
  [
    "How do you generate secure random numbers without thread contention?",
    "Use `ThreadLocalRandom.current().nextInt()` for non-cryptographic high-speed needs, or use thread-isolated `SecureRandom` instances for cryptography.",
    "Avoid sharing a single `Random` or `SecureRandom` across multiple threads.",
    "int dice = ThreadLocalRandom.current().nextInt(1, 7);",
    "Load balancing, randomized retry delays, and UUID generation.",
    "Sharing a single `java.util.Random` across all worker threads.",
    "Use `ThreadLocalRandom.current()` for high-throughput concurrent random generation without shared lock contention."
  ],
  [
    "How do you update a volatile field atomically using `AtomicIntegerFieldUpdater`?",
    "Declare the target field `public volatile int value;` and create a static final updater using `AtomicIntegerFieldUpdater.newUpdater(Class, fieldName)`.",
    "Allows atomic updates without wrapping the integer in an object.",
    "class Target { public volatile int count; }\nstatic final AtomicIntegerFieldUpdater<Target> UPDATER = AtomicIntegerFieldUpdater.newUpdater(Target.class, \"count\");\nUPDATER.incrementAndGet(targetInstance);",
    "Netty byte buffer reference counting.",
    "Declaring the target field private or non-volatile (causes reflection errors).",
    "Declare field `public volatile int` and call `AtomicIntegerFieldUpdater.newUpdater()` for zero-allocation atomic updates."
  ],
  [
    "How do you implement a lock-free Stack using `AtomicReference` (Treiber Stack)?",
    "Represent the top node with an `AtomicReference<Node>`; in `push()`, create a new node, point its next to current top, and CAS current top to new node in a loop.",
    "In `pop()`, read top, and CAS top to `top.next` in a loop.",
    "public void push(T val) {\n    Node<T> node = new Node<>(val);\n    do { node.next = top.get(); } while (!top.compareAndSet(node.next, node));\n}",
    "Classic computer science lock-free data structure.",
    "Updating top without a CAS retry loop.",
    "Use an `AtomicReference<Node>` for the head and loop CAS updates until successful."
  ]
]);
  addQuizzes("volatile-atomic", "Volatile and Atomic Classes", [
  [
    "output",
    "What happens when multiple threads execute count++ on a volatile variable?",
    "volatile int count = 0;\n// 10 threads each execute count++ 1000 times",
    [
      "count is likely less than 10,000 due to race conditions",
      "count is guaranteed to be 10,000",
      "Throws ConcurrentModificationException",
      "Compilation error"
    ],
    0,
    "volatile does not provide atomicity. count++ is a three-step read-modify-write operation; concurrent threads overwrite each other's increments, resulting in a count < 10,000."
  ],
  [
    "output",
    "What is the output of this AtomicInteger updateAndGet code?",
    "java.util.concurrent.atomic.AtomicInteger num = new java.util.concurrent.atomic.AtomicInteger(5);\nnum.updateAndGet(n -> n * 2);\nSystem.out.println(num.get());",
    [
      "10",
      "5",
      "Compilation error",
      "ClassCastException"
    ],
    0,
    "updateAndGet applies the function (5 * 2 = 10) atomically using CAS, printing 10."
  ],
  [
    "output",
    "What is the output of this AtomicBoolean compareAndSet code?",
    "java.util.concurrent.atomic.AtomicBoolean flag = new java.util.concurrent.atomic.AtomicBoolean(false);\nboolean r1 = flag.compareAndSet(false, true);\nboolean r2 = flag.compareAndSet(false, true);\nSystem.out.println(r1 + \" \" + r2 + \" \" + flag.get());",
    [
      "true false true",
      "true true true",
      "false false false",
      "Compilation error"
    ],
    0,
    "r1 succeeds (expected false matches, set to true). r2 fails (expected false does not match current true), returning false. Final state is true."
  ],
  [
    "output",
    "What is the output of this LongAdder accumulation code?",
    "java.util.concurrent.atomic.LongAdder adder = new java.util.concurrent.atomic.LongAdder();\nadder.add(10);\nadder.increment();\nSystem.out.println(adder.sum());",
    [
      "11",
      "10",
      "1",
      "Compilation error"
    ],
    0,
    "adder.add(10) sets value to 10; adder.increment() adds 1; adder.sum() evaluates to 11."
  ],
  [
    "output",
    "What happens in this AtomicStampedReference stamp comparison code?",
    "String s = \"A\";\njava.util.concurrent.atomic.AtomicStampedReference<String> ref = new java.util.concurrent.atomic.AtomicStampedReference<>(s, 1);\nboolean r = ref.compareAndSet(\"A\", \"B\", 0, 2);\nSystem.out.println(r + \" \" + ref.getReference());",
    [
      "false A",
      "true B",
      "false B",
      "Compilation error"
    ],
    0,
    "CAS fails because the expected stamp was 0, but current stamp is 1. The reference remains 'A', printing 'false A'."
  ],
  [
    "what",
    "What two guarantees does the `volatile` keyword provide in Java?",
    null,
    [
      "Memory visibility and instruction ordering (happens-before)",
      "Atomicity and mutual exclusion",
      "Thread pooling and execution",
      "Memory encryption"
    ],
    0,
    "volatile guarantees immediate visibility of writes to main memory and prevents instruction reordering."
  ],
  [
    "what",
    "What hardware instruction underlies lock-free atomic operations in Java?",
    null,
    [
      "Compare-And-Swap (CAS)",
      "SIMD vectorization",
      "DMA memory transfer",
      "Interrupt request (IRQ)"
    ],
    0,
    "Hardware Compare-And-Swap (CAS) instructions like cmpxchg enable atomic lock-free updates."
  ],
  [
    "what",
    "Which class is preferred over AtomicLong for high-concurrency write metrics?",
    null,
    [
      "java.util.concurrent.atomic.LongAdder",
      "java.util.concurrent.atomic.AtomicInteger",
      "volatile long",
      "java.util.Vector"
    ],
    0,
    "LongAdder uses striped cells to eliminate cache line contention under heavy write load."
  ],
  [
    "what",
    "Which class resolves the ABA problem in concurrent algorithms?",
    null,
    [
      "AtomicStampedReference",
      "AtomicReference",
      "AtomicInteger",
      "AtomicLong"
    ],
    0,
    "AtomicStampedReference pairs an object reference with an integer version stamp to detect ABA transitions."
  ],
  [
    "what",
    "Which CPU-pause hint was introduced in Java 9 for spin-wait loops?",
    null,
    [
      "Thread.onSpinWait()",
      "Thread.pause()",
      "Thread.yield()",
      "Thread.sleep()"
    ],
    0,
    "Thread.onSpinWait() hints to the CPU that the thread is in a spin loop, optimizing pipeline power and throughput."
  ],
  [
    "why",
    "Why does `volatile` NOT guarantee thread safety for `counter++`?",
    null,
    [
      "counter++ is a three-step read-modify-write operation; volatile only guarantees visibility, not mutual exclusion",
      "volatile only works on booleans",
      "volatile disables arithmetic operations",
      "counter++ causes memory leaks"
    ],
    0,
    "Volatile does not make compound operations atomic; concurrent reads and writes still collide."
  ],
  [
    "why",
    "Why does `LongAdder` scale better than `AtomicLong` under multi-threaded contention?",
    null,
    [
      "It distributes write updates across an array of striped counter cells, avoiding cache line bouncing",
      "It uses native C++ code",
      "It runs on GPU cores",
      "It does not track numbers"
    ],
    0,
    "Striped counter cells allow threads to update separate variables independently, eliminating CAS retry contention."
  ],
  [
    "why",
    "Why is `ThreadLocalRandom` preferred over `java.util.Random` in concurrent threads?",
    null,
    [
      "java.util.Random shares a single atomic seed causing CAS contention, whereas ThreadLocalRandom has per-thread seeds",
      "ThreadLocalRandom generates truly quantum random numbers",
      "java.util.Random is deprecated",
      "ThreadLocalRandom uses no memory"
    ],
    0,
    "java.util.Random contends on a single atomic seed, whereas ThreadLocalRandom provides thread-isolated seeds with zero contention."
  ],
  [
    "why",
    "Why is the `volatile` keyword essential in Double-Checked Locking singletons?",
    null,
    [
      "It prevents the compiler and CPU from publishing a half-initialized object reference before the constructor finishes",
      "To allow multiple singletons",
      "To make the constructor public",
      "To serialize the singleton"
    ],
    0,
    "Volatile enforces a memory barrier ensuring the constructor finishes before the reference pointer is published."
  ],
  [
    "why",
    "Why are atomic classes described as lock-free rather than wait-free?",
    null,
    [
      "System-wide progress is guaranteed, but individual threads may spin in CAS retry loops",
      "They use hidden synchronized locks",
      "They require thread suspension",
      "They can only run on single-core CPUs"
    ],
    0,
    "Lock-free ensures system-level progress, but individual threads can experience temporary spinning."
  ],
  [
    "how",
    "How do you atomically update a counter by adding a delta in Java?",
    null,
    [
      "Call atomicLong.addAndGet(delta)",
      "Call atomicLong.increment()",
      "Use atomicLong += delta",
      "Call atomicLong.set(atomicLong.get() + delta)"
    ],
    0,
    "`addAndGet(delta)` atomically adds the delta and returns the updated value using CAS."
  ],
  [
    "how",
    "How do you perform an atomic check-and-set to ensure one-time initialization?",
    null,
    [
      "Call atomicBoolean.compareAndSet(false, true)",
      "Use if (!flag) flag = true",
      "Call atomicBoolean.set(true)",
      "Use volatile boolean"
    ],
    0,
    "`compareAndSet(false, true)` succeeds for exactly one thread, ensuring one-time execution."
  ],
  [
    "how",
    "How do you track the maximum value observed across threads without synchronization?",
    null,
    [
      "Use LongAccumulator with Long::max",
      "Use AtomicLong with set()",
      "Use volatile long with Math.max",
      "Use LongAdder"
    ],
    0,
    "`new LongAccumulator(Long::max, 0)` provides high-throughput lock-free maximum tracking."
  ],
  [
    "how",
    "How do you atomically transform a value in an AtomicReference using a function in Java 8+?",
    null,
    [
      "Call atomicRef.updateAndGet(fn)",
      "Call atomicRef.set(fn.apply(atomicRef.get()))",
      "Use atomicRef.transform()",
      "Use atomicRef.apply()"
    ],
    0,
    "`updateAndGet(fn)` applies the transformation function in an atomic CAS loop."
  ],
  [
    "how",
    "How do you perform a relaxed write that avoids expensive StoreLoad fences when immediate visibility is not required?",
    null,
    [
      "Call atomicRef.lazySet(val)",
      "Call atomicRef.set(val)",
      "Call atomicRef.weakSet(val)",
      "Use plain assignment"
    ],
    0,
    "`lazySet()` provides a relaxed write that avoids costly memory fences when immediate visibility can be delayed slightly."
  ]
]);

  // ==========================================
  // TOPIC: executorservice (ExecutorService)
  // ==========================================
  addTheory("executorservice", {
  "introduction": "ExecutorService is the cornerstone of Java concurrent task execution in `java.util.concurrent`. It decouples task submission from task execution, manages worker thread lifecycles, and prevents resource exhaustion through thread pooling, queued task scheduling, and configurable rejection policies.",
  "sections": [
    {
      "title": "1. ThreadPoolExecutor Architecture & Core Parameters",
      "summary": "The 7 parameters governing ThreadPoolExecutor behavior and thread creation mechanics.",
      "points": [
        "1. `corePoolSize`: Minimum number of worker threads kept alive even if idle (unless `allowCoreThreadTimeOut(true)` is set).",
        "2. `maximumPoolSize`: Maximum allowable worker threads when the queue is saturated.",
        "3. `keepAliveTime` & `TimeUnit`: Maximum time excess idle threads (above core) wait for work before terminating.",
        "4. `BlockingQueue<Runnable>`: Queue holding tasks submitted while core threads are busy (e.g. `ArrayBlockingQueue`, `LinkedBlockingQueue`, `SynchronousQueue`).",
        "5. `ThreadFactory`: Factory for naming, setting priority, and creating daemon/non-daemon worker threads.",
        "6. `RejectedExecutionHandler`: Strategy invoked when pool and queue are saturated or when executor is shut down."
      ],
      "nuances": [
        "Crucial Execution Flow: A new thread is created only up to `corePoolSize`. Then tasks go to the `workQueue`. ONLY when `workQueue.offer()` fails (queue is full) does the pool spawn extra threads up to `maximumPoolSize`. If pool is at `maximumPoolSize` and queue is full, the rejection policy fires."
      ],
      "code": "ThreadPoolExecutor executor = new ThreadPoolExecutor(\n    4,                         // corePoolSize\n    10,                        // maximumPoolSize\n    60L, TimeUnit.SECONDS,     // keepAliveTime\n    new ArrayBlockingQueue<>(100), // bounded queue\n    new CustomThreadFactory(\"worker-\"),\n    new ThreadPoolExecutor.CallerRunsPolicy() // rejection policy\n);"
    },
    {
      "title": "2. Task Rejection Policies & Production Hazards",
      "summary": "Built-in rejection handlers and why Executors convenience factory methods are dangerous in production.",
      "points": [
        "`AbortPolicy` (Default): Throws `RejectedExecutionException`. Good for failing fast when overloaded.",
        "`CallerRunsPolicy`: Executes the task in the calling thread that invoked `submit()` or `execute()`. This throttles incoming task submission rate (natural backpressure).",
        "`DiscardPolicy`: Silently drops the rejected task without exception.",
        "`DiscardOldestPolicy`: Discards the oldest unhandled task in the queue and retries task submission.",
        "Executors Hazard (Alibaba/SonarQube Rule): `Executors.newFixedThreadPool()` uses unbounded `LinkedBlockingQueue` (Integer.MAX_VALUE), leading to OOM when tasks accumulate. `Executors.newCachedThreadPool()` allows up to Integer.MAX_VALUE threads, causing OS thread exhaustion and OOM."
      ],
      "nuances": [
        "In production services, always construct explicit `ThreadPoolExecutor` instances with bounded queues and appropriate rejection handlers."
      ],
      "code": "// CallerRunsPolicy provides natural backpressure:\nnew ThreadPoolExecutor.CallerRunsPolicy();"
    },
    {
      "title": "3. Lifecycle Management: Shutdown & Termination",
      "summary": "Orderly shutdown protocols vs abrupt termination.",
      "points": [
        "`shutdown()`: Stops accepting new tasks; permits queued and currently executing tasks to complete.",
        "`shutdownNow()`: Stops accepting new tasks, cancels queued tasks (returning `List<Runnable>`), and sends `Thread.interrupt()` to running workers.",
        "`isShutdown()`: Returns true if `shutdown()` or `shutdownNow()` has been invoked.",
        "`isTerminated()`: Returns true only after all tasks have finished and all worker threads have terminated.",
        "`awaitTermination(timeout, unit)`: Blocks the calling thread until all tasks complete or timeout expires."
      ],
      "nuances": [
        "Recommended two-phase shutdown pattern: Call `shutdown()`, wait with `awaitTermination()`, and fallback to `shutdownNow()` if tasks fail to stop in time."
      ],
      "code": "executor.shutdown();\ntry {\n    if (!executor.awaitTermination(60, TimeUnit.SECONDS)) {\n        executor.shutdownNow();\n        if (!executor.awaitTermination(60, TimeUnit.SECONDS))\n            System.err.println(\"Pool did not terminate\");\n    }\n} catch (InterruptedException ie) {\n    executor.shutdownNow();\n    Thread.currentThread().interrupt();\n}"
    }
  ],
  "takeaways": [
    "ThreadPoolExecutor queues tasks before growing past corePoolSize to maximumPoolSize.",
    "Avoid Executors.newFixedThreadPool and newCachedThreadPool in production due to unbounded queue/thread risks.",
    "Use CallerRunsPolicy to apply backpressure to submitting threads during traffic spikes.",
    "Always follow a two-phase shutdown (shutdown -> awaitTermination -> shutdownNow) to prevent orphan threads."
  ]
});
  addLearning("executorservice", "ExecutorService", 'what', [
  [
    "What is an `ExecutorService` in Java?",
    "An interface in `java.util.concurrent` that provides asynchronous task execution, thread lifecycle management, and future-based result tracking.",
    "It decouples task definition (`Runnable`/`Callable`) from execution mechanics (threads/pools).",
    "ExecutorService service = Executors.newSingleThreadExecutor();\nservice.submit(() -> System.out.println(\"Executed\"));",
    "Web servers processing concurrent HTTP requests.",
    "Creating raw `new Thread()` instances for every user request.",
    "ExecutorService is the standard concurrent task management abstraction in Java that manages thread pools and asynchronous execution."
  ],
  [
    "What is the difference between `submit()` and `execute()`?",
    "`execute(Runnable)` returns `void` and propagates unhandled exceptions to the UncaughtExceptionHandler; `submit(Callable/Runnable)` returns a `Future<T>` and captures exceptions inside the Future.",
    "`submit()` wraps the task in a `FutureTask`.",
    "Future<String> future = executor.submit(() -> \"Result\");\nexecutor.execute(() -> System.out.println(\"No result\"));",
    "Tracking async computation results or handling task failure.",
    "Using `execute` when you need to inspect task completion or return values.",
    "`execute` is fire-and-forget returning void; `submit` returns a Future capturing return values and thrown exceptions."
  ],
  [
    "What are the 7 parameters of `ThreadPoolExecutor`?",
    "corePoolSize, maximumPoolSize, keepAliveTime, TimeUnit, BlockingQueue, ThreadFactory, and RejectedExecutionHandler.",
    "They configure sizing, queueing, thread creation, and overload handling.",
    "new ThreadPoolExecutor(2, 4, 60, TimeUnit.SECONDS, new ArrayBlockingQueue<>(10));",
    "Custom sizing thread pools according to CPU or I/O bound workloads.",
    "Leaving queues unbounded in production.",
    "The 7 parameters define core/max thread limits, idle keepalive time, work queue type, thread factory, and rejection handler."
  ],
  [
    "What is `CallerRunsPolicy` in ThreadPoolExecutor?",
    "A rejection policy that executes rejected tasks directly in the calling thread that invoked `execute()` or `submit()`.",
    "Slows down the producer thread, creating natural backpressure.",
    "new ThreadPoolExecutor.CallerRunsPolicy();",
    "Preventing message broker consumers from overflowing thread pool queues.",
    "Dropping tasks silently with DiscardPolicy.",
    "CallerRunsPolicy executes the rejected task in the caller's thread, slowing down ingestion to match processing capacity."
  ],
  [
    "What is `AbortPolicy` in ThreadPoolExecutor?",
    "The default rejection policy that throws a `RejectedExecutionException` when pool and queue are saturated.",
    "Alerts the caller immediately that capacity has been exceeded.",
    "new ThreadPoolExecutor.AbortPolicy();",
    "Fast-failing incoming requests when system capacity is fully saturated.",
    "Expecting tasks to run when AbortPolicy is triggered.",
    "AbortPolicy is the default rejection handler that throws RejectedExecutionException upon pool saturation."
  ],
  [
    "What is `DiscardOldestPolicy` in ThreadPoolExecutor?",
    "A rejection policy that discards the oldest unhandled task at the head of the work queue and retries the current task.",
    "Favors newer tasks over stale older requests.",
    "new ThreadPoolExecutor.DiscardOldestPolicy();",
    "Real-time stock ticker updates where stale prices can be discarded.",
    "Using DiscardOldestPolicy when every task must be audited or recorded.",
    "DiscardOldestPolicy evicts the oldest queued task to make room for newly arriving tasks."
  ],
  [
    "What is the difference between `shutdown()` and `shutdownNow()`?",
    "`shutdown()` stops accepting new tasks and finishes pending ones; `shutdownNow()` attempts to halt running tasks via interrupts and returns unstarted tasks.",
    "`shutdownNow()` returns a `List<Runnable>` of queued tasks that were not executed.",
    "List<Runnable> pending = executor.shutdownNow();",
    "Graceful server shutdown vs emergency immediate termination.",
    "Assuming `shutdownNow()` forcefully kills running threads without checking interrupt flags.",
    "`shutdown()` gracefully finishes queued tasks; `shutdownNow()` interrupts active workers and drains pending tasks."
  ],
  [
    "What is a `ScheduledExecutorService`?",
    "A subinterface of `ExecutorService` that can schedule tasks to run after a delay or periodically.",
    "Replaces legacy `java.util.Timer` with multi-threaded reliability.",
    "ScheduledExecutorService ses = Executors.newScheduledThreadPool(2);\nses.scheduleAtFixedRate(task, 0, 1, TimeUnit.SECONDS);",
    "Background health checks, cache invalidation, and heartbeat pinging.",
    "Using `scheduleAtFixedRate` for tasks whose execution duration exceeds the period.",
    "ScheduledExecutorService executes delayed or periodic tasks with dedicated thread pool support."
  ],
  [
    "What is `scheduleAtFixedRate` vs `scheduleWithFixedDelay`?",
    "`scheduleAtFixedRate` fires tasks at fixed intervals regardless of task execution duration; `scheduleWithFixedDelay` waits for a fixed delay AFTER the previous run finishes.",
    "Fixed rate may cause overlapping execution or queue buildup if a task takes longer than the period.",
    "ses.scheduleAtFixedRate(run, 0, 5, TimeUnit.SECONDS);\nses.scheduleWithFixedDelay(run, 0, 5, TimeUnit.SECONDS);",
    "Fixed rate for periodic wall-clock ticks; fixed delay for backup syncing.",
    "Assuming fixed-rate runs tasks in parallel if previous iteration hangs.",
    "Fixed rate schedules by initial start times; fixed delay measures the gap between completion and the next start."
  ],
  [
    "What is `ForkJoinPool` and work-stealing?",
    "A specialized thread pool where worker threads have individual double-ended queues (deques); idle threads steal tasks from the tail of busy threads' deques.",
    "Maximizes CPU utilization for divide-and-conquer parallel algorithms.",
    "ForkJoinPool pool = ForkJoinPool.commonPool();\npool.invoke(new RecursiveTask<Integer>() { ... });",
    "Parallel streams, recursive array sorting, and graph traversals.",
    "Using ForkJoinPool for blocking I/O tasks.",
    "ForkJoinPool uses work-stealing where idle threads pop tasks from the back of busy workers' deques to maximize throughput."
  ]
]);
  addLearning("executorservice", "ExecutorService", 'why', [
  [
    "Why is `Executors.newFixedThreadPool()` dangerous in production?",
    "It uses an unbounded `LinkedBlockingQueue` (`Integer.MAX_VALUE`), which can grow indefinitely and cause `OutOfMemoryError: Java heap space` under heavy load.",
    "Tasks accumulate in the queue without triggering thread scaling or rejection.",
    "ThreadPoolExecutor safe = new ThreadPoolExecutor(10, 10, 0L, TimeUnit.MILLISECONDS, new LinkedBlockingQueue<>(1000));",
    "High-throughput production microservices.",
    "Relying on standard factory methods without memory constraints.",
    "It uses an unbounded queue by default, which accumulates tasks indefinitely and triggers heap OOM."
  ],
  [
    "Why is `Executors.newCachedThreadPool()` dangerous under sudden traffic spikes?",
    "It creates an unbounded number of threads (up to `Integer.MAX_VALUE`), causing OS thread exhaustion and `OutOfMemoryError: unable to create new native thread`.",
    "SynchronousQueue hands off tasks directly, forcing new thread creation whenever existing threads are busy.",
    "// Dangerous:\nExecutorService bad = Executors.newCachedThreadPool();",
    "Uncontrolled burst traffic collapsing servers.",
    "Using cached thread pools for long-running blocking tasks.",
    "CachedThreadPool creates unbounded worker threads, exhausting system threads and memory under load spikes."
  ],
  [
    "Why does `ThreadPoolExecutor` queue tasks before creating threads beyond `corePoolSize`?",
    "To prioritize thread reuse and minimize the overhead of thread creation, context switching, and resource allocation.",
    "Operating system threads are expensive; queueing smooths out short bursts using existing core threads.",
    "// Pool first fills core, then fills queue, and only then expands to max\nnew ThreadPoolExecutor(2, 8, 60, TimeUnit.SECONDS, new ArrayBlockingQueue<>(10));",
    "Sustained high-throughput task processing.",
    "Expecting maximumPoolSize threads to spawn immediately when core threads are busy.",
    "Java queues tasks first to amortize thread creation overhead and maximize reuse of core threads."
  ],
  [
    "Why does `Future.get()` block the calling thread?",
    "Because `get()` is a synchronous retrieval method waiting for the background worker thread to complete task computation or fail.",
    "It blocks until result is available, timeout occurs, or thread is interrupted.",
    "String res = future.get(5, TimeUnit.SECONDS);",
    "Collecting results from parallel batch jobs.",
    "Calling `future.get()` on UI or event loop threads.",
    "Future.get() blocks synchronously until the worker thread writes the outcome to the FutureTask state."
  ],
  [
    "Why should you always pass a custom `ThreadFactory` to a thread pool?",
    "To give worker threads meaningful names (e.g. `order-processor-thread-1`) and set daemon status or unhandled exception handlers.",
    "Named threads make thread dumps and production stack traces trivially diagnosable.",
    "ThreadFactory tf = r -> new Thread(r, \"payment-worker-\" + counter.incrementAndGet());",
    "Troubleshooting deadlocks and high CPU utilization in APM tools.",
    "Using default thread factories that create generic `pool-1-thread-1` names.",
    "Custom ThreadFactory provides meaningful thread names, essential for diagnosing thread dumps in production."
  ],
  [
    "Why is a two-phase shutdown (shutdown + awaitTermination + shutdownNow) recommended?",
    "It allows existing tasks reasonable time to finish gracefully while guaranteeing eventual termination if rogue tasks hang.",
    "Prevents JVM hang during application shutdown and avoids orphaned background threads.",
    "executor.shutdown();\nif (!executor.awaitTermination(30, TimeUnit.SECONDS)) executor.shutdownNow();",
    "Graceful Spring Boot / Kubernetes pod shutdown hooks.",
    "Calling only `shutdown()` and assuming the application will immediately exit.",
    "Two-phase shutdown gives pending work time to complete while ensuring stubborn threads are interrupted."
  ],
  [
    "Why do CPU-bound and I/O-bound tasks require different thread pool sizing?",
    "CPU-bound tasks saturate CPU cores (optimal pool size: `N_cpu + 1`), whereas I/O-bound tasks spend most time blocked waiting (optimal: `N_cpu * (1 + Wait_Time / Compute_Time)`).",
    "Too many CPU-bound threads cause excessive context switching; too few I/O threads leave CPU idle.",
    "// CPU-bound:\nint cores = Runtime.getRuntime().availableProcessors();\nExecutorService cpuPool = new ThreadPoolExecutor(cores, cores, ...);",
    "Tuning database query workers vs cryptographic calculation pools.",
    "Configuring 100 threads for pure CPU-intensive mathematical computations.",
    "CPU-bound tasks require roughly N_cpu threads to minimize context switches; I/O-bound tasks require larger pools to maximize CPU while threads wait."
  ],
  [
    "Why should tasks submitted to thread pools catch `Throwable` inside their `run()` method?",
    "Unchecked exceptions in `Runnable` submitted via `execute()` terminate the worker thread and trigger recreation overhead; in `submit()`, exceptions are swallowed unless `future.get()` is inspected.",
    "Protects pool health and ensures error logging.",
    "executor.execute(() -> {\n    try { doWork(); } catch (Throwable t) { log.error(\"Task error\", t); }\n});",
    "Reliable backend daemon processors.",
    "Submitting raw Runnables with unhandled runtime exceptions.",
    "Uncaught exceptions kill worker threads in execute() or remain silently hidden inside uninspected Futures in submit()."
  ],
  [
    "Why is `allowCoreThreadTimeOut(true)` useful in microservices?",
    "It allows idle core threads to be reclaimed when traffic drops, shrinking memory and thread footprint during lull periods.",
    "By default, core threads remain alive indefinitely.",
    "executor.allowCoreThreadTimeOut(true);",
    "Cloud autoscaling environments and low-memory container instances.",
    "Assuming core threads terminate automatically when idle.",
    "It allows core threads to time out and terminate during quiet intervals, saving memory in container environments."
  ],
  [
    "Why is `ForkJoinPool.commonPool()` not recommended for blocking operations?",
    "The common pool is shared JVM-wide by parallel streams and CompletableFutures; blocking tasks starve other unrelated parallel computations across the entire JVM.",
    "The common pool has a fixed parallelism based on CPU cores.",
    "// Blocking in common pool starves JVM:\nForkJoinPool.commonPool().submit(() -> Thread.sleep(5000));",
    "Architecting high-concurrency microservices with distinct thread pools.",
    "Running HTTP requests or database queries inside parallel streams.",
    "The commonPool is JVM-wide; blocking calls inside it starve parallel streams and other asynchronous tasks."
  ]
]);
  addLearning("executorservice", "ExecutorService", 'how', [
  [
    "How do you create a bounded, production-ready `ThreadPoolExecutor`?",
    "Instantiate `ThreadPoolExecutor` with explicit core/max sizes, keepalive, `ArrayBlockingQueue`, custom `ThreadFactory`, and `CallerRunsPolicy`.",
    "Ensures bounded memory and natural caller backpressure.",
    "ThreadPoolExecutor pool = new ThreadPoolExecutor(\n    8, 16, 60L, TimeUnit.SECONDS,\n    new ArrayBlockingQueue<>(500),\n    r -> new Thread(r, \"app-worker\"),\n    new ThreadPoolExecutor.CallerRunsPolicy()\n);",
    "Production backend API server configuration.",
    "Using `Executors.newCachedThreadPool()` directly.",
    "Instantiate `ThreadPoolExecutor` specifying bounded queue, core/max limits, and CallerRunsPolicy for backpressure."
  ],
  [
    "How do you wait for multiple tasks to finish using `invokeAll()`?",
    "Submit a `Collection<Callable<T>>` to `executor.invokeAll(tasks)` which blocks until all tasks complete and returns a `List<Future<T>>`.",
    "All returned futures have `isDone() == true`.",
    "List<Callable<String>> tasks = Arrays.asList(() -> \"A\", () -> \"B\");\nList<Future<String>> results = executor.invokeAll(tasks);\nfor (Future<String> f : results) System.out.println(f.get());",
    "Aggregating parallel results from multiple downstream microservices.",
    "Calling `future.get()` in a loop without bounding overall timeout.",
    "Call `executor.invokeAll(tasks)` which synchronously executes a collection of Callables and returns completed Futures."
  ],
  [
    "How do you return the result of the first task that finishes using `invokeAny()`?",
    "Call `executor.invokeAny(tasks)`; it executes tasks concurrently and returns the result of the first successful task, cancelling remaining ones.",
    "Returns value directly without wrapping in Future.",
    "String fastest = executor.invokeAny(Arrays.asList(fetchFromCache, fetchFromDB));",
    "Hedging requests to multiple mirrors or replicas for lowest latency.",
    "Ignoring that all unfinished tasks are automatically cancelled.",
    "Call `executor.invokeAny(tasks)` to concurrently race tasks and obtain the result of the fastest completed worker."
  ],
  [
    "How do you cancel a running task submitted to an ExecutorService?",
    "Call `future.cancel(true)` on the returned `Future`; passing `true` sends `Thread.interrupt()` to the running worker thread.",
    "The worker thread must periodically check `Thread.currentThread().isInterrupted()`.",
    "Future<?> future = executor.submit(longRunningTask);\nboolean cancelled = future.cancel(true);",
    "Cancelling timed-out search requests or aborting abandoned user actions.",
    "Assuming `cancel(true)` forcefully aborts threads that ignore thread interrupts.",
    "Call `future.cancel(true)` to set the cancelled flag and send an interrupt signal to the executing worker thread."
  ],
  [
    "How do you handle unhandled exceptions from tasks submitted via `execute()`?",
    "Provide a custom `ThreadFactory` that sets an `UncaughtExceptionHandler` on each created worker thread.",
    "Catches any uncaught RuntimeException or Error thrown by the task.",
    "ThreadFactory tf = r -> {\n    Thread t = new Thread(r);\n    t.setUncaughtExceptionHandler((th, ex) -> log.error(\"Exception in \" + th.getName(), ex));\n    return t;\n};",
    "Logging unexpected exceptions in background daemon threads.",
    "Assuming try-catch around `executor.execute()` catches task exceptions.",
    "Configure a custom ThreadFactory that attaches an UncaughtExceptionHandler to worker threads."
  ],
  [
    "How do you dynamically resize an active `ThreadPoolExecutor` at runtime?",
    "Call `setCorePoolSize(newCore)` and `setMaximumPoolSize(newMax)` on the running `ThreadPoolExecutor` instance.",
    "Allows runtime adjustments based on metrics without restarting the JVM.",
    "executor.setCorePoolSize(16);\nexecutor.setMaximumPoolSize(32);",
    "Adaptive auto-scaling thread pools responding to load spikes.",
    "Creating a brand new executor whenever concurrency parameters change.",
    "Call `setCorePoolSize()` and `setMaximumPoolSize()` directly on the active ThreadPoolExecutor instance."
  ],
  [
    "How do you implement graceful shutdown in Spring / Java applications?",
    "Add a JVM shutdown hook that calls `shutdown()`, waits with `awaitTermination()`, and falls back to `shutdownNow()`.",
    "Ensures in-flight database transactions complete cleanly before pod termination.",
    "Runtime.getRuntime().addShutdownHook(new Thread(() -> {\n    executor.shutdown();\n    try { executor.awaitTermination(30, TimeUnit.SECONDS); } catch (InterruptedException e) {}\n}));",
    "Kubernetes SIGTERM pod termination lifecycle handling.",
    "Killing JVM abruptly with `System.exit(0)` without pool shutdown.",
    "Register a shutdown hook executing two-phase shutdown (shutdown, awaitTermination, and shutdownNow)."
  ],
  [
    "How do you execute tasks with a fixed delay between completions?",
    "Call `scheduledExecutor.scheduleWithFixedDelay(task, initialDelay, delay, timeUnit)`.",
    "The next iteration starts only after the elapsed delay following previous task finish.",
    "scheduledExecutor.scheduleWithFixedDelay(() -> syncDB(), 0, 10, TimeUnit.SECONDS);",
    "Periodic database sync or batch file polling.",
    "Using fixed rate when task execution time varies wildly.",
    "Call `scheduleWithFixedDelay()` to enforce an idle delay between the completion of one run and the start of the next."
  ],
  [
    "How do you prevent `OutOfMemoryError` when tasks are submitted faster than workers can process?",
    "Use a bounded blocking queue (e.g. `ArrayBlockingQueue(1000)`) combined with `CallerRunsPolicy` or a custom blocking rejection handler.",
    "Forces submitting threads to wait or execute the task themselves.",
    "new ThreadPoolExecutor(4, 8, 60, TimeUnit.SECONDS, new ArrayBlockingQueue<>(500), new ThreadPoolExecutor.CallerRunsPolicy());",
    "High-volume stream processing and API rate limiting.",
    "Using unbounded `new LinkedBlockingQueue<>()` without capacity.",
    "Use a bounded queue with CallerRunsPolicy to apply backpressure and prevent unbounded queue growth."
  ],
  [
    "How do you monitor thread pool metrics (active count, queue size, completed tasks)?",
    "Query `getActiveCount()`, `getQueue().size()`, `getPoolSize()`, and `getCompletedTaskCount()` on `ThreadPoolExecutor`.",
    "Expose these metrics to Prometheus or Micrometer.",
    "int active = executor.getActiveCount();\nint queueSize = executor.getQueue().size();\nlong completed = executor.getCompletedTaskCount();",
    "Grafana dashboards monitoring thread pool saturation and alerting.",
    "Ignoring queue depth until OutOfMemoryError occurs.",
    "Poll `getActiveCount()`, `getQueue().size()`, and `getCompletedTaskCount()` on ThreadPoolExecutor for health monitoring."
  ]
]);
  addQuizzes("executorservice", "ExecutorService", [
  [
    "output",
    "What happens when you submit 5 tasks to this pool?",
    "ThreadPoolExecutor pool = new ThreadPoolExecutor(\n    2, 4, 60, TimeUnit.SECONDS, new java.util.concurrent.ArrayBlockingQueue<>(2)\n);\nfor (int i = 0; i < 5; i++) pool.execute(() -> { try { Thread.sleep(1000); } catch (Exception e) {} });\nSystem.out.println(pool.getPoolSize());",
    [
      "3",
      "5",
      "2",
      "4"
    ],
    0,
    "Tasks 1 and 2 occupy the 2 core threads. Tasks 3 and 4 fill the queue (capacity 2). Task 5 cannot enter the queue, so the pool spawns a 3rd thread (up to max 4). Total active threads = 3."
  ],
  [
    "output",
    "What exception is thrown by this code when capacity is exceeded?",
    "ThreadPoolExecutor pool = new ThreadPoolExecutor(\n    1, 1, 0, TimeUnit.MILLISECONDS, new java.util.concurrent.SynchronousQueue<>()\n);\npool.execute(() -> { try { Thread.sleep(2000); } catch (Exception e) {} });\npool.execute(() -> {});",
    [
      "RejectedExecutionException",
      "OutOfMemoryError",
      "TimeoutException",
      "NullPointerException"
    ],
    0,
    "The single worker is busy, and SynchronousQueue has zero capacity. Default AbortPolicy immediately throws RejectedExecutionException."
  ],
  [
    "output",
    "What is the output of Future.get() when the Callable throws an exception?",
    "ExecutorService es = Executors.newSingleThreadExecutor();\nFuture<String> f = es.submit(() -> { throw new IllegalStateException(\"Failed\"); });\ntry {\n    f.get();\n} catch (java.util.concurrent.ExecutionException e) {\n    System.out.println(e.getCause().getClass().getSimpleName());\n}",
    [
      "IllegalStateException",
      "ExecutionException",
      "RuntimeException",
      "NullPointerException"
    ],
    0,
    "Future.get() wraps any checked or unchecked exception thrown by Callable into ExecutionException. Its cause is IllegalStateException."
  ],
  [
    "output",
    "What does awaitTermination return if tasks finish within timeout?",
    "ExecutorService es = Executors.newSingleThreadExecutor();\nes.submit(() -> 42);\nes.shutdown();\nboolean done = es.awaitTermination(2, TimeUnit.SECONDS);\nSystem.out.println(done);",
    [
      "true",
      "false",
      "null",
      "Throws InterruptedException"
    ],
    0,
    "The single task finishes almost instantly. awaitTermination returns true because all tasks terminated within the 2-second timeout."
  ],
  [
    "output",
    "What happens when cancel(false) is called on an actively executing task?",
    "Future<?> f = pool.submit(() -> { while (!Thread.currentThread().isInterrupted()) {} });\nf.cancel(false);\nSystem.out.println(f.isCancelled() + \" \" + f.isDone());",
    [
      "true true",
      "true false",
      "false false",
      "false true"
    ],
    0,
    "cancel(false) marks the future as cancelled and completed (isCancelled()=true, isDone()=true) but does not interrupt the running thread."
  ],
  [
    "what",
    "What is the default rejection policy in ThreadPoolExecutor?",
    null,
    [
      "AbortPolicy",
      "CallerRunsPolicy",
      "DiscardPolicy",
      "DiscardOldestPolicy"
    ],
    0,
    "ThreadPoolExecutor defaults to AbortPolicy, which throws RejectedExecutionException upon rejection."
  ],
  [
    "what",
    "Which method shuts down an executor while permitting active and queued tasks to finish?",
    null,
    [
      "shutdown()",
      "shutdownNow()",
      "awaitTermination()",
      "close()"
    ],
    0,
    "shutdown() initiates an orderly shutdown allowing existing tasks to execute while refusing new ones."
  ],
  [
    "what",
    "Which interface extends Executor and adds task lifecycle management methods?",
    null,
    [
      "ExecutorService",
      "ScheduledExecutor",
      "Callable",
      "FutureTask"
    ],
    0,
    "ExecutorService extends Executor with lifecycle control (shutdown, submit, invokeAll)."
  ],
  [
    "what",
    "Which queue type in ThreadPoolExecutor has zero internal storage capacity?",
    null,
    [
      "SynchronousQueue",
      "ArrayBlockingQueue",
      "LinkedBlockingQueue",
      "PriorityBlockingQueue"
    ],
    0,
    "SynchronousQueue has zero capacity; each put must wait for a take by an idle worker thread."
  ],
  [
    "what",
    "Which class provides thread pool execution using the work-stealing algorithm?",
    null,
    [
      "ForkJoinPool",
      "ThreadPoolExecutor",
      "ScheduledThreadPoolExecutor",
      "SingleThreadExecutor"
    ],
    0,
    "ForkJoinPool uses work-stealing deques to distribute load across worker threads."
  ],
  [
    "why",
    "Why should production code avoid `Executors.newFixedThreadPool(n)`?",
    null,
    [
      "It uses an unbounded LinkedBlockingQueue that can cause OutOfMemoryError under load",
      "It creates daemon threads",
      "It is deprecated in Java 17",
      "It does not support Callables"
    ],
    0,
    "newFixedThreadPool uses an unbounded queue that can accumulate millions of tasks and exhaust heap memory."
  ],
  [
    "why",
    "Why does `CallerRunsPolicy` prevent system crashes during traffic bursts?",
    null,
    [
      "It makes the caller thread run the task, automatically slowing down incoming task creation",
      "It drops all tasks safely",
      "It scales threads to infinity",
      "It caches tasks on disk"
    ],
    0,
    "CallerRunsPolicy forces the producer thread to execute the work, applying backpressure to throttle incoming load."
  ],
  [
    "why",
    "Why does `shutdownNow()` return a `List<Runnable>`?",
    null,
    [
      "To return the tasks that were queued but never commenced execution",
      "To show which tasks succeeded",
      "To restart the JVM",
      "To return thread names"
    ],
    0,
    "shutdownNow() drains and returns the unstarted tasks remaining in the work queue."
  ],
  [
    "why",
    "Why does `Future.get(timeout, unit)` be preferred over parameterless `Future.get()`?",
    null,
    [
      "To prevent the calling thread from blocking indefinitely if a worker hangs or deadlocks",
      "To increase execution speed",
      "Parameterless get() is deprecated",
      "To bypass checked exceptions"
    ],
    0,
    "Bounded get() ensures the caller thread recovers control if the asynchronous task hangs."
  ],
  [
    "why",
    "Why are custom ThreadFactories recommended for thread pools?",
    null,
    [
      "To assign descriptive thread names for observability in logs and thread dumps",
      "To bypass Java memory limits",
      "To run threads without stack allocation",
      "To enforce single-threading"
    ],
    0,
    "Descriptive thread names make thread dumps and production debugging manageable."
  ],
  [
    "how",
    "How does ThreadPoolExecutor decide whether to create a new thread for an incoming task?",
    null,
    [
      "If threads < corePoolSize it creates thread; otherwise it offers to queue; if queue full and threads < maxPoolSize it creates thread",
      "It always creates a thread until maximumPoolSize is reached",
      "It fills queue first, then checks corePoolSize",
      "It creates threads randomly"
    ],
    0,
    "Core threads are filled first, then workQueue is filled, and only when the queue rejects is a thread created up to maximumPoolSize."
  ],
  [
    "how",
    "How do you schedule a task to run 10 seconds after application startup?",
    null,
    [
      "scheduledExecutor.schedule(task, 10, TimeUnit.SECONDS)",
      "scheduledExecutor.scheduleAtFixedRate(task, 10, 10, TimeUnit.SECONDS)",
      "scheduledExecutor.execute(task)",
      "Thread.sleep(10000) then pool.execute(task)"
    ],
    0,
    "schedule() executes a one-off delayed task after the specified time."
  ],
  [
    "how",
    "How do you check if all worker threads have terminated following shutdown?",
    null,
    [
      "Call executor.isTerminated()",
      "Call executor.isShutdown()",
      "Call executor.isDone()",
      "Call executor.isAlive()"
    ],
    0,
    "isTerminated() returns true only when all tasks have completed following shutdown."
  ],
  [
    "how",
    "How do you safely interrupt a long-running task running in a thread pool?",
    null,
    [
      "Call future.cancel(true) and ensure the task code checks Thread.interrupted()",
      "Call Thread.stop()",
      "Call executor.shutdownNow()",
      "Call System.exit(0)"
    ],
    0,
    "Calling future.cancel(true) sets the interrupt flag, which cooperating task loops must check."
  ],
  [
    "how",
    "How do you retrieve the number of currently active threads executing tasks?",
    null,
    [
      "Call executor.getActiveCount()",
      "Call executor.getPoolSize()",
      "Call executor.getTaskCount()",
      "Call executor.getCorePoolSize()"
    ],
    0,
    "getActiveCount() returns the approximate number of threads currently executing tasks."
  ]
]);

  // ==========================================
  // TOPIC: completablefuture (CompletableFuture)
  // ==========================================
  addTheory("completablefuture", {
  "introduction": "CompletableFuture, introduced in Java 8, revolutionizes asynchronous, non-blocking programming in Java. It implements both `Future<T>` and `CompletionStage<T>`, allowing developers to compose, chain, and coordinate complex pipelines of asynchronous computations with functional callbacks and declarative error handling without blocking threads.",
  "sections": [
    {
      "title": "1. Task Creation & Thread Pools",
      "summary": "Initiating async computations with supplyAsync vs runAsync and custom executors.",
      "points": [
        "`supplyAsync(Supplier<U>)`: Runs task asynchronously and returns a `CompletableFuture<U>` with the computation result.",
        "`runAsync(Runnable)`: Runs task asynchronously without returning a value (`CompletableFuture<Void>`).",
        "Default Executor: Without an explicit Executor argument, tasks run on `ForkJoinPool.commonPool()`.",
        "Thread Isolation Hazard: Never run blocking I/O (database, REST calls) on the common pool; always pass a dedicated `ExecutorService` as the second argument: `supplyAsync(supplier, customExecutor)`."
      ],
      "nuances": [
        "Passing custom executors prevents commonPool starvation across the entire JVM."
      ],
      "code": "CompletableFuture<User> future = CompletableFuture.supplyAsync(() -> {\n    return userService.fetchUser(userId);\n}, customThreadPool);"
    },
    {
      "title": "2. Chaining & Transforming: thenApply vs thenCompose vs thenCombine",
      "summary": "Functional composition primitives that distinguish intermediate pipelines.",
      "points": [
        "`thenApply(Function<T, U>)`: Synchronous transformation (like `map`). Converts value `T` to `U` in the same thread (or completing thread).",
        "`thenApplyAsync(Function<T, U>, [executor])`: Executes transformation asynchronously on a thread pool.",
        "`thenCompose(Function<T, CompletableFuture<U>>)`: Monadic flatMap. Flattens nested futures (`CompletableFuture<CompletableFuture<U>>` -> `CompletableFuture<U>`) when one async step depends on another.",
        "`thenCombine(CompletionStage<U>, BiFunction<T, U, V>)`: Runs two independent futures in parallel and combines their results when both complete."
      ],
      "nuances": [
        "Use `thenCompose` when step 2 returns a `CompletableFuture`; use `thenApply` when step 2 returns a plain value."
      ],
      "code": "// thenCompose for dependent async call:\nCompletableFuture<Order> orderFuture = fetchUser(id)\n    .thenCompose(user -> fetchLatestOrder(user));\n\n// thenCombine for parallel calls:\nCompletableFuture<String> report = fetchPrice()\n    .thenCombine(fetchInventory(), (price, qty) -> price * qty + \" total\");"
    },
    {
      "title": "3. Error Handling & Multi-Future Coordination",
      "summary": "Handling exceptions gracefully and combining multiple asynchronous branches.",
      "points": [
        "`exceptionally(Function<Throwable, T>)`: Catches exceptions and returns a fallback default value.",
        "`handle(BiFunction<T, Throwable, R>)`: Executes regardless of success or failure, receiving both result and error.",
        "`whenComplete(BiConsumer<T, Throwable>)`: Inspects outcome without transforming the result.",
        "`CompletableFuture.allOf(f1, f2, ...)`: Returns a future that completes when ALL input futures complete.",
        "`CompletableFuture.anyOf(f1, f2, ...)`: Returns a future that completes as soon as ANY input future completes.",
        "Java 9 Timeouts: `orTimeout(time, unit)` (fails with TimeoutException) and `completeOnTimeout(val, time, unit)` (recovers with fallback)."
      ],
      "nuances": [
        "Exceptions inside CompletableFuture pipelines are wrapped inside `CompletionException`."
      ],
      "code": "CompletableFuture<String> safe = fetchRemoteData()\n    .orTimeout(3, TimeUnit.SECONDS)\n    .exceptionally(ex -> \"Fallback Data\");"
    }
  ],
  "takeaways": [
    "Always supply a custom Executor to supplyAsync/runAsync to avoid starving ForkJoinPool.commonPool.",
    "Use thenCompose for dependent async calls (flatMap) and thenCombine for independent parallel calls.",
    "Handle errors declaratively with exceptionally, handle, or Java 9 completeOnTimeout.",
    "Combine bulk parallel futures using CompletableFuture.allOf()."
  ]
});
  addLearning("completablefuture", "CompletableFuture", 'what', [
  [
    "What is a `CompletableFuture` in Java?",
    "A class introduced in Java 8 implementing `Future` and `CompletionStage` that enables non-blocking, callback-driven asynchronous computation.",
    "It supports functional composition, transformation, combination, and exception handling.",
    "CompletableFuture.supplyAsync(() -> \"Hello\")\n    .thenApply(s -> s + \" World\")\n    .thenAccept(System.out::println);",
    "Reactive microservices, parallel API aggregation, and non-blocking I/O.",
    "Calling `.get()` immediately after `.supplyAsync()`, turning async code synchronous.",
    "CompletableFuture is a Java 8 class representing a promise of an async result that supports non-blocking chaining, composition, and callbacks."
  ],
  [
    "What is the difference between `supplyAsync()` and `runAsync()`?",
    "`supplyAsync(Supplier<T>)` returns a `CompletableFuture<T>` producing a result; `runAsync(Runnable)` returns a `CompletableFuture<Void>` producing no value.",
    "`supplyAsync` takes a Supplier returning a value; `runAsync` takes a Runnable.",
    "CompletableFuture<String> f1 = CompletableFuture.supplyAsync(() -> \"Result\");\nCompletableFuture<Void> f2 = CompletableFuture.runAsync(() -> doSomething());",
    "Fetching user data (supplyAsync) vs logging an audit event (runAsync).",
    "Using `runAsync` when you need to transform or return downstream results.",
    "`supplyAsync` produces a result via a Supplier; `runAsync` executes fire-and-forget logic returning CompletableFuture<Void>."
  ],
  [
    "What is the default executor used by `CompletableFuture`?",
    "`ForkJoinPool.commonPool()` is used whenever an explicit `Executor` parameter is omitted.",
    "The common pool is shared across the entire JVM with thread count equal to CPU cores minus 1.",
    "CompletableFuture.supplyAsync(() -> fetchRemoteData()); // runs on ForkJoinPool.commonPool()",
    "CPU-bound calculations like image processing.",
    "Running blocking database or network calls on the default common pool.",
    "By default, CompletableFuture runs tasks on ForkJoinPool.commonPool(), which should only be used for non-blocking CPU work."
  ],
  [
    "What is the difference between `thenApply()` and `thenCompose()`?",
    "`thenApply(Function<T, U>)` maps a value `T` to `U` (returning `CompletableFuture<U>`); `thenCompose(Function<T, CompletableFuture<U>>)` flattens a nested future (monadic flatMap).",
    "If the function returns a CompletableFuture, `thenApply` produces `CompletableFuture<CompletableFuture<U>>`.",
    "cf.thenCompose(user -> fetchOrdersAsync(user));\ncf.thenApply(user -> user.getName());",
    "Chaining dependent asynchronous API calls.",
    "Using `thenApply` when the callback function itself returns a CompletableFuture.",
    "`thenApply` is like map (transforms value); `thenCompose` is like flatMap (flattens nested CompletableFutures)."
  ],
  [
    "What is `thenCombine()` in CompletableFuture?",
    "A method that combines two independent `CompletableFuture` instances running concurrently and applies a `BiFunction` to their results when both finish.",
    "Executes both branches in parallel and synchronizes results.",
    "f1.thenCombine(f2, (r1, r2) -> r1 + \" \" + r2);",
    "Aggregating customer profile and order history concurrently to build a dashboard.",
    "Using thenCompose sequentially when both calls could have run in parallel.",
    "`thenCombine` coordinates two independent concurrent futures, invoking a BiFunction when both complete."
  ],
  [
    "What is `thenAccept()` vs `thenRun()`?",
    "`thenAccept(Consumer<T>)` consumes the computation result and returns `CompletableFuture<Void>`; `thenRun(Runnable)` executes an action ignoring the previous result entirely.",
    "Both are terminal-style callbacks returning `Void` futures.",
    "cf.thenAccept(result -> System.out.println(\"Got: \" + result));\ncf.thenRun(() -> System.out.println(\"Done\"));",
    "Writing async results to logs or metrics counters.",
    "Expecting `thenAccept` or `thenRun` to return a value to downstream stages.",
    "`thenAccept` consumes the result value; `thenRun` runs an action without reading the previous result; both return CompletableFuture<Void>."
  ],
  [
    "What is the difference between `thenApply()` and `thenApplyAsync()`?",
    "`thenApply()` may execute on the caller thread or the thread that completed the previous stage; `thenApplyAsync()` forces execution on a thread pool (commonPool or specified Executor).",
    "Async methods decouple stage execution threads.",
    "cf.thenApplyAsync(s -> process(s), dedicatedExecutor);",
    "Preventing heavy transformation work from running on the I/O completion thread.",
    "Assuming `thenApply` always runs on a background thread.",
    "`thenApply` executes in the thread completing the prior stage; `thenApplyAsync` dispatches the stage to an executor pool."
  ],
  [
    "What does `CompletableFuture.allOf()` do?",
    "Takes an array of `CompletableFuture<?>` and returns a `CompletableFuture<Void>` that completes when all input futures finish.",
    "Enables waiting on bulk concurrent computations without blocking sequentially.",
    "CompletableFuture.allOf(f1, f2, f3).join();",
    "Fan-out / fan-in batch processing (e.g. querying 5 microservices concurrently).",
    "Expecting `allOf()` to return a list of results directly (results must be joined individually).",
    "`allOf()` returns a CompletableFuture<Void> that triggers when every supplied future finishes."
  ],
  [
    "What does `CompletableFuture.anyOf()` do?",
    "Takes an array of `CompletableFuture<?>` and returns a `CompletableFuture<Object>` that completes with the result of the first future to complete.",
    "Whichever finishes first (success or exception) completes the returned future.",
    "CompletableFuture<Object> first = CompletableFuture.anyOf(f1, f2, f3);",
    "Fastest-response routing from multiple redundant cache or service mirrors.",
    "Expecting anyOf() to return typed results rather than Object.",
    "`anyOf()` returns a future completing with the result of the earliest finished future among the inputs."
  ],
  [
    "What is `exceptionally()` in CompletableFuture?",
    "A fallback callback invoked if any previous pipeline stage threw an exception; it returns a substitute default value.",
    "Functions as a catch block in a functional pipeline.",
    "cf.exceptionally(ex -> {\n    log.error(\"Fallback triggered\", ex);\n    return \"Default\";\n});",
    "Providing fallback cached responses during downstream service outages.",
    "Expecting exceptionally to catch errors that occur in downstream stages after it in the chain.",
    "`exceptionally()` catches upstream pipeline exceptions and returns a fallback value to preserve pipeline continuity."
  ]
]);
  addLearning("completablefuture", "CompletableFuture", 'why', [
  [
    "Why should you never execute blocking I/O on `ForkJoinPool.commonPool()`?",
    "Because `commonPool` is shared across the whole JVM; blocking its worker threads starves parallel streams, CompletableFutures, and other async tasks.",
    "Common pool has limited worker threads equal to CPU cores.",
    "// BAD: blocks common pool\nCompletableFuture.supplyAsync(() -> restTemplate.getForObject(...));\n// GOOD: dedicated pool\nCompletableFuture.supplyAsync(() -> restTemplate.getForObject(...), ioThreadPool);",
    "Designing resilient enterprise cloud applications.",
    "Using default supplyAsync for external REST API and database calls.",
    "Blocking commonPool threads starves all parallel streams and async tasks JVM-wide; always use a dedicated I/O executor."
  ],
  [
    "Why is `join()` preferred over `get()` in modern Java stream and lambda code?",
    "`join()` throws unchecked `CompletionException`, avoiding boilerplate checked exception try-catch blocks required by `get()`.",
    "`get()` throws checked `InterruptedException` and `ExecutionException`.",
    "String res = future.join(); // no checked exception try-catch required",
    "Simplifying CompletableFuture pipeline results inside Java Streams.",
    "Ignoring that `join()` still wraps runtime exceptions in CompletionException.",
    "`join()` avoids checked exception syntax by throwing unchecked CompletionException, making it cleaner in functional streams."
  ],
  [
    "Why does `CompletableFuture` wrap runtime exceptions in `CompletionException`?",
    "To preserve the original exception and stack trace across asynchronous thread boundaries.",
    "Since tasks run on worker threads, the original exception cannot be caught directly on the submitting thread.",
    "try {\n    future.join();\n} catch (CompletionException ce) {\n    Throwable original = ce.getCause();\n}",
    "Debugging multi-threaded asynchronous stack traces.",
    "Catching the root exception directly without inspecting `getCause()`.",
    "It preserves and marshals cross-thread exception state into an unchecked wrapper across asynchronous boundaries."
  ],
  [
    "Why is `thenCompose` needed instead of `thenApply` for async chaining?",
    "Because applying an async function with `thenApply` results in a nested `CompletableFuture<CompletableFuture<T>>`, whereas `thenCompose` flattens it.",
    "It is the monadic bind/flatMap operation for futures.",
    "// With thenApply: CompletableFuture<CompletableFuture<Order>>\n// With thenCompose: CompletableFuture<Order>",
    "Sequential asynchronous REST calls where call 2 requires data from call 1.",
    "Writing complex nested unwrap code for nested futures.",
    "`thenCompose` flattens nested CompletableFuture structures when an asynchronous step returns another CompletableFuture."
  ],
  [
    "Why is `handle()` more versatile than `exceptionally()`?",
    "`handle(BiFunction<T, Throwable, R>)` receives both result and exception and runs regardless of whether the stage succeeded or failed.",
    "`exceptionally()` only runs when an exception occurred.",
    "future.handle((res, ex) -> ex != null ? \"Fallback\" : res.toUpperCase());",
    "Auditing both successful transactions and failures in one place.",
    "Using two separate callbacks when a single handle() handles both branches.",
    "`handle()` processes both successful results and exceptions in a unified callback, returning a transformed result in both cases."
  ],
  [
    "Why did Java 9 introduce `orTimeout()` and `completeOnTimeout()`?",
    "Prior to Java 9, timing out a CompletableFuture required manually scheduling a watchdog task; these methods provide native non-blocking timeout handling.",
    "Protects async pipelines from hanging indefinitely.",
    "future.orTimeout(2, TimeUnit.SECONDS); // fails with TimeoutException\nfuture.completeOnTimeout(\"Default\", 2, TimeUnit.SECONDS); // returns fallback",
    "SLA enforcement on external microservice calls.",
    "Blocking with `future.get(timeout, unit)` which wastes a caller thread.",
    "They provide clean, non-blocking timeout semantics without requiring manual timer tasks or blocking caller threads."
  ],
  [
    "Why is `CompletableFuture.completedFuture()` useful in unit testing and caching?",
    "It creates a pre-completed future with an immediate value, avoiding asynchronous scheduling overhead.",
    "Allows synchronous cache hits to return a CompletableFuture seamlessly.",
    "public CompletableFuture<Data> getData(String key) {\n    if (cache.containsKey(key)) return CompletableFuture.completedFuture(cache.get(key));\n    return fetchAsync(key);\n}",
    "Mocking async service dependencies in JUnit tests and caching layers.",
    "Creating an async task just to return a known in-memory constant.",
    "It creates an already-resolved CompletableFuture with zero thread scheduling overhead, ideal for caching and mocking."
  ],
  [
    "Why should you use `whenComplete()` for logging rather than `thenAccept()`?",
    "`whenComplete()` allows you to inspect both result and error as a side-effect without modifying the future's result or type.",
    "`thenAccept()` consumes the result and converts the pipeline into `CompletableFuture<Void>`.",
    "future.whenComplete((res, ex) -> {\n    if (ex != null) log.error(\"Failed\", ex);\n    else log.info(\"Succeeded with {}\", res);\n});",
    "Non-intrusive metrics recording and distributed tracing spans.",
    "Breaking a downstream pipeline by inserting `thenAccept` in the middle.",
    "`whenComplete` executes side effects like logging while preserving the original result and exception for downstream stages."
  ],
  [
    "Why does `CompletableFuture.obtrudeValue()` exist and why is it dangerous?",
    "`obtrudeValue(v)` forcibly overwrites the outcome of a CompletableFuture even if already completed, which violates immutability guarantees.",
    "Intended strictly for error recovery or testing.",
    "future.obtrudeValue(\"Forced\");",
    "Post-mortem testing of error scenarios.",
    "Using obtrudeValue in normal application business logic.",
    "It forcibly overwrites the completed value, violating pipeline immutability and risking race conditions."
  ],
  [
    "Why does manual completion via `complete()` return a boolean?",
    "Because a CompletableFuture can only be completed once; `complete()` returns true if this call transitioned the state, or false if already complete.",
    "Prevents multiple concurrent threads from overwriting the final result.",
    "boolean transitioned = future.complete(\"Success\");",
    "Bridging legacy callback-based async APIs into CompletableFuture.",
    "Assuming `complete()` can update the value of an already-finished future.",
    "It returns true only if the call successfully set the result; subsequent complete() calls return false and are ignored."
  ]
]);
  addLearning("completablefuture", "CompletableFuture", 'how', [
  [
    "How do you bridge a legacy callback-based async API to a `CompletableFuture`?",
    "Instantiate an empty `new CompletableFuture<T>()`, invoke the legacy API with a callback, and call `future.complete(val)` or `future.completeExceptionally(ex)`.",
    "Encapsulates callback hell into modern future composition.",
    "CompletableFuture<String> future = new CompletableFuture<>();\nlegacyService.call(new Callback() {\n    public void onSuccess(String val) { future.complete(val); }\n    public void onError(Throwable t) { future.completeExceptionally(t); }\n});\nreturn future;",
    "Wrapping legacy SDKs or message queue listeners.",
    "Forgetting to complete the future in error scenarios, causing pipelines to hang.",
    "Instantiate an empty CompletableFuture and invoke complete() / completeExceptionally() inside the legacy callback."
  ],
  [
    "How do you fetch results from multiple futures created with `CompletableFuture.allOf()`?",
    "Create an array of futures, pass to `allOf()`, wait with `join()`, and map each individual future using `.join()`.",
    "Since all futures are done, individual `.join()` calls never block.",
    "CompletableFuture<String> f1 = fetchA();\nCompletableFuture<String> f2 = fetchB();\nCompletableFuture.allOf(f1, f2).join();\nList<String> results = Arrays.asList(f1.join(), f2.join());",
    "Aggregating parallel search results from multiple backend microservices.",
    "Calling `allOf(f1, f2).join()` and expecting it to return the merged values.",
    "Wait on `CompletableFuture.allOf(futures).join()` then map over the original futures calling `.join()` without blocking."
  ],
  [
    "How do you implement fallback with a default value upon timeout in Java 9+?",
    "Chain `.completeOnTimeout(defaultValue, timeout, unit)` onto the CompletableFuture.",
    "If the future does not complete within the timeout, it completes with the default value.",
    "CompletableFuture<String> data = fetchRemoteData()\n    .completeOnTimeout(\"Cached Default\", 3, TimeUnit.SECONDS);",
    "Protecting UI dashboard widgets from slow backend dependencies.",
    "Using blocking `get(timeout, unit)` and catching TimeoutException manually.",
    "Call `.completeOnTimeout(fallback, duration, timeUnit)` on the pipeline stage."
  ],
  [
    "How do you chain multiple asynchronous stages sequentially where each depends on the previous?",
    "Use `.thenCompose(result -> nextAsyncStage(result))`.",
    "Chains asynchronous operations cleanly without callback nesting.",
    "CompletableFuture<Receipt> receiptFuture = fetchUser(id)\n    .thenCompose(user -> chargeCardAsync(user))\n    .thenCompose(payment -> generateReceiptAsync(payment));",
    "Order checkout flows: authenticate -> charge -> send email.",
    "Using `thenApply` which creates nested `CompletableFuture<CompletableFuture<Receipt>>`.",
    "Use `.thenCompose()` to chain dependent async stages in a flat, readable pipeline."
  ],
  [
    "How do you handle exceptions and return a fallback value using `exceptionally`?",
    "Chain `.exceptionally(throwable -> fallbackValue)` onto the pipeline.",
    "Returns fallback if an exception occurred, or the original value if successful.",
    "CompletableFuture<String> result = fetchProductDetails(id)\n    .exceptionally(ex -> {\n        log.warn(\"Service unavailable, using default\", ex);\n        return \"Standard Product\";\n    });",
    "Graceful degradation in e-commerce product detail pages.",
    "Throwing checked exceptions inside `exceptionally`.",
    "Chain `.exceptionally(ex -> fallback)` to recover from upstream failures with a default value."
  ],
  [
    "How do you run two async computations in parallel and combine their results?",
    "Use `future1.thenCombine(future2, (res1, res2) -> combine(res1, res2))`.",
    "Both tasks run concurrently on thread pools and merge when both finish.",
    "CompletableFuture<Double> price = fetchPriceAsync();\nCompletableFuture<Double> tax = fetchTaxAsync();\nCompletableFuture<Double> total = price.thenCombine(tax, (p, t) -> p + t);",
    "Calculating total price by parallelizing tax and item price lookups.",
    "Awaiting future1 before starting future2.",
    "Use `future1.thenCombine(future2, combinerBiFunction)` for parallel execution and combination."
  ],
  [
    "How do you execute an action when a CompletableFuture finishes, regardless of success or failure?",
    "Chain `.whenComplete((result, exception) -> { ... })`.",
    "Inspects outcome for telemetry or metric recording without altering the pipeline value.",
    "orderFuture.whenComplete((order, ex) -> {\n    if (ex != null) metrics.increment(\"order.failed\");\n    else metrics.increment(\"order.success\");\n});",
    "Distributed tracing span completion and latency recording.",
    "Relying on whenComplete to recover or transform values (use handle instead).",
    "Use `.whenComplete((res, ex) -> ...)` to run side-effects like metrics or logging upon stage completion."
  ],
  [
    "How do you run a pipeline stage on a dedicated thread pool rather than the completing thread?",
    "Use the `Async` variant of the method and supply the custom `Executor` (e.g. `thenApplyAsync(fn, executor)`).",
    "Ensures stage execution happens on the target thread pool.",
    "future.thenApplyAsync(data -> parseJson(data), cpuBoundPool);",
    "Offloading CPU-intensive parsing off I/O worker threads.",
    "Using non-async `thenApply` and accidentally running CPU work on Netty event loops.",
    "Call `.thenApplyAsync(fn, customExecutor)` to specify the execution thread pool."
  ],
  [
    "How do you trigger an async computation after either of two futures completes?",
    "Use `future1.acceptEither(future2, result -> handle(result))` or `future1.applyToEither(future2, fn)`.",
    "Whichever future completes first passes its result to the callback.",
    "CompletableFuture<String> primary = fetchPrimary();\nCompletableFuture<String> secondary = fetchSecondary();\nprimary.acceptEither(secondary, data -> render(data));",
    "Redundant service queries to minimize tail latencies (hedging).",
    "Assuming the slower future is automatically cancelled (it still runs unless cancelled manually).",
    "Use `applyToEither` or `acceptEither` to consume whichever future finishes first."
  ],
  [
    "How do you safely extract the root cause from a `CompletionException`?",
    "Catch `CompletionException` and call `e.getCause()`; unwrap iteratively if nested.",
    "Enables inspecting specific business exceptions thrown inside async stages.",
    "try {\n    future.join();\n} catch (CompletionException ce) {\n    Throwable cause = ce.getCause();\n    if (cause instanceof UserNotFoundException) {\n        // handle specific domain exception\n    }\n}",
    "Global exception translation in REST controllers.",
    "Checking `instanceof` on the CompletionException directly instead of its cause.",
    "Catch `CompletionException` and inspect `ce.getCause()` to access the original application exception."
  ]
]);
  addQuizzes("completablefuture", "CompletableFuture", [
  [
    "output",
    "What is printed by this CompletableFuture pipeline?",
    "CompletableFuture<String> f = CompletableFuture.supplyAsync(() -> \"java\")\n    .thenApply(s -> s.toUpperCase())\n    .thenApply(s -> s + \" 8\");\nSystem.out.println(f.join());",
    [
      "JAVA 8",
      "java 8",
      "JAVA",
      "null"
    ],
    0,
    "thenApply transforms 'java' to 'JAVA' then appends ' 8' to yield 'JAVA 8'."
  ],
  [
    "output",
    "What happens when exceptionally is chained after an exception?",
    "CompletableFuture<String> f = CompletableFuture.supplyAsync(() -> {\n    if (true) throw new RuntimeException(\"Boom\");\n    return \"OK\";\n}).exceptionally(ex -> \"Recovered\");\nSystem.out.println(f.join());",
    [
      "Recovered",
      "Boom",
      "Throws CompletionException",
      "null"
    ],
    0,
    "exceptionally catches the RuntimeException and returns the fallback string 'Recovered'."
  ],
  [
    "output",
    "What is the return type of cf.thenApply(user -> fetchOrders(user)) when fetchOrders returns CompletableFuture<List<Order>>?",
    "CompletableFuture<User> cf = CompletableFuture.supplyAsync(() -> new User());\n// cf.thenApply(user -> fetchOrders(user))",
    [
      "CompletableFuture<CompletableFuture<List<Order>>>",
      "CompletableFuture<List<Order>>",
      "List<Order>",
      "CompletableFuture<Void>"
    ],
    0,
    "thenApply does not flatten; applying a function returning CompletableFuture yields a nested CompletableFuture<CompletableFuture<List<Order>>>."
  ],
  [
    "output",
    "What is the output of this thenCombine code?",
    "CompletableFuture<Integer> f1 = CompletableFuture.completedFuture(10);\nCompletableFuture<Integer> f2 = CompletableFuture.completedFuture(20);\nCompletableFuture<Integer> f3 = f1.thenCombine(f2, (a, b) -> a + b);\nSystem.out.println(f3.join());",
    [
      "30",
      "10",
      "20",
      "null"
    ],
    0,
    "thenCombine executes both and combines 10 and 20 via addition, outputting 30."
  ],
  [
    "output",
    "What does complete() return on an already completed CompletableFuture?",
    "CompletableFuture<String> f = CompletableFuture.completedFuture(\"Original\");\nboolean changed = f.complete(\"Updated\");\nSystem.out.println(changed + \" \" + f.join());",
    [
      "false Original",
      "true Updated",
      "true Original",
      "false Updated"
    ],
    0,
    "f is already completed. complete(\"Updated\") fails, returns false, and the value remains 'Original'."
  ],
  [
    "what",
    "Which interface does CompletableFuture implement alongside Future<T>?",
    null,
    [
      "CompletionStage<T>",
      "Callable<T>",
      "RunnableFuture<T>",
      "Delayed"
    ],
    0,
    "CompletableFuture implements Future<T> and CompletionStage<T>."
  ],
  [
    "what",
    "Which method flattens nested CompletableFuture structures?",
    null,
    [
      "thenCompose()",
      "thenApply()",
      "thenCombine()",
      "thenAccept()"
    ],
    0,
    "thenCompose() is monadic flatMap that flattens nested CompletableFuture pipelines."
  ],
  [
    "what",
    "Which method returns a future that completes when any of the provided futures completes?",
    null,
    [
      "CompletableFuture.anyOf()",
      "CompletableFuture.allOf()",
      "CompletableFuture.firstOf()",
      "CompletableFuture.race()"
    ],
    0,
    "anyOf() completes when the earliest input future completes."
  ],
  [
    "what",
    "Which method combines two independent futures and computes a new value?",
    null,
    [
      "thenCombine()",
      "thenCompose()",
      "thenApply()",
      "whenComplete()"
    ],
    0,
    "thenCombine() combines two concurrent futures with a BiFunction."
  ],
  [
    "what",
    "Which method executes on both success and exception, returning a new result?",
    null,
    [
      "handle()",
      "exceptionally()",
      "whenComplete()",
      "thenAccept()"
    ],
    0,
    "handle() takes a BiFunction(res, ex) and executes regardless of outcome, returning a result."
  ],
  [
    "why",
    "Why does `join()` differ from `get()` in CompletableFuture?",
    null,
    [
      "join() throws unchecked CompletionException while get() throws checked ExecutionException",
      "join() cannot be cancelled",
      "get() is non-blocking while join() is blocking",
      "join() only runs on the main thread"
    ],
    0,
    "join() throws unchecked CompletionException, avoiding checked exception boilerplate."
  ],
  [
    "why",
    "Why should you pass a dedicated ExecutorService to `supplyAsync()` in web services?",
    null,
    [
      "To avoid exhausting ForkJoinPool.commonPool, which is shared by all parallel streams across the JVM",
      "Because commonPool is disabled in Java 17",
      "To force tasks to run sequentially",
      "To bypass Java memory checks"
    ],
    0,
    "Running blocking I/O on ForkJoinPool.commonPool starves parallel streams and other tasks JVM-wide."
  ],
  [
    "why",
    "Why is `thenApplyAsync()` used instead of `thenApply()`?",
    null,
    [
      "To run the next stage on an executor pool rather than on the thread completing the prior stage",
      "To ensure synchronous execution",
      "Because thenApply() is deprecated",
      "To ignore exceptions"
    ],
    0,
    "thenApplyAsync dispatches stage execution to a thread pool rather than running in the prior completing thread."
  ],
  [
    "why",
    "Why does `allOf()` return `CompletableFuture<Void>` instead of a list of results?",
    null,
    [
      "Because input futures may have different generic types; values are extracted from individual futures after join",
      "Because Java generics cannot store arrays",
      "To save memory",
      "Because it does not wait for all futures"
    ],
    0,
    "Input futures may have heterogeneous return types (e.g. String, User, Order), so allOf returns Void."
  ],
  [
    "why",
    "Why does `completeExceptionally()` exist in CompletableFuture?",
    null,
    [
      "To manually transition an unfinished CompletableFuture into an exceptional state with a specified Throwable",
      "To terminate the JVM",
      "To cancel all threads in the thread pool",
      "To suppress errors silently"
    ],
    0,
    "It transitions the future into an exceptional state, notifying downstream error callbacks."
  ],
  [
    "how",
    "How do you specify a timeout fallback value for a CompletableFuture in Java 9+?",
    null,
    [
      "future.completeOnTimeout(defaultValue, timeout, timeUnit)",
      "future.orTimeout(timeout, timeUnit)",
      "future.get(timeout, timeUnit)",
      "future.setTimeout(timeout)"
    ],
    0,
    "completeOnTimeout() provides a non-blocking fallback if the future exceeds the allotted time."
  ],
  [
    "how",
    "How do you extract the result of an already finished CompletableFuture synchronously?",
    null,
    [
      "Call future.join() or future.getNow(defaultValue)",
      "Call future.run()",
      "Call future.start()",
      "Call future.complete()"
    ],
    0,
    "Calling future.join() or future.getNow() extracts the result immediately."
  ],
  [
    "how",
    "How do you execute side-effect logic without modifying the future's result type?",
    null,
    [
      "Call whenComplete((res, ex) -> { ... })",
      "Call thenApply()",
      "Call thenCompose()",
      "Call handle()"
    ],
    0,
    "whenComplete() performs side effects like logging without altering the pipeline value or type."
  ],
  [
    "how",
    "How do you initiate an asynchronous task that returns no value?",
    null,
    [
      "CompletableFuture.runAsync(runnable)",
      "CompletableFuture.supplyAsync(supplier)",
      "CompletableFuture.callAsync(callable)",
      "CompletableFuture.execute(runnable)"
    ],
    0,
    "runAsync(Runnable) executes a task returning CompletableFuture<Void>."
  ],
  [
    "how",
    "How do you create an immediately resolved CompletableFuture containing a pre-computed value?",
    null,
    [
      "CompletableFuture.completedFuture(value)",
      "new CompletableFuture<>(value)",
      "CompletableFuture.supplyAsync(() -> value)",
      "CompletableFuture.of(value)"
    ],
    0,
    "CompletableFuture.completedFuture(value) creates an already-completed future without thread dispatch."
  ]
]);

})();
