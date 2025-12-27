
import { Calculator, Microscope, Landmark, PenTool, Code, Palette } from "lucide-react";

export const allQuests = [
    // Mathematics
    {
        id: 'algebra-101',
        title: 'The Forests of Algebra',
        description: 'Master the basics of algebraic expressions and equations.',
        category: 'Mathematics',
        icon: <Calculator className="h-8 w-8" />,
        progress: 75,
        status: 'in-progress' as 'in-progress',
        lesson: `Welcome, brave adventurer, to the Forests of Algebra. Here, numbers and letters dance together in mysterious ways. Our first task is to understand the concept of a 'variable'. A variable is a symbol, like 'x' or 'y', that represents a number we do not know yet. 
    
        Think of it as a treasure chest. You don't know what's inside, but you know it holds some value. For example, in the expression 'x + 5', 'x' is our variable. If we later discover that the treasure 'x' is worth 10, then the total value is 10 + 5 = 15.
    
        Your journey will require you to solve for these unknown values, balance equations, and navigate through the dense woods of polynomials. Stay sharp, for the path is filled with challenges!`,
        questions: [
            {
              id: 'q1',
              text: "In the expression 'y - 7', what is the variable?",
              options: ["y", "7", "-", "="],
              answer: "y",
              hesitationTime: 10,
            },
            {
              id: 'q2',
              text: "If x = 3, what is the value of 2x + 4?",
              options: ["9", "10", "6", "14"],
              answer: "10",
              hesitationTime: 15,
            },
            {
              id: 'q3',
              text: "Which of the following is an equation?",
              options: ["5x + 10", "x/2", "3y = 12", "8 - z"],
              answer: "3y = 12",
              hesitationTime: 12,
            },
            {
                id: 'q4',
                text: "What is the value of 'y' in the equation '3y = 12'?",
                options: ["3", "4", "9", "12"],
                answer: "4",
                hesitationTime: 15,
            },
            {
                id: 'q5',
                text: "Simplify the expression: 5x - 2x + 3",
                options: ["3x + 3", "7x + 3", "3x", "10x"],
                answer: "3x + 3",
                hesitationTime: 20,
            }
        ]
    },
    {
        id: 'calculus-caverns',
        title: 'Calculus Caverns',
        description: 'Explore the depths of derivatives and integrals.',
        category: 'Mathematics',
        icon: <Calculator className="h-8 w-8" />,
        progress: 30,
        status: 'in-progress' as 'in-progress',
        lesson: 'The Calculus Caverns are deep and mysterious. Here you will learn about the rate of change and the accumulation of quantities. Your adventure starts with limits, leading to derivatives and integrals.',
        questions: [
            {
                id: 'calc-q1',
                text: "What is the derivative of x^2?",
                options: ["2x", "x", "x^2", "2"],
                answer: "2x",
                hesitationTime: 10,
            },
            {
                id: 'calc-q2',
                text: "What does an integral generally represent?",
                options: ["Rate of change", "The slope of a curve", "Area under a curve", "A single point"],
                answer: "Area under a curve",
                hesitationTime: 15,
            },
            {
                id: 'calc-q3',
                text: "The derivative of a constant (e.g., 5) is...",
                options: ["1", "0", "Itself", "Infinity"],
                answer: "0",
                hesitationTime: 10,
            },
            {
                id: 'calc-q4',
                text: "What is the limit of (x^2 - 1)/(x - 1) as x approaches 1?",
                options: ["0", "1", "2", "undefined"],
                answer: "2",
                hesitationTime: 25,
            }
        ]
    },
    // Science
    {
        id: 'biology-basics',
        title: 'The Cell Saga',
        description: 'Dive deep into the microscopic world of cells and their functions.',
        category: 'Science',
        icon: <Microscope className="h-8 w-8" />,
        progress: 0,
        status: 'new' as 'new',
        lesson: 'The Cell Saga is an epic tale of the smallest units of life. You will explore the differences between prokaryotic and eukaryotic cells, and discover the functions of organelles like the mitochondria and nucleus.',
        questions: [
            {
                id: 'bio-q1',
                text: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondrion", "Cell Wall"],
                answer: "Mitochondrion",
                hesitationTime: 10,
            },
            {
                id: 'bio-q2',
                text: "Which organelle contains the cell's genetic material?",
                options: ["Golgi apparatus", "Endoplasmic Reticulum", "Nucleus", "Lysosome"],
                answer: "Nucleus",
                hesitationTime: 12,
            },
            {
                id: 'bio-q3',
                text: "What is the main function of ribosomes?",
                options: ["Energy production", "Waste breakdown", "Protein synthesis", "Lipid storage"],
                answer: "Protein synthesis",
                hesitationTime: 15,
            },
            {
                id: 'bio-q4',
                text: "Plants cells have a rigid outer layer called the...",
                options: ["Cell membrane", "Cytoplasm", "Cell wall", "Vacuole"],
                answer: "Cell wall",
                hesitationTime: 10,
            }
        ]
    },
    // History
    {
        id: 'ancient-civilizations',
        title: 'Echoes of Antiquity',
        description: 'Explore the rise and fall of ancient empires and their legacies.',
        category: 'History',
        icon: <Landmark className="h-8 w-8" />,
        progress: 20,
        status: 'in-progress' as 'in-progress',
        lesson: 'Travel back in time with Echoes of Antiquity. You will learn about the great empires of Rome, Greece, and Egypt. Discover their culture, their leaders, and their impact on the world today.',
        questions: [
            {
                id: 'hist-q1',
                text: "Who was the first Emperor of Rome?",
                options: ["Julius Caesar", "Augustus", "Nero", "Constantine"],
                answer: "Augustus",
                hesitationTime: 10,
            },
            {
                id: 'hist-q2',
                text: "The Great Pyramid of Giza was built for which pharaoh?",
                options: ["Tutankhamun", "Cleopatra", "Ramesses II", "Khufu"],
                answer: "Khufu",
                hesitationTime: 15,
            },
            {
                id: 'hist-q3',
                text: "Which ancient civilization is credited with the birth of democracy?",
                options: ["Ancient Rome", "Ancient Egypt", "Ancient Greece", "Persian Empire"],
                answer: "Ancient Greece",
                hesitationTime: 12,
            },
            {
                id: 'hist-q4',
                text: "The code of Hammurabi is one of the oldest deciphered writings of significant length in the world. From which civilization did it originate?",
                options: ["Sumerian", "Babylonian", "Assyrian", "Akkadian"],
                answer: "Babylonian",
                hesitationTime: 18,
            }
        ]
    },
    // Literature
    {
        id: 'shakespeare-sonnets',
        title: 'Sonnets of the Bard',
        description: 'Analyze the structure and themes of Shakespeare\'s sonnets.',
        category: 'Literature',
        icon: <PenTool className="h-8 w-8" />,
        progress: 100,
        status: 'completed' as 'completed',
        lesson: 'In Sonnets of the Bard, you will delve into the beautiful and complex world of William Shakespeare\'s poetry. Learn about iambic pentameter, rhyme schemes, and the timeless themes of love and beauty.',
        questions: [
            {
                id: 'lit-q1',
                text: "How many lines does a Shakespearean sonnet have?",
                options: ["12", "14", "16", "10"],
                answer: "14",
                hesitationTime: 10,
            },
            {
                id: 'lit-q2',
                text: "What is the typical rhyme scheme of a Shakespearean sonnet?",
                options: ["ABAB CDCD EFEF GG", "ABBA ABBA CDECDE", "AABB CCDD EEFF GG", "AAAA BBBB CCCC DD"],
                answer: "ABAB CDCD EFEF GG",
                hesitationTime: 20,
            },
            {
                id: 'lit-q3',
                text: "A line of iambic pentameter contains how many syllables?",
                options: ["8", "10", "12", "14"],
                answer: "10",
                hesitationTime: 15,
            },
            {
                id: 'lit-q4',
                text: "The final two lines of a Shakespearean sonnet are called a...",
                options: ["Quatrain", "Octave", "Sestet", "Couplet"],
                answer: "Couplet",
                hesitationTime: 12,
            }
        ]
    },
    // Computer Science
    {
        id: 'python-pioneers',
        title: 'Python Pioneers',
        description: 'Learn the fundamentals of programming with Python.',
        category: 'Computer Science',
        icon: <Code className="h-8 w-8" />,
        progress: 45,
        status: 'in-progress' as 'in-progress',
        lesson: 'Become a Python Pioneer! This quest will guide you through the basics of one of the world\'s most popular programming languages. You will learn about variables, data types, loops, and functions.',
        questions: [
            {
                id: 'cs-q1',
                text: "What is the correct way to print 'Hello, World!' in Python?",
                options: ["console.log('Hello, World!')", "echo 'Hello, World!'", "print('Hello, World!')", "System.out.println('Hello, World!')"],
                answer: "print('Hello, World!')",
                hesitationTime: 10,
            },
            {
                id: 'cs-q2',
                text: "Which of the following is used to create a single-line comment in Python?",
                options: ["//", "/* */", "#", "<!-- -->"],
                answer: "#",
                hesitationTime: 10,
            },
            {
                id: 'cs-q3',
                text: "Which data type would you use to store a whole number like 10?",
                options: ["float", "string", "boolean", "integer"],
                answer: "integer",
                hesitationTime: 12,
            },
            {
                id: 'cs-q4',
                text: "What keyword is used to define a function in Python?",
                options: ["func", "function", "def", "define"],
                answer: "def",
                hesitationTime: 12,
            },
            {
                id: 'cs-q5',
                text: "How do you start a 'for' loop to iterate from 0 to 4?",
                options: ["for i in range(5):", "for i in 0..4:", "for (i=0; i<5; i++):", "loop i from 0 to 4:"],
                answer: "for i in range(5):",
                hesitationTime: 20,
            }
        ]
    },
    // Art
    {
        id: 'impressionist-painters',
        title: 'Impressionist Visionaries',
        description: 'Discover the revolutionary techniques of Impressionist painters.',
        category: 'Art',
        icon: <Palette className="h-8 w-8" />,
        progress: 0,
        status: 'new' as 'new',
        lesson: 'Join the Impressionist Visionaries and see the world through a new light. This quest explores the work of artists like Monet, Degas, and Renoir, focusing on their use of light, color, and brushwork.',
        questions: [
            {
                id: 'art-q1',
                text: "Which artist is famous for his series of paintings of water lilies?",
                options: ["Vincent van Gogh", "Claude Monet", "Pierre-Auguste Renoir", "Edgar Degas"],
                answer: "Claude Monet",
                hesitationTime: 10,
            },
            {
                id: 'art-q2',
                text: "Impressionism as a movement originated in which city?",
                options: ["London", "Rome", "New York", "Paris"],
                answer: "Paris",
                hesitationTime: 15,
            },
            {
                id: 'art-q3',
                text: "What was a key characteristic of Impressionist painting?",
                options: ["Hyper-realistic detail", "Emphasis on light and movement", "Dark and gloomy color palettes", "Strictly religious themes"],
                answer: "Emphasis on light and movement",
                hesitationTime: 18,
            },
            {
                id: 'art-q4',
                text: "Which of these artists is known for paintings of ballet dancers?",
                options: ["Claude Monet", "Camille Pissarro", "Edgar Degas", "Alfred Sisley"],
                answer: "Edgar Degas",
                hesitationTime: 15,
            }
        ]
    },
];
