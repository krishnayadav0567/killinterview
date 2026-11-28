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
  // TOPIC: polymorphism (Polymorphism)
  // ==========================================
  addTheory("polymorphism", {
  "introduction": "Polymorphism allows objects of different concrete types to respond to the same method invocation in type-specific ways. In Java, it manifests as compile-time polymorphism (method overloading) and runtime polymorphism (dynamic method dispatch via method overriding and vtable lookup).",
  "sections": [
    {
      "title": "1. Static Binding vs Dynamic Dispatch",
      "summary": "Compile-time binding resolves by reference type; runtime dispatch resolves by actual heap object type.",
      "points": [
        "Method Overloading uses static binding resolved at compile time by method name and exact argument types.",
        "Method Overriding uses dynamic binding resolved at runtime using the object's class metadata via invokevirtual.",
        "Static methods, private methods, and final methods cannot be overridden; they are bound statically at compile time.",
        "Instance variables are never polymorphic in Java; variable access binds strictly to the reference type."
      ],
      "nuances": [
        "Declaring a static method in a subclass with the same signature hides the parent method rather than overriding it."
      ],
      "code": "Animal a = new Dog();\na.makeSound(); // Calls Dog.makeSound() (runtime virtual dispatch)\na.staticInfo(); // Calls Animal.staticInfo() (compile-time static binding)"
    },
    {
      "title": "2. Virtual Method Table (vtable) and Bytecode Mechanics",
      "summary": "The JVM implements dynamic dispatch through an internal virtual method table (vtable).",
      "points": [
        "Every loaded class has a vtable with pointers to the compiled bytecode of its virtual methods.",
        "invokevirtual retrieves the target class's vtable and indexes into a constant offset to execute the method.",
        "JIT compiler uses Monomorphic Inline Caching (MIC) to optimize call sites where only one concrete class is observed.",
        "Megamorphic call sites (3+ implementations) fall back to slower table lookups."
      ],
      "nuances": [
        "Interfaces use invokeinterface, which indexes an itable (interface table) before inline caching optimizations."
      ],
      "code": "// Bytecode: invokevirtual #4 // Method makeSound:()V"
    },
    {
      "title": "3. Covariant Returns and Exception Rules",
      "summary": "Subclasses can refine return types and cannot widen checked exceptions.",
      "points": [
        "Covariant Return Types (Java 5+) allow an overriding method to return a subtype of the superclass return type.",
        "An overriding method can declare fewer checked exceptions or narrower subtypes of declared exceptions.",
        "An overriding method CANNOT throw broader checked exceptions or new checked exceptions.",
        "The compiler generates synthetic bridge methods in bytecode to ensure binary compatibility."
      ],
      "nuances": [
        "Unchecked exceptions (RuntimeException, Error) have no overriding restrictions."
      ],
      "code": "class SuperFactory { Number create() { return 1; } }\nclass SubFactory extends SuperFactory {\n    @Override\n    Integer create() { return 42; } // Valid covariant return\n}"
    }
  ],
  "takeaways": [
    "Fields and static methods bind to the reference type at compile time; only non-private instance methods are polymorphic.",
    "Overriding rules: equal or wider visibility, covariant return type, equal or narrower checked exceptions.",
    "Use polymorphism to adhere to the Open/Closed Principle, replacing branching switch statements with polymorphic dispatch."
  ]
});
  addLearning("polymorphism", "Polymorphism", 'what', [
  [
    "What is polymorphism in Java?",
    "Polymorphism is the ability of an object to take many forms, allowing a single interface to control different underlying implementations.",
    "It enables client code to interact with abstract types while the JVM executes specialized behavior at runtime.",
    "PaymentProcessor p = new StripeProcessor(); p.pay();",
    "Payment gateways, logging frameworks, and UI event listeners.",
    "Believing that instance variables or static methods participate in runtime polymorphism.",
    "Polymorphism allows one supertype reference to execute different concrete subclass behaviors at runtime."
  ],
  [
    "What is dynamic method dispatch?",
    "Dynamic method dispatch is the runtime mechanism where the JVM determines which overridden method to call based on the actual object on the heap.",
    "The JVM resolves the call at runtime via invokevirtual using the object's internal virtual method table (vtable).",
    "Shape s = new Circle(); s.draw(); // calls Circle's draw()",
    "Strategy pattern implementations where algorithms change at runtime.",
    "Assuming the reference type dictates which overridden method executes.",
    "It is the JVM's runtime resolution of an overridden method call based on the object's actual heap type."
  ],
  [
    "What is method overloading vs method overriding?",
    "Overloading occurs when methods share the same name with different parameters in the same class; overriding redefines a parent method in a subclass with identical signature.",
    "Overloading is compile-time polymorphism; overriding is runtime dynamic polymorphism.",
    "void print(int x); void print(String s); vs @Override void print(int x);",
    "Utility APIs like Math.max vs domain specialization like Animal.makeSound.",
    "Thinking changing return type alone is sufficient for method overloading.",
    "Overloading differentiates by parameters at compile time; overriding replaces a parent implementation at runtime with identical signature."
  ],
  [
    "What is a virtual method table (vtable)?",
    "A vtable is an internal JVM per-class lookup array holding pointers to executable virtual method implementations.",
    "When invokevirtual executes, the JVM indexes into the receiver object's vtable at constant O(1) time.",
    "Internal JVM structure; inspected via JVM debug tools and disassembly.",
    "Enables fast, constant-time polymorphic method dispatch.",
    "Believing interface invocations use the exact same single vtable without itables.",
    "A vtable is a table of method pointers maintained by the JVM for each class to dispatch virtual methods in O(1) time."
  ],
  [
    "What is method hiding in Java?",
    "Method hiding occurs when a subclass defines a static method with the same signature as a static method in its superclass.",
    "Static methods belong to class metadata and bind at compile time, so the superclass method is hidden, not overridden.",
    "class A { static void run() {} } class B extends A { static void run() {} }",
    "Subclassing utilities without overriding static helper methods.",
    "Placing @Override on a static method (causes compile-time error).",
    "Method hiding is when a subclass declares a static method matching a parent static method; it binds to the reference type, not the object."
  ],
  [
    "What is a covariant return type?",
    "A covariant return type permits an overriding method in a subclass to return a narrower subtype of the type declared in the parent.",
    "Introduced in Java 5, it eliminates redundant manual casting when calling overridden methods on subclass references.",
    "class Base { Number get() { return 1; } } class Derived extends Base { Integer get() { return 1; } }",
    "Fluent API method chaining in inheritance hierarchies (e.g., custom builders).",
    "Returning a completely unrelated type or a broader supertype.",
    "A covariant return type allows an overriding method to return a subtype of the return type declared in the superclass."
  ],
  [
    "What is upcasting vs downcasting?",
    "Upcasting casts a subclass reference to a superclass type (implicit and safe); downcasting casts a superclass reference to a subclass type (explicit and risky).",
    "Upcasting widens the reference view; downcasting narrows it and throws ClassCastException if the instance is incompatible.",
    "Object o = \"text\"; // Upcast\nString s = (String) o; // Downcast",
    "Treating objects uniformly in collections (List<Animal>) then extracting specifics.",
    "Downcasting without verifying instanceof first.",
    "Upcasting is safe widening to a supertype; downcasting is explicit narrowing to a subtype that can fail with ClassCastException."
  ],
  [
    "What is pattern matching for instanceof?",
    "Pattern matching for instanceof (Java 16+) tests an object's type and extracts it into a typed variable in a single expression.",
    "It eliminates verbose boilerplate casting and prevents ClassCastException bugs.",
    "if (obj instanceof String s && s.length() > 5) { ... }",
    "Safely unwrapping heterogeneous event payloads or AST nodes.",
    "Re-casting the variable manually after using pattern matching.",
    "Pattern matching for instanceof checks type and binds the safely cast variable in a single step."
  ],
  [
    "Can private methods be overridden in Java?",
    "No, private methods cannot be overridden because they are invisible to subclasses and use static invokespecial binding.",
    "A method with the same signature in a subclass is considered an independent, unrelated method.",
    "class Parent { private void log() {} } class Child extends Parent { private void log() {} }",
    "Internal helper methods that should never be intercepted or altered by subclasses.",
    "Annotating a method with @Override when matching a private parent method.",
    "Private methods cannot be overridden because they are not inherited and bind statically via invokespecial."
  ],
  [
    "Can final methods be overridden in Java?",
    "No, the final keyword explicitly prevents subclasses from overriding or hiding that method.",
    "The compiler strictly prohibits any subclass from defining a method with the same signature.",
    "public final void lockAccount() { ... }",
    "Enforcing security invariants and enabling aggressive JIT inlining.",
    "Trying to override a final method (results in compilation error).",
    "Final methods cannot be overridden; the compiler forbids subclasses from redefining them."
  ]
]);
  addLearning("polymorphism", "Polymorphism", 'why', [
  [
    "Why are fields not polymorphic in Java?",
    "Fields are resolved at compile time based strictly on the reference type to guarantee predictable memory layouts and performance.",
    "Field overriding does not exist in Java; declaring a field with the same name in a subclass hides the parent field.",
    "Parent p = new Child(); System.out.println(p.val); // prints Parent.val",
    "Preventing data corruption when superclass methods access their own internal state.",
    "Expecting p.x to return Child.x when p is typed as Parent.",
    "Fields bind at compile time to the reference type to ensure predictable memory access and prevent state corruption."
  ],
  [
    "Why does method overriding require equal or broader visibility?",
    "To uphold the Liskov Substitution Principle (LSP): any code expecting the superclass must be able to invoke the method on any subclass instance.",
    "If a subclass could reduce visibility from public to private, polymorphic callers would fail at runtime.",
    "class Super { public void m() {} } // Subclass cannot make m() protected or private",
    "Guaranteeing API contract compatibility across public libraries and frameworks.",
    "Attempting to hide an inherited method by reducing its visibility.",
    "Subclasses cannot reduce visibility because doing so would break the Liskov Substitution Principle and polymorphic substitutability."
  ],
  [
    "Why can an overriding method NOT throw broader checked exceptions?",
    "Callers compiled against the superclass signature only catch the exceptions declared by the superclass; broader exceptions would escape unhandled.",
    "Subclasses can throw fewer checked exceptions, narrower subclasses of declared exceptions, or any unchecked exceptions.",
    "class Super { void read() throws IOException {} } // Child cannot throw Exception",
    "Ensuring robust caller-side exception handling across polymorphic boundaries.",
    "Declaring throws Exception on an overridden method whose parent throws IOException.",
    "Broader checked exceptions would break callers that are only prepared to handle the superclass's declared exceptions."
  ],
  [
    "Why does the JIT compiler optimize polymorphic call sites?",
    "Virtual method table lookups require pointer dereferences and inhibit method inlining, which is the foundational optimization of high-performance JVMs.",
    "Using Monomorphic Inline Caching (MIC), the JIT speculatively inlines the single observed target when only one subclass is executed.",
    "JIT transforms dynamic dispatch into direct CPU branch instructions or inlines the code directly.",
    "High-frequency trading engines and high-throughput microservices.",
    "Introducing megamorphic call sites (3+ active classes) inside hot loops.",
    "JIT optimizes call sites through inline caching to eliminate lookup overhead and enable aggressive method inlining."
  ],
  [
    "Why is composition often preferred over inheritance?",
    "Inheritance couples subclasses tightly to parent implementation details (fragile base class problem) and breaks encapsulation.",
    "Composition allows swapping behavior dynamically at runtime and exposes only intentional, minimal APIs.",
    "class Car { private Engine engine; } vs class Car extends Engine",
    "Microservices architecture and modular enterprise systems.",
    "Extending a class solely to reuse a single helper method.",
    "Composition offers loose coupling, runtime flexibility, and avoids fragile base class dependencies."
  ],
  [
    "Why do static methods not support runtime polymorphism?",
    "Static methods belong to class metadata rather than individual heap objects; the JVM resolves them at compile time via invokestatic.",
    "Because there is no runtime instance `this` pointer involved, dynamic vtable lookup is impossible.",
    "Animal a = new Dog(); a.info(); // calls Animal.info()",
    "Utility classes like Collections and Math.",
    "Attempting to mock or override static methods using standard polymorphism.",
    "Static methods belong to the class, not instance heap memory, and bind statically at compile time."
  ],
  [
    "Why does Java generate synthetic bridge methods for covariant returns?",
    "To maintain backward compatibility with pre-Java 5 bytecode and satisfy JVM bytecode verification that expects the original superclass return type.",
    "The compiler generates a synthetic method matching the exact parent signature that delegates to the specialized child method.",
    "Visible in bytecode via javap -c as synthetic bridge methods.",
    "Binary compatibility between modern libraries and older compiled clients.",
    "Confusing synthetic bridge methods with developer-authored overloads.",
    "Bridge methods are synthetic compiler-generated methods that preserve binary compatibility when covariant return types are used."
  ],
  [
    "Why is the @Override annotation strongly recommended?",
    "It instructs the compiler to verify that the method actually overrides a superclass or interface method, preventing silent signature mismatch bugs.",
    "Without @Override, a subtle typo in parameter types turns an intended override into an independent overload.",
    "@Override public boolean equals(Object obj) { ... }",
    "Preventing bugs like writing equals(MyClass) instead of equals(Object).",
    "Omitting @Override because 'it compiles anyway'.",
    "@Override forces the compiler to validate method overriding, preventing accidental overloads caused by typos or signature drift."
  ],
  [
    "Why should downcasting be minimized in clean architecture?",
    "Frequent downcasting signals a leaky abstraction where the supertype fails to express the full contract required by callers.",
    "It introduces tight coupling to concrete types and increases runtime ClassCastException risks.",
    "Avoiding `if (employee instanceof Manager) ((Manager)e).approve();`",
    "Clean domain models where behaviors are polymorphically dispatched through shared contracts.",
    "Downcasting everywhere instead of adding polymorphic methods to the interface.",
    "Downcasting violates abstraction and polymorphic design, coupling clients to concrete classes and introducing runtime cast failures."
  ],
  [
    "Why does the Open/Closed Principle depend on polymorphism?",
    "Polymorphism allows software entities to be open for extension (adding new subclasses) but closed for modification (existing code remains untouched).",
    "Adding a new PaymentMethod subclass requires zero edits to existing checkout service logic.",
    "checkout(PaymentMethod method) { method.pay(); }",
    "Extending enterprise applications via plugins without modifying core payment or shipping modules.",
    "Using sprawling if-else or switch statements on type enums instead of polymorphic dispatch.",
    "Polymorphism lets new behaviors be introduced via new subclasses without altering or recompiling existing client code."
  ]
]);
  addLearning("polymorphism", "Polymorphism", 'how', [
  [
    "How does invokevirtual work under the hood?",
    "invokevirtual retrieves the object reference from the operand stack, inspects the class pointer in its object header, and indexes into its vtable.",
    "The method index is fixed across all subclasses in the hierarchy, ensuring constant-time dispatch regardless of depth.",
    "invokevirtual #4 // Method speak:()V",
    "Execution of every non-private, non-static instance method call in Java.",
    "Assuming the JVM does a linear string search for the method name at runtime.",
    "invokevirtual reads the receiver's class vtable from its object header and executes the function pointer at a fixed index in O(1)."
  ],
  [
    "How do you resolve a method call conflict in multiple interface inheritance?",
    "If two interfaces provide the same default method signature, the implementing class must explicitly override the method and choose.",
    "It can provide its own logic or call `InterfaceName.super.methodName()` to disambiguate.",
    "class C implements A, B { public void hello() { A.super.hello(); } }",
    "Combining independent plugin or capability interfaces that happen to share method names.",
    "Assuming the JVM picks the first interface listed in the implements clause.",
    "The implementing class must override the conflicting method and specify which interface to delegate to using `Interface.super.method()`."
  ],
  [
    "How do you correctly implement polymorphic equals?",
    "Accept Object as the parameter, check reference identity with ==, guard against null and check getClass() or instanceof, then cast and compare fields.",
    "Using instanceof allows subclasses with no new state to be equal; getClass() enforces exact type equality.",
    "@Override public boolean equals(Object obj) { if (this == obj) return true; if (!(obj instanceof Point p)) return false; return x == p.x && y == p.y; }",
    "Value objects in collections (List.contains, Map key lookup).",
    "Using `public boolean equals(MyClass o)` (which overloads instead of overrides).",
    "Check reference equality, check type via instanceof or getClass(), cast to the type, and compare significant fields."
  ],
  [
    "How do you handle polymorphic JSON serialization in Jackson?",
    "Use @JsonTypeInfo and @JsonSubTypes annotations on the base class to embed and resolve type discriminator properties.",
    "Jackson reads the type discriminator (e.g. '@type': 'DOG') during deserialization to instantiate the correct concrete subclass.",
    "@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = \"type\")\n@JsonSubTypes({ @JsonSubTypes.Type(value = Dog.class, name = \"dog\") })\npublic abstract class Animal { ... }",
    "REST APIs returning polymorphic lists (e.g. notifications, events, transactions).",
    "Failing to configure type discriminators, leading to Jackson instantiation errors.",
    "Annotate base classes with @JsonTypeInfo and @JsonSubTypes to map JSON discriminator properties to concrete subclasses."
  ],
  [
    "How does the compiler distinguish overloading from overriding?",
    "Overloading has the same method name but different parameter count or types in the same or inherited class; overriding has identical name and parameter types.",
    "Overriding also requires compatible return types (covariant) and cannot reduce visibility.",
    "void process(int x); void process(String s); // Overload\n@Override void process(int x); // Override",
    "Designing fluent APIs with overloaded parameters vs customizing inherited behavior.",
    "Thinking changing return type alone constitutes an overload.",
    "Overloading differentiates by parameter types at compile time; overriding matches parameter types exactly to redefine behavior at runtime."
  ],
  [
    "How does variable shadowing differ from method overriding?",
    "A subclass variable with the same name shadows the superclass variable; which variable is accessed depends strictly on the reference type.",
    "Variables do not use dynamic dispatch; they occupy separate memory slots in the object layout.",
    "class P { int x = 10; } class C extends P { int x = 20; }\nP p = new C(); System.out.println(p.x); // prints 10",
    "Legacy code refactoring where subclass fields accidentally mirror parent fields.",
    "Assuming child field values replace parent fields polymorphically.",
    "Variables are shadowed, not overridden; the variable evaluated is determined solely by the reference type at compile time."
  ],
  [
    "How do you implement the Template Method pattern using polymorphism?",
    "Define an abstract class with a final template method that outlines the algorithm sequence and calls abstract or hook methods implemented by subclasses.",
    "Subclasses override the specific step hooks without altering the overarching algorithm structure.",
    "abstract class Builder { final void build() { step1(); step2(); } abstract void step1(); abstract void step2(); }",
    "Framework processing pipelines (e.g. Spring Framework abstract controllers, JUnit test runners).",
    "Leaving the template method non-final, allowing subclasses to break the sequence.",
    "Create a final algorithm method in an abstract base class that delegates individual customizable steps to abstract protected methods."
  ],
  [
    "How does polymorphic dispatch work with interface methods (itable)?",
    "Interfaces use invokeinterface; because classes can implement multiple interfaces in arbitrary order, fixed vtable offsets cannot always be used.",
    "The JVM searches the class's interface table (itable) or uses inline caching to locate the method implementation.",
    "invokeinterface #2, 1 // InterfaceMethod execute:()V",
    "Enterprise systems with deep multi-interface domain abstractions.",
    "Assuming invokeinterface is fundamentally slow in modern JVMs (modern JIT inline caches make it near vtable speed).",
    "invokeinterface inspects the class itable or uses inline caching to locate the method table offset for the target interface."
  ],
  [
    "How do you prevent a subclass from modifying critical polymorphic behavior?",
    "Declare the sensitive method as `final`, or make the class itself `final` to prohibit subclassing altogether.",
    "This guarantees that invariant enforcement or security checks cannot be bypassed by a rogue or buggy subclass.",
    "public final void authenticateToken() { ... }",
    "Security frameworks, cryptographic signing algorithms, and core domain invariants.",
    "Leaving security-sensitive validation methods open for subclass overrides.",
    "Mark the method or class as final to prevent subclasses from overriding or tampering with core logic."
  ],
  [
    "How do you safely perform polymorphic collections processing?",
    "Define a common interface or abstract base type with the desired operation, populate the collection with subtypes, and iterate calling the contract.",
    "Never inspect types with switch or instanceof unless handling uncoordinated third-party extensions.",
    "List<Task> tasks = List.of(new EmailTask(), new DatabaseTask());\nfor (Task t : tasks) t.execute();",
    "Batch processing pipelines, event buses, and asynchronous worker queues.",
    "Writing instance-checks inside the loop for every known concrete type.",
    "Program collections against supertypes or interfaces and invoke interface methods uniformly in loops."
  ]
]);
  addQuizzes("polymorphism", "Polymorphism", [
  [
    "output",
    "What is the output of this code?",
    "class Base {\n    int val = 10;\n    void show() { System.out.print(\"Base:\" + val + \" \"); }\n}\nclass Sub extends Base {\n    int val = 20;\n    void show() { System.out.print(\"Sub:\" + val + \" \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Base b = new Sub();\n        System.out.print(b.val + \" \");\n        b.show();\n    }\n}",
    [
      "10 Sub:20 ",
      "20 Sub:20 ",
      "10 Base:10 ",
      "20 Base:10 "
    ],
    0,
    "Variables are resolved at compile time based on reference type (b.val is Base.val = 10). Methods are resolved at runtime based on the actual object (b.show() invokes Sub's show(), which prints Sub:20)."
  ],
  [
    "output",
    "What happens when this code is executed?",
    "class Parent {\n    static void print() { System.out.print(\"Parent \"); }\n}\nclass Child extends Parent {\n    static void print() { System.out.print(\"Child \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Parent p = new Child();\n        p.print();\n        Child c = new Child();\n        c.print();\n    }\n}",
    [
      "Parent Child ",
      "Child Child ",
      "Parent Parent ",
      "Compilation error"
    ],
    0,
    "Static methods cannot be overridden; they are hidden. Calls to static methods are bound at compile time to the reference type, so p.print() calls Parent.print() and c.print() calls Child.print()."
  ],
  [
    "output",
    "What is the output of the following code?",
    "class Calculator {\n    int add(int a, long b) { return 1; }\n    int add(long a, int b) { return 2; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Calculator c = new Calculator();\n        // System.out.println(c.add(5, 5));\n    }\n}",
    [
      "Compilation error: reference to add is ambiguous",
      "1",
      "2",
      "Runtime Exception"
    ],
    0,
    "Passing two ints (5, 5) creates ambiguity because both add(int, long) and add(long, int) require exactly one widening conversion, so the compiler cannot choose either."
  ],
  [
    "output",
    "What is the output of this covariant return code?",
    "class Animal { Number getAge() { return 5; } }\nclass Cat extends Animal {\n    @Override\n    Integer getAge() { return 3; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        System.out.println(a.getAge());\n    }\n}",
    [
      "3",
      "5",
      "Compilation error",
      "ClassCastException"
    ],
    0,
    "Cat overrides getAge() with a covariant return type (Integer is a subtype of Number). Dynamic dispatch calls Cat's getAge(), returning 3."
  ],
  [
    "output",
    "What is printed by this constructor dispatch code?",
    "class A {\n    A() { print(); }\n    void print() { System.out.print(\"A \"); }\n}\nclass B extends A {\n    int x = 42;\n    void print() { System.out.print(\"B:\" + x + \" \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new B();\n    }\n}",
    [
      "B:0 ",
      "A ",
      "B:42 ",
      "NullPointerException"
    ],
    0,
    "When new B() runs, A's constructor executes first and calls print(). Because print() is overridden in B, B's print() runs dynamically. However, B's field x has not yet been initialized (it still holds default 0), so it prints 'B:0 '."
  ],
  [
    "what",
    "Which bytecode instruction is used to invoke typical polymorphic instance methods?",
    null,
    [
      "invokevirtual",
      "invokestatic",
      "invokespecial",
      "invokedynamic"
    ],
    0,
    "invokevirtual is the JVM instruction used for public and protected instance method calls that undergo dynamic dispatch."
  ],
  [
    "what",
    "What is the result if an overriding method specifies a more restrictive access modifier than the superclass?",
    null,
    [
      "Compilation error",
      "Warning only",
      "Runtime IllegalAccessException",
      "Method hiding"
    ],
    0,
    "In Java, an overriding method cannot reduce the visibility of the superclass method, resulting in a compile-time error."
  ],
  [
    "what",
    "Which of the following can be overridden in Java?",
    null,
    [
      "Protected instance methods",
      "Private instance methods",
      "Static methods",
      "Final methods"
    ],
    0,
    "Protected and public non-final instance methods can be overridden. Private, static, and final methods cannot."
  ],
  [
    "what",
    "Which principle of object-oriented design is directly violated if an overridden method throws a broader checked exception?",
    null,
    [
      "Liskov Substitution Principle",
      "Single Responsibility Principle",
      "Dependency Inversion Principle",
      "Interface Segregation Principle"
    ],
    0,
    "Liskov Substitution Principle (LSP) states that objects of a superclass should be replaceable with objects of a subclass without affecting the correctness."
  ],
  [
    "what",
    "How does Java 16+ pattern matching for instanceof simplify code?",
    null,
    [
      "Combines the type check and casting into one expression",
      "Allows casting across completely unrelated classes",
      "Forces all methods to be final",
      "Eliminates NullPointerException everywhere"
    ],
    0,
    "Pattern matching for instanceof tests the type and binds the safely cast target to a variable in a single step."
  ],
  [
    "why",
    "Why can static methods NOT participate in runtime polymorphism?",
    null,
    [
      "They are associated with class metadata, not heap instances",
      "Static methods have no bytecode representation",
      "The JVM does not load static methods into memory",
      "Static methods can only return void"
    ],
    0,
    "Static methods belong to the class rather than individual object instances on the heap, so they are statically bound at compile time."
  ],
  [
    "why",
    "Why does calling an overridable method inside a constructor represent a serious code smell?",
    null,
    [
      "Subclass instance fields may not be initialized yet when the method runs",
      "Constructors cannot execute method calls",
      "It causes immediate StackOverflowError",
      "It prevents garbage collection"
    ],
    0,
    "The superclass constructor executes before the subclass instance initializers, meaning overridden methods will see uninitialized (zero/null) subclass fields."
  ],
  [
    "why",
    "Why is composition preferred over inheritance in modern software design?",
    null,
    [
      "Composition offers loose coupling and avoids the fragile base class problem",
      "Composition runs faster in all CPU architectures",
      "Inheritance is deprecated in Java 17",
      "Composition eliminates the need for interfaces"
    ],
    0,
    "Composition provides greater flexibility, avoids fragile base class issues, and allows swapping behaviors dynamically at runtime."
  ],
  [
    "why",
    "Why does Java support covariant return types?",
    null,
    [
      "To avoid unnecessary explicit casting when working with specialized subclasses",
      "To allow methods to return primitive void",
      "To speed up JVM class loading",
      "To allow methods to change parameter types"
    ],
    0,
    "Covariant return types allow subclasses to return narrower, more specific types, saving callers from writing verbose downcasts."
  ],
  [
    "why",
    "Why does dynamic dispatch introduce a small performance cost compared to static calls?",
    null,
    [
      "It requires dereferencing the vtable pointer and inhibits inlining at megamorphic call sites",
      "It writes object state to disk",
      "It forces full garbage collection cycles",
      "It requires reflection"
    ],
    0,
    "Virtual dispatch involves an indirect pointer lookup in the vtable and can prevent JIT method inlining if multiple concrete types are invoked at the same call site."
  ],
  [
    "how",
    "How does the JVM handle polymorphic calls when an interface reference is used?",
    null,
    [
      "It uses invokeinterface and searches the interface table (itable) or uses inline caches",
      "It converts the interface to an abstract class at runtime",
      "It throws UnsupportedOperationException",
      "It executes only static methods"
    ],
    0,
    "The JVM issues invokeinterface and queries the receiver's itable or uses inline cache stubs to resolve the concrete implementation."
  ],
  [
    "how",
    "How can you prevent a specific method in an open class from being overridden by subclasses?",
    null,
    [
      "Mark the method with the 'final' keyword",
      "Declare the method as abstract",
      "Remove the public modifier and make it default",
      "Mark the method volatile"
    ],
    0,
    "Adding the final keyword to a method signature forbids subclasses from overriding it."
  ],
  [
    "how",
    "How do you call the superclass version of an overridden method from a subclass?",
    null,
    [
      "Use super.methodName()",
      "Use this.parent.methodName()",
      "Use base.methodName()",
      "Cast this to the superclass and call the method"
    ],
    0,
    "The `super` keyword allows a subclass method to explicitly invoke the parent's overridden implementation."
  ],
  [
    "how",
    "How does the compiler handle a method overload call when multiple widening conversions are possible?",
    null,
    [
      "It selects the most specific method or reports an ambiguity compilation error",
      "It randomly picks one at runtime",
      "It always picks the method with Object parameter",
      "It executes both methods in sequence"
    ],
    0,
    "The compiler searches for the most specific matching method; if two methods are equally specific, it fails with an ambiguous method call error."
  ],
  [
    "how",
    "How do synthetic bridge methods preserve backward compatibility in Java?",
    null,
    [
      "They generate bytecode methods with the original superclass signature that delegate to the covariant method",
      "They convert bytecode to native C++",
      "They disable JVM security manager checks",
      "They convert all return types to Object"
    ],
    0,
    "The compiler generates bridge methods with the original return type or erased generic signature to satisfy legacy callers and the JVM verifier."
  ]
]);

  // ==========================================
  // TOPIC: abstraction (Abstraction)
  // ==========================================
  addTheory("abstraction", {
  "introduction": "Abstraction hides implementation mechanics and exposes only essential functional contracts. In Java, abstraction is realized through abstract classes and interfaces, enabling modular design and decoupling callers from volatile implementation details.",
  "sections": [
    {
      "title": "1. Contract-First Architecture & DIP",
      "summary": "Abstraction underpins the Dependency Inversion Principle (DIP).",
      "points": [
        "High-level domain logic depends on abstract interfaces, never concrete classes.",
        "Separates 'what' an operation does from 'how' it is executed.",
        "Permits seamless substitution of implementations (e.g. switching MySQL for Postgres).",
        "Significantly improves automated testability via mock injection."
      ],
      "nuances": [
        "Avoid premature over-abstraction with single-implementation interfaces that add cognitive overhead without flexibility."
      ],
      "code": "public interface PaymentGateway {\n    PaymentResult charge(PaymentRequest request);\n}"
    },
    {
      "title": "2. Abstract Classes vs Interfaces for Abstraction",
      "summary": "Abstract classes provide shared mutable state and constructors; interfaces provide stateless capability contracts.",
      "points": [
        "Use abstract classes when subclasses share non-static mutable fields or internal constructors.",
        "Use interfaces to define capabilities ('can-do' contracts like Comparable, Serializable) across disparate hierarchies.",
        "Java 8+ interfaces provide default and static methods; Java 9+ provides private interface helper methods."
      ],
      "nuances": [
        "Interface fields are always public static final constants; they cannot represent mutable instance state."
      ],
      "code": "public abstract class AbstractAuditEntity {\n    protected Instant createdAt;\n    protected String createdBy;\n}"
    }
  ],
  "takeaways": [
    "Program to interfaces rather than concrete classes to ensure loose coupling and effortless testability.",
    "Use abstract classes for shared mutable state and constructors; use interfaces for polymorphic behavioral capabilities."
  ]
});
  addLearning("abstraction", "Abstraction", 'what', [
  [
    "What is abstraction in Java?",
    "Abstraction is the OOP principle of hiding internal implementation mechanics and exposing only essential functional contracts.",
    "It allows developers to use a component without needing to understand its underlying data structures or network protocols.",
    "List<String> list = new ArrayList<>();",
    "JDBC Connection and Statement interfaces hiding database wire protocols.",
    "Confusing abstraction (hiding complexity) with encapsulation (hiding state/restricting access).",
    "Abstraction is focusing on what an object does rather than how it works, exposing stable contracts and hiding implementation details."
  ],
  [
    "What is an abstract class?",
    "An abstract class is a class declared with the `abstract` keyword that cannot be instantiated directly and may contain abstract and concrete methods.",
    "It serves as a foundational base class for a hierarchy, providing shared state, constructors, and partial implementation.",
    "public abstract class BaseController { ... }",
    "Spring Framework's AbstractRoutingDataSource or AbstractPdfView.",
    "Trying to instantiate an abstract class using `new AbstractClass()`.",
    "An abstract class is an uninstantiable base class designed to provide shared state, constructors, and default behavior to subclasses."
  ],
  [
    "What is an abstract method?",
    "An abstract method is a method signature declared without a body, ending with a semicolon, that concrete subclasses must implement.",
    "It mandates a contract that subclasses must fulfill unless the subclass is also declared abstract.",
    "public abstract void execute();",
    "Template Method hooks where individual steps vary by subclass.",
    "Providing a method body `{}` for an abstract method (compilation error).",
    "An abstract method is a contract signature without a body that concrete subclasses are forced to override."
  ],
  [
    "What is the Dependency Inversion Principle (DIP)?",
    "DIP states that high-level modules should depend on abstractions rather than concrete classes, and abstractions should not depend on details.",
    "It is the 'D' in SOLID and the core architectural justification for extensive interface-based programming.",
    "OrderService depending on PaymentRepository interface instead of MongoPaymentRepository.",
    "Spring IoC container dependency injection.",
    "Hardcoding `new SqlRepository()` inside high-level business services.",
    "DIP mandates that high-level business logic depends on abstract contracts rather than concrete low-level implementations."
  ],
  [
    "Can an abstract class have a constructor?",
    "Yes, an abstract class can have constructors, called by subclass constructors via `super()` during object initialization.",
    "The constructor initializes state variables defined in the abstract superclass.",
    "abstract class Animal { String name; Animal(String n) { this.name = n; } }",
    "Enforcing required invariant fields across all subclasses.",
    "Thinking abstract classes cannot have constructors because they cannot be directly instantiated.",
    "Yes, abstract classes have constructors to initialize shared superclass fields during subclass instantiation."
  ],
  [
    "Can an abstract class have zero abstract methods?",
    "Yes, an abstract class does not require any abstract methods; declaring a class abstract simply prevents direct instantiation.",
    "It is used when a class provides complete default functionality but is conceptually incomplete on its own.",
    "public abstract class BaseUtilityAdapter { ... }",
    "Adapter classes that provide empty default implementations of complex listener interfaces.",
    "Believing abstract classes must contain at least one abstract method.",
    "Yes, an abstract class can have zero abstract methods solely to prevent direct instantiation."
  ],
  [
    "Can an abstract class be declared final?",
    "No, declaring an abstract class final results in a compile-time error because their definitions are mutually contradictory.",
    "An abstract class must be extended to be useful, while a final class explicitly forbids extension.",
    "public abstract final class Test {} // Illegal!",
    "Ensuring architectural contracts cannot have contradictory keywords.",
    "Attempting to combine abstract and final on classes or methods.",
    "No, abstract and final are illegal together because abstract requires inheritance while final prohibits it."
  ],
  [
    "What is the difference between data abstraction and control abstraction?",
    "Data abstraction hides object state representation behind accessors/records; control abstraction hides algorithmic flow behind methods and lambdas.",
    "Data abstraction models 'what data exists'; control abstraction models 'how logic iterates or executes'.",
    "Data: User entity hiding password hashing. Control: `list.forEach()` hiding loop mechanics.",
    "Stream API hiding parallel multi-threaded iteration mechanics.",
    "Equating abstraction strictly with interface declarations.",
    "Data abstraction hides data structure layouts; control abstraction hides execution flow and algorithmic mechanics."
  ],
  [
    "Can an abstract class implement an interface without implementing its methods?",
    "Yes, an abstract class can implement an interface without overriding any or all of its methods, passing that responsibility to concrete subclasses.",
    "It can implement common methods and leave domain-specific interface methods abstract.",
    "abstract class BaseRepo implements CrudRepository { ... }",
    "Framework base classes providing shared infrastructure while delegating business queries.",
    "Thinking abstract classes must provide concrete bodies for all interface methods.",
    "Yes, an abstract class can leave interface methods unimplemented, requiring concrete subclasses to provide implementations."
  ],
  [
    "Can an abstract method be declared static or private?",
    "No, abstract methods cannot be static, private, or final because all three prevent subclass overriding.",
    "Abstract methods exist explicitly to be overridden polymorphically by concrete child classes.",
    "public abstract void run();",
    "Enforcing polymorphic contracts across class boundaries.",
    "Trying to declare `private abstract void check();`.",
    "No, abstract methods cannot be private, static, or final because they require dynamic subclass overriding."
  ]
]);
  addLearning("abstraction", "Abstraction", 'why', [
  [
    "Why should client code depend on interfaces instead of concrete classes?",
    "Depending on interfaces decouples callers from implementation changes, enables unit testing via mocks, and allows runtime swapping of behaviors.",
    "If a service depends on `List<T>`, changing from ArrayList to LinkedList requires zero client edits.",
    "public void process(List<Item> items) vs (ArrayList<Item> items)",
    "Enterprise microservices where storage engines or third-party APIs change over time.",
    "Using concrete types like `HashMap` in method parameters and return types.",
    "Programming to interfaces decouples components, improves maintainability, and makes unit testing with mocks effortless."
  ],
  [
    "Why do abstract classes exist if Java has interfaces?",
    "Abstract classes allow sharing mutable state, non-public fields, constructors, and tight internal template method algorithms that interfaces cannot express.",
    "Interface fields are strictly public static final constants and cannot hold instance-specific mutable state.",
    "abstract class StateMachine { protected State current; ... }",
    "Complex workflow engines, UI base components, and database connection pooling abstractions.",
    "Using interfaces for everything even when shared instance state and constructors are mandatory.",
    "Abstract classes provide shared mutable state, constructors, and protected access that interfaces cannot offer."
  ],
  [
    "Why is premature abstraction considered an anti-pattern?",
    "Premature abstraction adds unnecessary layers, indirection, and interfaces before the actual need for variation or substitution is proven.",
    "It creates cognitive load and navigation friction without delivering architectural value (YAGNI principle).",
    "Creating `IUserService` and `UserServiceImpl` when only one implementation will ever exist.",
    "Over-engineered startup codebases with single-implementation interface bloat.",
    "Creating an interface for every single class as a dogmatic rule.",
    "Premature abstraction creates needless indirection and complexity before actual reuse or polymorphism is required."
  ],
  [
    "Why can an interface not have instance fields?",
    "Interfaces define behavioral contracts, not object memory layouts; allowing instance state would reintroduce C++ style multiple inheritance memory conflicts.",
    "Keeping interfaces stateless ensures they remain pure behavioral specifications.",
    "interface Drivable { int MAX_SPEED = 120; // constant, not instance field }",
    "Standard Java capability tagging (Cloneable, Comparable).",
    "Attempting to declare mutable instance variables in interfaces.",
    "Interfaces are stateless behavior specifications to avoid memory layout conflicts during multiple inheritance."
  ],
  [
    "Why are default methods allowed in interfaces since Java 8?",
    "Default methods were introduced to allow API designers to evolve existing interfaces (like adding `stream()` to Collection) without breaking legacy implementing classes.",
    "Without default methods, adding any new method to Collection would fail compilation for thousands of third-party libraries.",
    "default void forEach(Consumer<? super T> action) { ... }",
    "Evolving public SDKs and libraries across major releases without breaking binary compatibility.",
    "Using default methods as a dumping ground for core business logic.",
    "Default methods enable backward-compatible interface evolution without breaking existing implementations across the ecosystem."
  ],
  [
    "Why can an abstract class have protected abstract methods while interfaces cannot?",
    "Abstract classes support inheritance-based framework extension where internal hooks are visible only to subclasses, not the public API.",
    "Interface methods are inherently public API contracts intended for external callers.",
    "abstract class Parser { protected abstract Node parseInternal(); }",
    "Internal framework extension points (e.g., Spring Framework template hooks).",
    "Exposing internal engine methods as public interface methods.",
    "Protected abstract methods let frameworks expose customization hooks to subclasses without leaking them into public client APIs."
  ],
  [
    "Why should abstract classes follow the Single Responsibility Principle?",
    "An abstract base class should represent a single cohesive domain concept rather than becoming a bloated 'God object' with unrelated utility methods.",
    "Bloated base classes tightly couple all subclasses to irrelevant behaviors and transitive dependencies.",
    "Splitting `BaseEntity` into separate audit, soft-delete, and identity concerns.",
    "Clean domain-driven design architectures.",
    "Putting logging, caching, metrics, and persistence into one massive BaseService.",
    "Single responsibility in base classes prevents fragile base class coupling and maintains cohesive domain hierarchies."
  ],
  [
    "Why are marker interfaces useful in Java?",
    "Marker interfaces (interfaces with zero methods like Serializable and Remote) tag classes with metadata that the JVM or frameworks inspect via instanceof.",
    "They define high-level type capabilities verified at runtime without imposing method implementation overhead.",
    "if (obj instanceof Serializable) { serialize(obj); }",
    "Java core serialization, cloning, and enterprise security authorization tagging.",
    "Creating marker interfaces when modern Java annotations (@FunctionalInterface, @Entity) are more expressive.",
    "Marker interfaces act as type-level metadata tags inspected by the JVM or frameworks at runtime."
  ],
  [
    "Why does abstraction improve software testability?",
    "Abstract contracts allow test suites to inject lightweight mocks or stubs instead of heavy external dependencies (real databases, payment networks).",
    "Unit tests run in milliseconds without network I/O or database provisioning.",
    "Mockito.mock(PaymentGateway.class)",
    "Fast, deterministic automated CI/CD unit testing.",
    "Testing against live databases because service code is tightly coupled to concrete JDBC classes.",
    "Abstraction lets unit tests replace real slow dependencies with fast, isolated mock objects."
  ],
  [
    "Why should abstract class fields generally be private or protected?",
    "Public fields break encapsulation and allow external callers to corrupt superclass state without validating invariants.",
    "Protected allows controlled subclass access; private with protected getters enforces strict invariant validation.",
    "abstract class Account { private BigDecimal balance; protected void modify(BigDecimal amt) {} }",
    "Financial accounting engines and transaction state machines.",
    "Making fields public in abstract classes for lazy subclass convenience.",
    "Private or protected fields prevent external state tampering and preserve superclass invariant integrity."
  ]
]);
  addLearning("abstraction", "Abstraction", 'how', [
  [
    "How do you design a clean abstraction using the Strategy pattern?",
    "Define a cohesive strategy interface with the algorithm method, implement concrete strategy classes, and inject the interface into client context.",
    "The client delegates execution to the injected strategy without knowing its concrete class.",
    "public interface CompressionStrategy { byte[] compress(byte[] data); }\npublic class ZipCompression implements CompressionStrategy { ... }",
    "Payment processing, sorting algorithms, report generation engines.",
    "Instantiating concrete strategies with `new` directly inside the client context.",
    "Define an interface for the algorithm, implement interchangeable concrete classes, and inject the interface into the host class."
  ],
  [
    "How do you use the Template Method pattern with an abstract class?",
    "Define an abstract class with a final template method specifying the execution workflow, delegating customizable steps to abstract or hook methods.",
    "The final keyword prevents subclasses from altering the high-level workflow order.",
    "abstract class ReportGenerator {\n    public final void generate() { readData(); format(); export(); }\n    protected abstract void readData();\n    protected abstract void format();\n    protected void export() { System.out.println(\"Default CSV export\"); }\n}",
    "Document generation, ETL data pipelines, transaction processing lifecycles.",
    "Omitting the final keyword on the template method, allowing subclasses to break execution order.",
    "Declare a final template method in an abstract base class that invokes abstract and hook methods overridden by subclasses."
  ],
  [
    "How does the compiler enforce abstract method implementation?",
    "The compiler verifies during class parsing that every non-abstract class implements all inherited abstract methods from superclasses and interfaces.",
    "If any abstract method is missing, compilation fails with an error: 'Class must either be declared abstract or implement abstract method'.",
    "javac reports error if SubClass fails to implement all abstract methods.",
    "Compile-time safety guarantee that runtime dynamic dispatch will never hit a missing function pointer.",
    "Leaving abstract methods unimplemented in a concrete class.",
    "The compiler checks the class hierarchy and fails compilation if any abstract method lacks a concrete implementation in a non-abstract class."
  ],
  [
    "How do you evolve an existing interface in Java 8+ without breaking implementations?",
    "Add a `default` method with a fallback implementation or a `static` utility method directly to the interface.",
    "Existing implementing classes inherit the default implementation automatically without requiring code changes or recompilation.",
    "public interface NotificationService {\n    void sendEmail(String msg);\n    default void sendSms(String msg) {\n        // default fallback or no-op\n    }\n}",
    "Public open-source libraries and enterprise SDK updates.",
    "Adding abstract methods directly to widely implemented interfaces (breaks all clients).",
    "Add a default method providing a sensible fallback body, ensuring binary and source backward compatibility."
  ],
  [
    "How do you create an abstract base class with constructor invariant enforcement?",
    "Define constructor parameters in the abstract class, validate them with Objects.requireNonNull or custom guards, and assign to private final fields.",
    "Subclasses must invoke `super(...)`, ensuring invariants are verified before any subclass logic executes.",
    "abstract class Entity {\n    private final String id;\n    Entity(String id) { this.id = Objects.requireNonNull(id, \"ID cannot be null\"); }\n}",
    "Domain entities where every instance must have an immutable, validated identifier.",
    "Leaving validation to subclasses (leads to inconsistent or missing invariant checks).",
    "Enforce validations inside the abstract superclass constructor so all subclasses are guaranteed to satisfy core invariants."
  ],
  [
    "How do you achieve multi-interface abstraction without method collisions?",
    "When implementing interfaces with identical default method signatures, explicitly override the method and delegate using `InterfaceName.super.method()`.",
    "This resolves ambiguity and specifies exactly which behavior contract takes precedence.",
    "class MultiService implements ServiceA, ServiceB {\n    @Override\n    public void execute() {\n        ServiceA.super.execute();\n    }\n}",
    "Integrating disparate framework interfaces in enterprise adapters.",
    "Relying on compiler default resolution (compiler rejects ambiguous collisions).",
    "Override the colliding method in the implementing class and delegate explicitly via `InterfaceName.super.methodName()`."
  ],
  [
    "How does abstraction facilitate the Open/Closed Principle?",
    "High-level components interact with abstractions, allowing new concrete classes to be added without modifying existing consumer code.",
    "New implementations plug in seamlessly via dependency injection or service loaders.",
    "ServiceLoader.load(PaymentPlugin.class)",
    "Plugin architectures, extensible payment gateways, cloud storage providers.",
    "Modifying existing service methods with switch-cases every time a new provider is added.",
    "Consumers depend on abstract interfaces, allowing new implementations to be introduced without altering existing client code."
  ],
  [
    "How do you prevent leaking implementation details in REST API services?",
    "Define explicit domain/DTO interfaces and service contracts; never expose internal JPA database entities or DAO logic directly to controllers.",
    "The controller interacts with the service interface and maps to/from Data Transfer Objects (DTOs).",
    "public interface UserService { UserResponseDTO getUser(Long id); }",
    "Secure enterprise REST microservices preventing database schema exposure.",
    "Returning Hibernate/JPA entity instances directly in REST controller endpoints.",
    "Expose service interfaces operating strictly on DTOs, keeping internal database entities and queries hidden behind the service layer."
  ],
  [
    "How do you design a mock for an abstract interface in unit tests?",
    "Use a mocking framework like Mockito to generate a dynamic proxy implementing the interface, and stub method behaviors.",
    "The dynamic proxy returns pre-programmed responses without invoking any real external systems.",
    "PaymentService mock = Mockito.mock(PaymentService.class);\nMockito.when(mock.pay(any())).thenReturn(PaymentStatus.SUCCESS);",
    "Automated CI/CD pipelines testing service logic in total isolation from networks or databases.",
    "Building brittle manual stub classes for every unit test scenario.",
    "Use Mockito.mock(Interface.class) to create a dynamic proxy and stub expected method returns using `when(...).thenReturn(...)`."
  ],
  [
    "How do you choose between an abstract class and an interface in modern Java?",
    "Use an interface if defining an API contract, capability, or when multiple inheritance is needed; use an abstract class if sharing mutable state, constructors, or internal protected helper methods.",
    "Since Java 8/9 interfaces support default, static, and private methods, the presence of state and constructors is the primary deciding factor.",
    "Comparable -> interface (capability). AbstractMap -> abstract class (shared state/skeletal logic).",
    "Framework design (e.g. Spring, Java Collections Framework).",
    "Defaulting to abstract classes simply to provide shared methods (use interface default methods instead).",
    "Choose interfaces for stateless behavioral contracts and capabilities; choose abstract classes when shared mutable state, constructors, or protected helpers are required."
  ]
]);
  addQuizzes("abstraction", "Abstraction", [
  [
    "output",
    "What happens when compiling this code?",
    "abstract class Vehicle {\n    abstract void run();\n}\nclass Car extends Vehicle {\n    // run() not implemented\n}\npublic class Main {\n    public static void main(String[] args) {\n        Car c = new Car();\n    }\n}",
    [
      "Compilation error: Car is not abstract and does not override abstract method run() in Vehicle",
      "Runs successfully and prints nothing",
      "Runtime AbstractMethodError",
      "NullPointerException"
    ],
    0,
    "A concrete subclass must implement all inherited abstract methods; otherwise, the compiler rejects the class definition."
  ],
  [
    "output",
    "What is the output of this code with abstract constructors?",
    "abstract class Parent {\n    Parent() { System.out.print(\"Parent \"); }\n}\nclass Child extends Parent {\n    Child() { System.out.print(\"Child \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Child();\n    }\n}",
    [
      "Parent Child ",
      "Child Parent ",
      "Child ",
      "Compilation error: cannot instantiate abstract class"
    ],
    0,
    "Even though Parent is abstract, its constructor is executed by Child's constructor via implicit super(), printing 'Parent Child '."
  ],
  [
    "output",
    "What happens when compiling this interface collision?",
    "interface A { default void msg() { System.out.print(\"A\"); } }\ninterface B { default void msg() { System.out.print(\"B\"); } }\nclass C implements A, B {}\npublic class Main {\n    public static void main(String[] args) { new C().msg(); }\n}",
    [
      "Compilation error: class C inherits unrelated defaults for msg() from types A and B",
      "Prints A",
      "Prints B",
      "Runtime AmbiguityException"
    ],
    0,
    "When two interfaces provide conflicting default method signatures, the implementing class must explicitly override the method to resolve ambiguity."
  ],
  [
    "output",
    "What is the output of this code?",
    "abstract class Operation {\n    int calculate(int a, int b) {\n        return a + b;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Operation op = new Operation() {\n            @Override\n            int calculate(int a, int b) { return a * b; }\n        };\n        System.out.println(op.calculate(3, 4));\n    }\n}",
    [
      "12",
      "7",
      "Compilation error: cannot instantiate abstract class",
      "Runtime Exception"
    ],
    0,
    "The code uses an anonymous inner class extending Operation and overriding calculate(), returning 3 * 4 = 12."
  ],
  [
    "output",
    "What happens when this interface method code compiles?",
    "interface Worker {\n    void work();\n    private void log() { System.out.println(\"logging\"); }\n    default void perform() { log(); work(); }\n}\npublic class Main {\n    public static void main(String[] args) { System.out.println(\"Compiled\"); }\n}",
    [
      "Compiled",
      "Compilation error: private methods not allowed in interfaces",
      "Compilation error: default methods cannot call private methods",
      "Runtime Exception"
    ],
    0,
    "Since Java 9, private methods are fully permitted inside interfaces to share code between default methods."
  ],
  [
    "what",
    "Which keyword is used to declare a class that cannot be directly instantiated?",
    null,
    [
      "abstract",
      "final",
      "static",
      "volatile"
    ],
    0,
    "The `abstract` keyword on a class definition prevents direct instantiation via `new`."
  ],
  [
    "what",
    "What is the access modifier of fields declared inside an interface by default?",
    null,
    [
      "public static final",
      "public abstract",
      "protected final",
      "package-private"
    ],
    0,
    "All fields declared in an interface are implicitly public, static, and final constants."
  ],
  [
    "what",
    "Which SOLID principle directly mandates depending on abstractions rather than concrete classes?",
    null,
    [
      "Dependency Inversion Principle",
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Interface Segregation Principle"
    ],
    0,
    "The Dependency Inversion Principle (DIP) states that high-level modules should depend on abstractions."
  ],
  [
    "what",
    "Which of the following can an interface NOT contain even in Java 17?",
    null,
    [
      "Instance variable",
      "Private static method",
      "Default method",
      "Static constant"
    ],
    0,
    "Interfaces cannot contain instance variables; all fields are implicitly public static final constants."
  ],
  [
    "what",
    "What is a class called that implements an interface with empty method bodies for subclasses to selectively override?",
    null,
    [
      "Adapter class",
      "Proxy class",
      "Marker class",
      "Singleton class"
    ],
    0,
    "An adapter class provides default empty implementations of interface methods so subclasses only override what they need."
  ],
  [
    "why",
    "Why can an abstract class have constructors if it cannot be instantiated directly?",
    null,
    [
      "To initialize superclass fields during subclass instantiation via super()",
      "To allow reflection to bypass abstract constraints",
      "To execute static blocks",
      "Constructors in abstract classes are ignored by the JVM"
    ],
    0,
    "Subclass constructors call superclass constructors to properly initialize fields declared in the abstract base class."
  ],
  [
    "why",
    "Why was the 'default' method feature added to interfaces in Java 8?",
    null,
    [
      "To allow existing interfaces to evolve without breaking backward compatibility",
      "To completely replace abstract classes",
      "To make all interface methods final",
      "To allow multiple state inheritance"
    ],
    0,
    "Default methods allow new methods to be added to interfaces with a default implementation, preserving compatibility with existing code."
  ],
  [
    "why",
    "Why are private methods permitted in interfaces starting from Java 9?",
    null,
    [
      "To avoid code duplication across multiple default methods in the same interface",
      "To make interfaces private to packages",
      "To prevent all subclass overriding",
      "To support serialization"
    ],
    0,
    "Private methods in interfaces allow helper code to be shared across multiple default methods without exposing them publicly."
  ],
  [
    "why",
    "Why should public classes avoid exposing concrete collections (like ArrayList) in method signatures?",
    null,
    [
      "It locks callers and implementations to a specific data structure instead of the abstract List interface",
      "ArrayList is deprecated in modern Java",
      "It causes compilation errors across packages",
      "ArrayList cannot be serialized"
    ],
    0,
    "Exposing concrete types couples clients to specific implementations, preventing future migration to alternative implementations like LinkedList or immutable collections."
  ],
  [
    "why",
    "Why is programming to an interface beneficial for automated testing?",
    null,
    [
      "It allows injecting mock implementations instead of real, slow external systems",
      "It prevents unit tests from throwing NullPointerException",
      "It compiles faster than testing concrete classes",
      "It forces all tests to run in parallel"
    ],
    0,
    "Mocking frameworks can dynamically implement interfaces, allowing unit tests to run fast without requiring databases or networks."
  ],
  [
    "how",
    "How do you explicitly invoke an interface default method from an implementing class that overrides it?",
    null,
    [
      "InterfaceName.super.methodName()",
      "super.InterfaceName.methodName()",
      "this.InterfaceName.methodName()",
      "InterfaceName.methodName()"
    ],
    0,
    "The syntax `InterfaceName.super.methodName()` is used to disambiguate and call a specific interface's default method."
  ],
  [
    "how",
    "How can an abstract class prevent subclasses from altering its core algorithm flow?",
    null,
    [
      "Declare the template method as final",
      "Declare all methods as static",
      "Make the class constructor private",
      "Remove the abstract keyword"
    ],
    0,
    "Declaring the master template method as final prevents subclasses from overriding the sequence of steps."
  ],
  [
    "how",
    "How do you enforce that a subclass must provide its own constructor arguments to an abstract class?",
    null,
    [
      "Declare a parameterized constructor in the abstract class and do not declare a no-arg constructor",
      "Declare an abstract constructor",
      "Make all fields static",
      "Use an interface instead"
    ],
    0,
    "Because constructors cannot be abstract, defining only parameterized constructors in the abstract class forces all subclasses to call `super(args)`."
  ],
  [
    "how",
    "How can an abstract class partially implement an interface?",
    null,
    [
      "By implementing the interface and providing concrete bodies for only selected methods",
      "By marking the interface methods as private",
      "By redefining the interface methods as static",
      "Abstract classes cannot implement interfaces"
    ],
    0,
    "An abstract class can implement any subset of interface methods; any remaining methods remain abstract for concrete subclasses to implement."
  ],
  [
    "how",
    "How do you create an anonymous subclass of an abstract class in Java?",
    null,
    [
      "Use `new AbstractClass() { /* override methods */ };`",
      "Use `AbstractClass.instantiate()`",
      "Use `Class.forName().newInstance()`",
      "Abstract classes can never be instantiated anonymously"
    ],
    0,
    "Anonymous inner classes instantiate an ad-hoc subclass of the abstract class by providing concrete method bodies at the allocation site."
  ]
]);

  // ==========================================
  // TOPIC: encapsulation (Encapsulation)
  // ==========================================
  addTheory("encapsulation", {
  "introduction": "Encapsulation bundles data and the methods that operate on that data into a single unit (class) while restricting direct external access to internal state. It guarantees that object invariants are preserved and isolates callers from internal representation changes.",
  "sections": [
    {
      "title": "1. Access Modifiers & Scope Boundaries",
      "summary": "Java provides four distinct access levels to enforce encapsulation boundaries.",
      "points": [
        "private: accessible only within the declaring class.",
        "default (package-private): accessible within the same package.",
        "protected: accessible within the same package and by subclasses in other packages.",
        "public: accessible everywhere across all packages."
      ],
      "nuances": [
        "Protected access in another package allows access only through subclass references of the same or derived type, not on arbitrary superclass instances."
      ],
      "code": "public class BankAccount {\n    private BigDecimal balance; // encapsulated state\n    public void deposit(BigDecimal amount) {\n        if (amount.compareTo(BigDecimal.ZERO) <= 0) throw new IllegalArgumentException();\n        this.balance = this.balance.add(amount);\n    }\n}"
    },
    {
      "title": "2. Invariant Protection & Getter/Setter Anti-Patterns",
      "summary": "Encapsulation means protecting business invariants, not mindlessly generating getters and setters.",
      "points": [
        "Mindless public setters turn an object into a glorified data bag with zero encapsulation.",
        "Prefer 'Tell, Don't Ask': invoke behavior methods on the object rather than extracting data to perform logic outside.",
        "Return unmodifiable collections or defensive copies to prevent callers from mutating internal state."
      ],
      "nuances": [
        "Java 14+ Records provide compact, transparent encapsulation for immutable data carriers."
      ],
      "code": "public List<Item> getItems() {\n    return Collections.unmodifiableList(this.items); // Prevents external mutation\n}"
    }
  ],
  "takeaways": [
    "Keep fields private and expose behavior-driven methods that validate and protect domain invariants.",
    "Never return references to mutable internal structures without defensive copying or unmodifiable wrappers."
  ]
});
  addLearning("encapsulation", "Encapsulation", 'what', [
  [
    "What is encapsulation in Java?",
    "Encapsulation is the bundling of data and behavioral methods within a class while restricting direct external access to internal state.",
    "It protects an object's internal consistency and hides data representation behind controlled accessors and behavior methods.",
    "private int age; public void setAge(int a) { if (a > 0) this.age = a; }",
    "User accounts, banking balances, connection pools maintaining active connection counts.",
    "Assuming encapsulation is just creating private fields with automatic getters and setters.",
    "Encapsulation is hiding internal object state and enforcing invariant protection through controlled access methods."
  ],
  [
    "What are the four access modifiers in Java?",
    "They are private, default (package-private), protected, and public, in increasing order of visibility.",
    "private is class-only; default is package-only; protected is package + subclasses; public is everywhere.",
    "private int a; int b; protected int c; public int d;",
    "Structuring multi-package enterprise modules and security-critical APIs.",
    "Believing protected allows public access across packages.",
    "The four access modifiers are private (class), default (package), protected (package and subclasses), and public (unrestricted)."
  ],
  [
    "What is an object invariant?",
    "An object invariant is a condition or business rule that must always hold true for a valid object throughout its lifetime.",
    "For example, an Account balance cannot be negative, or an Order must have at least one Item.",
    "private int percentage; // Invariant: 0 <= percentage <= 100",
    "Domain entities, pricing calculators, and state machine transitions.",
    "Allowing invalid state through unrestricted setters.",
    "An object invariant is a condition that must remain consistently true for an object to remain in a valid state."
  ],
  [
    "What is the 'Tell, Don't Ask' principle?",
    "It is an OOP guideline suggesting that you should tell an object what to do rather than asking for its data and operating on it outside.",
    "It reinforces encapsulation by co-locating business decisions with the state they operate on.",
    "account.withdraw(50); instead of if (account.getBalance() >= 50) account.setBalance(...);",
    "Domain-driven design entity modeling.",
    "Extracting object fields to perform domain calculations in remote controllers or utility classes.",
    "Tell Don't Ask states you should invoke behavioral methods on an object instead of pulling its data to make decisions externally."
  ],
  [
    "What is a defensive copy?",
    "A defensive copy is an independent duplicate of a mutable object created to prevent callers from altering internal state.",
    "Used in constructors when receiving mutable parameters and in getters when returning mutable internal objects.",
    "this.date = new Date(inputDate.getTime());",
    "Handling Date, arrays, or collections in immutable or secure classes.",
    "Returning a direct reference to an internal mutable array or List.",
    "A defensive copy creates a separate instance of a mutable object to shield internal state from external modification."
  ],
  [
    "How do Java 14+ Records implement encapsulation?",
    "Records encapsulate immutable data by automatically generating private final fields, public accessors, constructor validation, and equals/hashCode.",
    "They provide transparent data encapsulation where the state description is the API.",
    "public record User(String name, int age) {}",
    "DTOs, API payloads, event messages, and query projections.",
    "Attempting to declare mutable instance fields inside a record.",
    "Records provide built-in shallowly immutable encapsulation with automatic private final fields and canonical constructors."
  ],
  [
    "What is the difference between package-private and protected?",
    "Package-private (default) is accessible only within the declaring package; protected is accessible in the package AND by subclasses in any package.",
    "Subclasses in other packages access protected members only through inheritance.",
    "class OtherPkgSub extends Parent { void run() { this.protectedField = 1; } }",
    "Framework extension points designed for client subclass customization.",
    "Confusing default access with protected access.",
    "Package-private is strictly same-package; protected adds access to subclasses outside the package via inheritance."
  ],
  [
    "Can a top-level class be declared private or protected?",
    "No, top-level classes can only be public or package-private (default); only nested/inner classes can be private or protected.",
    "A top-level class must be accessible at least at the package level to be loaded and instantiated.",
    "public class Main {} or class PackageHelper {}",
    "Organizing package-internal helper classes that are hidden from external library consumers.",
    "Trying to declare `private class Engine {}` at the top level of a file.",
    "Top-level classes can only be public or default; nested classes can use any of the four access modifiers."
  ],
  [
    "What is the danger of returning a mutable array from a getter?",
    "Arrays in Java are always mutable; returning an internal array allows callers to modify its contents directly, corrupting class state.",
    "Callers can change `array[0] = null;` without the enclosing class knowing.",
    "private byte[] key; public byte[] getKey() { return key.clone(); }",
    "Security-critical token storage, cryptography keys, and byte buffers.",
    "Returning `this.buffer` directly from a getter.",
    "Returning a mutable array leaks internal state; always return a clone or an unmodifiable collection view."
  ],
  [
    "Can encapsulation be broken using Java Reflection?",
    "Yes, reflection can call `setAccessible(true)` on private fields and methods to bypass Java access checks unless prevented by JVM modules or SecurityManager.",
    "Java 9+ Modules (JPMS) restrict deep reflection unless packages are explicitly opened using `--add-opens`.",
    "Field f = obj.getClass().getDeclaredField(\"secret\"); f.setAccessible(true);",
    "Frameworks like Hibernate and Jackson populating private entity fields.",
    "Relying purely on private fields for cryptographic or memory-level isolation against malicious code in the same JVM.",
    "Reflection can access private members via setAccessible(true), though Java 9+ Modules restrict cross-module reflection."
  ]
]);
  addLearning("encapsulation", "Encapsulation", 'why', [
  [
    "Why is mindless generation of getters and setters harmful?",
    "It breaks encapsulation by turning objects into glorified data bags, scattering business rules across calling code instead of keeping them centralized.",
    "If external code directly calls `setBalance()`, validation and invariant rules cannot be consistently enforced.",
    "account.deposit(amount) vs account.setBalance(account.getBalance() + amount)",
    "Enterprise applications where transaction business rules must never be bypassed.",
    "Generating getters and setters for all private fields automatically without thought.",
    "Mindless getters/setters expose internal state, violate encapsulation, and encourage procedural code that bypasses invariants."
  ],
  [
    "Why should collections be returned as unmodifiable views?",
    "Returning a direct collection reference allows external code to call `add()`, `clear()`, or `remove()`, bypassing class validation and corrupting state.",
    "Collections.unmodifiableList() or List.copyOf() ensures callers can read items without mutating the internal collection.",
    "return Collections.unmodifiableList(this.orders);",
    "Exposing order items, permissions, or configuration lists safely.",
    "Returning `return this.list;` directly.",
    "Unmodifiable views prevent callers from altering internal collection state while allowing safe read-only access."
  ],
  [
    "Why is encapsulation critical for concurrency?",
    "Encapsulating state within synchronized methods or thread-safe primitives prevents multiple threads from observing or creating corrupt intermediate states.",
    "If fields were public, concurrent threads could perform unsynchronized race conditions freely.",
    "private final AtomicInteger counter = new AtomicInteger();",
    "Concurrent counters, cached lookup maps, and rate limiters.",
    "Allowing direct field mutations across threads.",
    "Encapsulation prevents concurrent race conditions by ensuring all state changes pass through synchronized thread-safe methods."
  ],
  [
    "Why does encapsulation reduce maintenance cost?",
    "Callers depend on stable public methods; internal algorithms, data structures, or field names can be refactored with zero impact on external code.",
    "Switching an internal representation from `ArrayList` to `HashSet` requires no changes to external callers.",
    "Changing internal storage from array to tree without altering public methods.",
    "Refactoring database models and performance optimization.",
    "Exposing raw fields directly, which locks the internal representation forever.",
    "Encapsulation isolates internal implementation details, allowing internal refactoring without breaking external callers."
  ],
  [
    "Why should constructors perform defensive copying?",
    "If a constructor directly assigns a mutable parameter (like Date or array), the caller can mutate the object after construction, altering the class state.",
    "Defensive copying ensures the class owns its own independent clone of the data.",
    "this.dates = dates.clone();",
    "Immutable objects, security-sensitive token handlers, and financial ledgers.",
    "Assigning constructor parameter arrays directly to private fields.",
    "Defensive copying in constructors prevents callers from retaining references and mutating internal state after object creation."
  ],
  [
    "Why is package-private visibility useful in modular design?",
    "Package-private members allow cohesive classes within the same package to collaborate closely without exposing internal mechanics to the public API.",
    "It forms a secondary encapsulation boundary around an entire package.",
    "class InternalParser { /* package-private */ }",
    "SDK and library design where only factory classes are public.",
    "Making everything public just to share classes across internal unit test packages.",
    "Package-private visibility hides implementation classes from external packages while allowing rich internal collaboration."
  ],
  [
    "Why does the Single Responsibility Principle complement encapsulation?",
    "Encapsulation protects a class's state, but if that state serves multiple unrelated responsibilities, the class becomes fragile and hard to maintain.",
    "A class should encapsulate only state and behavior that belong to a single cohesive domain responsibility.",
    "Splitting UserEntity from UserAuthenticationService.",
    "Clean domain-driven architectures.",
    "Stuffing database access, JSON serialization, and business logic into a single monolithic entity.",
    "Encapsulation groups related state together; SRP ensures that grouped state serves one cohesive, well-defined purpose."
  ],
  [
    "Why are immutable classes the pinnacle of encapsulation?",
    "Immutable classes have state that cannot change once constructed, eliminating invariant corruption, race conditions, and defensive copy leaks.",
    "No methods can alter the state, making instances inherently thread-safe and shareable.",
    "String, BigDecimal, UUID, and Java Records.",
    "Thread-safe caching, map keys, and concurrent messaging payloads.",
    "Writing mutable classes when state never needs to change after creation.",
    "Immutable classes provide ultimate encapsulation because their internal state can never be modified after construction."
  ],
  [
    "Why should helper methods be declared private?",
    "Private helper methods hide low-level algorithmic details and prevent external classes from coupling to volatile sub-routines.",
    "Keeping them private preserves freedom to refactor, rename, or delete helper logic without breaking contracts.",
    "private void recalculateTotals() { ... }",
    "Complex calculations decomposed into clean private sub-steps.",
    "Making internal helper methods public for convenience.",
    "Private helper methods keep internal algorithmic decomposition hidden, preserving public API stability."
  ],
  [
    "Why does Java 9 Module System (JPMS) enhance encapsulation?",
    "Prior to Java 9, public classes in any JAR were accessible by any other JAR on the classpath; JPMS enforces strong encapsulation across module boundaries.",
    "A public class is not accessible outside its module unless its package is explicitly exported in `module-info.java`.",
    "module com.myapp { exports com.myapp.api; // internal packages hidden }",
    "Enterprise platforms hiding proprietary internal engines from plugin consumers.",
    "Assuming the public keyword alone guarantees appropriate cross-module access control.",
    "JPMS adds module-level encapsulation, hiding even public classes in internal packages from external modules."
  ]
]);
  addLearning("encapsulation", "Encapsulation", 'how', [
  [
    "How do you achieve deep encapsulation with mutable collection fields?",
    "In the constructor, copy elements into a new collection; in the getter, return an unmodifiable view or defensive copy.",
    "Never store the passed collection reference directly or return the internal collection reference directly.",
    "public Order(List<Item> items) { this.items = new ArrayList<>(items); }\npublic List<Item> getItems() { return Collections.unmodifiableList(items); }",
    "Domain entities with child collections (orders, invoices, shopping carts).",
    "Assigning `this.items = items` or returning `return items;`.",
    "Copy the collection in the constructor and return `Collections.unmodifiableList()` or `List.copyOf()` in the accessor."
  ],
  [
    "How do you enforce invariant validation in setters?",
    "Validate incoming values against business rules before assignment; throw descriptive exceptions (IllegalArgumentException) if invalid.",
    "Atomic validation ensures state never transitions to an invalid or partial state.",
    "public void setDiscount(double d) { if (d < 0 || d > 1.0) throw new IllegalArgumentException(\"Invalid discount\"); this.discount = d; }",
    "E-commerce pricing engines and financial calculations.",
    "Silently clamping values or logging warnings without rejecting the invalid mutation.",
    "Validate arguments with explicit guard conditions and throw IllegalArgumentException before updating fields."
  ],
  [
    "How do you design a class using the 'Tell, Don't Ask' approach?",
    "Instead of querying data with getters to make decisions, create methods that perform the required action on the object itself.",
    "Keep data and business logic together inside the class boundary.",
    "wallet.pay(50); // Inside: if (balance >= 50) balance -= 50; else throw ...",
    "Financial transactions, inventory reservations, game entity state updates.",
    "Writing service code that gets balance, subtracts 50, and calls setBalance.",
    "Create domain methods on the entity that execute actions and modify state internally instead of exposing getters/setters."
  ],
  [
    "How do you protect sensitive fields (passwords, tokens) in memory?",
    "Store passwords as `char[]` rather than String so they can be explicitly overwritten with zeros (wiped) after use.",
    "Strings are immutable and remain in memory until garbage collected, vulnerable to heap inspection.",
    "char[] password = readPassword(); // wipe: Arrays.fill(password, '0');",
    "Authentication services, encryption key management, and banking credentials.",
    "Storing cleartext passwords in immutable String variables.",
    "Use mutable char arrays for sensitive credentials so memory can be explicitly zeroed out immediately after use."
  ],
  [
    "How do you prevent subclassing from breaking encapsulation?",
    "Declare the class as `final`, or make its constructors private and provide static factory methods.",
    "This prevents subclasses from overriding methods or exposing internal invariants.",
    "public final class ImmutableValue { private final int v; public ImmutableValue(int v) { this.v = v; } }",
    "Security managers, cryptography algorithms, and value objects.",
    "Leaving sensitive classes open for extension without documenting override constraints.",
    "Mark the class final or make constructors private with static factory methods to prevent subclass tampering."
  ],
  [
    "How do you properly clone an object with reference fields?",
    "Implement Cloneable, override clone(), call `super.clone()`, and manually clone all mutable reference fields (deep copy).",
    "super.clone() produces a shallow copy; mutable child references must be explicitly re-instantiated.",
    "protected Object clone() throws CloneNotSupportedException { Person p = (Person)super.clone(); p.address = (Address)this.address.clone(); return p; }",
    "Prototyping complex object graphs in memory.",
    "Relying on super.clone() alone when fields hold mutable objects.",
    "Call super.clone() to get the shallow copy, then deep clone each mutable reference field manually."
  ],
  [
    "How do you handle encapsulation in multi-threaded environments?",
    "Declare mutable fields `volatile` for visibility, use atomic classes, or synchronize all access methods on an intrinsic lock.",
    "Ensure composite operations (check-then-act) are executed atomically under a single lock.",
    "private final Object lock = new Object(); public void transfer() { synchronized(lock) { ... } }",
    "Thread-safe caches, concurrent job registries, and atomic counters.",
    "Synchronizing getters but forgetting to synchronize setters (or vice versa).",
    "Protect shared mutable state using synchronized blocks, locks, or atomic wrappers to prevent concurrent corruption."
  ],
  [
    "How do you use static factory methods to improve encapsulation?",
    "Make constructors private and expose named static methods (e.g., of, from, valueOf) that return initialized instances.",
    "Allows returning pre-cached instances, subtypes, or enforcing strict validation without exposing constructor mechanics.",
    "public static ComplexNumber fromPolar(double r, double theta) { ... }",
    "Java core APIs like `List.of()`, `Optional.of()`, and `LocalDate.now()`.",
    "Exposing multiple confusing constructors with the same parameter types in different orders.",
    "Use private constructors with descriptive static factory methods to control instantiation and caching."
  ],
  [
    "How do you prevent reflection from breaking encapsulation in Java 9+?",
    "Do not declare `opens` or `exports ... to` in `module-info.java` for internal packages, enforcing strong encapsulation.",
    "The JVM rejects cross-module `setAccessible(true)` calls with InaccessibleObjectException unless explicitly opened.",
    "module my.module { exports my.module.api; /* internal packages not exported or opened */ }",
    "Enterprise modular applications and secure SDK development.",
    "Adding `--add-opens java.base/java.lang=ALL-UNNAMED` indiscriminately to production launch scripts.",
    "Keep internal packages unexported and unopened in module-info.java to prevent external reflective access."
  ],
  [
    "How do you write a custom Builder pattern with strict encapsulation?",
    "Define a static nested Builder class with private fields matching the target class, and keep the target class constructor private.",
    "The Builder validates invariants in its `build()` method before creating the final immutable instance.",
    "public static class Builder { public User build() { validate(); return new User(this); } }",
    "Constructing complex domain entities with many optional parameters (HTTP requests, configurations).",
    "Allowing incomplete builders to construct half-initialized target objects.",
    "Use a private target constructor that only the nested Builder can invoke after validating all parameters."
  ]
]);
  addQuizzes("encapsulation", "Encapsulation", [
  [
    "output",
    "What happens when this encapsulated code runs?",
    "class Account {\n    private int balance = 100;\n    public void withdraw(int amt) {\n        if (amt > balance) throw new IllegalArgumentException(\"No funds\");\n        balance -= amt;\n    }\n    public int getBalance() { return balance; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Account acc = new Account();\n        acc.withdraw(40);\n        System.out.println(acc.getBalance());\n    }\n}",
    [
      "60",
      "100",
      "IllegalArgumentException",
      "Compilation error"
    ],
    0,
    "The withdraw method safely decrements the private balance from 100 to 60, which is returned by getBalance()."
  ],
  [
    "output",
    "What is the output of this code with leaked internal state?",
    "class Team {\n    private String[] members = {\"Alice\", \"Bob\"};\n    public String[] getMembers() { return members; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Team t = new Team();\n        String[] m = t.getMembers();\n        m[0] = \"Eve\";\n        System.out.println(t.getMembers()[0]);\n    }\n}",
    [
      "Eve",
      "Alice",
      "Compilation error",
      "ArrayIndexOutOfBoundsException"
    ],
    0,
    "Because getMembers() returned the direct array reference instead of a clone, external code mutated the internal array, printing 'Eve'."
  ],
  [
    "output",
    "What happens when compiling this protected access code?",
    "// File: pkgA/Parent.java\npackage pkgA;\npublic class Parent { protected int x = 10; }\n\n// File: pkgB/Child.java\npackage pkgB;\nimport pkgA.Parent;\npublic class Child extends Parent {\n    public void test() {\n        Parent p = new Parent();\n        // System.out.println(p.x);\n    }\n}",
    [
      "Compilation error: x has protected access in Parent",
      "10",
      "Runs and prints nothing",
      "Runtime SecurityException"
    ],
    0,
    "A subclass in another package can only access protected members through its own subclass reference (this.x or a Child instance), not on a generic Parent instance."
  ],
  [
    "output",
    "What is the output of this unmodifiable collection code?",
    "class Registry {\n    private java.util.List<String> list = new java.util.ArrayList<>();\n    public java.util.List<String> getList() {\n        return java.util.Collections.unmodifiableList(list);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Registry r = new Registry();\n        r.getList().add(\"Test\");\n    }\n}",
    [
      "UnsupportedOperationException",
      "Runs successfully",
      "Compilation error",
      "NullPointerException"
    ],
    0,
    "Collections.unmodifiableList returns a wrapper whose mutator methods (like add) throw UnsupportedOperationException."
  ],
  [
    "output",
    "What happens when compiling this top-level class?",
    "private class Engine {\n    void start() {}\n}\npublic class Main {\n    public static void main(String[] args) {}\n}",
    [
      "Compilation error: modifier private not allowed here",
      "Runs successfully",
      "Warning only",
      "Runtime Error"
    ],
    0,
    "Top-level classes cannot be declared private or protected; only public or package-private (default) is permitted."
  ],
  [
    "what",
    "Which access modifier restricts access exclusively to the declaring class?",
    null,
    [
      "private",
      "default",
      "protected",
      "public"
    ],
    0,
    "The private modifier restricts access strictly to within the declaring class."
  ],
  [
    "what",
    "What is the access level of a class member declared without any access modifier?",
    null,
    [
      "Package-private (default)",
      "Protected",
      "Public",
      "Private"
    ],
    0,
    "In Java, omitting an access modifier results in package-private access, visible only to classes in the same package."
  ],
  [
    "what",
    "Which OOP design guideline advises calling behavioral methods on objects rather than pulling their data?",
    null,
    [
      "Tell, Don't Ask",
      "Single Responsibility Principle",
      "Liskov Substitution Principle",
      "Open/Closed Principle"
    ],
    0,
    "The 'Tell, Don't Ask' principle encourages invoking operations directly on objects rather than querying their state to act externally."
  ],
  [
    "what",
    "What type of copy should be created in getters for mutable internal objects?",
    null,
    [
      "Defensive copy",
      "Shallow pointer copy",
      "Reference copy",
      "Static copy"
    ],
    0,
    "A defensive copy creates an independent duplicate so the caller cannot mutate internal class state."
  ],
  [
    "what",
    "Which Java feature introduced in version 14 provides built-in shallowly immutable encapsulation?",
    null,
    [
      "Records",
      "Sealed classes",
      "Virtual threads",
      "Modules"
    ],
    0,
    "Java Records provide compact syntax for immutable data carriers with built-in private final fields and accessors."
  ],
  [
    "why",
    "Why should fields in domain classes be marked private by default?",
    null,
    [
      "To prevent external code from bypassing validation and corrupting object invariants",
      "Because the JVM compiles private fields faster",
      "Private fields use less memory",
      "To allow fields to be garbage collected individually"
    ],
    0,
    "Private fields ensure that all mutations pass through validated methods, protecting object consistency."
  ],
  [
    "why",
    "Why is returning mutable Date or array references directly from getters dangerous?",
    null,
    [
      "Callers can mutate the returned instance and alter the class's internal state without its knowledge",
      "Date and arrays are automatically garbage collected on return",
      "It causes immediate ClassCastException",
      "Arrays cannot be returned from methods"
    ],
    0,
    "Because arrays and Date objects are mutable, returning a direct reference leaks control over internal state."
  ],
  [
    "why",
    "Why are package-private classes useful when designing libraries?",
    null,
    [
      "They prevent library consumers from coupling to internal implementation classes",
      "They run in isolated threads",
      "They eliminate the need for constructors",
      "They bypass JVM access checks"
    ],
    0,
    "Package-private classes hide internal helper components from public API consumers, allowing safe internal refactoring."
  ],
  [
    "why",
    "Why do immutable objects provide the highest level of encapsulation?",
    null,
    [
      "Their state can never change after construction, eliminating mutation race conditions and invariant corruption",
      "They cannot be inspected with reflection",
      "They do not live on the JVM heap",
      "They cannot have methods"
    ],
    0,
    "Immutable objects cannot be modified once instantiated, preventing external state tampering and thread safety issues."
  ],
  [
    "why",
    "Why should sensitive data like passwords not be stored in String objects?",
    null,
    [
      "Strings are immutable and remain in memory until GC, preventing explicit memory zeroing",
      "Strings cannot contain special characters",
      "String hashing causes CPU spikes",
      "Strings are automatically saved to disk"
    ],
    0,
    "Strings are immutable and interned or cached, meaning sensitive credentials cannot be explicitly wiped from memory after use."
  ],
  [
    "how",
    "How do you protect an internal List field from external modification when exposing it via a getter?",
    null,
    [
      "Return Collections.unmodifiableList(list) or List.copyOf(list)",
      "Return list.toString()",
      "Make the List static",
      "Cast the list to Iterable"
    ],
    0,
    "Returning Collections.unmodifiableList() or List.copyOf() prevents callers from mutating the underlying collection."
  ],
  [
    "how",
    "How do you ensure a constructor parameter object cannot be mutated after assignment?",
    null,
    [
      "Create a defensive copy of the parameter in the constructor",
      "Declare the parameter volatile",
      "Use an anonymous inner class",
      "Mark the parameter abstract"
    ],
    0,
    "Creating a defensive copy inside the constructor ensures the class owns its own independent data."
  ],
  [
    "how",
    "How can an object prevent itself from being subclassed to protect its invariants?",
    null,
    [
      "Declare the class as final or make constructors private with static factories",
      "Declare all methods protected",
      "Remove all instance variables",
      "Implement AutoCloseable"
    ],
    0,
    "Marking the class final or making constructors private prevents any subclass from overriding behaviors or invariants."
  ],
  [
    "how",
    "How do you validate constructor inputs before initializing fields in Java?",
    null,
    [
      "Use Objects.requireNonNull and conditional guards throwing IllegalArgumentException before field assignment",
      "Catch NullPointerException in main",
      "Rely on the JVM default null check",
      "Validate in a finalize() method"
    ],
    0,
    "Validate arguments with explicit guard conditions and Objects.requireNonNull before assigning to fields."
  ],
  [
    "how",
    "How does Java 9 Module System enforce strong encapsulation against reflection?",
    null,
    [
      "Internal packages are not accessible via setAccessible(true) unless explicitly 'opened' in module-info.java",
      "It deletes private fields at runtime",
      "It encrypts bytecode with AES",
      "It disables all reflection completely"
    ],
    0,
    "JPMS throws InaccessibleObjectException if external modules attempt reflective access to unopened packages."
  ]
]);

  // ==========================================
  // TOPIC: abstract-classes-interfaces (Abstract Classes and Interfaces)
  // ==========================================
  addTheory("abstract-classes-interfaces", {
  "introduction": "Choosing between abstract classes and interfaces is one of the most fundamental design decisions in Java. While abstract classes represent identity with shared mutable state and constructors, interfaces represent stateless capability contracts. Since Java 8 and 9, interfaces have evolved to include default, static, and private methods.",
  "sections": [
    {
      "title": "1. Comparison Matrix & Core Differences",
      "summary": "Key structural differences between abstract classes and interfaces in modern Java.",
      "points": [
        "State: Abstract classes can have mutable instance fields; interfaces have only public static final constants.",
        "Constructors: Abstract classes have constructors to initialize state; interfaces cannot have constructors.",
        "Inheritance: A class can extend only one abstract class, but can implement multiple interfaces.",
        "Access Modifiers: Abstract class methods can be public, protected, or package-private; interface methods are public by default (or private since Java 9)."
      ],
      "nuances": [
        "Interfaces cannot define synchronized default methods; synchronization is an implementation detail."
      ],
      "code": "abstract class BaseService {\n    protected final Logger log = Logger.getLogger(getClass());\n    BaseService() { init(); }\n}\ninterface Traceable {\n    void trace(String traceId);\n}"
    },
    {
      "title": "2. Evolution of Interfaces (Java 8 & Java 9)",
      "summary": "Interfaces gained default, static, and private methods to enable non-breaking API evolution.",
      "points": [
        "default methods (Java 8) provide backward-compatible implementation bodies for interfaces.",
        "static methods (Java 8) provide utility methods scoped directly to the interface namespace.",
        "private methods (Java 9) allow code sharing between default methods without leaking helper logic.",
        "The diamond problem in multiple interface inheritance is resolved by explicit developer overriding."
      ],
      "nuances": [
        "Class hierarchy wins over interface defaults: if a superclass provides a method with the same signature, it always overrides interface default methods."
      ],
      "code": "interface Reader {\n    default void read() { log(); }\n    private void log() { System.out.println(\"Reading\"); }\n}"
    }
  ],
  "takeaways": [
    "Use interfaces for capabilities and API contracts (IS-A role); use abstract classes for skeletal implementations with state (IS-A core identity).",
    "Class implementation always takes precedence over interface default methods in resolution conflicts."
  ]
});
  addLearning("abstract-classes-interfaces", "Abstract Classes and Interfaces", 'what', [
  [
    "What is the fundamental difference between an abstract class and an interface?",
    "An abstract class is an uninstantiable class that can hold mutable instance state and constructors; an interface is a contract that cannot hold instance state or constructors.",
    "A class can extend only one abstract class but can implement multiple interfaces.",
    "abstract class Animal { int age; } vs interface Flyable { void fly(); }",
    "Java Collections: List (interface) vs AbstractList (skeletal abstract class).",
    "Assuming interfaces can hold mutable instance fields.",
    "Abstract classes define core identity with shared mutable state and constructors; interfaces define stateless capability contracts."
  ],
  [
    "What is a default method in an interface?",
    "A default method is an interface method with a concrete body declared with the `default` keyword, introduced in Java 8.",
    "It allows interface designers to add new methods to existing interfaces without breaking backward compatibility for existing implementing classes.",
    "public interface Collection<E> { default Stream<E> stream() { ... } }",
    "Adding modern streaming and functional methods to legacy Java Collection APIs.",
    "Using default methods as a replacement for full abstract base classes with state.",
    "A default method provides a backward-compatible method body in an interface, allowing interfaces to evolve without breaking existing implementations."
  ],
  [
    "What is a static method in an interface?",
    "An interface static method is a utility method defined with the `static` keyword that belongs strictly to the interface type.",
    "It cannot be overridden by implementing classes and must be invoked using `InterfaceName.methodName()`.",
    "List<String> list = List.of(\"a\", \"b\");",
    "Factory methods like `List.of()`, `Set.of()`, and `Map.of()`.",
    "Attempting to invoke an interface static method using an implementing class reference.",
    "An interface static method is a utility method associated directly with the interface namespace and invoked via the interface name."
  ],
  [
    "What are private methods in interfaces?",
    "Private methods (introduced in Java 9) are helper methods with private visibility inside an interface.",
    "They allow multiple default methods within the same interface to share common implementation code without exposing the helper method publicly.",
    "interface A { default void m1() { log(); } default void m2() { log(); } private void log() { ... } }",
    "Refactoring complex default method algorithms inside library interfaces.",
    "Trying to call private interface methods from outside the interface.",
    "Private methods in interfaces are internal helper routines introduced in Java 9 to share code between default methods."
  ],
  [
    "What is the diamond problem in Java multiple interface inheritance?",
    "The diamond problem occurs when a class implements two interfaces that both define a default method with the exact same signature.",
    "The compiler cannot determine which default implementation to execute, forcing a compilation error unless resolved.",
    "interface A { default void m() {} } interface B { default void m() {} } class C implements A, B {}",
    "Combining third-party libraries that happen to define matching method signatures.",
    "Assuming the JVM silently chooses the first interface listed in the implements clause.",
    "The diamond problem occurs when duplicate default methods are inherited from multiple interfaces, requiring explicit subclass resolution."
  ],
  [
    "What is the 'Class Wins' rule in default method resolution?",
    "If a superclass provides a concrete method that has the same signature as an interface default method, the superclass method always wins and takes precedence.",
    "Interface default methods never override concrete methods from the class hierarchy.",
    "class Super { public void m() {} } interface Iface { default void m() {} } class Child extends Super implements Iface {}",
    "Ensuring that adding default methods to interfaces never alters the behavior of existing class hierarchies.",
    "Thinking interface defaults can override Object or superclass methods.",
    "The Class Wins rule dictates that any method implementation in a superclass always takes priority over an interface default method."
  ],
  [
    "Can an interface extend multiple interfaces?",
    "Yes, an interface can extend any number of other interfaces using the `extends` keyword.",
    "The sub-interface inherits all abstract, default, and static constants from its parent interfaces.",
    "public interface List<E> extends Collection<E> { ... }",
    "Building rich hierarchical API contracts (e.g., BlockingQueue extends Queue).",
    "Using `implements` instead of `extends` between two interfaces.",
    "Yes, an interface can extend multiple interfaces simultaneously using the extends keyword."
  ],
  [
    "Can an interface have fields, and if so, what are their properties?",
    "Yes, but all fields in an interface are implicitly `public static final` constants, even if those keywords are omitted.",
    "Interfaces cannot have instance variables or mutable fields.",
    "int MAX = 100; // implicitly public static final int MAX = 100;",
    "Defining system constants and status codes.",
    "Declaring protected or private fields in an interface.",
    "All interface fields are implicitly public static final constants and cannot hold instance state."
  ],
  [
    "What is a Functional Interface?",
    "A Functional Interface is an interface that contains exactly one abstract method (Single Abstract Method - SAM), optionally tagged with @FunctionalInterface.",
    "It can contain any number of default or static methods, and serves as the target type for lambda expressions and method references.",
    "@FunctionalInterface public interface Predicate<T> { boolean test(T t); }",
    "Java 8 Streams, asynchronous callbacks, and event handlers.",
    "Adding a second abstract method to an interface annotated with @FunctionalInterface.",
    "A Functional Interface has exactly one abstract method and serves as the target for lambda expressions."
  ],
  [
    "Can an abstract class implement an interface and add new abstract methods?",
    "Yes, an abstract class can implement an interface, provide concrete implementations for some methods, and declare brand-new abstract methods for its subclasses.",
    "It acts as a skeletal bridge between the interface contract and concrete child classes.",
    "abstract class AbstractList<E> implements List<E> { public abstract E get(int i); }",
    "Skeletal implementations throughout the Java Collections Framework (AbstractMap, AbstractSet).",
    "Thinking an abstract class can only override existing interface methods.",
    "Yes, an abstract class can implement an interface and declare additional abstract methods for subclasses to complete."
  ]
]);
  addLearning("abstract-classes-interfaces", "Abstract Classes and Interfaces", 'why', [
  [
    "Why did Java 8 introduce default methods to interfaces?",
    "To allow the Java standard library to evolve interfaces (such as adding `stream()` and `forEach()` to Collection) without breaking millions of existing third-party implementations.",
    "Without default methods, adding any abstract method to Collection would have caused compile-time errors in all existing implementing classes across the ecosystem.",
    "default void forEach(Consumer<? super T> action) { ... }",
    "Evolving public SDKs across major versions while preserving binary compatibility.",
    "Using default methods as a replacement for full abstract base classes with state.",
    "Default methods enable backward-compatible interface evolution by providing default bodies for newly added methods."
  ],
  [
    "Why can an interface not have constructors?",
    "Interfaces define behavioral capabilities, not memory layout or instance state; constructors exist solely to initialize an object's heap state.",
    "Since interfaces cannot hold instance variables, constructor initialization has no meaning.",
    "interface Runner { /* no constructor allowed */ }",
    "Pure API contracts decoupled from instantiation mechanics.",
    "Attempting to define a constructor in an interface.",
    "Interfaces cannot have constructors because they define stateless contracts and possess no instance fields to initialize."
  ],
  [
    "Why can an interface default method not override equals(), hashCode(), or toString() from Object?",
    "Because of the 'Class Wins' rule: every class implicitly inherits equals(), hashCode(), and toString() from java.lang.Object.",
    "Allowing interface default methods to override Object methods would create intractable conflicts and undermine object identity guarantees.",
    "interface Bad { default String toString() { return \"x\"; } } // Compiler Error!",
    "Preserving the integrity of core java.lang.Object method semantics.",
    "Attempting to declare default implementations for Object methods in interfaces.",
    "Interface default methods cannot override Object methods because class implementations always win and Object methods are universal."
  ],
  [
    "Why are skeletal abstract classes still used alongside interfaces?",
    "Skeletal abstract classes (like AbstractList) provide default algorithmic implementations for complex interfaces, reducing boilerplate for developers building custom collections.",
    "They combine the flexibility of interface typing with the code reuse of abstract classes (the Interface-Skeletal Implementation pattern).",
    "public class CustomList extends AbstractList<String> { ... }",
    "Java Collections Framework and high-performance custom data structure libraries.",
    "Forcing developers to implement all 25 methods of an interface from scratch.",
    "Skeletal abstract classes provide reusable core algorithms for interfaces, drastically simplifying custom implementations."
  ],
  [
    "Why can interface default methods NOT be declared synchronized?",
    "Synchronization is an implementation detail tied to a specific object's concurrency strategy, whereas interfaces represent pure behavioral contracts.",
    "The locking mechanism (intrinsic lock vs explicit lock vs lock-free) should be chosen by the implementing class.",
    "Implementing class explicitly synchronizes its own methods.",
    "Thread-safe data structures choosing appropriate locking strategies.",
    "Trying to put `synchronized` on an interface default method (compiler error).",
    "Synchronization is forbidden on default methods because locking strategies belong to concrete implementations, not interface contracts."
  ],
  [
    "Why does Java not support multiple class inheritance but supports multiple interface implementation?",
    "Multiple class inheritance introduces the 'deadly diamond of death' with ambiguous duplicate instance fields in memory layouts.",
    "Because interfaces have no instance fields, multiple interface implementation carries zero memory layout ambiguity.",
    "class C implements A, B, D { ... }",
    "Composing diverse capabilities (Serializable, Cloneable, Comparable) into a single domain class.",
    "Claiming Java supports multiple inheritance of state.",
    "Multiple interface implementation avoids the memory layout and state ambiguity inherent in multiple class inheritance."
  ],
  [
    "Why are private methods in interfaces preferable to package-private helper classes?",
    "Private interface methods keep helper routines encapsulated strictly within the interface source file, preventing other classes in the package from coupling to them.",
    "They provide clean, localized code reuse between default methods.",
    "private void commonSetup() { ... }",
    "Clean library design with zero package clutter.",
    "Creating public or package-private helper classes for single-interface private utilities.",
    "Private interface methods localize helper logic within the interface without leaking it to the rest of the package."
  ],
  [
    "Why is the @FunctionalInterface annotation recommended?",
    "It instructs the compiler to verify that the interface has exactly one abstract method, catching accidental additions of second abstract methods immediately.",
    "It also generates helpful Javadoc documentation indicating that the interface is lambda-compatible.",
    "@FunctionalInterface public interface Validator<T> { boolean isValid(T value); }",
    "Custom lambdas in domain workflows and business rules.",
    "Omitting the annotation and accidentally adding another abstract method, breaking all client lambdas.",
    "@FunctionalInterface enforces the single abstract method constraint at compile time, guaranteeing lambda compatibility."
  ],
  [
    "Why is an interface preferred over an abstract class for defining plugin architectures?",
    "An interface does not consume a class's single inheritance slot, allowing third-party plugin authors to extend their own base classes freely.",
    "Classes can implement the plugin interface regardless of where they sit in their existing class hierarchy.",
    "public class CustomLogger extends BaseLogService implements Plugin { ... }",
    "IDE plugins, payment gateways, and framework interceptors.",
    "Forcing plugin authors to extend a rigid abstract class, preventing them from extending other domain classes.",
    "Interfaces preserve a class's single inheritance slot, providing maximum flexibility for third-party implementations."
  ],
  [
    "Why should interface constants generally be avoided (the Constant Interface Anti-Pattern)?",
    "The Constant Interface pattern pollutes the implementing class's public API and leaks internal constants into all subclasses and client autocomplete.",
    "Use `enum` or a final utility class with private constructors for constants instead.",
    "Avoid: `public interface Constants { int TIMEOUT = 5000; }`",
    "Clean API design eliminating global constant interface pollution.",
    "Implementing an interface solely to avoid typing `ClassName.CONSTANT_NAME`.",
    "Constant interfaces pollute public APIs; constants should be declared in enums or final utility classes instead."
  ]
]);
  addLearning("abstract-classes-interfaces", "Abstract Classes and Interfaces", 'how', [
  [
    "How do you resolve a diamond collision between two interface default methods?",
    "Override the conflicting method in the implementing class and specify which interface to delegate to using `InterfaceName.super.methodName()`.",
    "Alternatively, provide a completely new implementation inside the overriding method.",
    "class MultiWorker implements WorkerA, WorkerB {\n    @Override\n    public void work() {\n        WorkerA.super.work();\n    }\n}",
    "Resolving overlapping default methods when combining third-party interfaces.",
    "Ignoring the conflict (the compiler fails with an unrelated defaults error).",
    "Override the method in the implementing class and invoke `InterfaceName.super.methodName()` to resolve ambiguity."
  ],
  [
    "How do you implement the Interface-Skeletal Implementation pattern?",
    "Define the public interface with all contracts, create an abstract class implementing the interface with skeletal default logic, and extend the abstract class in concrete types.",
    "This provides the best of both worlds: interface flexibility and abstract class code reuse.",
    "public interface Stack<T> { ... }\npublic abstract class AbstractStack<T> implements Stack<T> { ... }\npublic class ArrayStack<T> extends AbstractStack<T> { ... }",
    "Guava, Apache Commons, and Java Collections Framework.",
    "Creating only the interface or only the abstract class.",
    "Pair a public interface with an abstract skeletal class that provides default algorithm logic for easy extension."
  ],
  [
    "How do you define and use private static methods in interfaces?",
    "Declare a method with `private static` visibility inside the interface; it can be called by both static and default methods in that interface.",
    "It encapsulates shared static logic without exposing public utility methods.",
    "interface Calculator {\n    static int add(int a, int b) { return compute(a, b); }\n    default int sum(int a, int b) { return compute(a, b); }\n    private static int compute(int a, int b) { return a + b; }\n}",
    "Complex mathematical or parsing interfaces.",
    "Making internal helper methods public static in interfaces.",
    "Declare `private static` methods inside the interface to share static utility logic across default and static interface methods."
  ],
  [
    "How do you evolve an existing interface without breaking binary compatibility?",
    "Add new methods as `default` methods with non-breaking fallback implementations, or add `static` factory methods.",
    "Never add abstract methods to a published interface, as all existing implementors will fail compilation.",
    "default boolean isSupported() { return false; }",
    "Updating major enterprise SDKs and open-source libraries.",
    "Adding abstract methods directly to released public interfaces.",
    "Add default methods with fallback logic, ensuring existing compiled JARs continue to link and execute seamlessly."
  ],
  [
    "How do you invoke an interface static method?",
    "Invoke it using the interface name followed by the method name: `InterfaceName.methodName()`.",
    "Unlike class static methods, interface static methods are NOT inherited and cannot be invoked on implementing classes or instances.",
    "List.of(1, 2, 3); // Valid\nArrayList.of(1, 2, 3); // Compilation error!",
    "Core Java factory APIs (`Comparator.comparing()`, `Stream.of()`).",
    "Trying to call `MyClass.interfaceStaticMethod()`.",
    "Call the method directly on the declaring interface name: `InterfaceName.staticMethod()`."
  ],
  [
    "How do you create a hybrid hierarchy with an abstract class and an interface?",
    "Declare the interface for client contracts, create an abstract class that implements it with common state, and have concrete classes extend the abstract class.",
    "Callers reference the interface; concrete classes inherit common logic from the base class.",
    "interface Repository<T> { ... }\nabstract class BaseSqlRepository<T> implements Repository<T> { ... }\nclass UserRepository extends BaseSqlRepository<User> { ... }",
    "Spring Data repositories and enterprise data access layers.",
    "Exposing the abstract class in method return types instead of the interface.",
    "Program clients against the interface while implementing concrete classes via the shared abstract base class."
  ],
  [
    "How does the compiler distinguish a Functional Interface?",
    "It checks that the interface contains exactly one abstract method; default methods, static methods, and methods overriding java.lang.Object do not count.",
    "If the interface meets this criteria, it can be the target of lambda expressions.",
    "@FunctionalInterface public interface Transformer<T, R> {\n    R transform(T input);\n    default void log() {}\n    boolean equals(Object obj); // Object method does not count toward the single abstract method count\n}",
    "Building custom domain lambdas and reactive stream handlers.",
    "Counting default methods or Object method signatures as abstract methods.",
    "The compiler counts non-default, non-static methods that do not match Object signatures; if exactly one exists, it is functional."
  ],
  [
    "How do you use default methods to implement optional interface methods?",
    "Provide a default implementation that throws `UnsupportedOperationException` or acts as a safe no-op.",
    "Implementing classes only override the method if they choose to support the optional feature.",
    "default void remove() { throw new UnsupportedOperationException(\"remove not supported\"); }",
    "Java Iterator interface where `remove()` has a default throwing implementation.",
    "Forcing all iterators to implement an empty remove() method manually.",
    "Provide a default method that throws UnsupportedOperationException, making the method optional for implementors."
  ],
  [
    "How do you verify whether an interface default method was overridden at runtime?",
    "Use reflection to get the method from the concrete class's getMethod() and inspect its declaring class.",
    "If `method.getDeclaringClass()` equals the interface, it was not overridden.",
    "Method m = instance.getClass().getMethod(\"execute\");\nboolean isDefault = m.getDeclaringClass().isInterface();",
    "Framework dispatchers determining whether custom logic is present.",
    "Assuming default methods leave no reflective traces.",
    "Inspect the method's declaring class with reflection; if it is an interface, the default implementation is in use."
  ],
  [
    "How do you decide between an abstract class and an interface for a new API?",
    "If you need to define shared mutable state, non-public constructors, or package-private helper methods, choose an abstract class. If you are defining an API contract, role capability, or need multi-inheritance, choose an interface.",
    "When in doubt, start with an interface; you can always provide a companion skeletal abstract class later.",
    "PaymentGateway (interface) + AbstractPaymentGateway (abstract class with logging/retry state).",
    "Enterprise API architecture.",
    "Using abstract classes everywhere simply out of habit.",
    "Use interfaces for capabilities and public contracts; use abstract classes when shared state and constructors are required."
  ]
]);
  addQuizzes("abstract-classes-interfaces", "Abstract Classes and Interfaces", [
  [
    "output",
    "What is the output of this 'Class Wins' code?",
    "interface A {\n    default void print() { System.out.print(\"InterfaceA \"); }\n}\nclass Base {\n    public void print() { System.out.print(\"BaseClass \"); }\n}\nclass Sub extends Base implements A {}\npublic class Main {\n    public static void main(String[] args) {\n        new Sub().print();\n    }\n}",
    [
      "BaseClass ",
      "InterfaceA ",
      "Compilation error: conflicting print methods",
      "Runtime Exception"
    ],
    0,
    "Under Java's 'Class Wins' rule, an implementation from a superclass always takes precedence over any interface default method, printing 'BaseClass '."
  ],
  [
    "output",
    "What happens when this interface static method is called?",
    "interface MathUtil {\n    static int square(int x) { return x * x; }\n}\nclass Calculator implements MathUtil {}\npublic class Main {\n    public static void main(String[] args) {\n        // System.out.println(Calculator.square(4));\n    }\n}",
    [
      "Compilation error: cannot find symbol square(int) in Calculator",
      "16",
      "Runtime Exception",
      "Prints 0"
    ],
    0,
    "Interface static methods are not inherited by implementing classes; they must be called on the interface directly (MathUtil.square(4))."
  ],
  [
    "output",
    "What is the output of this diamond conflict resolution?",
    "interface Left { default String name() { return \"Left\"; } }\ninterface Right { default String name() { return \"Right\"; } }\nclass Center implements Left, Right {\n    @Override\n    public String name() {\n        return Left.super.name() + Right.super.name();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Center().name());\n    }\n}",
    [
      "LeftRight",
      "Left",
      "Right",
      "Compilation error"
    ],
    0,
    "The implementing class overrides the conflicting method and explicitly delegates to both using Left.super.name() and Right.super.name(), returning 'LeftRight'."
  ],
  [
    "output",
    "What is the output of this code with interface constants?",
    "interface Config {\n    int TIMEOUT = 50;\n}\npublic class Main implements Config {\n    public static void main(String[] args) {\n        // Config.TIMEOUT = 100;\n        System.out.println(TIMEOUT);\n    }\n}",
    [
      "50",
      "100",
      "Compilation error: cannot assign a value to final variable TIMEOUT",
      "Runtime Exception"
    ],
    0,
    "All fields in interfaces are implicitly public static final constants; attempting to reassign TIMEOUT causes a compile error, and reading TIMEOUT directly prints 50."
  ],
  [
    "output",
    "What happens when this functional interface is compiled?",
    "@FunctionalInterface\ninterface Action {\n    void execute();\n    boolean equals(Object obj);\n    default void log() { System.out.println(\"log\"); }\n}\npublic class Main {\n    public static void main(String[] args) { System.out.println(\"Valid\"); }\n}",
    [
      "Valid",
      "Compilation error: multiple non-overriding abstract methods",
      "Compilation error: equals not allowed in FunctionalInterface",
      "Runtime Exception"
    ],
    0,
    "Methods that match public methods of java.lang.Object (like equals) do not count toward the Single Abstract Method count, so Action remains a valid Functional Interface."
  ],
  [
    "what",
    "Which keyword is used to provide a default method body inside an interface?",
    null,
    [
      "default",
      "concrete",
      "virtual",
      "native"
    ],
    0,
    "The `default` keyword defines an interface method with a concrete default implementation."
  ],
  [
    "what",
    "What happens if a class implements two interfaces that have identical default method signatures without overriding it?",
    null,
    [
      "Compilation error: unrelated defaults",
      "First interface wins",
      "Randomly chosen at runtime",
      "Both execute in sequence"
    ],
    0,
    "The compiler rejects the class with an error about conflicting unrelated default methods unless explicitly overridden."
  ],
  [
    "what",
    "Which Java version introduced private methods in interfaces?",
    null,
    [
      "Java 9",
      "Java 8",
      "Java 11",
      "Java 17"
    ],
    0,
    "Java 9 introduced private and private static methods inside interfaces to share code between default methods."
  ],
  [
    "what",
    "What is the resolution rule when an abstract superclass method and an interface default method share the same signature?",
    null,
    [
      "The superclass method always wins",
      "The interface default method wins",
      "The compiler always throws an error",
      "The JVM throws AbstractMethodError"
    ],
    0,
    "The 'Class Wins' rule ensures that class implementations always override interface default methods."
  ],
  [
    "what",
    "What is the maximum number of abstract classes a single Java class can extend?",
    null,
    [
      "One",
      "Unlimited",
      "Two",
      "Zero"
    ],
    0,
    "Java supports single class inheritance; a class can extend at most one abstract or concrete class."
  ],
  [
    "why",
    "Why are interface default methods forbidden from being marked 'final'?",
    null,
    [
      "Because their primary purpose is to be overridable by implementing classes if specialized behavior is needed",
      "Because all interface methods are implicitly private",
      "The JVM cannot execute final methods",
      "Because final is only for variables"
    ],
    0,
    "Default methods are meant to provide fallback behavior that subclasses can specialize; marking them final would defeat that purpose."
  ],
  [
    "why",
    "Why should the Constant Interface pattern be avoided?",
    null,
    [
      "It leaks internal constants into the implementing class's public API and autocomplete",
      "Constants cannot be shared across classes",
      "Interface constants take up double memory",
      "It causes OutOfMemoryError in Metaspace"
    ],
    0,
    "Implementing an interface just for constants pollutes the class's public contract and exposes implementation details."
  ],
  [
    "why",
    "Why do interfaces not have constructors?",
    null,
    [
      "Interfaces hold no instance state or memory layout to initialize",
      "The JVM prohibits constructors in .class files",
      "Constructors are deprecated in modern Java",
      "Because all interface methods are static"
    ],
    0,
    "Constructors exist to initialize an object's heap state; since interfaces are stateless contracts, constructors have no role."
  ],
  [
    "why",
    "Why are skeletal abstract classes paired with interfaces in good API design?",
    null,
    [
      "They combine the type flexibility of interfaces with the code reuse of base classes",
      "They allow interfaces to hold private instance fields",
      "They bypass bytecode verification",
      "They make methods run in parallel"
    ],
    0,
    "Skeletal classes implement the interface and provide default algorithms, letting developers extend the base class or implement the interface directly."
  ],
  [
    "why",
    "Why can an interface static method NOT be called through an implementing class reference?",
    null,
    [
      "Interface static methods are not inherited by implementing classes to avoid namespace pollution",
      "Static methods can only be called from native code",
      "They are converted to instance methods at runtime",
      "They do not exist in bytecode"
    ],
    0,
    "Interface static methods belong strictly to the interface type and are not inherited by implementing classes."
  ],
  [
    "how",
    "How do you call an interface default method from an overriding method in an implementing class?",
    null,
    [
      "InterfaceName.super.methodName()",
      "super.InterfaceName.methodName()",
      "this.InterfaceName.methodName()",
      "InterfaceName.methodName()"
    ],
    0,
    "The `InterfaceName.super.methodName()` syntax explicitly selects and invokes an interface's default method."
  ],
  [
    "how",
    "How do you ensure an interface is restricted to exactly one abstract method for lambda compatibility?",
    null,
    [
      "Annotate it with @FunctionalInterface",
      "Make all methods final",
      "Declare the interface private",
      "Extend java.lang.Runnable"
    ],
    0,
    "The `@FunctionalInterface` annotation forces the compiler to verify that exactly one abstract method is present."
  ],
  [
    "how",
    "How can an interface provide utility methods accessible without an instance?",
    null,
    [
      "Declare them as static methods in the interface",
      "Declare them as abstract methods",
      "Use a package-private constructor",
      "Mark them as transient"
    ],
    0,
    "Declaring static methods inside the interface allows them to be invoked directly via `InterfaceName.methodName()`."
  ],
  [
    "how",
    "How do you share helper logic between two default methods in the same interface without exposing it publicly?",
    null,
    [
      "Declare a private method in the interface",
      "Declare an anonymous class",
      "Use an external public utility class",
      "Make the default methods protected"
    ],
    0,
    "Java 9 private interface methods provide encapsulated code sharing between default methods."
  ],
  [
    "how",
    "How do you declare an interface method optional for implementors to override?",
    null,
    [
      "Provide a default method that throws UnsupportedOperationException or performs a no-op",
      "Declare the method as abstract",
      "Mark the method volatile",
      "Use an inner interface"
    ],
    0,
    "A default method providing a fallback or throwing UnsupportedOperationException makes implementation optional for subclasses."
  ]
]);

  // ==========================================
  // TOPIC: autoboxing-unboxing (Autoboxing and Unboxing)
  // ==========================================
  addTheory("autoboxing-unboxing", {
  "introduction": "Autoboxing is the automatic conversion that the Java compiler makes between the primitive types and their corresponding object wrapper classes (e.g. int to Integer). Unboxing is the reverse. While autoboxing simplifies code, it introduces subtle pitfalls including NullPointerExceptions, identity comparison bugs, and severe performance penalties in high-throughput loops.",
  "sections": [
    {
      "title": "1. Compiler Mechanics & Bytecode",
      "summary": "Autoboxing and unboxing are pure compile-time syntactic sugar.",
      "points": [
        "Autoboxing converts primitive to wrapper using valueOf (e.g. Integer.valueOf(42)).",
        "Unboxing converts wrapper to primitive using accessor methods (e.g. boxed.intValue()).",
        "Unboxing a null wrapper reference immediately throws NullPointerException at runtime.",
        "Ternary operator unboxing trap: if one branch is primitive and the other is a null wrapper, the expression type is primitive, triggering unboxing and throwing NPE."
      ],
      "nuances": [
        "In method overloading resolution: Widening beats Boxing, and Boxing beats Varargs."
      ],
      "code": "Integer a = 10; // Compiled as: Integer.valueOf(10)\nint b = a;      // Compiled as: a.intValue()\n// Ternary Trap:\nInteger nullInt = null;\nint res = true ? 1 : nullInt; // Throws NullPointerException if evaluated!"
    },
    {
      "title": "2. Wrapper Caches and Identity vs Equality",
      "summary": "Java caches wrapper objects within specific ranges, leading to tricky == behavior.",
      "points": [
        "Byte, Short, Integer, Long cache values from -128 to 127.",
        "Character caches from 0 to 127; Boolean caches TRUE and FALSE.",
        "== compares object references for wrappers, not values.",
        "Within the cache range, == returns true; outside the cache range, == returns false for the exact same numerical values."
      ],
      "nuances": [
        "Never compare wrapper objects with ==; always use .equals() or Objects.equals()."
      ],
      "code": "Integer x = 127, y = 127;\nSystem.out.println(x == y); // true (cached)\nInteger p = 128, q = 128;\nSystem.out.println(p == q); // false (distinct heap objects!)\nSystem.out.println(p.equals(q)); // true"
    },
    {
      "title": "3. Performance Costs in High-Throughput Code",
      "summary": "Repeated boxing in loops creates millions of short-lived objects, triggering GC pressure.",
      "points": [
        "Declaring accumulators as wrapper types creates an allocation on every single addition.",
        "Use primitive streams (IntStream, LongStream) to process millions of numbers without wrapper overhead.",
        "Use primitive collections (like Eclipse Collections or Trove) for high-performance memory-dense arrays."
      ],
      "nuances": [
        "Long sum = 0L; for (long i = 0; i < 10_000_000; i++) sum += i; takes ~10x longer than using primitive long sum = 0L."
      ],
      "code": "// Anti-pattern: allocates 10 million Long objects!\nLong sum = 0L;\nfor (long i = 0; i < 10_000_000L; i++) {\n    sum += i; // unbox sum, add i, box into new Long\n}"
    }
  ],
  "takeaways": [
    "Always use .equals() for wrapper comparisons; == checks reference identity and behaves inconsistently due to caching.",
    "Unboxing a null wrapper throws NullPointerException; beware of hidden unboxing in ternary expressions and arithmetic.",
    "Use primitive types in loops and hot paths to avoid heavy GC allocation churn."
  ]
});
  addLearning("autoboxing-unboxing", "Autoboxing and Unboxing", 'what', [
  [
    "What is autoboxing in Java?",
    "Autoboxing is the compiler's automatic conversion of a primitive value into its corresponding wrapper class object.",
    "For example, converting an `int` to an `Integer` when adding to a generic collection (`list.add(5)`).",
    "Integer boxed = 10; // Compiled as Integer.valueOf(10)",
    "Generic collections like List<Integer> accepting primitive values seamlessly.",
    "Assuming autoboxing is performed by the JVM at runtime (it is compiler syntactic sugar).",
    "Autoboxing is the compiler automatically converting a primitive into its wrapper object using valueOf()."
  ],
  [
    "What is unboxing in Java?",
    "Unboxing is the automatic conversion of a wrapper object into its corresponding primitive type value.",
    "For example, extracting an `int` from an `Integer` when used in an arithmetic calculation.",
    "int val = boxed; // Compiled as boxed.intValue()",
    "Performing calculations on numbers retrieved from collections or DTOs.",
    "Forgetting that unboxing a null wrapper throws NullPointerException.",
    "Unboxing is the automatic extraction of a primitive value from its wrapper object via methods like intValue()."
  ],
  [
    "What is the Integer Cache in Java?",
    "The Integer Cache is an internal cache of Integer objects maintained by the JVM for values between -128 and 127.",
    "Integer.valueOf() returns cached instances for values in this range rather than allocating new heap objects.",
    "Integer a = 100; Integer b = 100; System.out.println(a == b); // true",
    "Memory optimization for frequently used small integers.",
    "Assuming values outside -128..127 are also guaranteed to be cached.",
    "The Integer Cache reuses Integer objects for numbers from -128 to 127 to save memory and allocation overhead."
  ],
  [
    "Which other wrapper classes maintain caches?",
    "Byte, Short, Long (all -128 to 127), Character (0 to 127), and Boolean (TRUE and FALSE).",
    "Float and Double do NOT maintain any cache due to the infinite density of floating point numbers.",
    "Boolean.valueOf(true) returns Boolean.TRUE;",
    "High-performance boolean and small-byte parsing.",
    "Expecting Double.valueOf(1.0) to be cached.",
    "Byte, Short, Integer, Long (-128..127), Character (0..127), and Boolean have caches; Float and Double do not."
  ],
  [
    "What is the ternary operator unboxing trap?",
    "When a ternary expression contains a primitive on one side and a wrapper on the other, the expression type is converted to the primitive, forcing unboxing.",
    "If the wrapper reference evaluates to None, an unexpected NullPointerException is thrown.",
    "Integer num = null; int result = true ? 1 : num; // If false branch is hit, num.intValue() throws NPE!",
    "Conditional assignments in business logic.",
    "Thinking the ternary returns Object or keeps the wrapper untouched.",
    "The ternary operator forces unboxing to the primitive branch type, throwing NullPointerException if the wrapper branch is null."
  ],
  [
    "How does the compiler resolve overloading between widening and boxing?",
    "Widening beats Boxing, and Boxing beats Varargs.",
    "If an `int` is passed to overloaded methods `test(long)` and `test(Integer)`, `test(long)` is chosen because primitive widening takes precedence.",
    "void test(long x); void test(Integer x); test(5); // calls test(long)",
    "Predicting overload resolution in complex utility libraries.",
    "Assuming boxing has higher priority than primitive widening.",
    "The compiler prioritizes widening over boxing, and boxing over variable-arity (varargs)."
  ],
  [
    "What method is called under the hood when autoboxing an int?",
    "The compiler translates the boxing operation into a call to `Integer.valueOf(int)`.",
    "This allows the class to take advantage of the Integer cache.",
    "Integer x = 5; -> Integer x = Integer.valueOf(5);",
    "Memory-efficient creation of wrapper objects.",
    "Believing the compiler generates `new Integer(5)` (which is deprecated).",
    "Autoboxing translates to `Integer.valueOf(primitive)`, utilizing the wrapper cache."
  ],
  [
    "What method is called under the hood when unboxing an Integer?",
    "The compiler calls `intValue()` on the Integer reference.",
    "For other wrappers, it calls byteValue(), shortValue(), longValue(), floatValue(), doubleValue(), charValue(), or booleanValue().",
    "int y = x; -> int y = x.intValue();",
    "Arithmetic operations and primitive assignments.",
    "Calling intValue() without validating whether the reference is non-null.",
    "Unboxing invokes the type's accessor method, such as `intValue()` or `doubleValue()`."
  ],
  [
    "Can you widen and box simultaneously in Java?",
    "No, Java does NOT allow widening followed by boxing in a single step (e.g. `Long l = 5;` fails to compile because int cannot box to Long).",
    "However, you CAN box and then widen to an Object or superclass reference (`Object o = 5;` boxes int to Integer, then widens to Object).",
    "Long l = 5L; // Must pass long literal or cast explicitly",
    "Numeric type assignments in collections.",
    "Writing `Long l = 10;` and wondering why it fails compilation.",
    "Java prohibits simultaneous widening and boxing; int cannot be directly assigned to a Long reference."
  ],
  [
    "What is a primitive specialization in the Stream API?",
    "IntStream, LongStream, and DoubleStream are primitive-specialized stream interfaces designed to avoid wrapper allocation churn.",
    "They operate directly on raw primitives without boxing elements into Integer, Long, or Double.",
    "int sum = IntStream.rangeClosed(1, 100).sum();",
    "High-volume data processing and numerical calculations.",
    "Using `Stream<Integer>` for large numeric aggregations.",
    "Primitive streams (IntStream, LongStream, DoubleStream) process raw primitives directly without autoboxing overhead."
  ]
]);
  addLearning("autoboxing-unboxing", "Autoboxing and Unboxing", 'why', [
  [
    "Why does comparing wrappers with == lead to intermittent bugs?",
    "Because == checks reference identity, and the JVM caches wrapper values only within the -128 to 127 range.",
    "Code comparing numbers with == works during testing with small numbers (cached) but fails silently in production with numbers >= 128.",
    "Integer a = 127, b = 127; (a == b is true). Integer c = 128, d = 128; (c == d is false!).",
    "Preventing critical production bugs in billing, order IDs, or database entity matching.",
    "Using == to compare IDs or quantities represented as Integer or Long.",
    "== checks reference identity; caching makes it appear to work for -128..127, but it fails for larger numbers."
  ],
  [
    "Why does autoboxing inside loops degrade performance and cause GC pressure?",
    "Each boxing operation in an assignment or accumulator allocates a brand-new wrapper object on the heap.",
    "Accumulating millions of numbers creates millions of short-lived objects, causing CPU cache misses and triggering frequent Young Gen GC pauses.",
    "Long sum = 0L; for (...) sum += i; allocates millions of Long objects.",
    "High-throughput financial and algorithmic engines.",
    "Using wrapper types for local counters and loop indexes.",
    "Autoboxing inside loops allocates millions of heap objects, causing severe CPU and garbage collection overhead."
  ],
  [
    "Why is `new Integer(x)` deprecated since Java 9?",
    "`new Integer(x)` forces a brand-new object allocation on the heap, bypassing the memory-efficient Integer cache.",
    "`Integer.valueOf(x)` or autoboxing should always be used instead to allow the JVM to reuse cached instances.",
    "Integer val = Integer.valueOf(42);",
    "Modernizing legacy Java codebases.",
    "Writing `new Integer(10)` or `new Boolean(true)` in modern Java.",
    "`new Integer()` forces redundant heap allocation; `Integer.valueOf()` reuses cached objects."
  ],
  [
    "Why does unboxing null throw NullPointerException instead of returning zero?",
    "A primitive variable must always contain a valid bit pattern (0, false, etc.), whereas null represents the absence of an object pointer.",
    "The JVM cannot convert a non-existent object reference into a primitive value, so calling `.intValue()` on null throws NPE.",
    "Integer count = null; int total = count + 1; // throws NPE",
    "Defensive programming and database column mapping.",
    "Assuming null wrappers default to zero in arithmetic expressions.",
    "Unboxing requires invoking an accessor method on the reference; if the reference is None, the method call throws NullPointerException."
  ],
  [
    "Why can Long not accept an int literal via autoboxing (`Long l = 10;`)?",
    "The compiler only performs one level of conversion: either primitive widening (int -> long) or autoboxing (int -> Integer), but never both chained together.",
    "Because 10 is an `int`, boxing it produces an `Integer`, which cannot be assigned to a `Long` reference.",
    "Long l = 10L; // correct",
    "Writing clean mathematical and numeric configuration assignments.",
    "Assuming the compiler will widen int to long and then box to Long automatically.",
    "The compiler does not chain widening and boxing in a single assignment; `Long` requires a `long` literal like `10L`."
  ],
  [
    "Why is `Objects.equals(a, b)` the safest way to compare wrappers?",
    "`Objects.equals()` safely handles null on either or both sides without throwing NullPointerException, and delegates to `.equals()` when both are non-null.",
    "Calling `a.equals(b)` directly throws NPE if `a` is null.",
    "boolean same = Objects.equals(wrapperA, wrapperB);",
    "Comparing nullable database entity IDs or form inputs.",
    "Calling `a.equals(b)` when `a` might be null.",
    "`Objects.equals()` provides null-safe value comparison without risking NullPointerException."
  ],
  [
    "Why does the JVM permit configuring the Integer Cache upper bound?",
    "High-traffic server applications frequently work with larger integer IDs (e.g., thousands of user or product IDs).",
    "The JVM option `-XX:AutoBoxCacheMax=<size>` allows expanding the cache to reduce object allocations at scale.",
    "java -XX:AutoBoxCacheMax=20000 -jar app.jar",
    "High-throughput server performance tuning.",
    "Assuming the lower bound (-128) can be changed (only the upper bound is configurable).",
    "The Integer Cache upper bound can be tuned via `-XX:AutoBoxCacheMax` to optimize memory for server workloads."
  ],
  [
    "Why are primitive collections (like IntList) preferred in big-data applications?",
    "Standard collections like `ArrayList<Integer>` store an array of pointers to 16-byte Integer heap objects, consuming ~24 bytes per integer compared to 4 bytes for primitive int.",
    "Primitive collections pack raw primitives contiguously in memory, maximizing CPU L1/L2 cache locality and saving 75%+ memory.",
    "Trove TIntArrayList or Eclipse Collections IntArrayList.",
    "In-memory caches, graph algorithms, and machine learning feature matrices.",
    "Storing millions of numbers in `List<Integer>`.",
    "Primitive collections avoid pointer overhead and boxing, packing numbers contiguously for 4x memory savings and superior CPU cache locality."
  ],
  [
    "Why does method overload resolution choose widening over boxing?",
    "Backward compatibility: widening conversions existed in Java 1.0, while autoboxing was introduced in Java 5.",
    "Existing pre-Java 5 code that relied on widening had to continue executing the exact same methods without breaking.",
    "Overload priority: Widening -> Boxing -> Varargs.",
    "Maintaining binary compatibility across Java language upgrades.",
    "Expecting modern autoboxed overloads to take precedence over widening.",
    "Widening takes precedence over boxing to preserve backward compatibility with legacy Java 1.0 code."
  ],
  [
    "Why should Map key lookup with primitive types be treated with caution?",
    "`Map.get(key)` expects an Object, so passing a primitive `int` autoboxes it to `Integer`.",
    "If the map keys are of type `Long`, looking up with an `int` boxes to `Integer`, which fails `equals()` against `Long` keys and returns null!",
    "Map<Long, String> map = new HashMap<>(); map.put(1L, \"A\"); map.get(1); // returns null because 1 boxes to Integer!",
    "One of the most notorious bugs in Java microservices using database IDs.",
    "Passing integer literals to maps keyed by Long.",
    "Looking up a Map<Long, V> with an int literal autoboxes to Integer, which never matches Long keys and silently returns null."
  ]
]);
  addLearning("autoboxing-unboxing", "Autoboxing and Unboxing", 'how', [
  [
    "How do you safely avoid NullPointerExceptions during unboxing?",
    "Use `Objects.requireNonNullElse()` or the ternary operator with explicit null checks to provide a sensible default before unboxing.",
    "Never use a nullable wrapper in arithmetic or boolean expressions without checking for null first.",
    "int count = (wrapper != null) ? wrapper : 0;\nint limit = Objects.requireNonNullElse(configLimit, 10);",
    "Handling optional database columns and configuration properties.",
    "Unboxing directly without null validation.",
    "Use `Objects.requireNonNullElse()` or explicit null checks with defaults before assigning to primitive variables."
  ],
  [
    "How do you tune the Integer Cache size on the JVM command line?",
    "Pass the JVM flag `-XX:AutoBoxCacheMax=<size>` when launching the application.",
    "This sets the maximum cached Integer value (default is 127).",
    "java -XX:AutoBoxCacheMax=10000 -jar backend.jar",
    "Enterprise applications processing thousands of recurring numeric entity IDs.",
    "Attempting to change the lower bound (the lower bound is fixed at -128).",
    "Use the `-XX:AutoBoxCacheMax=<size>` JVM flag at application startup to increase the upper bound of cached Integers."
  ],
  [
    "How do you convert a List<Integer> to int[] efficiently in Java 8+?",
    "Use `list.stream().mapToInt(Integer::intValue).toArray()`.",
    "The `mapToInt` method unwraps the stream into an IntStream, which creates a primitive array directly.",
    "int[] arr = list.stream().mapToInt(Integer::intValue).toArray();",
    "Passing data from generic domain collections to low-level cryptographic or I/O arrays.",
    "Looping with manual index access and unboxing into an array.",
    "Stream the list, call `mapToInt(Integer::intValue)`, and invoke `.toArray()` to produce a primitive array."
  ],
  [
    "How do you prevent the Map<Long, V> key lookup bug with int literals?",
    "Always append the `L` suffix to integer literals when querying maps keyed by Long, or use `Long.valueOf()` explicitly.",
    "This ensures the literal boxes into `Long` rather than `Integer`.",
    "map.get(1L); // correct! 1L boxes to Long, matching map key",
    "Microservice database entity queries and cache lookups.",
    "Calling `map.get(1)` when the key is `Long` (silently returns null).",
    "Append an `L` suffix to literals (`map.get(1L)`) to ensure the key is boxed into Long, not Integer."
  ],
  [
    "How do you correctly compare two wrapper objects for numerical equality?",
    "Use `Objects.equals(a, b)` or `a.equals(b)` after guarding against None, or use `a.intValue() == b.intValue()` if unboxing is safe.",
    "Never use `==` because it checks reference identity and fails outside -128..127.",
    "boolean isSame = Objects.equals(id1, id2);",
    "Entity ID matching in services, tests, and repositories.",
    "Using `if (id1 == id2)` to check if two entity IDs are the same.",
    "Use `Objects.equals(a, b)` or `.equals()` to safely compare wrapper values regardless of caching."
  ],
  [
    "How do you detect boxing performance bottlenecks in production code?",
    "Use profilers like Java Flight Recorder (JFR) or async-profiler to inspect object allocation flame graphs and look for `java.lang.Integer` or `Long` allocations.",
    "High allocation rates in TLABs (Thread Local Allocation Buffers) usually point to autoboxing in hot loops.",
    "jcmd <pid> JFR.start duration=60s filename=alloc.jfr",
    "Optimizing latency-sensitive microservices and financial algorithms.",
    "Relying on wall-clock time without profiling memory allocations.",
    "Use JFR or async-profiler memory allocation profiling to identify hot allocation sites for wrapper types."
  ],
  [
    "How do you inspect the bytecode to confirm autoboxing?",
    "Compile the class with `javac` and run `javap -c ClassName.class` to inspect the disassembled bytecode instructions.",
    "Look for `invokestatic Integer.valueOf:(I)Ljava/lang/Integer;` (autoboxing) or `invokevirtual Integer.intValue:()I` (unboxing).",
    "javap -c Main.class",
    "Deep performance audits and compiler verification.",
    "Guessing compiler behavior without checking generated bytecode.",
    "Run `javap -c` on the compiled class and search for `valueOf` or `intValue` invocations."
  ],
  [
    "How do you design a high-performance numeric accumulator?",
    "Use primitive variables (`long sum = 0L;`) or `LongAdder` for concurrent accumulation; never use wrapper types as accumulators.",
    "For parallel streams, use `mapToLong()` and `sum()` to leverage primitive hardware registers.",
    "long sum = 0L;\nfor (int v : values) sum += v;",
    "Metrics collection, financial tallying, and analytics aggregations.",
    "Declaring `Long total = 0L;` in high-frequency aggregation loops.",
    "Use raw primitive variables or LongAdder for accumulators to keep state in CPU registers rather than allocating heap objects."
  ],
  [
    "How do you convert a String directly to an int vs an Integer?",
    "Use `Integer.parseInt(str)` to get a primitive `int`; use `Integer.valueOf(str)` to get an `Integer` object.",
    "`parseInt` avoids boxing overhead when you only need a primitive value for calculations.",
    "int p = Integer.parseInt(\"123\");\nInteger obj = Integer.valueOf(\"123\");",
    "Parsing HTTP query parameters or configuration files.",
    "Calling `Integer.valueOf()` and immediately unboxing it to a primitive int.",
    "Use `parseInt()` for primitive int; use `valueOf()` when an Integer object or collection element is needed."
  ],
  [
    "How do you handle nullable booleans safely in business logic?",
    "Use `Boolean.TRUE.equals(flag)` to safely test for true without throwing NullPointerException if the flag is null.",
    "A nullable Boolean has three states: TRUE, FALSE, and NULL (unknown/absent).",
    "if (Boolean.TRUE.equals(user.getIsActive())) { ... }",
    "Database columns that permit NULL booleans.",
    "Writing `if (user.getIsActive())` which crashes with NPE when null.",
    "Use `Boolean.TRUE.equals(flag)` to evaluate nullable Boolean flags without risking NullPointerException."
  ]
]);
  addQuizzes("autoboxing-unboxing", "Autoboxing and Unboxing", [
  [
    "output",
    "What is the output of this code?",
    "Integer a = 127;\nInteger b = 127;\nInteger c = 128;\nInteger d = 128;\nSystem.out.println((a == b) + \" \" + (c == d));",
    [
      "true false",
      "true true",
      "false false",
      "Compilation error"
    ],
    0,
    "Values between -128 and 127 are cached, so a and b reference the same cached object (a == b is true). 128 is outside the cache, so new distinct objects are allocated (c == d is false)."
  ],
  [
    "output",
    "What happens when this ternary operator code runs?",
    "Integer val = null;\nint result = true ? 1 : val;\nSystem.out.println(result);",
    [
      "1",
      "NullPointerException",
      "0",
      "Compilation error"
    ],
    0,
    "Since the condition is true, the first branch (1) is returned and no unboxing of val takes place. (Note: if the condition were false, val would be unboxed to int and throw NPE)."
  ],
  [
    "output",
    "What happens when this code is executed?",
    "Integer val = null;\nint result = false ? 1 : val;\nSystem.out.println(result);",
    [
      "NullPointerException",
      "0",
      "null",
      "Compilation error"
    ],
    0,
    "The ternary expression type is int (because of the primitive 1 in the true branch). When the false branch is chosen, the JVM attempts to unbox null via intValue(), throwing NullPointerException."
  ],
  [
    "output",
    "What is the output of this map lookup code?",
    "java.util.Map<Long, String> map = new java.util.HashMap<>();\nmap.put(1L, \"Found\");\nSystem.out.println(map.get(1));",
    [
      "null",
      "Found",
      "Compilation error",
      "ClassCastException"
    ],
    0,
    "Passing the int literal 1 causes autoboxing to Integer. In HashMap, the key is compared via equals(), and Long.equals(Integer) returns false, so map.get(1) returns null."
  ],
  [
    "output",
    "What is the output of this overloaded method call?",
    "class OverloadTest {\n    static String test(long x) { return \"widening\"; }\n    static String test(Integer x) { return \"boxing\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int val = 5;\n        System.out.println(OverloadTest.test(val));\n    }\n}",
    [
      "widening",
      "boxing",
      "Compilation error: ambiguous call",
      "Runtime Exception"
    ],
    0,
    "In Java method overload resolution, primitive widening takes precedence over autoboxing, so test(long) is invoked."
  ],
  [
    "what",
    "What is the default range of the Java Integer Cache?",
    null,
    [
      "-128 to 127",
      "0 to 255",
      "-256 to 255",
      "-32768 to 32767"
    ],
    0,
    "The Java Language Specification mandates an Integer Cache covering values from -128 to 127."
  ],
  [
    "what",
    "Which wrapper classes do NOT have a cache in Java?",
    null,
    [
      "Float and Double",
      "Byte and Short",
      "Character and Boolean",
      "Long and Integer"
    ],
    0,
    "Float and Double do not maintain caches due to the infinite density of floating point representations."
  ],
  [
    "what",
    "Which method is invoked by the compiler during the unboxing of a Long object?",
    null,
    [
      "longValue()",
      "valueOf()",
      "toLong()",
      "parsePrimitive()"
    ],
    0,
    "Unboxing a Long calls its `longValue()` method to extract the primitive long."
  ],
  [
    "what",
    "What exception is thrown when unboxing a null wrapper object?",
    null,
    [
      "NullPointerException",
      "NumberFormatException",
      "ClassCastException",
      "IllegalArgumentException"
    ],
    0,
    "Attempting to unbox a null wrapper invokes an accessor on a null reference, throwing NullPointerException."
  ],
  [
    "what",
    "What JVM flag allows tuning the upper bound of the Integer Cache?",
    null,
    [
      "-XX:AutoBoxCacheMax",
      "-XcacheInt",
      "-XX:IntegerCacheSize",
      "-XX:MaxBoxed"
    ],
    0,
    "The upper limit of the Integer cache can be adjusted using `-XX:AutoBoxCacheMax=<size>`."
  ],
  [
    "why",
    "Why should wrapper objects never be compared using == in production code?",
    null,
    [
      "== compares object reference identity, which fails for numbers outside the cache range",
      "== is deprecated for wrappers in Java 17",
      "== causes memory leaks",
      "== throws ClassCastException"
    ],
    0,
    "== checks reference identity rather than value equality, leading to inconsistent behavior outside the cache range."
  ],
  [
    "why",
    "Why does `Long sum = 0L; sum += i;` in a loop run significantly slower than `long sum = 0L;`?",
    null,
    [
      "It repeatedly unboxes sum, adds i, and allocates a new Long object on every iteration",
      "Long cannot be stored in CPU caches",
      "Long uses 128 bits of memory",
      "Long is synchronized"
    ],
    0,
    "Each iteration unboxes, computes, and allocates a brand-new Long object on the heap, triggering massive GC churn."
  ],
  [
    "why",
    "Why was `new Integer(10)` deprecated in Java 9?",
    null,
    [
      "It forces a redundant heap allocation instead of reusing cached instances via Integer.valueOf()",
      "Constructors cannot create integers",
      "It causes security vulnerabilities in bytecode",
      "It is incompatible with 64-bit processors"
    ],
    0,
    "Direct constructor instantiation bypasses the cache and wastes memory; valueOf() or autoboxing should be used."
  ],
  [
    "why",
    "Why does `Long l = 10;` cause a compilation error?",
    null,
    [
      "Java does not allow chaining primitive widening (int -> long) and autoboxing (long -> Long) in a single assignment",
      "10 cannot be converted to a number",
      "Long is an interface",
      "Literals are always Double"
    ],
    0,
    "The compiler does not perform simultaneous widening and boxing; it requires `10L` to box directly to Long."
  ],
  [
    "why",
    "Why does `Boolean.TRUE.equals(flag)` represent a best practice for nullable Booleans?",
    null,
    [
      "It safely evaluates to true or false without throwing NullPointerException when flag is null",
      "It runs in native C++ speed",
      "It converts null into a random boolean",
      "It prevents garbage collection"
    ],
    0,
    "If flag is None, Boolean.TRUE.equals(null) evaluates to false safely, avoiding NullPointerException."
  ],
  [
    "how",
    "How can you check if two Integer references have the same value safely when either might be null?",
    null,
    [
      "Use Objects.equals(a, b)",
      "Use a == b",
      "Use a.compareTo(b) == 0",
      "Cast both to Object and use =="
    ],
    0,
    "Objects.equals(a, b) handles nulls on either side safely and calls equals() when both are non-null."
  ],
  [
    "how",
    "How do you avoid autoboxing overhead when summing millions of integers in a Stream?",
    null,
    [
      "Use mapToInt(x -> x) to convert to an IntStream before calling sum()",
      "Use parallelStream() without primitive mapping",
      "Collect into a LinkedList first",
      "Use reduce((a, b) -> a + b)"
    ],
    0,
    "Converting to an IntStream via `mapToInt()` processes raw primitives without wrapper object allocations."
  ],
  [
    "how",
    "How do you safely query a Map<Long, String> using an integer literal key?",
    null,
    [
      "Append an L to the literal (e.g. map.get(1L))",
      "Cast the map to Map<Integer, String>",
      "Use map.get((Object) 1)",
      "Call map.containsKey(1) first"
    ],
    0,
    "Appending an L (`1L`) ensures the literal is boxed to Long, matching the Map's key type."
  ],
  [
    "how",
    "How does the compiler handle `Integer x = 5;` at the bytecode level?",
    null,
    [
      "It generates an invokestatic call to Integer.valueOf(int)",
      "It generates a new Integer(5) instruction",
      "It writes 5 directly to the stack without objects",
      "It calls Integer.parseInt(\"5\")"
    ],
    0,
    "The compiler translates the assignment into an `invokestatic Integer.valueOf(int)` instruction."
  ],
  [
    "how",
    "How do you convert an Integer object to a primitive int explicitly?",
    null,
    [
      "Call the intValue() method on the non-null Integer instance",
      "Cast it using (int) without checks",
      "Use Integer.parseInt(obj)",
      "Call obj.toPrimitive()"
    ],
    0,
    "Calling `intValue()` on a non-null Integer explicitly returns its primitive int value."
  ]
]);

})();
