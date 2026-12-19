globalThis.KNOWLEDGE31 = [
 {
  "id": "lesson0",
  "questions": [
   "What is DBMS?",
   "DBMS",
   "DBMS kya hai",
   "define DBMS",
   "explain DBMS",
   "database management system",
   "डीबीएमएस",
   "डीबीएमएस क्या है",
   "DBMS क्या है"
  ],
  "answers": {
   "en": "A database management system stores, retrieves and controls access to data. A college can use one to manage students, courses and enrolments.",
   "hinglish": "DBMS data ko store, search aur update karne ka software hai.",
   "hi": "DBMS डेटा को रखने, खोजने और बदलने का सॉफ्टवेयर है।"
  }
 },
 {
  "id": "lesson1",
  "questions": [
   "What is SQL?",
   "SQL",
   "SQL kya hai",
   "define SQL",
   "explain SQL",
   "structured query language",
   "एसक्यूएल",
   "एसक्यूएल क्या है",
   "SQL क्या है"
  ],
  "answers": {
   "en": "Structured Query Language works with relational data. To see all names try SELECT name FROM students.",
   "hinglish": "SQL se tables mein data search aur update karte hain. Example SELECT name FROM students.",
   "hi": "SQL से तालिकाओं में डेटा खोजते और बदलते हैं।"
  }
 },
 {
  "id": "lesson2",
  "questions": [
   "What is primary key?",
   "primary key",
   "primary key kya hai",
   "define primary key",
   "explain primary key",
   "pk",
   "प्राइमरी की",
   "प्राइमरी की क्या है",
   "primary key क्या है"
  ],
  "answers": {
   "en": "A primary key uniquely identifies each row and cannot be null. A student ID can serve as one.",
   "hinglish": "Primary key har row ki unique ID hoti hai. Ye NULL nahi ho sakti.",
   "hi": "प्राइमरी की हर पंक्ति की अलग पहचान है। यह खाली (NULL) नहीं हो सकती।"
  }
 },
 {
  "id": "lesson3",
  "questions": [
   "What is foreign key?",
   "foreign key",
   "foreign key kya hai",
   "define foreign key",
   "explain foreign key",
   "fk",
   "फॉरेन की",
   "फॉरेन की क्या है",
   "foreign key क्या है"
  ],
  "answers": {
   "en": "A foreign key links columns to a unique key in another or the same table. Example enrolments.student_id references students.id.",
   "hinglish": "Foreign key ek column ya columns ka group hota hai jo isi table ya doosri table ki unique key ko reference karta hai. Jaise enrolments.student_id, students.id ko reference karta hai.",
   "hi": "विदेशी कुंजी एक या अधिक कॉलम होते हैं जो इसी या किसी दूसरी तालिका की अद्वितीय कुंजी को संदर्भित करते हैं। जैसे enrolments.student_id का संबंध students.id से है।"
  }
 },
 {
  "id": "lesson4",
  "questions": [
   "What is normalization?",
   "normalization",
   "normalization kya hai",
   "define normalization",
   "explain normalization",
   "नॉर्मलाइजेशन",
   "नॉर्मलाइजेशन क्या है",
   "normalization क्या है",
   "normalization samjha de"
  ],
  "answers": {
   "en": "Organize related facts into tables to reduce redundancy and update anomalies. For example store a department name once in Departments and reference its ID from Students.",
   "hinglish": "Data ko related tables mein divide karte hain taaki duplicate information aur update errors kam hon.",
   "hi": "डेटा को संबंधित तालिकाओं में रखते हैं ताकि दोहराव और बदलाव की त्रुटियाँ कम हों।"
  }
 },
 {
  "id": "lesson5",
  "questions": [
   "What is 1NF?",
   "1NF",
   "1NF kya hai",
   "define 1NF",
   "explain 1NF",
   "first normal form"
  ],
  "answers": {
   "en": "First normal form keeps one value from the column domain in each field. Store multiple phone numbers as separate related rows.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson6",
  "questions": [
   "What is 2NF?",
   "2NF",
   "2NF kya hai",
   "define 2NF",
   "explain 2NF",
   "second normal form"
  ],
  "answers": {
   "en": "In second normal form every non-prime attribute depends on each whole candidate key, with no dependency on a proper subset.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson7",
  "questions": [
   "What is 3NF?",
   "3NF",
   "3NF kya hai",
   "define 3NF",
   "explain 3NF",
   "third normal form"
  ],
  "answers": {
   "en": "In third normal form every nontrivial dependency X → A has X as a superkey or A as a prime attribute.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson8",
  "questions": [
   "What is SQL joins?",
   "SQL joins",
   "SQL joins kya hai",
   "define SQL joins",
   "explain SQL joins",
   "joins"
  ],
  "answers": {
   "en": "JOIN combines rows based on a condition. An inner join keeps matches. A left join also keeps unmatched left rows with NULL values for the right columns.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson9",
  "questions": [
   "What is GROUP BY?",
   "GROUP BY",
   "GROUP BY kya hai",
   "define GROUP BY",
   "explain GROUP BY"
  ],
  "answers": {
   "en": "GROUP BY makes one group per distinct key. SELECT city, COUNT(*) FROM users GROUP BY city counts users in each city.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson10",
  "questions": [
   "What is HAVING?",
   "HAVING",
   "HAVING kya hai",
   "define HAVING",
   "explain HAVING",
   "where vs having"
  ],
  "answers": {
   "en": "WHERE filters rows before aggregation. HAVING filters groups after aggregation. Try GROUP BY city HAVING COUNT(*) > 5.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson11",
  "questions": [
   "What is ACID?",
   "ACID",
   "ACID kya hai",
   "define ACID",
   "explain ACID",
   "acid properties"
  ],
  "answers": {
   "en": "Atomicity means all or nothing. Consistency preserves invariants. Isolation controls concurrent effects. Durability preserves committed results.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson12",
  "questions": [
   "What is index in DBMS?",
   "index in DBMS",
   "index in DBMS kya hai",
   "define index in DBMS",
   "explain index in DBMS",
   "database index"
  ],
  "answers": {
   "en": "An index helps locate rows faster, at the cost of storage and extra work on writes.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson13",
  "questions": [
   "What is DDL?",
   "DDL",
   "DDL kya hai",
   "define DDL",
   "explain DDL"
  ],
  "answers": {
   "en": "Data definition language changes database structures. Examples include CREATE, ALTER and DROP.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson14",
  "questions": [
   "What is DML?",
   "DML",
   "DML kya hai",
   "define DML",
   "explain DML"
  ],
  "answers": {
   "en": "Data manipulation language works with table data. Examples include INSERT, UPDATE and DELETE.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson15",
  "questions": [
   "What is subquery?",
   "subquery",
   "subquery kya hai",
   "define subquery",
   "explain subquery"
  ],
  "answers": {
   "en": "A query inside another query. SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students) finds above-average scores.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson16",
  "questions": [
   "What is Python?",
   "Python",
   "Python kya hai",
   "define Python",
   "explain Python",
   "python programming",
   "पाइथन",
   "पाइथन क्या है",
   "Python क्या है"
  ],
  "answers": {
   "en": "Python is a programming language used for scripting, web apps and data analysis. Example print(\"Hello\") displays text.",
   "hinglish": "Python ek programming language hai. print(\"Hello\") se screen par Hello aata hai.",
   "hi": "पाइथन एक प्रोग्रामिंग भाषा है। print(\"Hello\") स्क्रीन पर Hello दिखाता है।"
  }
 },
 {
  "id": "lesson17",
  "questions": [
   "What is Java?",
   "Java",
   "Java kya hai",
   "define Java",
   "explain Java",
   "जावा",
   "जावा क्या है",
   "Java क्या है",
   "Java samjha de"
  ],
  "answers": {
   "en": "Java is a statically typed programming language. A Java compiler typically translates source into bytecode that runs on a JVM.",
   "hinglish": "Java ek programming language hai. Compiler code ko bytecode mein badalta hai aur JVM use chalati hai.",
   "hi": "जावा एक प्रोग्रामिंग भाषा है। JVM इसके बाइटकोड को चलाती है।"
  }
 },
 {
  "id": "lesson18",
  "questions": [
   "What is JVM?",
   "JVM",
   "JVM kya hai",
   "define JVM",
   "explain JVM"
  ],
  "answers": {
   "en": "The Java Virtual Machine executes Java bytecode and manages runtime features such as garbage collection.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson19",
  "questions": [
   "What is OOP?",
   "OOP",
   "OOP kya hai",
   "define OOP",
   "explain OOP",
   "object oriented programming"
  ],
  "answers": {
   "en": "Object-oriented programming groups state and methods into objects. Common ideas include abstraction, encapsulation, inheritance and polymorphism.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson20",
  "questions": [
   "What is inheritance?",
   "inheritance",
   "inheritance kya hai",
   "define inheritance",
   "explain inheritance"
  ],
  "answers": {
   "en": "A subclass inherits members from a parent class. A Car can extend Vehicle to reuse shared behavior.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson21",
  "questions": [
   "What is polymorphism?",
   "polymorphism",
   "polymorphism kya hai",
   "define polymorphism",
   "explain polymorphism"
  ],
  "answers": {
   "en": "The same operation can have different implementations. Calling draw on Circle and Rectangle can produce different shapes.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson22",
  "questions": [
   "What is encapsulation?",
   "encapsulation",
   "encapsulation kya hai",
   "define encapsulation",
   "explain encapsulation"
  ],
  "answers": {
   "en": "Keep data and related operations together. A bank account class can keep balance private and expose a deposit method.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson23",
  "questions": [
   "What is abstraction?",
   "abstraction",
   "abstraction kya hai",
   "define abstraction",
   "explain abstraction"
  ],
  "answers": {
   "en": "Expose essential behavior while hiding implementation details. A caller uses sort without needing to know the exact sorting steps.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson24",
  "questions": [
   "What is recursion?",
   "recursion",
   "recursion kya hai",
   "define recursion",
   "explain recursion",
   "रिकर्शन",
   "रिकर्शन क्या है",
   "recursion क्या है",
   "recursion samjha de"
  ],
  "answers": {
   "en": "A function solves a problem by calling itself on smaller inputs. A base case stops the calls. For factorial, 0! = 1 and n! = n × (n−1)!.",
   "hinglish": "Function apne hi chhote version ko call karta hai. Base case aane par calls rukti hain.",
   "hi": "फ़ंक्शन छोटे इनपुट पर खुद को बुलाता है। आधार स्थिति पर प्रक्रिया रुकती है।"
  }
 },
 {
  "id": "lesson25",
  "questions": [
   "What is array?",
   "array",
   "array kya hai",
   "define array",
   "explain array",
   "ऐरे",
   "ऐरे क्या है",
   "array क्या है",
   "array samjha de"
  ],
  "answers": {
   "en": "An indexed sequence of elements. In a typical contiguous array, reading an element by index takes constant time.",
   "hinglish": "Array mein values index se milti hain. Python list mein a[0] pehli value deta hai.",
   "hi": "ऐरे में मान को उसके इंडेक्स से पढ़ते हैं।"
  }
 },
 {
  "id": "lesson26",
  "questions": [
   "What is linked list?",
   "linked list",
   "linked list kya hai",
   "define linked list",
   "explain linked list"
  ],
  "answers": {
   "en": "Nodes store values and links to other nodes. Finding an item usually takes linear time.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson27",
  "questions": [
   "What is stack?",
   "stack",
   "stack kya hai",
   "define stack",
   "explain stack",
   "स्टैक",
   "स्टैक क्या है",
   "stack क्या है",
   "stack samjha de"
  ],
  "answers": {
   "en": "Last in, first out. Push adds to the top and pop removes the top. An undo history is a common example.",
   "hinglish": "Stack mein jo last mein aata hai woh pehle nikalta hai. Push se add aur pop se remove karte hain.",
   "hi": "स्टैक में सबसे बाद में रखी गई चीज़ पहले निकलती है।"
  }
 },
 {
  "id": "lesson28",
  "questions": [
   "What is queue?",
   "queue",
   "queue kya hai",
   "define queue",
   "explain queue",
   "क्यू",
   "क्यू क्या है",
   "queue क्या है",
   "queue samjha de"
  ],
  "answers": {
   "en": "First in, first out. Enqueue adds at the back and dequeue removes from the front.",
   "hinglish": "Queue mein jo pehle aata hai wahi pehle nikalta hai. Jaise ticket counter ki line.",
   "hi": "कतार में जो पहले आता है, वही पहले निकलता है।"
  }
 },
 {
  "id": "lesson29",
  "questions": [
   "What is binary search?",
   "binary search",
   "binary search kya hai",
   "define binary search",
   "explain binary search",
   "बाइनरी सर्च",
   "बाइनरी सर्च क्या है",
   "binary search क्या है",
   "binary search samjha de"
  ],
  "answers": {
   "en": "On a sorted array compare the middle value, then keep the relevant half. This takes O(log n) comparisons.",
   "hinglish": "Sorted list ka middle dekho. Target chhota ho toh left half, bada ho toh right half mein search karo. Har step mein search area aadha ho jata hai.",
   "hi": "क्रमबद्ध सूची के बीच का मान देखो। लक्ष्य छोटा हो तो बाएँ और बड़ा हो तो दाएँ हिस्से में खोजो।"
  }
 },
 {
  "id": "lesson30",
  "questions": [
   "What is bubble sort?",
   "bubble sort",
   "bubble sort kya hai",
   "define bubble sort",
   "explain bubble sort"
  ],
  "answers": {
   "en": "Compare adjacent values and swap out-of-order pairs. Repeat passes until sorted. The worst case takes O(n²) comparisons.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson31",
  "questions": [
   "What is BFS?",
   "BFS",
   "BFS kya hai",
   "define BFS",
   "explain BFS"
  ],
  "answers": {
   "en": "Breadth-first search visits nodes layer by layer using a queue. It finds shortest paths by edge count in an unweighted graph.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson32",
  "questions": [
   "What is DFS?",
   "DFS",
   "DFS kya hai",
   "define DFS",
   "explain DFS"
  ],
  "answers": {
   "en": "Depth-first search explores a branch before backtracking, using recursion or an explicit stack.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson33",
  "questions": [
   "What is algorithm?",
   "algorithm",
   "algorithm kya hai",
   "define algorithm",
   "explain algorithm"
  ],
  "answers": {
   "en": "A finite sequence of well-defined steps for solving a problem. A recipe for sorting a list is one example.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson34",
  "questions": [
   "What is HTML?",
   "HTML",
   "HTML kya hai",
   "define HTML",
   "explain HTML",
   "एचटीएमएल",
   "एचटीएमएल क्या है",
   "HTML क्या है",
   "HTML samjha de"
  ],
  "answers": {
   "en": "HyperText Markup Language describes page structure. A heading uses <h1> and a paragraph uses <p>.",
   "hinglish": "HTML web page ka structure banata hai. Heading ke liye <h1> aur paragraph ke liye <p> use hota hai.",
   "hi": "एचटीएमएल वेब पेज की संरचना बनाता है।"
  }
 },
 {
  "id": "lesson35",
  "questions": [
   "What is CSS?",
   "CSS",
   "CSS kya hai",
   "define CSS",
   "explain CSS",
   "सीएसएस",
   "सीएसएस क्या है",
   "CSS क्या है",
   "CSS samjha de"
  ],
  "answers": {
   "en": "Cascading Style Sheets controls page layout, typography and colors. Try body { color: navy }.",
   "hinglish": "CSS web page ke colors, fonts aur layout control karta hai.",
   "hi": "सीएसएस से पेज के रंग, फ़ॉन्ट और लेआउट तय होते हैं।"
  }
 },
 {
  "id": "lesson36",
  "questions": [
   "What is JavaScript?",
   "JavaScript",
   "JavaScript kya hai",
   "define JavaScript",
   "explain JavaScript",
   "js",
   "जावास्क्रिप्ट",
   "जावास्क्रिप्ट क्या है",
   "JavaScript क्या है",
   "JavaScript samjha de"
  ],
  "answers": {
   "en": "JavaScript handles web interactions and can run outside the browser. Example console.log(2 + 3) prints 5.",
   "hinglish": "JavaScript se page ko interactive banate hain. Jaise button click par menu kholna.",
   "hi": "जावास्क्रिप्ट से पेज पर क्लिक जैसे कार्यों का जवाब दिया जाता है।"
  }
 },
 {
  "id": "lesson37",
  "questions": [
   "What is API?",
   "API",
   "API kya hai",
   "define API",
   "explain API"
  ],
  "answers": {
   "en": "An application programming interface defines how programs request operations or exchange data. A weather app might request a forecast from a service.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson38",
  "questions": [
   "What is JSON?",
   "JSON",
   "JSON kya hai",
   "define JSON",
   "explain JSON"
  ],
  "answers": {
   "en": "A text format for exchanging values such as objects, arrays, numbers and strings. Example {\"name\":\"Sam\"}.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson39",
  "questions": [
   "What is DNS?",
   "DNS",
   "DNS kya hai",
   "define DNS",
   "explain DNS",
   "डीएनएस",
   "डीएनएस क्या है",
   "DNS क्या है",
   "DNS samjha de"
  ],
  "answers": {
   "en": "The Domain Name System maps domain names to records, including IP addresses. A browser can use it to locate a website.",
   "hinglish": "DNS domain name se IP address jaise records dhoondta hai.",
   "hi": "डीएनएस किसी डोमेन के आईपी पते जैसे रिकॉर्ड ढूँढता है।"
  }
 },
 {
  "id": "lesson40",
  "questions": [
   "What is HTTP?",
   "HTTP",
   "HTTP kya hai",
   "define HTTP",
   "explain HTTP"
  ],
  "answers": {
   "en": "Hypertext Transfer Protocol defines web requests and responses. A browser sends a GET request and a server replies with a status and content.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson41",
  "questions": [
   "What is HTTPS?",
   "HTTPS",
   "HTTPS kya hai",
   "define HTTPS",
   "explain HTTPS"
  ],
  "answers": {
   "en": "HTTPS carries HTTP over TLS to protect data in transit and authenticate the server.",
   "hinglish": "HTTPS, HTTP ko TLS ke andar chalata hai. Isse browser aur server ke beech data ko protection milti hai aur browser server ki identity verify kar sakta hai.",
   "hi": "HTTPS में HTTP को TLS के ज़रिए भेजा जाता है। यह रास्ते में डेटा की सुरक्षा करता है और ब्राउज़र को सर्वर की पहचान जाँचने देता है।"
  }
 },
 {
  "id": "lesson42",
  "questions": [
   "What is authentication?",
   "authentication",
   "authentication kya hai",
   "define authentication",
   "explain authentication",
   "what is user authentication"
  ],
  "answers": {
   "en": "Authentication checks who you are. Authorization checks what you can access.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson43",
  "questions": [
   "What is cybersecurity?",
   "cybersecurity",
   "cybersecurity kya hai",
   "define cybersecurity",
   "explain cybersecurity",
   "साइबर सुरक्षा",
   "साइबर सुरक्षा क्या है",
   "cybersecurity क्या है",
   "cybersecurity samjha de"
  ],
  "answers": {
   "en": "Cybersecurity protects the confidentiality, integrity and availability of systems and data.",
   "hinglish": "Cybersecurity systems aur data ko unauthorized access aur damage se bachane ka kaam hai.",
   "hi": "साइबर सुरक्षा में सिस्टम और डेटा को अनधिकृत पहुँच और नुकसान से बचाते हैं।"
  }
 },
 {
  "id": "lesson44",
  "questions": [
   "What is operating system?",
   "operating system",
   "operating system kya hai",
   "define operating system",
   "explain operating system",
   "os"
  ],
  "answers": {
   "en": "System software manages hardware, memory, processes and files, providing services to applications.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson45",
  "questions": [
   "What is deadlock?",
   "deadlock",
   "deadlock kya hai",
   "define deadlock",
   "explain deadlock"
  ],
  "answers": {
   "en": "Processes can become stuck when each waits for a resource held by another. A consistent resource acquisition order can prevent circular waits.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson46",
  "questions": [
   "What is DFA?",
   "DFA",
   "DFA kya hai",
   "define DFA",
   "explain DFA"
  ],
  "answers": {
   "en": "A deterministic finite automaton has a finite set of states and exactly one transition for each state and input symbol. It accepts if it ends in a final state.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson47",
  "questions": [
   "What is NFA?",
   "NFA",
   "NFA kya hai",
   "define NFA",
   "explain NFA"
  ],
  "answers": {
   "en": "A nondeterministic finite automaton can have several possible transitions. It accepts if at least one path consumes the input and reaches a final state.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson48",
  "questions": [
   "What is PDA?",
   "PDA",
   "PDA kya hai",
   "define PDA",
   "explain PDA",
   "pushdown automaton",
   "पीडीए",
   "पीडीए क्या है",
   "PDA क्या है",
   "PDA samjha de"
  ],
  "answers": {
   "en": "A pushdown automaton combines finite control with a stack. It can recognize balanced parentheses by pushing opening brackets and popping on matching closing brackets.",
   "hinglish": "PDA ek finite automaton hai jiske paas stack bhi hota hai. Opening bracket par push aur closing par pop karke balance check kar sakte hain.",
   "hi": "पीडीए एक स्टैक के साथ काम करने वाली सीमित अवस्था मशीन है।"
  }
 },
 {
  "id": "lesson49",
  "questions": [
   "What is multimedia?",
   "multimedia",
   "multimedia kya hai",
   "define multimedia",
   "explain multimedia",
   "multimedia definition",
   "मल्टीमीडिया",
   "मल्टीमीडिया क्या है",
   "multimedia क्या है"
  ],
  "answers": {
   "en": "Multimedia combines formats such as text, graphics, audio, animation and video into one experience.",
   "hinglish": "Multimedia mein text, images, audio aur video ko ek saath use karte hain.",
   "hi": "मल्टीमीडिया में पाठ, चित्र, ध्वनि और वीडियो जैसे माध्यम साथ इस्तेमाल होते हैं।"
  }
 },
 {
  "id": "lesson50",
  "questions": [
   "What is pixel?",
   "pixel",
   "pixel kya hai",
   "define pixel",
   "explain pixel"
  ],
  "answers": {
   "en": "A pixel is one addressable picture element in a digital image. A 1920 × 1080 image has 2,073,600 pixels.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson51",
  "questions": [
   "What is sampling?",
   "sampling",
   "sampling kya hai",
   "define sampling",
   "explain sampling"
  ],
  "answers": {
   "en": "Sampling takes measurements at regular intervals. In audio, 44.1 kHz means 44,100 samples per second per channel.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson52",
  "questions": [
   "What is lossless compression?",
   "lossless compression",
   "lossless compression kya hai",
   "define lossless compression",
   "explain lossless compression",
   "lossy vs lossless"
  ],
  "answers": {
   "en": "Lossless compression reconstructs the original data exactly. Lossy compression discards some information to save space.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson53",
  "questions": [
   "What is data analytics?",
   "data analytics",
   "data analytics kya hai",
   "define data analytics",
   "explain data analytics",
   "data analysis",
   "डेटा एनालिटिक्स",
   "डेटा एनालिटिक्स क्या है",
   "data analytics क्या है"
  ],
  "answers": {
   "en": "Turn data into answers. Define the question, clean the data, analyze patterns, visualize and communicate a decision.",
   "hinglish": "Data ko clean aur analyze karke useful conclusions nikalna data analytics hai.",
   "hi": "डेटा की जाँच करके प्रश्नों के उपयोगी उत्तर निकालना डेटा विश्लेषण है।"
  }
 },
 {
  "id": "lesson54",
  "questions": [
   "What is mean?",
   "mean",
   "mean kya hai",
   "define mean",
   "explain mean",
   "average"
  ],
  "answers": {
   "en": "Add the values and divide by the count. For 2, 4 and 9 the mean is 5.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson55",
  "questions": [
   "What is median?",
   "median",
   "median kya hai",
   "define median",
   "explain median"
  ],
  "answers": {
   "en": "Sort the values and take the middle one, or the average of the middle two for an even count.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson56",
  "questions": [
   "What is machine learning?",
   "machine learning",
   "machine learning kya hai",
   "define machine learning",
   "explain machine learning",
   "ml",
   "मशीन लर्निंग",
   "मशीन लर्निंग क्या है",
   "machine learning क्या है",
   "machine learning samjha de"
  ],
  "answers": {
   "en": "Machine learning fits patterns from data to make predictions or group examples. Test on unseen data to assess generalization.",
   "hinglish": "Machine learning mein model examples se pattern seekhta hai. Naye data par test karte hain ki prediction sahi hai ya nahi.",
   "hi": "मशीन लर्निंग में मॉडल उदाहरणों से पैटर्न सीखकर नए डेटा पर अनुमान लगाता है।"
  }
 },
 {
  "id": "lesson57",
  "questions": [
   "What is AI?",
   "AI",
   "AI kya hai",
   "define AI",
   "explain AI",
   "artificial intelligence"
  ],
  "answers": {
   "en": "Artificial intelligence is a field of computing concerned with tasks such as reasoning, perception and language processing.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson58",
  "questions": [
   "What is Git?",
   "Git",
   "Git kya hai",
   "define Git",
   "explain Git"
  ],
  "answers": {
   "en": "Git records versions of files. A commit captures a snapshot and a branch lets you work on changes separately.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson59",
  "questions": [
   "What is Firebase?",
   "Firebase",
   "Firebase kya hai",
   "define Firebase",
   "explain Firebase"
  ],
  "answers": {
   "en": "Firebase provides development services. This app can use Authentication for sign-in and Firestore to store chats.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson60",
  "questions": [
   "What is Excel?",
   "Excel",
   "Excel kya hai",
   "define Excel",
   "explain Excel"
  ],
  "answers": {
   "en": "A spreadsheet tool for organizing and analyzing data. Try =SUM(A1:A5) to add five cells.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson61",
  "questions": [
   "What is pivot table?",
   "pivot table",
   "pivot table kya hai",
   "define pivot table",
   "explain pivot table"
  ],
  "answers": {
   "en": "A pivot table groups and summarizes data. Put Region in rows and Sales in values to compare total sales by region.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson62",
  "questions": [
   "What is Power BI?",
   "Power BI",
   "Power BI kya hai",
   "define Power BI",
   "explain Power BI"
  ],
  "answers": {
   "en": "A tool for connecting data sources, transforming data and creating interactive reports.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson63",
  "questions": [
   "What is photosynthesis?",
   "photosynthesis",
   "photosynthesis kya hai",
   "define photosynthesis",
   "explain photosynthesis"
  ],
  "answers": {
   "en": "Plants use light energy to convert carbon dioxide and water into sugars, releasing oxygen.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson64",
  "questions": [
   "What is gravity?",
   "gravity",
   "gravity kya hai",
   "define gravity",
   "explain gravity"
  ],
  "answers": {
   "en": "Gravity is the attraction associated with mass. Near Earth's surface a freely falling object accelerates at roughly 9.8 m/s² without air resistance.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson65",
  "questions": [
   "What is speed?",
   "speed",
   "speed kya hai",
   "define speed",
   "explain speed"
  ],
  "answers": {
   "en": "Average speed equals total distance divided by elapsed time. Covering 90 km in 2 hours gives 45 km/h.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson66",
  "questions": [
   "What is the capital of India?",
   "the capital of India",
   "the capital of India kya hai",
   "define the capital of India",
   "explain the capital of India",
   "India ki rajdhani",
   "India ki capital kya hai",
   "capital of India"
  ],
  "answers": {
   "en": "New Delhi",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson67",
  "questions": [
   "What is the capital of Japan?",
   "the capital of Japan",
   "the capital of Japan kya hai",
   "define the capital of Japan",
   "explain the capital of Japan",
   "Japan ki rajdhani",
   "Japan ki capital kya hai",
   "capital of Japan"
  ],
  "answers": {
   "en": "Tokyo",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson68",
  "questions": [
   "What is the capital of France?",
   "the capital of France",
   "the capital of France kya hai",
   "define the capital of France",
   "explain the capital of France",
   "France ki rajdhani",
   "France ki capital kya hai",
   "capital of France"
  ],
  "answers": {
   "en": "Paris",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson69",
  "questions": [
   "What is the capital of United Kingdom?",
   "the capital of United Kingdom",
   "the capital of United Kingdom kya hai",
   "define the capital of United Kingdom",
   "explain the capital of United Kingdom",
   "United Kingdom ki rajdhani",
   "United Kingdom ki capital kya hai",
   "capital of United Kingdom"
  ],
  "answers": {
   "en": "London",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson70",
  "questions": [
   "What is the capital of Australia?",
   "the capital of Australia",
   "the capital of Australia kya hai",
   "define the capital of Australia",
   "explain the capital of Australia",
   "Australia ki rajdhani",
   "Australia ki capital kya hai",
   "capital of Australia"
  ],
  "answers": {
   "en": "Canberra",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson71",
  "questions": [
   "What is the capital of China?",
   "the capital of China",
   "the capital of China kya hai",
   "define the capital of China",
   "explain the capital of China",
   "China ki rajdhani",
   "China ki capital kya hai",
   "capital of China"
  ],
  "answers": {
   "en": "Beijing",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson72",
  "questions": [
   "What is the capital of Nepal?",
   "the capital of Nepal",
   "the capital of Nepal kya hai",
   "define the capital of Nepal",
   "explain the capital of Nepal",
   "Nepal ki rajdhani",
   "Nepal ki capital kya hai",
   "capital of Nepal"
  ],
  "answers": {
   "en": "Kathmandu",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson73",
  "questions": [
   "What is the capital of Canada?",
   "the capital of Canada",
   "the capital of Canada kya hai",
   "define the capital of Canada",
   "explain the capital of Canada",
   "Canada ki rajdhani",
   "Canada ki capital kya hai",
   "capital of Canada"
  ],
  "answers": {
   "en": "Ottawa",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson74",
  "questions": [
   "What is the capital of Bangladesh?",
   "the capital of Bangladesh",
   "the capital of Bangladesh kya hai",
   "define the capital of Bangladesh",
   "explain the capital of Bangladesh",
   "Bangladesh ki rajdhani",
   "Bangladesh ki capital kya hai",
   "capital of Bangladesh"
  ],
  "answers": {
   "en": "Dhaka",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson75",
  "questions": [
   "What is the capital of Italy?",
   "the capital of Italy",
   "the capital of Italy kya hai",
   "define the capital of Italy",
   "explain the capital of Italy",
   "Italy ki rajdhani",
   "Italy ki capital kya hai",
   "capital of Italy"
  ],
  "answers": {
   "en": "Rome",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson76",
  "questions": [
   "What is the capital of Brazil?",
   "the capital of Brazil",
   "the capital of Brazil kya hai",
   "define the capital of Brazil",
   "explain the capital of Brazil",
   "Brazil ki rajdhani",
   "Brazil ki capital kya hai",
   "capital of Brazil"
  ],
  "answers": {
   "en": "Brasília",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson77",
  "questions": [
   "What is the capital of Germany?",
   "the capital of Germany",
   "the capital of Germany kya hai",
   "define the capital of Germany",
   "explain the capital of Germany",
   "Germany ki rajdhani",
   "Germany ki capital kya hai",
   "capital of Germany"
  ],
  "answers": {
   "en": "Berlin",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson78",
  "questions": [
   "What is the capital of United States?",
   "the capital of United States",
   "the capital of United States kya hai",
   "define the capital of United States",
   "explain the capital of United States",
   "United States ki rajdhani",
   "United States ki capital kya hai",
   "capital of United States"
  ],
  "answers": {
   "en": "Washington, D.C.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson79",
  "questions": [
   "What is the capital of Haryana?",
   "the capital of Haryana",
   "the capital of Haryana kya hai",
   "define the capital of Haryana",
   "explain the capital of Haryana",
   "Haryana ki rajdhani",
   "Haryana ki capital kya hai",
   "capital of Haryana"
  ],
  "answers": {
   "en": "Chandigarh",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson80",
  "questions": [
   "What is the capital of Uttar Pradesh?",
   "the capital of Uttar Pradesh",
   "the capital of Uttar Pradesh kya hai",
   "define the capital of Uttar Pradesh",
   "explain the capital of Uttar Pradesh",
   "Uttar Pradesh ki rajdhani",
   "Uttar Pradesh ki capital kya hai",
   "capital of Uttar Pradesh"
  ],
  "answers": {
   "en": "Lucknow",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson81",
  "questions": [
   "What is the capital of Uttarakhand?",
   "the capital of Uttarakhand",
   "the capital of Uttarakhand kya hai",
   "define the capital of Uttarakhand",
   "explain the capital of Uttarakhand",
   "Uttarakhand ki rajdhani",
   "Uttarakhand ki capital kya hai",
   "capital of Uttarakhand"
  ],
  "answers": {
   "en": "Dehradun",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson82",
  "questions": [
   "What is the capital of Rajasthan?",
   "the capital of Rajasthan",
   "the capital of Rajasthan kya hai",
   "define the capital of Rajasthan",
   "explain the capital of Rajasthan",
   "Rajasthan ki rajdhani",
   "Rajasthan ki capital kya hai",
   "capital of Rajasthan"
  ],
  "answers": {
   "en": "Jaipur",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson83",
  "questions": [
   "What is the capital of Bihar?",
   "the capital of Bihar",
   "the capital of Bihar kya hai",
   "define the capital of Bihar",
   "explain the capital of Bihar",
   "Bihar ki rajdhani",
   "Bihar ki capital kya hai",
   "capital of Bihar"
  ],
  "answers": {
   "en": "Patna",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson84",
  "questions": [
   "What is the capital of Gujarat?",
   "the capital of Gujarat",
   "the capital of Gujarat kya hai",
   "define the capital of Gujarat",
   "explain the capital of Gujarat",
   "Gujarat ki rajdhani",
   "Gujarat ki capital kya hai",
   "capital of Gujarat"
  ],
  "answers": {
   "en": "Gandhinagar",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson85",
  "questions": [
   "What is the capital of Maharashtra?",
   "the capital of Maharashtra",
   "the capital of Maharashtra kya hai",
   "define the capital of Maharashtra",
   "explain the capital of Maharashtra",
   "Maharashtra ki rajdhani",
   "Maharashtra ki capital kya hai",
   "capital of Maharashtra"
  ],
  "answers": {
   "en": "Mumbai",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson86",
  "questions": [
   "What is the capital of Punjab?",
   "the capital of Punjab",
   "the capital of Punjab kya hai",
   "define the capital of Punjab",
   "explain the capital of Punjab",
   "Punjab ki rajdhani",
   "Punjab ki capital kya hai",
   "capital of Punjab"
  ],
  "answers": {
   "en": "Chandigarh",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson87",
  "questions": [
   "What is the capital of West Bengal?",
   "the capital of West Bengal",
   "the capital of West Bengal kya hai",
   "define the capital of West Bengal",
   "explain the capital of West Bengal",
   "West Bengal ki rajdhani",
   "West Bengal ki capital kya hai",
   "capital of West Bengal"
  ],
  "answers": {
   "en": "Kolkata",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson88",
  "questions": [
   "What is the capital of Karnataka?",
   "the capital of Karnataka",
   "the capital of Karnataka kya hai",
   "define the capital of Karnataka",
   "explain the capital of Karnataka",
   "Karnataka ki rajdhani",
   "Karnataka ki capital kya hai",
   "capital of Karnataka"
  ],
  "answers": {
   "en": "Bengaluru",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson89",
  "questions": [
   "What is the capital of Tamil Nadu?",
   "the capital of Tamil Nadu",
   "the capital of Tamil Nadu kya hai",
   "define the capital of Tamil Nadu",
   "explain the capital of Tamil Nadu",
   "Tamil Nadu ki rajdhani",
   "Tamil Nadu ki capital kya hai",
   "capital of Tamil Nadu"
  ],
  "answers": {
   "en": "Chennai",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson90",
  "questions": [
   "What is the capital of Kerala?",
   "the capital of Kerala",
   "the capital of Kerala kya hai",
   "define the capital of Kerala",
   "explain the capital of Kerala",
   "Kerala ki rajdhani",
   "Kerala ki capital kya hai",
   "capital of Kerala"
  ],
  "answers": {
   "en": "Thiruvananthapuram",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson91",
  "questions": [
   "What is atomic number of Hydrogen?",
   "atomic number of Hydrogen",
   "atomic number of Hydrogen kya hai",
   "define atomic number of Hydrogen",
   "explain atomic number of Hydrogen",
   "element 1",
   "symbol of Hydrogen",
   "Hydrogen atomic number",
   "atomic number 1",
   "chemical symbol of Hydrogen"
  ],
  "answers": {
   "en": "Hydrogen (H) has atomic number 1.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson92",
  "questions": [
   "What is atomic number of Helium?",
   "atomic number of Helium",
   "atomic number of Helium kya hai",
   "define atomic number of Helium",
   "explain atomic number of Helium",
   "element 2",
   "symbol of Helium",
   "Helium atomic number",
   "atomic number 2",
   "chemical symbol of Helium"
  ],
  "answers": {
   "en": "Helium (He) has atomic number 2.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson93",
  "questions": [
   "What is atomic number of Lithium?",
   "atomic number of Lithium",
   "atomic number of Lithium kya hai",
   "define atomic number of Lithium",
   "explain atomic number of Lithium",
   "element 3",
   "symbol of Lithium",
   "Lithium atomic number",
   "atomic number 3",
   "chemical symbol of Lithium"
  ],
  "answers": {
   "en": "Lithium (Li) has atomic number 3.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson94",
  "questions": [
   "What is atomic number of Beryllium?",
   "atomic number of Beryllium",
   "atomic number of Beryllium kya hai",
   "define atomic number of Beryllium",
   "explain atomic number of Beryllium",
   "element 4",
   "symbol of Beryllium",
   "Beryllium atomic number",
   "atomic number 4",
   "chemical symbol of Beryllium"
  ],
  "answers": {
   "en": "Beryllium (Be) has atomic number 4.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson95",
  "questions": [
   "What is atomic number of Boron?",
   "atomic number of Boron",
   "atomic number of Boron kya hai",
   "define atomic number of Boron",
   "explain atomic number of Boron",
   "element 5",
   "symbol of Boron",
   "Boron atomic number",
   "atomic number 5",
   "chemical symbol of Boron"
  ],
  "answers": {
   "en": "Boron (B) has atomic number 5.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson96",
  "questions": [
   "What is atomic number of Carbon?",
   "atomic number of Carbon",
   "atomic number of Carbon kya hai",
   "define atomic number of Carbon",
   "explain atomic number of Carbon",
   "element 6",
   "symbol of Carbon",
   "Carbon atomic number",
   "atomic number 6",
   "chemical symbol of Carbon"
  ],
  "answers": {
   "en": "Carbon (C) has atomic number 6.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson97",
  "questions": [
   "What is atomic number of Nitrogen?",
   "atomic number of Nitrogen",
   "atomic number of Nitrogen kya hai",
   "define atomic number of Nitrogen",
   "explain atomic number of Nitrogen",
   "element 7",
   "symbol of Nitrogen",
   "Nitrogen atomic number",
   "atomic number 7",
   "chemical symbol of Nitrogen"
  ],
  "answers": {
   "en": "Nitrogen (N) has atomic number 7.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson98",
  "questions": [
   "What is atomic number of Oxygen?",
   "atomic number of Oxygen",
   "atomic number of Oxygen kya hai",
   "define atomic number of Oxygen",
   "explain atomic number of Oxygen",
   "element 8",
   "symbol of Oxygen",
   "Oxygen atomic number",
   "atomic number 8",
   "chemical symbol of Oxygen"
  ],
  "answers": {
   "en": "Oxygen (O) has atomic number 8.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson99",
  "questions": [
   "What is atomic number of Fluorine?",
   "atomic number of Fluorine",
   "atomic number of Fluorine kya hai",
   "define atomic number of Fluorine",
   "explain atomic number of Fluorine",
   "element 9",
   "symbol of Fluorine",
   "Fluorine atomic number",
   "atomic number 9",
   "chemical symbol of Fluorine"
  ],
  "answers": {
   "en": "Fluorine (F) has atomic number 9.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson100",
  "questions": [
   "What is atomic number of Neon?",
   "atomic number of Neon",
   "atomic number of Neon kya hai",
   "define atomic number of Neon",
   "explain atomic number of Neon",
   "element 10",
   "symbol of Neon",
   "Neon atomic number",
   "atomic number 10",
   "chemical symbol of Neon"
  ],
  "answers": {
   "en": "Neon (Ne) has atomic number 10.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson101",
  "questions": [
   "What is atomic number of Sodium?",
   "atomic number of Sodium",
   "atomic number of Sodium kya hai",
   "define atomic number of Sodium",
   "explain atomic number of Sodium",
   "element 11",
   "symbol of Sodium",
   "Sodium atomic number",
   "atomic number 11",
   "chemical symbol of Sodium"
  ],
  "answers": {
   "en": "Sodium (Na) has atomic number 11.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson102",
  "questions": [
   "What is atomic number of Magnesium?",
   "atomic number of Magnesium",
   "atomic number of Magnesium kya hai",
   "define atomic number of Magnesium",
   "explain atomic number of Magnesium",
   "element 12",
   "symbol of Magnesium",
   "Magnesium atomic number",
   "atomic number 12",
   "chemical symbol of Magnesium"
  ],
  "answers": {
   "en": "Magnesium (Mg) has atomic number 12.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson103",
  "questions": [
   "What is atomic number of Aluminium?",
   "atomic number of Aluminium",
   "atomic number of Aluminium kya hai",
   "define atomic number of Aluminium",
   "explain atomic number of Aluminium",
   "element 13",
   "symbol of Aluminium",
   "Aluminium atomic number",
   "atomic number 13",
   "chemical symbol of Aluminium"
  ],
  "answers": {
   "en": "Aluminium (Al) has atomic number 13.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson104",
  "questions": [
   "What is atomic number of Silicon?",
   "atomic number of Silicon",
   "atomic number of Silicon kya hai",
   "define atomic number of Silicon",
   "explain atomic number of Silicon",
   "element 14",
   "symbol of Silicon",
   "Silicon atomic number",
   "atomic number 14",
   "chemical symbol of Silicon"
  ],
  "answers": {
   "en": "Silicon (Si) has atomic number 14.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson105",
  "questions": [
   "What is atomic number of Phosphorus?",
   "atomic number of Phosphorus",
   "atomic number of Phosphorus kya hai",
   "define atomic number of Phosphorus",
   "explain atomic number of Phosphorus",
   "element 15",
   "symbol of Phosphorus",
   "Phosphorus atomic number",
   "atomic number 15",
   "chemical symbol of Phosphorus"
  ],
  "answers": {
   "en": "Phosphorus (P) has atomic number 15.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson106",
  "questions": [
   "What is atomic number of Sulfur?",
   "atomic number of Sulfur",
   "atomic number of Sulfur kya hai",
   "define atomic number of Sulfur",
   "explain atomic number of Sulfur",
   "element 16",
   "symbol of Sulfur",
   "Sulfur atomic number",
   "atomic number 16",
   "chemical symbol of Sulfur"
  ],
  "answers": {
   "en": "Sulfur (S) has atomic number 16.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson107",
  "questions": [
   "What is atomic number of Chlorine?",
   "atomic number of Chlorine",
   "atomic number of Chlorine kya hai",
   "define atomic number of Chlorine",
   "explain atomic number of Chlorine",
   "element 17",
   "symbol of Chlorine",
   "Chlorine atomic number",
   "atomic number 17",
   "chemical symbol of Chlorine"
  ],
  "answers": {
   "en": "Chlorine (Cl) has atomic number 17.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson108",
  "questions": [
   "What is atomic number of Argon?",
   "atomic number of Argon",
   "atomic number of Argon kya hai",
   "define atomic number of Argon",
   "explain atomic number of Argon",
   "element 18",
   "symbol of Argon",
   "Argon atomic number",
   "atomic number 18",
   "chemical symbol of Argon"
  ],
  "answers": {
   "en": "Argon (Ar) has atomic number 18.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson109",
  "questions": [
   "What is atomic number of Potassium?",
   "atomic number of Potassium",
   "atomic number of Potassium kya hai",
   "define atomic number of Potassium",
   "explain atomic number of Potassium",
   "element 19",
   "symbol of Potassium",
   "Potassium atomic number",
   "atomic number 19",
   "chemical symbol of Potassium"
  ],
  "answers": {
   "en": "Potassium (K) has atomic number 19.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson110",
  "questions": [
   "What is atomic number of Calcium?",
   "atomic number of Calcium",
   "atomic number of Calcium kya hai",
   "define atomic number of Calcium",
   "explain atomic number of Calcium",
   "element 20",
   "symbol of Calcium",
   "Calcium atomic number",
   "atomic number 20",
   "chemical symbol of Calcium"
  ],
  "answers": {
   "en": "Calcium (Ca) has atomic number 20.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson111",
  "questions": [
   "What is atomic number of Scandium?",
   "atomic number of Scandium",
   "atomic number of Scandium kya hai",
   "define atomic number of Scandium",
   "explain atomic number of Scandium",
   "element 21",
   "symbol of Scandium",
   "Scandium atomic number",
   "atomic number 21",
   "chemical symbol of Scandium"
  ],
  "answers": {
   "en": "Scandium (Sc) has atomic number 21.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson112",
  "questions": [
   "What is atomic number of Titanium?",
   "atomic number of Titanium",
   "atomic number of Titanium kya hai",
   "define atomic number of Titanium",
   "explain atomic number of Titanium",
   "element 22",
   "symbol of Titanium",
   "Titanium atomic number",
   "atomic number 22",
   "chemical symbol of Titanium"
  ],
  "answers": {
   "en": "Titanium (Ti) has atomic number 22.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson113",
  "questions": [
   "What is atomic number of Vanadium?",
   "atomic number of Vanadium",
   "atomic number of Vanadium kya hai",
   "define atomic number of Vanadium",
   "explain atomic number of Vanadium",
   "element 23",
   "symbol of Vanadium",
   "Vanadium atomic number",
   "atomic number 23",
   "chemical symbol of Vanadium"
  ],
  "answers": {
   "en": "Vanadium (V) has atomic number 23.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson114",
  "questions": [
   "What is atomic number of Chromium?",
   "atomic number of Chromium",
   "atomic number of Chromium kya hai",
   "define atomic number of Chromium",
   "explain atomic number of Chromium",
   "element 24",
   "symbol of Chromium",
   "Chromium atomic number",
   "atomic number 24",
   "chemical symbol of Chromium"
  ],
  "answers": {
   "en": "Chromium (Cr) has atomic number 24.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson115",
  "questions": [
   "What is atomic number of Manganese?",
   "atomic number of Manganese",
   "atomic number of Manganese kya hai",
   "define atomic number of Manganese",
   "explain atomic number of Manganese",
   "element 25",
   "symbol of Manganese",
   "Manganese atomic number",
   "atomic number 25",
   "chemical symbol of Manganese"
  ],
  "answers": {
   "en": "Manganese (Mn) has atomic number 25.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson116",
  "questions": [
   "What is atomic number of Iron?",
   "atomic number of Iron",
   "atomic number of Iron kya hai",
   "define atomic number of Iron",
   "explain atomic number of Iron",
   "element 26",
   "symbol of Iron",
   "Iron atomic number",
   "atomic number 26",
   "chemical symbol of Iron"
  ],
  "answers": {
   "en": "Iron (Fe) has atomic number 26.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson117",
  "questions": [
   "What is atomic number of Cobalt?",
   "atomic number of Cobalt",
   "atomic number of Cobalt kya hai",
   "define atomic number of Cobalt",
   "explain atomic number of Cobalt",
   "element 27",
   "symbol of Cobalt",
   "Cobalt atomic number",
   "atomic number 27",
   "chemical symbol of Cobalt"
  ],
  "answers": {
   "en": "Cobalt (Co) has atomic number 27.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson118",
  "questions": [
   "What is atomic number of Nickel?",
   "atomic number of Nickel",
   "atomic number of Nickel kya hai",
   "define atomic number of Nickel",
   "explain atomic number of Nickel",
   "element 28",
   "symbol of Nickel",
   "Nickel atomic number",
   "atomic number 28",
   "chemical symbol of Nickel"
  ],
  "answers": {
   "en": "Nickel (Ni) has atomic number 28.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson119",
  "questions": [
   "What is atomic number of Copper?",
   "atomic number of Copper",
   "atomic number of Copper kya hai",
   "define atomic number of Copper",
   "explain atomic number of Copper",
   "element 29",
   "symbol of Copper",
   "Copper atomic number",
   "atomic number 29",
   "chemical symbol of Copper"
  ],
  "answers": {
   "en": "Copper (Cu) has atomic number 29.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson120",
  "questions": [
   "What is atomic number of Zinc?",
   "atomic number of Zinc",
   "atomic number of Zinc kya hai",
   "define atomic number of Zinc",
   "explain atomic number of Zinc",
   "element 30",
   "symbol of Zinc",
   "Zinc atomic number",
   "atomic number 30",
   "chemical symbol of Zinc"
  ],
  "answers": {
   "en": "Zinc (Zn) has atomic number 30.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson121",
  "questions": [
   "What is atomic number of Gallium?",
   "atomic number of Gallium",
   "atomic number of Gallium kya hai",
   "define atomic number of Gallium",
   "explain atomic number of Gallium",
   "element 31",
   "symbol of Gallium",
   "Gallium atomic number",
   "atomic number 31",
   "chemical symbol of Gallium"
  ],
  "answers": {
   "en": "Gallium (Ga) has atomic number 31.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson122",
  "questions": [
   "What is atomic number of Germanium?",
   "atomic number of Germanium",
   "atomic number of Germanium kya hai",
   "define atomic number of Germanium",
   "explain atomic number of Germanium",
   "element 32",
   "symbol of Germanium",
   "Germanium atomic number",
   "atomic number 32",
   "chemical symbol of Germanium"
  ],
  "answers": {
   "en": "Germanium (Ge) has atomic number 32.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson123",
  "questions": [
   "What is atomic number of Arsenic?",
   "atomic number of Arsenic",
   "atomic number of Arsenic kya hai",
   "define atomic number of Arsenic",
   "explain atomic number of Arsenic",
   "element 33",
   "symbol of Arsenic",
   "Arsenic atomic number",
   "atomic number 33",
   "chemical symbol of Arsenic"
  ],
  "answers": {
   "en": "Arsenic (As) has atomic number 33.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson124",
  "questions": [
   "What is atomic number of Selenium?",
   "atomic number of Selenium",
   "atomic number of Selenium kya hai",
   "define atomic number of Selenium",
   "explain atomic number of Selenium",
   "element 34",
   "symbol of Selenium",
   "Selenium atomic number",
   "atomic number 34",
   "chemical symbol of Selenium"
  ],
  "answers": {
   "en": "Selenium (Se) has atomic number 34.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson125",
  "questions": [
   "What is atomic number of Bromine?",
   "atomic number of Bromine",
   "atomic number of Bromine kya hai",
   "define atomic number of Bromine",
   "explain atomic number of Bromine",
   "element 35",
   "symbol of Bromine",
   "Bromine atomic number",
   "atomic number 35",
   "chemical symbol of Bromine"
  ],
  "answers": {
   "en": "Bromine (Br) has atomic number 35.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson126",
  "questions": [
   "What is atomic number of Krypton?",
   "atomic number of Krypton",
   "atomic number of Krypton kya hai",
   "define atomic number of Krypton",
   "explain atomic number of Krypton",
   "element 36",
   "symbol of Krypton",
   "Krypton atomic number",
   "atomic number 36",
   "chemical symbol of Krypton"
  ],
  "answers": {
   "en": "Krypton (Kr) has atomic number 36.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson127",
  "questions": [
   "What is atomic number of Rubidium?",
   "atomic number of Rubidium",
   "atomic number of Rubidium kya hai",
   "define atomic number of Rubidium",
   "explain atomic number of Rubidium",
   "element 37",
   "symbol of Rubidium",
   "Rubidium atomic number",
   "atomic number 37",
   "chemical symbol of Rubidium"
  ],
  "answers": {
   "en": "Rubidium (Rb) has atomic number 37.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson128",
  "questions": [
   "What is atomic number of Strontium?",
   "atomic number of Strontium",
   "atomic number of Strontium kya hai",
   "define atomic number of Strontium",
   "explain atomic number of Strontium",
   "element 38",
   "symbol of Strontium",
   "Strontium atomic number",
   "atomic number 38",
   "chemical symbol of Strontium"
  ],
  "answers": {
   "en": "Strontium (Sr) has atomic number 38.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson129",
  "questions": [
   "What is atomic number of Yttrium?",
   "atomic number of Yttrium",
   "atomic number of Yttrium kya hai",
   "define atomic number of Yttrium",
   "explain atomic number of Yttrium",
   "element 39",
   "symbol of Yttrium",
   "Yttrium atomic number",
   "atomic number 39",
   "chemical symbol of Yttrium"
  ],
  "answers": {
   "en": "Yttrium (Y) has atomic number 39.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson130",
  "questions": [
   "What is atomic number of Zirconium?",
   "atomic number of Zirconium",
   "atomic number of Zirconium kya hai",
   "define atomic number of Zirconium",
   "explain atomic number of Zirconium",
   "element 40",
   "symbol of Zirconium",
   "Zirconium atomic number",
   "atomic number 40",
   "chemical symbol of Zirconium"
  ],
  "answers": {
   "en": "Zirconium (Zr) has atomic number 40.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson131",
  "questions": [
   "What is atomic number of Niobium?",
   "atomic number of Niobium",
   "atomic number of Niobium kya hai",
   "define atomic number of Niobium",
   "explain atomic number of Niobium",
   "element 41",
   "symbol of Niobium",
   "Niobium atomic number",
   "atomic number 41",
   "chemical symbol of Niobium"
  ],
  "answers": {
   "en": "Niobium (Nb) has atomic number 41.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson132",
  "questions": [
   "What is atomic number of Molybdenum?",
   "atomic number of Molybdenum",
   "atomic number of Molybdenum kya hai",
   "define atomic number of Molybdenum",
   "explain atomic number of Molybdenum",
   "element 42",
   "symbol of Molybdenum",
   "Molybdenum atomic number",
   "atomic number 42",
   "chemical symbol of Molybdenum"
  ],
  "answers": {
   "en": "Molybdenum (Mo) has atomic number 42.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson133",
  "questions": [
   "What is atomic number of Technetium?",
   "atomic number of Technetium",
   "atomic number of Technetium kya hai",
   "define atomic number of Technetium",
   "explain atomic number of Technetium",
   "element 43",
   "symbol of Technetium",
   "Technetium atomic number",
   "atomic number 43",
   "chemical symbol of Technetium"
  ],
  "answers": {
   "en": "Technetium (Tc) has atomic number 43.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson134",
  "questions": [
   "What is atomic number of Ruthenium?",
   "atomic number of Ruthenium",
   "atomic number of Ruthenium kya hai",
   "define atomic number of Ruthenium",
   "explain atomic number of Ruthenium",
   "element 44",
   "symbol of Ruthenium",
   "Ruthenium atomic number",
   "atomic number 44",
   "chemical symbol of Ruthenium"
  ],
  "answers": {
   "en": "Ruthenium (Ru) has atomic number 44.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson135",
  "questions": [
   "What is atomic number of Rhodium?",
   "atomic number of Rhodium",
   "atomic number of Rhodium kya hai",
   "define atomic number of Rhodium",
   "explain atomic number of Rhodium",
   "element 45",
   "symbol of Rhodium",
   "Rhodium atomic number",
   "atomic number 45",
   "chemical symbol of Rhodium"
  ],
  "answers": {
   "en": "Rhodium (Rh) has atomic number 45.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson136",
  "questions": [
   "What is atomic number of Palladium?",
   "atomic number of Palladium",
   "atomic number of Palladium kya hai",
   "define atomic number of Palladium",
   "explain atomic number of Palladium",
   "element 46",
   "symbol of Palladium",
   "Palladium atomic number",
   "atomic number 46",
   "chemical symbol of Palladium"
  ],
  "answers": {
   "en": "Palladium (Pd) has atomic number 46.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson137",
  "questions": [
   "What is atomic number of Silver?",
   "atomic number of Silver",
   "atomic number of Silver kya hai",
   "define atomic number of Silver",
   "explain atomic number of Silver",
   "element 47",
   "symbol of Silver",
   "Silver atomic number",
   "atomic number 47",
   "chemical symbol of Silver"
  ],
  "answers": {
   "en": "Silver (Ag) has atomic number 47.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson138",
  "questions": [
   "What is atomic number of Cadmium?",
   "atomic number of Cadmium",
   "atomic number of Cadmium kya hai",
   "define atomic number of Cadmium",
   "explain atomic number of Cadmium",
   "element 48",
   "symbol of Cadmium",
   "Cadmium atomic number",
   "atomic number 48",
   "chemical symbol of Cadmium"
  ],
  "answers": {
   "en": "Cadmium (Cd) has atomic number 48.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson139",
  "questions": [
   "What is atomic number of Indium?",
   "atomic number of Indium",
   "atomic number of Indium kya hai",
   "define atomic number of Indium",
   "explain atomic number of Indium",
   "element 49",
   "symbol of Indium",
   "Indium atomic number",
   "atomic number 49",
   "chemical symbol of Indium"
  ],
  "answers": {
   "en": "Indium (In) has atomic number 49.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson140",
  "questions": [
   "What is atomic number of Tin?",
   "atomic number of Tin",
   "atomic number of Tin kya hai",
   "define atomic number of Tin",
   "explain atomic number of Tin",
   "element 50",
   "symbol of Tin",
   "Tin atomic number",
   "atomic number 50",
   "chemical symbol of Tin"
  ],
  "answers": {
   "en": "Tin (Sn) has atomic number 50.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson141",
  "questions": [
   "What is atomic number of Antimony?",
   "atomic number of Antimony",
   "atomic number of Antimony kya hai",
   "define atomic number of Antimony",
   "explain atomic number of Antimony",
   "element 51",
   "symbol of Antimony",
   "Antimony atomic number",
   "atomic number 51",
   "chemical symbol of Antimony"
  ],
  "answers": {
   "en": "Antimony (Sb) has atomic number 51.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson142",
  "questions": [
   "What is atomic number of Tellurium?",
   "atomic number of Tellurium",
   "atomic number of Tellurium kya hai",
   "define atomic number of Tellurium",
   "explain atomic number of Tellurium",
   "element 52",
   "symbol of Tellurium",
   "Tellurium atomic number",
   "atomic number 52",
   "chemical symbol of Tellurium"
  ],
  "answers": {
   "en": "Tellurium (Te) has atomic number 52.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson143",
  "questions": [
   "What is atomic number of Iodine?",
   "atomic number of Iodine",
   "atomic number of Iodine kya hai",
   "define atomic number of Iodine",
   "explain atomic number of Iodine",
   "element 53",
   "symbol of Iodine",
   "Iodine atomic number",
   "atomic number 53",
   "chemical symbol of Iodine"
  ],
  "answers": {
   "en": "Iodine (I) has atomic number 53.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson144",
  "questions": [
   "What is atomic number of Xenon?",
   "atomic number of Xenon",
   "atomic number of Xenon kya hai",
   "define atomic number of Xenon",
   "explain atomic number of Xenon",
   "element 54",
   "symbol of Xenon",
   "Xenon atomic number",
   "atomic number 54",
   "chemical symbol of Xenon"
  ],
  "answers": {
   "en": "Xenon (Xe) has atomic number 54.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson145",
  "questions": [
   "What is atomic number of Caesium?",
   "atomic number of Caesium",
   "atomic number of Caesium kya hai",
   "define atomic number of Caesium",
   "explain atomic number of Caesium",
   "element 55",
   "symbol of Caesium",
   "Caesium atomic number",
   "atomic number 55",
   "chemical symbol of Caesium"
  ],
  "answers": {
   "en": "Caesium (Cs) has atomic number 55.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson146",
  "questions": [
   "What is atomic number of Barium?",
   "atomic number of Barium",
   "atomic number of Barium kya hai",
   "define atomic number of Barium",
   "explain atomic number of Barium",
   "element 56",
   "symbol of Barium",
   "Barium atomic number",
   "atomic number 56",
   "chemical symbol of Barium"
  ],
  "answers": {
   "en": "Barium (Ba) has atomic number 56.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson147",
  "questions": [
   "What is atomic number of Lanthanum?",
   "atomic number of Lanthanum",
   "atomic number of Lanthanum kya hai",
   "define atomic number of Lanthanum",
   "explain atomic number of Lanthanum",
   "element 57",
   "symbol of Lanthanum",
   "Lanthanum atomic number",
   "atomic number 57",
   "chemical symbol of Lanthanum"
  ],
  "answers": {
   "en": "Lanthanum (La) has atomic number 57.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson148",
  "questions": [
   "What is atomic number of Cerium?",
   "atomic number of Cerium",
   "atomic number of Cerium kya hai",
   "define atomic number of Cerium",
   "explain atomic number of Cerium",
   "element 58",
   "symbol of Cerium",
   "Cerium atomic number",
   "atomic number 58",
   "chemical symbol of Cerium"
  ],
  "answers": {
   "en": "Cerium (Ce) has atomic number 58.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson149",
  "questions": [
   "What is atomic number of Praseodymium?",
   "atomic number of Praseodymium",
   "atomic number of Praseodymium kya hai",
   "define atomic number of Praseodymium",
   "explain atomic number of Praseodymium",
   "element 59",
   "symbol of Praseodymium",
   "Praseodymium atomic number",
   "atomic number 59",
   "chemical symbol of Praseodymium"
  ],
  "answers": {
   "en": "Praseodymium (Pr) has atomic number 59.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson150",
  "questions": [
   "What is atomic number of Neodymium?",
   "atomic number of Neodymium",
   "atomic number of Neodymium kya hai",
   "define atomic number of Neodymium",
   "explain atomic number of Neodymium",
   "element 60",
   "symbol of Neodymium",
   "Neodymium atomic number",
   "atomic number 60",
   "chemical symbol of Neodymium"
  ],
  "answers": {
   "en": "Neodymium (Nd) has atomic number 60.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson151",
  "questions": [
   "What is atomic number of Promethium?",
   "atomic number of Promethium",
   "atomic number of Promethium kya hai",
   "define atomic number of Promethium",
   "explain atomic number of Promethium",
   "element 61",
   "symbol of Promethium",
   "Promethium atomic number",
   "atomic number 61",
   "chemical symbol of Promethium"
  ],
  "answers": {
   "en": "Promethium (Pm) has atomic number 61.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson152",
  "questions": [
   "What is atomic number of Samarium?",
   "atomic number of Samarium",
   "atomic number of Samarium kya hai",
   "define atomic number of Samarium",
   "explain atomic number of Samarium",
   "element 62",
   "symbol of Samarium",
   "Samarium atomic number",
   "atomic number 62",
   "chemical symbol of Samarium"
  ],
  "answers": {
   "en": "Samarium (Sm) has atomic number 62.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson153",
  "questions": [
   "What is atomic number of Europium?",
   "atomic number of Europium",
   "atomic number of Europium kya hai",
   "define atomic number of Europium",
   "explain atomic number of Europium",
   "element 63",
   "symbol of Europium",
   "Europium atomic number",
   "atomic number 63",
   "chemical symbol of Europium"
  ],
  "answers": {
   "en": "Europium (Eu) has atomic number 63.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson154",
  "questions": [
   "What is atomic number of Gadolinium?",
   "atomic number of Gadolinium",
   "atomic number of Gadolinium kya hai",
   "define atomic number of Gadolinium",
   "explain atomic number of Gadolinium",
   "element 64",
   "symbol of Gadolinium",
   "Gadolinium atomic number",
   "atomic number 64",
   "chemical symbol of Gadolinium"
  ],
  "answers": {
   "en": "Gadolinium (Gd) has atomic number 64.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson155",
  "questions": [
   "What is atomic number of Terbium?",
   "atomic number of Terbium",
   "atomic number of Terbium kya hai",
   "define atomic number of Terbium",
   "explain atomic number of Terbium",
   "element 65",
   "symbol of Terbium",
   "Terbium atomic number",
   "atomic number 65",
   "chemical symbol of Terbium"
  ],
  "answers": {
   "en": "Terbium (Tb) has atomic number 65.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson156",
  "questions": [
   "What is atomic number of Dysprosium?",
   "atomic number of Dysprosium",
   "atomic number of Dysprosium kya hai",
   "define atomic number of Dysprosium",
   "explain atomic number of Dysprosium",
   "element 66",
   "symbol of Dysprosium",
   "Dysprosium atomic number",
   "atomic number 66",
   "chemical symbol of Dysprosium"
  ],
  "answers": {
   "en": "Dysprosium (Dy) has atomic number 66.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson157",
  "questions": [
   "What is atomic number of Holmium?",
   "atomic number of Holmium",
   "atomic number of Holmium kya hai",
   "define atomic number of Holmium",
   "explain atomic number of Holmium",
   "element 67",
   "symbol of Holmium",
   "Holmium atomic number",
   "atomic number 67",
   "chemical symbol of Holmium"
  ],
  "answers": {
   "en": "Holmium (Ho) has atomic number 67.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson158",
  "questions": [
   "What is atomic number of Erbium?",
   "atomic number of Erbium",
   "atomic number of Erbium kya hai",
   "define atomic number of Erbium",
   "explain atomic number of Erbium",
   "element 68",
   "symbol of Erbium",
   "Erbium atomic number",
   "atomic number 68",
   "chemical symbol of Erbium"
  ],
  "answers": {
   "en": "Erbium (Er) has atomic number 68.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson159",
  "questions": [
   "What is atomic number of Thulium?",
   "atomic number of Thulium",
   "atomic number of Thulium kya hai",
   "define atomic number of Thulium",
   "explain atomic number of Thulium",
   "element 69",
   "symbol of Thulium",
   "Thulium atomic number",
   "atomic number 69",
   "chemical symbol of Thulium"
  ],
  "answers": {
   "en": "Thulium (Tm) has atomic number 69.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson160",
  "questions": [
   "What is atomic number of Ytterbium?",
   "atomic number of Ytterbium",
   "atomic number of Ytterbium kya hai",
   "define atomic number of Ytterbium",
   "explain atomic number of Ytterbium",
   "element 70",
   "symbol of Ytterbium",
   "Ytterbium atomic number",
   "atomic number 70",
   "chemical symbol of Ytterbium"
  ],
  "answers": {
   "en": "Ytterbium (Yb) has atomic number 70.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson161",
  "questions": [
   "What is atomic number of Lutetium?",
   "atomic number of Lutetium",
   "atomic number of Lutetium kya hai",
   "define atomic number of Lutetium",
   "explain atomic number of Lutetium",
   "element 71",
   "symbol of Lutetium",
   "Lutetium atomic number",
   "atomic number 71",
   "chemical symbol of Lutetium"
  ],
  "answers": {
   "en": "Lutetium (Lu) has atomic number 71.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson162",
  "questions": [
   "What is atomic number of Hafnium?",
   "atomic number of Hafnium",
   "atomic number of Hafnium kya hai",
   "define atomic number of Hafnium",
   "explain atomic number of Hafnium",
   "element 72",
   "symbol of Hafnium",
   "Hafnium atomic number",
   "atomic number 72",
   "chemical symbol of Hafnium"
  ],
  "answers": {
   "en": "Hafnium (Hf) has atomic number 72.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson163",
  "questions": [
   "What is atomic number of Tantalum?",
   "atomic number of Tantalum",
   "atomic number of Tantalum kya hai",
   "define atomic number of Tantalum",
   "explain atomic number of Tantalum",
   "element 73",
   "symbol of Tantalum",
   "Tantalum atomic number",
   "atomic number 73",
   "chemical symbol of Tantalum"
  ],
  "answers": {
   "en": "Tantalum (Ta) has atomic number 73.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson164",
  "questions": [
   "What is atomic number of Tungsten?",
   "atomic number of Tungsten",
   "atomic number of Tungsten kya hai",
   "define atomic number of Tungsten",
   "explain atomic number of Tungsten",
   "element 74",
   "symbol of Tungsten",
   "Tungsten atomic number",
   "atomic number 74",
   "chemical symbol of Tungsten"
  ],
  "answers": {
   "en": "Tungsten (W) has atomic number 74.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson165",
  "questions": [
   "What is atomic number of Rhenium?",
   "atomic number of Rhenium",
   "atomic number of Rhenium kya hai",
   "define atomic number of Rhenium",
   "explain atomic number of Rhenium",
   "element 75",
   "symbol of Rhenium",
   "Rhenium atomic number",
   "atomic number 75",
   "chemical symbol of Rhenium"
  ],
  "answers": {
   "en": "Rhenium (Re) has atomic number 75.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson166",
  "questions": [
   "What is atomic number of Osmium?",
   "atomic number of Osmium",
   "atomic number of Osmium kya hai",
   "define atomic number of Osmium",
   "explain atomic number of Osmium",
   "element 76",
   "symbol of Osmium",
   "Osmium atomic number",
   "atomic number 76",
   "chemical symbol of Osmium"
  ],
  "answers": {
   "en": "Osmium (Os) has atomic number 76.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson167",
  "questions": [
   "What is atomic number of Iridium?",
   "atomic number of Iridium",
   "atomic number of Iridium kya hai",
   "define atomic number of Iridium",
   "explain atomic number of Iridium",
   "element 77",
   "symbol of Iridium",
   "Iridium atomic number",
   "atomic number 77",
   "chemical symbol of Iridium"
  ],
  "answers": {
   "en": "Iridium (Ir) has atomic number 77.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson168",
  "questions": [
   "What is atomic number of Platinum?",
   "atomic number of Platinum",
   "atomic number of Platinum kya hai",
   "define atomic number of Platinum",
   "explain atomic number of Platinum",
   "element 78",
   "symbol of Platinum",
   "Platinum atomic number",
   "atomic number 78",
   "chemical symbol of Platinum"
  ],
  "answers": {
   "en": "Platinum (Pt) has atomic number 78.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson169",
  "questions": [
   "What is atomic number of Gold?",
   "atomic number of Gold",
   "atomic number of Gold kya hai",
   "define atomic number of Gold",
   "explain atomic number of Gold",
   "element 79",
   "symbol of Gold",
   "Gold atomic number",
   "atomic number 79",
   "chemical symbol of Gold"
  ],
  "answers": {
   "en": "Gold (Au) has atomic number 79.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson170",
  "questions": [
   "What is atomic number of Mercury?",
   "atomic number of Mercury",
   "atomic number of Mercury kya hai",
   "define atomic number of Mercury",
   "explain atomic number of Mercury",
   "element 80",
   "symbol of Mercury",
   "Mercury atomic number",
   "atomic number 80",
   "chemical symbol of Mercury"
  ],
  "answers": {
   "en": "Mercury (Hg) has atomic number 80.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson171",
  "questions": [
   "What is atomic number of Thallium?",
   "atomic number of Thallium",
   "atomic number of Thallium kya hai",
   "define atomic number of Thallium",
   "explain atomic number of Thallium",
   "element 81",
   "symbol of Thallium",
   "Thallium atomic number",
   "atomic number 81",
   "chemical symbol of Thallium"
  ],
  "answers": {
   "en": "Thallium (Tl) has atomic number 81.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson172",
  "questions": [
   "What is atomic number of Lead?",
   "atomic number of Lead",
   "atomic number of Lead kya hai",
   "define atomic number of Lead",
   "explain atomic number of Lead",
   "element 82",
   "symbol of Lead",
   "Lead atomic number",
   "atomic number 82",
   "chemical symbol of Lead"
  ],
  "answers": {
   "en": "Lead (Pb) has atomic number 82.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson173",
  "questions": [
   "What is atomic number of Bismuth?",
   "atomic number of Bismuth",
   "atomic number of Bismuth kya hai",
   "define atomic number of Bismuth",
   "explain atomic number of Bismuth",
   "element 83",
   "symbol of Bismuth",
   "Bismuth atomic number",
   "atomic number 83",
   "chemical symbol of Bismuth"
  ],
  "answers": {
   "en": "Bismuth (Bi) has atomic number 83.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson174",
  "questions": [
   "What is atomic number of Polonium?",
   "atomic number of Polonium",
   "atomic number of Polonium kya hai",
   "define atomic number of Polonium",
   "explain atomic number of Polonium",
   "element 84",
   "symbol of Polonium",
   "Polonium atomic number",
   "atomic number 84",
   "chemical symbol of Polonium"
  ],
  "answers": {
   "en": "Polonium (Po) has atomic number 84.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson175",
  "questions": [
   "What is atomic number of Astatine?",
   "atomic number of Astatine",
   "atomic number of Astatine kya hai",
   "define atomic number of Astatine",
   "explain atomic number of Astatine",
   "element 85",
   "symbol of Astatine",
   "Astatine atomic number",
   "atomic number 85",
   "chemical symbol of Astatine"
  ],
  "answers": {
   "en": "Astatine (At) has atomic number 85.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson176",
  "questions": [
   "What is atomic number of Radon?",
   "atomic number of Radon",
   "atomic number of Radon kya hai",
   "define atomic number of Radon",
   "explain atomic number of Radon",
   "element 86",
   "symbol of Radon",
   "Radon atomic number",
   "atomic number 86",
   "chemical symbol of Radon"
  ],
  "answers": {
   "en": "Radon (Rn) has atomic number 86.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson177",
  "questions": [
   "What is atomic number of Francium?",
   "atomic number of Francium",
   "atomic number of Francium kya hai",
   "define atomic number of Francium",
   "explain atomic number of Francium",
   "element 87",
   "symbol of Francium",
   "Francium atomic number",
   "atomic number 87",
   "chemical symbol of Francium"
  ],
  "answers": {
   "en": "Francium (Fr) has atomic number 87.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson178",
  "questions": [
   "What is atomic number of Radium?",
   "atomic number of Radium",
   "atomic number of Radium kya hai",
   "define atomic number of Radium",
   "explain atomic number of Radium",
   "element 88",
   "symbol of Radium",
   "Radium atomic number",
   "atomic number 88",
   "chemical symbol of Radium"
  ],
  "answers": {
   "en": "Radium (Ra) has atomic number 88.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson179",
  "questions": [
   "What is atomic number of Actinium?",
   "atomic number of Actinium",
   "atomic number of Actinium kya hai",
   "define atomic number of Actinium",
   "explain atomic number of Actinium",
   "element 89",
   "symbol of Actinium",
   "Actinium atomic number",
   "atomic number 89",
   "chemical symbol of Actinium"
  ],
  "answers": {
   "en": "Actinium (Ac) has atomic number 89.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson180",
  "questions": [
   "What is atomic number of Thorium?",
   "atomic number of Thorium",
   "atomic number of Thorium kya hai",
   "define atomic number of Thorium",
   "explain atomic number of Thorium",
   "element 90",
   "symbol of Thorium",
   "Thorium atomic number",
   "atomic number 90",
   "chemical symbol of Thorium"
  ],
  "answers": {
   "en": "Thorium (Th) has atomic number 90.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson181",
  "questions": [
   "What is atomic number of Protactinium?",
   "atomic number of Protactinium",
   "atomic number of Protactinium kya hai",
   "define atomic number of Protactinium",
   "explain atomic number of Protactinium",
   "element 91",
   "symbol of Protactinium",
   "Protactinium atomic number",
   "atomic number 91",
   "chemical symbol of Protactinium"
  ],
  "answers": {
   "en": "Protactinium (Pa) has atomic number 91.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson182",
  "questions": [
   "What is atomic number of Uranium?",
   "atomic number of Uranium",
   "atomic number of Uranium kya hai",
   "define atomic number of Uranium",
   "explain atomic number of Uranium",
   "element 92",
   "symbol of Uranium",
   "Uranium atomic number",
   "atomic number 92",
   "chemical symbol of Uranium"
  ],
  "answers": {
   "en": "Uranium (U) has atomic number 92.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson183",
  "questions": [
   "What is atomic number of Neptunium?",
   "atomic number of Neptunium",
   "atomic number of Neptunium kya hai",
   "define atomic number of Neptunium",
   "explain atomic number of Neptunium",
   "element 93",
   "symbol of Neptunium",
   "Neptunium atomic number",
   "atomic number 93",
   "chemical symbol of Neptunium"
  ],
  "answers": {
   "en": "Neptunium (Np) has atomic number 93.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson184",
  "questions": [
   "What is atomic number of Plutonium?",
   "atomic number of Plutonium",
   "atomic number of Plutonium kya hai",
   "define atomic number of Plutonium",
   "explain atomic number of Plutonium",
   "element 94",
   "symbol of Plutonium",
   "Plutonium atomic number",
   "atomic number 94",
   "chemical symbol of Plutonium"
  ],
  "answers": {
   "en": "Plutonium (Pu) has atomic number 94.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson185",
  "questions": [
   "What is atomic number of Americium?",
   "atomic number of Americium",
   "atomic number of Americium kya hai",
   "define atomic number of Americium",
   "explain atomic number of Americium",
   "element 95",
   "symbol of Americium",
   "Americium atomic number",
   "atomic number 95",
   "chemical symbol of Americium"
  ],
  "answers": {
   "en": "Americium (Am) has atomic number 95.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson186",
  "questions": [
   "What is atomic number of Curium?",
   "atomic number of Curium",
   "atomic number of Curium kya hai",
   "define atomic number of Curium",
   "explain atomic number of Curium",
   "element 96",
   "symbol of Curium",
   "Curium atomic number",
   "atomic number 96",
   "chemical symbol of Curium"
  ],
  "answers": {
   "en": "Curium (Cm) has atomic number 96.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson187",
  "questions": [
   "What is atomic number of Berkelium?",
   "atomic number of Berkelium",
   "atomic number of Berkelium kya hai",
   "define atomic number of Berkelium",
   "explain atomic number of Berkelium",
   "element 97",
   "symbol of Berkelium",
   "Berkelium atomic number",
   "atomic number 97",
   "chemical symbol of Berkelium"
  ],
  "answers": {
   "en": "Berkelium (Bk) has atomic number 97.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson188",
  "questions": [
   "What is atomic number of Californium?",
   "atomic number of Californium",
   "atomic number of Californium kya hai",
   "define atomic number of Californium",
   "explain atomic number of Californium",
   "element 98",
   "symbol of Californium",
   "Californium atomic number",
   "atomic number 98",
   "chemical symbol of Californium"
  ],
  "answers": {
   "en": "Californium (Cf) has atomic number 98.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson189",
  "questions": [
   "What is atomic number of Einsteinium?",
   "atomic number of Einsteinium",
   "atomic number of Einsteinium kya hai",
   "define atomic number of Einsteinium",
   "explain atomic number of Einsteinium",
   "element 99",
   "symbol of Einsteinium",
   "Einsteinium atomic number",
   "atomic number 99",
   "chemical symbol of Einsteinium"
  ],
  "answers": {
   "en": "Einsteinium (Es) has atomic number 99.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson190",
  "questions": [
   "What is atomic number of Fermium?",
   "atomic number of Fermium",
   "atomic number of Fermium kya hai",
   "define atomic number of Fermium",
   "explain atomic number of Fermium",
   "element 100",
   "symbol of Fermium",
   "Fermium atomic number",
   "atomic number 100",
   "chemical symbol of Fermium"
  ],
  "answers": {
   "en": "Fermium (Fm) has atomic number 100.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson191",
  "questions": [
   "What is atomic number of Mendelevium?",
   "atomic number of Mendelevium",
   "atomic number of Mendelevium kya hai",
   "define atomic number of Mendelevium",
   "explain atomic number of Mendelevium",
   "element 101",
   "symbol of Mendelevium",
   "Mendelevium atomic number",
   "atomic number 101",
   "chemical symbol of Mendelevium"
  ],
  "answers": {
   "en": "Mendelevium (Md) has atomic number 101.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson192",
  "questions": [
   "What is atomic number of Nobelium?",
   "atomic number of Nobelium",
   "atomic number of Nobelium kya hai",
   "define atomic number of Nobelium",
   "explain atomic number of Nobelium",
   "element 102",
   "symbol of Nobelium",
   "Nobelium atomic number",
   "atomic number 102",
   "chemical symbol of Nobelium"
  ],
  "answers": {
   "en": "Nobelium (No) has atomic number 102.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson193",
  "questions": [
   "What is atomic number of Lawrencium?",
   "atomic number of Lawrencium",
   "atomic number of Lawrencium kya hai",
   "define atomic number of Lawrencium",
   "explain atomic number of Lawrencium",
   "element 103",
   "symbol of Lawrencium",
   "Lawrencium atomic number",
   "atomic number 103",
   "chemical symbol of Lawrencium"
  ],
  "answers": {
   "en": "Lawrencium (Lr) has atomic number 103.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson194",
  "questions": [
   "What is atomic number of Rutherford?",
   "atomic number of Rutherford",
   "atomic number of Rutherford kya hai",
   "define atomic number of Rutherford",
   "explain atomic number of Rutherford",
   "element 104",
   "symbol of Rutherford",
   "Rutherford atomic number",
   "atomic number 104",
   "chemical symbol of Rutherford"
  ],
  "answers": {
   "en": "Rutherford (Rf) has atomic number 104.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson195",
  "questions": [
   "What is atomic number of Dubnium?",
   "atomic number of Dubnium",
   "atomic number of Dubnium kya hai",
   "define atomic number of Dubnium",
   "explain atomic number of Dubnium",
   "element 105",
   "symbol of Dubnium",
   "Dubnium atomic number",
   "atomic number 105",
   "chemical symbol of Dubnium"
  ],
  "answers": {
   "en": "Dubnium (Db) has atomic number 105.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson196",
  "questions": [
   "What is atomic number of Seaborgium?",
   "atomic number of Seaborgium",
   "atomic number of Seaborgium kya hai",
   "define atomic number of Seaborgium",
   "explain atomic number of Seaborgium",
   "element 106",
   "symbol of Seaborgium",
   "Seaborgium atomic number",
   "atomic number 106",
   "chemical symbol of Seaborgium"
  ],
  "answers": {
   "en": "Seaborgium (Sg) has atomic number 106.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson197",
  "questions": [
   "What is atomic number of Bohrium?",
   "atomic number of Bohrium",
   "atomic number of Bohrium kya hai",
   "define atomic number of Bohrium",
   "explain atomic number of Bohrium",
   "element 107",
   "symbol of Bohrium",
   "Bohrium atomic number",
   "atomic number 107",
   "chemical symbol of Bohrium"
  ],
  "answers": {
   "en": "Bohrium (Bh) has atomic number 107.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson198",
  "questions": [
   "What is atomic number of Hassium?",
   "atomic number of Hassium",
   "atomic number of Hassium kya hai",
   "define atomic number of Hassium",
   "explain atomic number of Hassium",
   "element 108",
   "symbol of Hassium",
   "Hassium atomic number",
   "atomic number 108",
   "chemical symbol of Hassium"
  ],
  "answers": {
   "en": "Hassium (Hs) has atomic number 108.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson199",
  "questions": [
   "What is atomic number of Meitnerium?",
   "atomic number of Meitnerium",
   "atomic number of Meitnerium kya hai",
   "define atomic number of Meitnerium",
   "explain atomic number of Meitnerium",
   "element 109",
   "symbol of Meitnerium",
   "Meitnerium atomic number",
   "atomic number 109",
   "chemical symbol of Meitnerium"
  ],
  "answers": {
   "en": "Meitnerium (Mt) has atomic number 109.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson200",
  "questions": [
   "What is atomic number of Darmstadtium?",
   "atomic number of Darmstadtium",
   "atomic number of Darmstadtium kya hai",
   "define atomic number of Darmstadtium",
   "explain atomic number of Darmstadtium",
   "element 110",
   "symbol of Darmstadtium",
   "Darmstadtium atomic number",
   "atomic number 110",
   "chemical symbol of Darmstadtium"
  ],
  "answers": {
   "en": "Darmstadtium (Ds) has atomic number 110.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson201",
  "questions": [
   "What is atomic number of Roentgenium?",
   "atomic number of Roentgenium",
   "atomic number of Roentgenium kya hai",
   "define atomic number of Roentgenium",
   "explain atomic number of Roentgenium",
   "element 111",
   "symbol of Roentgenium",
   "Roentgenium atomic number",
   "atomic number 111",
   "chemical symbol of Roentgenium"
  ],
  "answers": {
   "en": "Roentgenium (Rg) has atomic number 111.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson202",
  "questions": [
   "What is atomic number of Copernicium?",
   "atomic number of Copernicium",
   "atomic number of Copernicium kya hai",
   "define atomic number of Copernicium",
   "explain atomic number of Copernicium",
   "element 112",
   "symbol of Copernicium",
   "Copernicium atomic number",
   "atomic number 112",
   "chemical symbol of Copernicium"
  ],
  "answers": {
   "en": "Copernicium (Cn) has atomic number 112.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson203",
  "questions": [
   "What is atomic number of Nihonium?",
   "atomic number of Nihonium",
   "atomic number of Nihonium kya hai",
   "define atomic number of Nihonium",
   "explain atomic number of Nihonium",
   "element 113",
   "symbol of Nihonium",
   "Nihonium atomic number",
   "atomic number 113",
   "chemical symbol of Nihonium"
  ],
  "answers": {
   "en": "Nihonium (Nh) has atomic number 113.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson204",
  "questions": [
   "What is atomic number of Flerovium?",
   "atomic number of Flerovium",
   "atomic number of Flerovium kya hai",
   "define atomic number of Flerovium",
   "explain atomic number of Flerovium",
   "element 114",
   "symbol of Flerovium",
   "Flerovium atomic number",
   "atomic number 114",
   "chemical symbol of Flerovium"
  ],
  "answers": {
   "en": "Flerovium (Fl) has atomic number 114.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson205",
  "questions": [
   "What is atomic number of Moscovium?",
   "atomic number of Moscovium",
   "atomic number of Moscovium kya hai",
   "define atomic number of Moscovium",
   "explain atomic number of Moscovium",
   "element 115",
   "symbol of Moscovium",
   "Moscovium atomic number",
   "atomic number 115",
   "chemical symbol of Moscovium"
  ],
  "answers": {
   "en": "Moscovium (Mc) has atomic number 115.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson206",
  "questions": [
   "What is atomic number of Livermorium?",
   "atomic number of Livermorium",
   "atomic number of Livermorium kya hai",
   "define atomic number of Livermorium",
   "explain atomic number of Livermorium",
   "element 116",
   "symbol of Livermorium",
   "Livermorium atomic number",
   "atomic number 116",
   "chemical symbol of Livermorium"
  ],
  "answers": {
   "en": "Livermorium (Lv) has atomic number 116.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson207",
  "questions": [
   "What is atomic number of Tennessine?",
   "atomic number of Tennessine",
   "atomic number of Tennessine kya hai",
   "define atomic number of Tennessine",
   "explain atomic number of Tennessine",
   "element 117",
   "symbol of Tennessine",
   "Tennessine atomic number",
   "atomic number 117",
   "chemical symbol of Tennessine"
  ],
  "answers": {
   "en": "Tennessine (Ts) has atomic number 117.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson208",
  "questions": [
   "What is atomic number of Oganesson?",
   "atomic number of Oganesson",
   "atomic number of Oganesson kya hai",
   "define atomic number of Oganesson",
   "explain atomic number of Oganesson",
   "element 118",
   "symbol of Oganesson",
   "Oganesson atomic number",
   "atomic number 118",
   "chemical symbol of Oganesson"
  ],
  "answers": {
   "en": "Oganesson (Og) has atomic number 118.",
   "hinglish": "",
   "hi": ""
  }
 },
 {
  "id": "lesson209",
  "questions": [
   "What is time complexity?",
   "time complexity",
   "Explain time complexity",
   "Define time complexity",
   "time complexity kya hai",
   "time complexity samjhao"
  ],
  "answers": {
   "en": "Time complexity describes how work grows with input size. Scanning n items is O(n). Halving a sorted search area each step is O(log n)."
  }
 },
 {
  "id": "lesson210",
  "questions": [
   "What is hash table?",
   "hash table",
   "Explain hash table",
   "Define hash table",
   "hash table kya hai",
   "hash table samjhao"
  ],
  "answers": {
   "en": "A hash function maps a key to a bucket. Collisions need a strategy such as chaining. A lookup averages O(1) under suitable assumptions."
  }
 },
 {
  "id": "lesson211",
  "questions": [
   "What is merge sort?",
   "merge sort",
   "Explain merge sort",
   "Define merge sort",
   "merge sort kya hai",
   "merge sort samjhao"
  ],
  "answers": {
   "en": "Split the list in half, recursively sort both halves, then merge them. Standard array merge sort uses O(n log n) time and O(n) extra storage."
  }
 },
 {
  "id": "lesson212",
  "questions": [
   "What is quick sort?",
   "quick sort",
   "Explain quick sort",
   "Define quick sort",
   "quick sort kya hai",
   "quick sort samjhao"
  ],
  "answers": {
   "en": "Pick a pivot and partition values around it. Recursively sort each side. Expected time with a random pivot is O(n log n), worst case O(n²)."
  }
 },
 {
  "id": "lesson213",
  "questions": [
   "What is binary tree?",
   "binary tree",
   "Explain binary tree",
   "Define binary tree",
   "binary tree kya hai",
   "binary tree samjhao"
  ],
  "answers": {
   "en": "Each node has at most two children. A binary search tree additionally orders keys so that smaller keys go left and larger keys go right."
  }
 },
 {
  "id": "lesson214",
  "questions": [
   "What is dynamic programming?",
   "dynamic programming",
   "Explain dynamic programming",
   "Define dynamic programming",
   "dynamic programming kya hai",
   "dynamic programming samjhao"
  ],
  "answers": {
   "en": "Save the answers to overlapping subproblems. For Fibonacci, keeping the previous two values avoids recomputing the same terms."
  }
 },
 {
  "id": "lesson215",
  "questions": [
   "What is compiler?",
   "compiler",
   "Explain compiler",
   "Define compiler",
   "compiler kya hai",
   "compiler samjhao"
  ],
  "answers": {
   "en": "A compiler translates source code into another representation such as native instructions or bytecode before execution."
  }
 },
 {
  "id": "lesson216",
  "questions": [
   "What is interpreter?",
   "interpreter",
   "Explain interpreter",
   "Define interpreter",
   "interpreter kya hai",
   "interpreter samjhao"
  ],
  "answers": {
   "en": "An interpreter executes a program through a runtime. Many systems combine interpretation with compilation."
  }
 },
 {
  "id": "lesson217",
  "questions": [
   "What is thread?",
   "thread",
   "Explain thread",
   "Define thread",
   "thread kya hai",
   "thread samjhao"
  ],
  "answers": {
   "en": "A thread is a path of execution inside a process. Threads share process memory but each has its own call stack."
  }
 },
 {
  "id": "lesson218",
  "questions": [
   "What is process?",
   "process",
   "Explain process",
   "Define process",
   "process kya hai",
   "process samjhao"
  ],
  "answers": {
   "en": "A running program with a separate address space and resources. Its threads can execute concurrently."
  }
 },
 {
  "id": "lesson219",
  "questions": [
   "What is virtual memory?",
   "virtual memory",
   "Explain virtual memory",
   "Define virtual memory",
   "virtual memory kya hai",
   "virtual memory samjhao"
  ],
  "answers": {
   "en": "The OS maps virtual addresses to physical memory. Pages can be moved or loaded as needed, keeping processes isolated."
  }
 },
 {
  "id": "lesson220",
  "questions": [
   "What is paging?",
   "paging",
   "Explain paging",
   "Define paging",
   "paging kya hai",
   "paging samjhao"
  ],
  "answers": {
   "en": "Paging divides virtual memory into fixed-size pages and maps them to physical frames through page tables."
  }
 },
 {
  "id": "lesson221",
  "questions": [
   "What is TCP?",
   "TCP",
   "Explain TCP",
   "Define TCP",
   "TCP kya hai",
   "TCP samjhao"
  ],
  "answers": {
   "en": "TCP provides an ordered, reliable byte stream between endpoints. It handles retransmission and flow control."
  }
 },
 {
  "id": "lesson222",
  "questions": [
   "What is UDP?",
   "UDP",
   "Explain UDP",
   "Define UDP",
   "UDP kya hai",
   "UDP samjhao"
  ],
  "answers": {
   "en": "UDP sends independent datagrams. Delivery, order and duplicate protection are left to the application."
  }
 },
 {
  "id": "lesson223",
  "questions": [
   "What is IP address?",
   "IP address",
   "Explain IP address",
   "Define IP address",
   "IP address kya hai",
   "IP address samjhao"
  ],
  "answers": {
   "en": "A numeric address for a network interface. Routers use it to forward packets toward a destination."
  }
 },
 {
  "id": "lesson224",
  "questions": [
   "What is firewall?",
   "firewall",
   "Explain firewall",
   "Define firewall",
   "firewall kya hai",
   "firewall samjhao"
  ],
  "answers": {
   "en": "A firewall filters network traffic according to rules. Allow only the traffic a service needs and review logs when troubleshooting."
  }
 },
 {
  "id": "lesson225",
  "questions": [
   "What is phishing?",
   "phishing",
   "Explain phishing",
   "Define phishing",
   "phishing kya hai",
   "phishing samjhao"
  ],
  "answers": {
   "en": "A deceptive message impersonates someone to obtain sensitive data. Open the known app or type the trusted domain directly instead of following unexpected links."
  }
 },
 {
  "id": "lesson226",
  "questions": [
   "What is authentication vs authorization?",
   "authentication vs authorization",
   "Explain authentication vs authorization",
   "Define authentication vs authorization",
   "authentication vs authorization kya hai",
   "authentication vs authorization samjhao"
  ],
  "answers": {
   "en": "Authentication verifies identity. Authorization decides whether that identity may access a resource. Signing in is authentication. Checking chat ownership is authorization."
  }
 },
 {
  "id": "lesson227",
  "questions": [
   "What is REST API?",
   "REST API",
   "Explain REST API",
   "Define REST API",
   "REST API kya hai",
   "REST API samjhao"
  ],
  "answers": {
   "en": "A resource-oriented web interface commonly uses HTTP verbs such as GET to read and POST to create. Each request carries its own context."
  }
 },
 {
  "id": "lesson228",
  "questions": [
   "What is DOM?",
   "DOM",
   "Explain DOM",
   "Define DOM",
   "DOM kya hai",
   "DOM samjhao"
  ],
  "answers": {
   "en": "The Document Object Model represents a page as a tree. JavaScript can update text using element.textContent."
  }
 },
 {
  "id": "lesson229",
  "questions": [
   "What is React?",
   "React",
   "Explain React",
   "Define React",
   "React kya hai",
   "React samjhao"
  ],
  "answers": {
   "en": "React is a library for composing interfaces from components. A state change can trigger a new render."
  }
 },
 {
  "id": "lesson230",
  "questions": [
   "What is flexbox?",
   "flexbox",
   "Explain flexbox",
   "Define flexbox",
   "flexbox kya hai",
   "flexbox samjhao"
  ],
  "answers": {
   "en": "CSS Flexbox lays out a row or column of elements. justify-content aligns on the main axis and align-items on the cross axis."
  }
 },
 {
  "id": "lesson231",
  "questions": [
   "What is CSS grid?",
   "CSS grid",
   "Explain CSS grid",
   "Define CSS grid",
   "CSS grid kya hai",
   "CSS grid samjhao"
  ],
  "answers": {
   "en": "A two-dimensional layout system. grid-template-columns: repeat(3, 1fr) creates three equally flexible columns."
  }
 },
 {
  "id": "lesson232",
  "questions": [
   "What is closure?",
   "closure",
   "Explain closure",
   "Define closure",
   "closure kya hai",
   "closure samjhao"
  ],
  "answers": {
   "en": "A function retains access to its surrounding lexical bindings even when called later. A counter can keep a private count this way."
  }
 },
 {
  "id": "lesson233",
  "questions": [
   "What is promise?",
   "promise",
   "Explain promise",
   "Define promise",
   "promise kya hai",
   "promise samjhao"
  ],
  "answers": {
   "en": "A JavaScript promise represents an asynchronous result. It can be pending, fulfilled or rejected."
  }
 },
 {
  "id": "lesson234",
  "questions": [
   "What is async await?",
   "async await",
   "Explain async await",
   "Define async await",
   "async await kya hai",
   "async await samjhao"
  ],
  "answers": {
   "en": "An async function returns a promise. await pauses that function until a promise settles and throws if it rejects."
  }
 },
 {
  "id": "lesson235",
  "questions": [
   "What is Python list?",
   "Python list",
   "Explain Python list",
   "Define Python list",
   "Python list kya hai",
   "Python list samjhao"
  ],
  "answers": {
   "en": "An ordered mutable collection. For example a = [1, 2] followed by a.append(3) gives [1, 2, 3]."
  }
 },
 {
  "id": "lesson236",
  "questions": [
   "What is Python tuple?",
   "Python tuple",
   "Explain Python tuple",
   "Define Python tuple",
   "Python tuple kya hai",
   "Python tuple samjhao"
  ],
  "answers": {
   "en": "An ordered immutable sequence. Coordinates can be stored as (4, 7). You cannot reassign an element."
  }
 },
 {
  "id": "lesson237",
  "questions": [
   "What is Python dictionary?",
   "Python dictionary",
   "Explain Python dictionary",
   "Define Python dictionary",
   "Python dictionary kya hai",
   "Python dictionary samjhao"
  ],
  "answers": {
   "en": "A mapping from unique hashable keys to values. For example user = {\"name\": \"Sam\"} and user[\"name\"] returns Sam."
  }
 },
 {
  "id": "lesson238",
  "questions": [
   "What is exception handling?",
   "exception handling",
   "Explain exception handling",
   "Define exception handling",
   "exception handling kya hai",
   "exception handling samjhao"
  ],
  "answers": {
   "en": "Put operations that may fail in a try block. Catch specific errors, handle them clearly and release resources in finally when needed."
  }
 },
 {
  "id": "lesson239",
  "questions": [
   "What is SQL window function?",
   "SQL window function",
   "Explain SQL window function",
   "Define SQL window function",
   "SQL window function kya hai",
   "SQL window function samjhao"
  ],
  "answers": {
   "en": "A window function computes across related rows without collapsing them. ROW_NUMBER() OVER (ORDER BY marks DESC) gives each row a position."
  }
 },
 {
  "id": "lesson240",
  "questions": [
   "What is SQL view?",
   "SQL view",
   "Explain SQL view",
   "Define SQL view",
   "SQL view kya hai",
   "SQL view samjhao"
  ],
  "answers": {
   "en": "A named saved query. A regular view reads the underlying tables when queried and can simplify repeated joins."
  }
 },
 {
  "id": "lesson241",
  "questions": [
   "What is CTE?",
   "CTE",
   "Explain CTE",
   "Define CTE",
   "CTE kya hai",
   "CTE samjhao"
  ],
  "answers": {
   "en": "A common table expression names an intermediate result for one SQL statement. It starts with WITH and makes long queries easier to follow."
  }
 },
 {
  "id": "lesson242",
  "questions": [
   "What is inner join?",
   "inner join",
   "Explain inner join",
   "Define inner join",
   "inner join kya hai",
   "inner join samjhao"
  ],
  "answers": {
   "en": "Keep only rows with a matching join key on both sides. A student with no enrolment disappears from an inner join to enrolments."
  }
 },
 {
  "id": "lesson243",
  "questions": [
   "What is left join?",
   "left join",
   "Explain left join",
   "Define left join",
   "left join kya hai",
   "left join samjhao"
  ],
  "answers": {
   "en": "Keep every row from the left table. Where there is no match, the right-side fields are NULL."
  }
 },
 {
  "id": "lesson244",
  "questions": [
   "What is correlation?",
   "correlation",
   "Explain correlation",
   "Define correlation",
   "correlation kya hai",
   "correlation samjhao"
  ],
  "answers": {
   "en": "Correlation measures association. A strong correlation alone cannot show that one variable caused another."
  }
 },
 {
  "id": "lesson245",
  "questions": [
   "What is standard deviation?",
   "standard deviation",
   "Explain standard deviation",
   "Define standard deviation",
   "standard deviation kya hai",
   "standard deviation samjhao"
  ],
  "answers": {
   "en": "The square root of variance. It describes how spread out values are around the mean in the same units as the observations."
  }
 },
 {
  "id": "lesson246",
  "questions": [
   "What is linear regression?",
   "linear regression",
   "Explain linear regression",
   "Define linear regression",
   "linear regression kya hai",
   "linear regression samjhao"
  ],
  "answers": {
   "en": "Fit a line or hyperplane to predict a numeric value. Evaluate errors on examples excluded from training."
  }
 },
 {
  "id": "lesson247",
  "questions": [
   "What is classification?",
   "classification",
   "Explain classification",
   "Define classification",
   "classification kya hai",
   "classification samjhao"
  ],
  "answers": {
   "en": "Predict a category such as spam or inbox. Compare predictions with labelled test data using a confusion matrix."
  }
 },
 {
  "id": "lesson248",
  "questions": [
   "What is overfitting?",
   "overfitting",
   "Explain overfitting",
   "Define overfitting",
   "overfitting kya hai",
   "overfitting samjhao"
  ],
  "answers": {
   "en": "The model learns training examples too closely and performs poorly on new data. Compare training and validation results."
  }
 },
 {
  "id": "lesson249",
  "questions": [
   "What is precision?",
   "precision",
   "Explain precision",
   "Define precision",
   "precision kya hai",
   "precision samjhao"
  ],
  "answers": {
   "en": "For a classifier, precision is true positives divided by all predicted positives. It answers how often a positive prediction is correct."
  }
 },
 {
  "id": "lesson250",
  "questions": [
   "What is recall?",
   "recall",
   "Explain recall",
   "Define recall",
   "recall kya hai",
   "recall samjhao"
  ],
  "answers": {
   "en": "Recall is true positives divided by all actual positives. It measures how many real positives the classifier detects."
  }
 },
 {
  "id": "lesson251",
  "questions": [
   "What is neural network?",
   "neural network",
   "Explain neural network",
   "Define neural network",
   "neural network kya hai",
   "neural network samjhao"
  ],
  "answers": {
   "en": "Layers transform input numbers using learned weights and activation functions. Training adjusts weights to reduce prediction error."
  }
 },
 {
  "id": "lesson252",
  "questions": [
   "What is LLM?",
   "LLM",
   "Explain LLM",
   "Define LLM",
   "LLM kya hai",
   "LLM samjhao"
  ],
  "answers": {
   "en": "A large language model predicts tokens using patterns learned during training. Fluent output can still be inaccurate. This version of 31AI uses local tools and retrieval."
  }
 },
 {
  "id": "lesson253",
  "questions": [
   "What is generative AI?",
   "generative AI",
   "Explain generative AI",
   "Define generative AI",
   "generative AI kya hai",
   "generative AI samjhao"
  ],
  "answers": {
   "en": "A model produces new content from learned patterns. A retrieval system instead looks up existing material."
  }
 },
 {
  "id": "lesson254",
  "questions": [
   "What is data cleaning?",
   "data cleaning",
   "Explain data cleaning",
   "Define data cleaning",
   "data cleaning kya hai",
   "data cleaning samjhao"
  ],
  "answers": {
   "en": "Check types, duplicates, invalid values and missing fields. Keep the raw file and record each change so results can be reproduced."
  }
 },
 {
  "id": "lesson255",
  "questions": [
   "What is IoT?",
   "IoT",
   "Explain IoT",
   "Define IoT",
   "IoT kya hai",
   "IoT samjhao"
  ],
  "answers": {
   "en": "The Internet of Things connects physical devices that sense or act on their environment. A smart street light can respond to a light sensor."
  }
 },
 {
  "id": "lesson256",
  "questions": [
   "What is IIoT?",
   "IIoT",
   "Explain IIoT",
   "Define IIoT",
   "IIoT kya hai",
   "IIoT samjhao"
  ],
  "answers": {
   "en": "Industrial IoT uses connected devices in settings such as factories. Vibration sensors can help schedule machine maintenance."
  }
 },
 {
  "id": "lesson257",
  "questions": [
   "What is resume?",
   "resume",
   "Explain resume",
   "Define resume",
   "resume kya hai",
   "resume samjhao"
  ],
  "answers": {
   "en": "A concise summary of relevant education, skills and results. For a student project, explain what you built, which tools you used and one outcome you can demonstrate."
  }
 },
 {
  "id": "lesson258",
  "questions": [
   "What is portfolio?",
   "portfolio",
   "Explain portfolio",
   "Define portfolio",
   "portfolio kya hai",
   "portfolio samjhao"
  ],
  "answers": {
   "en": "A selection of work that shows practical skills. Include the problem, your contribution, a working demo, source link and lessons for each project."
  }
 },
 {
  "id": "lesson259",
  "questions": [
   "What is internship?",
   "internship",
   "Explain internship",
   "Define internship",
   "internship kya hai",
   "internship samjhao"
  ],
  "answers": {
   "en": "A temporary role for supervised practical experience. Check the work, mentor, duration, location and terms before accepting."
  }
 },
 {
  "id": "lesson260",
  "questions": [
   "What is photosynthesis equation?",
   "photosynthesis equation",
   "Explain photosynthesis equation",
   "Define photosynthesis equation",
   "photosynthesis equation kya hai",
   "photosynthesis equation samjhao"
  ],
  "answers": {
   "en": "The simplified overall equation is 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂."
  }
 },
 {
  "id": "lesson261",
  "questions": [
   "What is Pythagoras theorem?",
   "Pythagoras theorem",
   "Explain Pythagoras theorem",
   "Define Pythagoras theorem",
   "Pythagoras theorem kya hai",
   "Pythagoras theorem samjhao"
  ],
  "answers": {
   "en": "In a right triangle the squares of the two shorter sides add up to the square of the hypotenuse. For sides 3 and 4, the hypotenuse is 5."
  }
 },
 {
  "id": "lesson262",
  "questions": [
   "What is probability?",
   "probability",
   "Explain probability",
   "Define probability",
   "probability kya hai",
   "probability samjhao"
  ],
  "answers": {
   "en": "For equally likely outcomes divide the number of favorable outcomes by the total. A fair six-sided die gives an even result with probability 3/6."
  }
 },
 {
  "id": "lesson263",
  "questions": [
   "What is simple interest?",
   "simple interest",
   "Explain simple interest",
   "Define simple interest",
   "simple interest kya hai",
   "simple interest samjhao"
  ],
  "answers": {
   "en": "Interest equals principal × annual rate × years divided by 100 when the rate is a percentage. At 5 percent for 2 years, 1000 earns 100."
  }
 },
 {
  "id": "lesson264",
  "questions": [
   "What is velocity?",
   "velocity",
   "Explain velocity",
   "Define velocity",
   "velocity kya hai",
   "velocity samjhao"
  ],
  "answers": {
   "en": "Displacement divided by elapsed time gives average velocity. Unlike speed, velocity includes direction."
  }
 },
 {
  "id": "lesson265",
  "questions": [
   "What is force?",
   "force",
   "Explain force",
   "Define force",
   "force kya hai",
   "force samjhao"
  ],
  "answers": {
   "en": "Net force equals mass times acceleration for constant mass. A 2 kg object accelerating at 3 m/s² has a net force of 6 N."
  }
 },
 {
  "id": "lesson266",
  "questions": [
   "What is Internet?",
   "Internet",
   "Explain Internet",
   "Internet kya hai",
   "Internet kya h",
   "Internet samjha de",
   "define Internet"
  ],
  "answers": {
   "en": "The internet connects networks worldwide. A browser uses it to request web pages from other computers.",
   "hinglish": "Internet duniya bhar ke networks ko jodta hai. Browser isi network se websites ka data mangta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson267",
  "questions": [
   "What is WiFi?",
   "WiFi",
   "Explain WiFi",
   "WiFi kya hai",
   "WiFi kya h",
   "WiFi samjha de",
   "define WiFi"
  ],
  "answers": {
   "en": "Wi-Fi connects devices to a local network over radio waves. The router can work even when the internet connection is down.",
   "hinglish": "Wi-Fi device ko wireless network se jodta hai. Wi-Fi connected hone par bhi internet band ho sakta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson268",
  "questions": [
   "What is browser?",
   "browser",
   "Explain browser",
   "browser kya hai",
   "browser kya h",
   "browser samjha de",
   "define browser"
  ],
  "answers": {
   "en": "A browser requests web resources and displays pages. Chrome, Firefox and Edge are browsers.",
   "hinglish": "Browser ek app hai jisme tum websites kholte ho, jaise Chrome.",
   "hi": ""
  }
 },
 {
  "id": "lesson269",
  "questions": [
   "What is URL?",
   "URL",
   "Explain URL",
   "URL kya hai",
   "URL kya h",
   "URL samjha de",
   "define URL"
  ],
  "answers": {
   "en": "A URL gives the address of a resource. In https://example.com/notes the domain is example.com and the path is /notes.",
   "hinglish": "URL kisi page ya resource ka address hota hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson270",
  "questions": [
   "What is frontend?",
   "frontend",
   "Explain frontend",
   "frontend kya hai",
   "frontend kya h",
   "frontend samjha de",
   "define frontend"
  ],
  "answers": {
   "en": "The part of an app you see and interact with. A login form is frontend UI.",
   "hinglish": "Frontend app ka woh hissa hai jise tum dekhte aur use karte ho.",
   "hi": ""
  }
 },
 {
  "id": "lesson271",
  "questions": [
   "What is backend?",
   "backend",
   "Explain backend",
   "backend kya hai",
   "backend kya h",
   "backend samjha de",
   "define backend"
  ],
  "answers": {
   "en": "A backend handles server-side operations such as verifying accounts and managing saved data.",
   "hinglish": "Backend server par logic aur data handle karta hai. 31AI mein Firebase login aur online chats sambhalta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson272",
  "questions": [
   "What is database?",
   "database",
   "Explain database",
   "database kya hai",
   "database kya h",
   "database samjha de",
   "define database"
  ],
  "answers": {
   "en": "An organized collection of related data. A student database can hold roll numbers and marks.",
   "hinglish": "Database related data ko organize karke rakhta hai, jaise students ke roll numbers aur marks.",
   "hi": ""
  }
 },
 {
  "id": "lesson273",
  "questions": [
   "What is server?",
   "server",
   "Explain server",
   "server kya hai",
   "server kya h",
   "server samjha de",
   "define server"
  ],
  "answers": {
   "en": "A server responds to requests from clients. It can be a program running on a computer.",
   "hinglish": "Server request ka response deta hai. Jaise browser ki request par website ki file bhejna.",
   "hi": ""
  }
 },
 {
  "id": "lesson274",
  "questions": [
   "What is cloud computing?",
   "cloud computing",
   "Explain cloud computing",
   "cloud computing kya hai",
   "cloud computing kya h",
   "cloud computing samjha de",
   "define cloud computing"
  ],
  "answers": {
   "en": "Cloud computing delivers resources such as storage and processing over a network on demand.",
   "hinglish": "Cloud computing mein remote servers ki storage ya processing use karte hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson275",
  "questions": [
   "What is GitHub?",
   "GitHub",
   "Explain GitHub",
   "GitHub kya hai",
   "GitHub kya h",
   "GitHub samjha de",
   "define GitHub"
  ],
  "answers": {
   "en": "GitHub hosts Git repositories for collaboration and version history.",
   "hinglish": "GitHub par Git projects store aur share karte hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson276",
  "questions": [
   "What is Git push?",
   "Git push",
   "Explain Git push",
   "Git push kya hai",
   "Git push kya h",
   "Git push samjha de",
   "define Git push"
  ],
  "answers": {
   "en": "git push sends local commits to a remote repository. Check the branch with git status first.",
   "hinglish": "Git push se local commits remote repo par jaate hain. Pehle git status se branch check karo.",
   "hi": ""
  }
 },
 {
  "id": "lesson277",
  "questions": [
   "What is Vercel?",
   "Vercel",
   "Explain Vercel",
   "Vercel kya hai",
   "Vercel kya h",
   "Vercel samjha de",
   "define Vercel"
  ],
  "answers": {
   "en": "A platform for deploying web applications. Check the build log and project root when deployment fails.",
   "hinglish": "Vercel website ko online host karta hai. Build error aaye toh pehli error line dekho.",
   "hi": ""
  }
 },
 {
  "id": "lesson278",
  "questions": [
   "What is Firestore?",
   "Firestore",
   "Explain Firestore",
   "Firestore kya hai",
   "Firestore kya h",
   "Firestore samjha de",
   "define Firestore"
  ],
  "answers": {
   "en": "A document database that groups documents into collections. In 31AI each account stores its chats under its own user ID.",
   "hinglish": "Firestore data ko collections aur documents mein rakhta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson279",
  "questions": [
   "What is RAM?",
   "RAM",
   "Explain RAM",
   "RAM kya hai",
   "RAM kya h",
   "RAM samjha de",
   "define RAM"
  ],
  "answers": {
   "en": "Working memory holds data that programs need right now. Its contents normally disappear when power is removed.",
   "hinglish": "RAM running apps ka temporary data rakhti hai. Power off hone par data chala jaata hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson280",
  "questions": [
   "What is ROM?",
   "ROM",
   "Explain ROM",
   "ROM kya hai",
   "ROM kya h",
   "ROM samjha de",
   "define ROM"
  ],
  "answers": {
   "en": "Read-only memory keeps information without power. It can contain firmware.",
   "hinglish": "ROM bina power ke data rakh sakti hai. Isme firmware ho sakta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson281",
  "questions": [
   "What is CPU?",
   "CPU",
   "Explain CPU",
   "CPU kya hai",
   "CPU kya h",
   "CPU samjha de",
   "define CPU"
  ],
  "answers": {
   "en": "The central processing unit runs program instructions, including arithmetic and control operations.",
   "hinglish": "CPU program ki instructions execute karta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson282",
  "questions": [
   "What is GPU?",
   "GPU",
   "Explain GPU",
   "GPU kya hai",
   "GPU kya h",
   "GPU samjha de",
   "define GPU"
  ],
  "answers": {
   "en": "A graphics processing unit performs many operations in parallel. This is useful for graphics and model computations.",
   "hinglish": "GPU bahut saari calculations parallel mein kar sakta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson283",
  "questions": [
   "What is SSD?",
   "SSD",
   "Explain SSD",
   "SSD kya hai",
   "SSD kya h",
   "SSD samjha de",
   "define SSD"
  ],
  "answers": {
   "en": "A solid-state drive stores files in nonvolatile memory and has no moving disk platter.",
   "hinglish": "SSD permanent storage hai. Isme rotating disk nahi hoti.",
   "hi": ""
  }
 },
 {
  "id": "lesson284",
  "questions": [
   "What is software?",
   "software",
   "Explain software",
   "software kya hai",
   "software kya h",
   "software samjha de",
   "define software"
  ],
  "answers": {
   "en": "Programs and instructions that run on a computer. A calculator app is software.",
   "hinglish": "Computer par chalne wale programs ko software kehte hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson285",
  "questions": [
   "What is hardware?",
   "hardware",
   "Explain hardware",
   "hardware kya hai",
   "hardware kya h",
   "hardware samjha de",
   "define hardware"
  ],
  "answers": {
   "en": "The physical parts of a computer, including its keyboard, processor and memory.",
   "hinglish": "Computer ke physical parts hardware hote hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson286",
  "questions": [
   "What is binary?",
   "binary",
   "Explain binary",
   "binary kya hai",
   "binary kya h",
   "binary samjha de",
   "define binary"
  ],
  "answers": {
   "en": "A base-two number system using 0 and 1. Binary 101 equals decimal 5.",
   "hinglish": "Binary mein sirf 0 aur 1 hote hain. 101 ka decimal value 5 hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson287",
  "questions": [
   "What is bit?",
   "bit",
   "Explain bit",
   "bit kya hai",
   "bit kya h",
   "bit samjha de",
   "define bit"
  ],
  "answers": {
   "en": "One binary digit, either 0 or 1.",
   "hinglish": "Bit binary ki ek digit hai, 0 ya 1.",
   "hi": ""
  }
 },
 {
  "id": "lesson288",
  "questions": [
   "What is byte?",
   "byte",
   "Explain byte",
   "byte kya hai",
   "byte kya h",
   "byte samjha de",
   "define byte"
  ],
  "answers": {
   "en": "A byte is eight bits. A 16-bit value occupies two bytes.",
   "hinglish": "8 bits milkar ek byte banate hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson289",
  "questions": [
   "What is variable?",
   "variable",
   "Explain variable",
   "variable kya hai",
   "variable kya h",
   "variable samjha de",
   "define variable"
  ],
  "answers": {
   "en": "A name used to refer to a value. In Python, age = 20 assigns 20 to age.",
   "hinglish": "Variable kisi value ka naam hai, jaise age = 20.",
   "hi": ""
  }
 },
 {
  "id": "lesson290",
  "questions": [
   "What is loop?",
   "loop",
   "Explain loop",
   "loop kya hai",
   "loop kya h",
   "loop samjha de",
   "define loop"
  ],
  "answers": {
   "en": "A loop repeats instructions. A for loop can visit each element of a list.",
   "hinglish": "Loop same code ko baar baar chalata hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson291",
  "questions": [
   "What is function?",
   "function",
   "Explain function",
   "function kya hai",
   "function kya h",
   "function samjha de",
   "define function"
  ],
  "answers": {
   "en": "A named or anonymous unit of code that can take inputs and return a result.",
   "hinglish": "Function reusable code ka block hota hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson292",
  "questions": [
   "What is bug?",
   "bug",
   "Explain bug",
   "bug kya hai",
   "bug kya h",
   "bug samjha de",
   "define bug"
  ],
  "answers": {
   "en": "A defect that causes unexpected behavior. Find a reproducible example before changing code.",
   "hinglish": "Bug ki wajah se program galat behave karta hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson293",
  "questions": [
   "What is debugging?",
   "debugging",
   "Explain debugging",
   "debugging kya hai",
   "debugging kya h",
   "debugging samjha de",
   "define debugging"
  ],
  "answers": {
   "en": "Reproduce the issue, isolate the failing step, inspect values and test the fix.",
   "hinglish": "Debugging mein error ka cause dhoondhkar fix aur test karte hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson294",
  "questions": [
   "What is syntax error?",
   "syntax error",
   "Explain syntax error",
   "syntax error kya hai",
   "syntax error kya h",
   "syntax error samjha de",
   "define syntax error"
  ],
  "answers": {
   "en": "The code breaks a grammar rule of the language. Check the reported line and the line above it.",
   "hinglish": "Code mein language ka rule toot gaya hai. Brackets aur quotes check karo.",
   "hi": ""
  }
 },
 {
  "id": "lesson295",
  "questions": [
   "What is DSA?",
   "DSA",
   "Explain DSA",
   "DSA kya hai",
   "DSA kya h",
   "DSA samjha de",
   "define DSA"
  ],
  "answers": {
   "en": "Data structures organize values and algorithms solve problems using them. Begin with arrays, searching and sorting.",
   "hinglish": "DSA mein data organize karna aur efficiently problem solve karna seekhte hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson296",
  "questions": [
   "What is API key?",
   "API key",
   "Explain API key",
   "API key kya hai",
   "API key kya h",
   "API key samjha de",
   "define API key"
  ],
  "answers": {
   "en": "A project identifier or credential used by a service. Never publish a private service credential.",
   "hinglish": "API key service ko project pehchanne mein help karti hai. Secret key share mat karo.",
   "hi": ""
  }
 },
 {
  "id": "lesson297",
  "questions": [
   "What is CSV?",
   "CSV",
   "Explain CSV",
   "CSV kya hai",
   "CSV kya h",
   "CSV samjha de",
   "define CSV"
  ],
  "answers": {
   "en": "Comma-separated values store tabular text. Quoted fields can contain commas.",
   "hinglish": "CSV text file mein rows aur columns ka data rakhti hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson298",
  "questions": [
   "What is Pandas?",
   "Pandas",
   "Explain Pandas",
   "Pandas kya hai",
   "Pandas kya h",
   "Pandas samjha de",
   "define Pandas"
  ],
  "answers": {
   "en": "A Python library for working with tables. A DataFrame stores rows and named columns.",
   "hinglish": "Pandas Python mein tables clean aur analyze karne ke kaam aata hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson299",
  "questions": [
   "What is NumPy?",
   "NumPy",
   "Explain NumPy",
   "NumPy kya hai",
   "NumPy kya h",
   "NumPy samjha de",
   "define NumPy"
  ],
  "answers": {
   "en": "A Python library for numerical arrays and vectorized computations.",
   "hinglish": "NumPy arrays aur numerical calculations ke liye use hota hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson300",
  "questions": [
   "What is dashboard?",
   "dashboard",
   "Explain dashboard",
   "dashboard kya hai",
   "dashboard kya h",
   "dashboard samjha de",
   "define dashboard"
  ],
  "answers": {
   "en": "A view of important metrics and trends designed to answer a specific set of questions.",
   "hinglish": "Dashboard charts aur numbers se key information ek jagah dikhata hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson301",
  "questions": [
   "What is percentage?",
   "percentage",
   "Explain percentage",
   "percentage kya hai",
   "percentage kya h",
   "percentage samjha de",
   "define percentage"
  ],
  "answers": {
   "en": "A percentage is a fraction of 100. To get 15 percent of 200 multiply 200 by 15 then divide by 100.",
   "hinglish": "Percent ka matlab har 100 mein se. 200 ka 15% nikalne ke liye 200 × 15 ÷ 100 karo.",
   "hi": ""
  }
 },
 {
  "id": "lesson302",
  "questions": [
   "What is profit?",
   "profit",
   "Explain profit",
   "profit kya hai",
   "profit kya h",
   "profit samjha de",
   "define profit"
  ],
  "answers": {
   "en": "Profit equals selling price minus cost. A cost of 80 and sale at 100 gives a profit of 20 or 25 percent of cost.",
   "hinglish": "Selling price se cost minus karo. Cost 80 aur sale 100 hai toh profit 20 hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson303",
  "questions": [
   "What is discount?",
   "discount",
   "Explain discount",
   "discount kya hai",
   "discount kya h",
   "discount samjha de",
   "define discount"
  ],
  "answers": {
   "en": "Subtract the discount from the original price. Try 1200 pe 20% discount.",
   "hinglish": "Original price se chhoot minus karo. Try 1200 pe 20% discount.",
   "hi": ""
  }
 },
 {
  "id": "lesson304",
  "questions": [
   "What is ratio?",
   "ratio",
   "Explain ratio",
   "ratio kya hai",
   "ratio kya h",
   "ratio samjha de",
   "define ratio"
  ],
  "answers": {
   "en": "A ratio compares quantities in the same units. Divide both terms by their GCD to simplify 12:18 to 2:3.",
   "hinglish": "Ratio do quantities ka comparison hai. 12:18 simplify karke 2:3 hota hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson305",
  "questions": [
   "What is LCM?",
   "LCM",
   "Explain LCM",
   "LCM kya hai",
   "LCM kya h",
   "LCM samjha de",
   "define LCM"
  ],
  "answers": {
   "en": "The smallest positive integer divisible by both positive numbers. Try LCM 12 18.",
   "hinglish": "Sabse chhota positive number jo dono se divide ho jaye. Try LCM 12 18.",
   "hi": ""
  }
 },
 {
  "id": "lesson306",
  "questions": [
   "What is HCF?",
   "HCF",
   "Explain HCF",
   "HCF kya hai",
   "HCF kya h",
   "HCF samjha de",
   "define HCF"
  ],
  "answers": {
   "en": "The largest positive integer dividing each value exactly. Try HCF 12 18.",
   "hinglish": "Sabse bada number jo sabhi values ko poora divide kare.",
   "hi": ""
  }
 },
 {
  "id": "lesson307",
  "questions": [
   "What is factorial?",
   "factorial",
   "Explain factorial",
   "factorial kya hai",
   "factorial kya h",
   "factorial samjha de",
   "define factorial"
  ],
  "answers": {
   "en": "Multiply the whole numbers from 1 through n. By definition 0! equals 1. Try 5!",
   "hinglish": "1 se n tak sabhi numbers ka product. Jaise 5! = 120.",
   "hi": ""
  }
 },
 {
  "id": "lesson308",
  "questions": [
   "What is rain?",
   "rain",
   "Explain rain",
   "rain kya hai",
   "rain kya h",
   "rain samjha de",
   "define rain"
  ],
  "answers": {
   "en": "Water vapor cools and condenses into droplets in clouds. When droplets grow enough they fall as rain.",
   "hinglish": "Clouds mein paani ki chhoti boondein milkar badi hoti hain aur baarish ban kar girti hain.",
   "hi": ""
  }
 },
 {
  "id": "lesson309",
  "questions": [
   "What is day and night?",
   "day and night",
   "Explain day and night",
   "day and night kya hai",
   "day and night kya h",
   "day and night samjha de",
   "define day and night"
  ],
  "answers": {
   "en": "Earth rotates on its axis. The side facing the Sun experiences day while the opposite side experiences night.",
   "hinglish": "Earth ghoomti hai. Sun ki taraf wale hisse mein din aur doosri taraf raat hoti hai.",
   "hi": ""
  }
 },
 {
  "id": "lesson310",
  "questions": [
   "What is time management?",
   "time management",
   "Explain time management",
   "time management kya hai",
   "time management kya h",
   "time management samjha de",
   "define time management"
  ],
  "answers": {
   "en": "Choose one priority, reserve a focused block and leave a short buffer. Review the result at the end of the day.",
   "hinglish": "Ek priority choose karo. 25 minute bina distraction kaam karo, phir 5 minute ka break lo.",
   "hi": ""
  }
 },
 {
  "id": "lesson311",
  "questions": [
   "What is self introduction?",
   "self introduction",
   "Explain self introduction",
   "self introduction kya hai",
   "self introduction kya h",
   "self introduction samjha de",
   "define self introduction"
  ],
  "answers": {
   "en": "Start with your name and degree, describe one project and your contribution, then mention the role you want.",
   "hinglish": "Naam aur degree se start karo. Ek project mein apna contribution batao, phir target role bolo.",
   "hi": ""
  }
 },
 {
  "id": "lesson312",
  "questions": [
   "What is interview preparation?",
   "interview preparation",
   "Explain interview preparation",
   "interview preparation kya hai",
   "interview preparation kya h",
   "interview preparation samjha de",
   "define interview preparation"
  ],
  "answers": {
   "en": "Pick one project and practice explaining the problem, your role, one challenge and the result in a minute.",
   "hinglish": "Ek project ka problem, apna role, challenge aur result 1 minute mein explain karne ki practice karo.",
   "hi": ""
  }
 },
 {
  "id": "lesson313",
  "questions": [
   "What is study plan?",
   "study plan",
   "Explain study plan",
   "study plan kya hai",
   "study plan kya h",
   "study plan samjha de",
   "define study plan"
  ],
  "answers": {
   "en": "Choose one topic, learn its core idea, solve two examples and revise without looking. Try Plan SQL for 5 days.",
   "hinglish": "Ek topic lo, do examples solve karo aur phir bina dekhe revise karo. Try Plan SQL for 5 days.",
   "hi": ""
  }
 }
];
