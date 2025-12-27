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
                text: "How many lines does a sonnet have?",
                options: ["12", "14", "16", "10"],
                answer: "14",
                hesitationTime: 10,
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
            }
        ]
    },
];
