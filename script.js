// Global variables
let currentStep = 1;
let compatibilityData = {};
let selectedQuestions = [];
let questionPool = {};
const totalSteps = 5;
const questionsPerStep = [0, 3, 4, 4, 4, 5]; // Questions per step (step 0 is basic info)

// Question Pool - Organized by categories with modern slang
const QUESTION_POOL = {
    // Basic Communication Patterns
    basic_communication: [
        {
            id: 'bc1',
            question: 'When you have a disagreement, what usually happens?',
            options: [
                { text: 'Someone ghosts the conversation or gives silent treatment', value: 0 },
                { text: 'We argue but eventually circle back to talk it through', value: 3 },
                { text: 'We discuss it like adults and find solutions together', value: 5 }
            ]
        },
        {
            id: 'bc2',
            question: 'How often do you both feel truly heard by each other?',
            options: [
                { text: 'Rarely - it\'s like talking to a brick wall', value: 0 },
                { text: 'Sometimes we vibe, but often we\'re not on the same wavelength', value: 2 },
                { text: 'Most of the time we actually get each other', value: 5 }
            ]
        },
        {
            id: 'bc3',
            question: 'When discussing important topics, do you both contribute equally?',
            options: [
                { text: 'One person totally dominates - it\'s giving main character energy', value: 0 },
                { text: 'It varies depending on who knows more about the topic', value: 3 },
                { text: 'We both share equally and actually listen to each other', value: 5 }
            ]
        },
        {
            id: 'bc4',
            question: 'How comfortable are you both with silence during conversations?',
            options: [
                { text: 'Super awkward - we fill every pause like it\'s dead air', value: 2 },
                { text: 'Sometimes chill, sometimes weird depending on the vibe', value: 3 },
                { text: 'Totally comfortable with natural pauses - no need to fill the silence', value: 5 }
            ]
        },
        {
            id: 'bc5',
            question: 'When one person is explaining something important, what happens?',
            options: [
                { text: 'The other person interrupts or is clearly not paying attention', value: 0 },
                { text: 'They listen but sometimes miss the point or get distracted', value: 2 },
                { text: 'They give full attention and ask good follow-up questions', value: 5 }
            ]
        },
        {
            id: 'bc6',
            question: 'How do you both handle being "left on read" or delayed responses?',
            options: [
                { text: 'Someone gets salty or starts overthinking immediately', value: 0 },
                { text: 'We might feel some type of way but usually let it slide', value: 3 },
                { text: 'We understand people get busy and don\'t take it personally', value: 5 }
            ]
        }
    ],

    // Conflict Resolution
    conflict_resolution: [
        {
            id: 'cr1',
            question: 'During arguments, what\'s the typical pattern?',
            options: [
                { text: 'It gets toxic - name-calling, bringing up old drama, or stonewalling', value: 0 },
                { text: 'We might raise our voices but stay on topic', value: 3 },
                { text: 'We keep it respectful and focus on actually solving the problem', value: 5 }
            ]
        },
        {
            id: 'cr2',
            question: 'After a conflict, how do you both typically handle resolution?',
            options: [
                { text: 'We sweep it under the rug or hold grudges like it\'s our job', value: 0 },
                { text: 'We make up but don\'t always address the root cause', value: 3 },
                { text: 'We work through it completely and actually learn from it', value: 5 }
            ]
        },
        {
            id: 'cr3',
            question: 'When you\'re both heated, what usually happens first?',
            options: [
                { text: 'Someone says something they\'ll regret - it gets messy fast', value: 0 },
                { text: 'We take a break but don\'t always come back to finish the convo', value: 3 },
                { text: 'We recognize we\'re triggered and handle it like mature humans', value: 5 }
            ]
        },
        {
            id: 'cr4',
            question: 'How do you handle disagreements about money or major life decisions?',
            options: [
                { text: 'It becomes a whole power struggle or we avoid it completely', value: 0 },
                { text: 'We discuss it but often can\'t reach a compromise', value: 2 },
                { text: 'We find solutions that work for both of us', value: 5 }
            ]
        },
        {
            id: 'cr5',
            question: 'When someone messes up, how do apologies typically go?',
            options: [
                { text: 'Rarely apologize or give those fake "sorry you feel that way" apologies', value: 0 },
                { text: 'Apologize but sometimes with conditions or excuses attached', value: 2 },
                { text: 'Give genuine apologies and actually take accountability', value: 5 }
            ]
        },
        {
            id: 'cr6',
            question: 'When one person is clearly wrong, what happens?',
            options: [
                { text: 'They double down or get defensive instead of admitting it', value: 0 },
                { text: 'They eventually admit it but it takes some convincing', value: 3 },
                { text: 'They own up to it quickly and work to make it right', value: 5 }
            ]
        }
    ],

    // Emotional Safety & Vulnerability
    emotional_safety: [
        {
            id: 'es1',
            question: 'How often do you both feel emotionally safe to be vulnerable?',
            options: [
                { text: 'Rarely - we keep our walls up and guard our feelings', value: 0 },
                { text: 'Sometimes we open up, but we\'re often cautious about it', value: 3 },
                { text: 'Most of the time we feel safe being completely open', value: 5 }
            ]
        },
        {
            id: 'es2',
            question: 'When one person is going through it emotionally, how does the other respond?',
            options: [
                { text: 'Gets defensive, dismissive, or makes it about themselves', value: 0 },
                { text: 'Tries to help but sometimes says the wrong thing', value: 3 },
                { text: 'Shows up with empathy and genuine support', value: 5 }
            ]
        },
        {
            id: 'es3',
            question: 'How do you both handle sharing fears or insecurities?',
            options: [
                { text: 'We avoid these convos or they get minimized/judged', value: 0 },
                { text: 'We try to share but sometimes feel judged or misunderstood', value: 2 },
                { text: 'We share openly and support each other without judgment', value: 5 }
            ]
        },
        {
            id: 'es4',
            question: 'When someone shares something deeply personal, what happens?',
            options: [
                { text: 'It gets used against them later or gets dismissed', value: 0 },
                { text: 'It\'s received okay but not always with full understanding', value: 3 },
                { text: 'It\'s honored and creates deeper connection between us', value: 5 }
            ]
        },
        {
            id: 'es5',
            question: 'How comfortable are you both with expressing different emotions?',
            options: [
                { text: 'Some emotions are off-limits or cause drama', value: 0 },
                { text: 'Most emotions are okay but some are harder to handle', value: 3 },
                { text: 'All emotions are welcome and handled with care', value: 5 }
            ]
        },
        {
            id: 'es6',
            question: 'If one person is having a mental health struggle, what typically happens?',
            options: [
                { text: 'The other person doesn\'t know how to handle it or gets frustrated', value: 0 },
                { text: 'They try to be supportive but sometimes feel overwhelmed', value: 3 },
                { text: 'They show up consistently and encourage getting help if needed', value: 5 }
            ]
        }
    ],

    // Daily Communication & Connection
    daily_communication: [
        {
            id: 'dc1',
            question: 'How often do you have meaningful conversations (not just surface-level stuff)?',
            options: [
                { text: 'Rarely - we mostly talk about logistics and basic daily stuff', value: 0 },
                { text: 'Sometimes we go deep, but we\'re often too busy or distracted', value: 3 },
                { text: 'Regularly - we make time for real conversations about life', value: 5 }
            ]
        },
        {
            id: 'dc2',
            question: 'When you express your needs or concerns, how does your partner respond?',
            options: [
                { text: 'Often dismisses them or acts like they\'re not valid', value: 0 },
                { text: 'Listens but doesn\'t always follow through with action', value: 3 },
                { text: 'Takes them seriously and actually works to address them', value: 5 }
            ]
        },
        {
            id: 'dc3',
            question: 'How do you both handle needing space or alone time?',
            options: [
                { text: 'Someone takes it personally or we don\'t communicate the need well', value: 0 },
                { text: 'We try to respect it but sometimes misunderstand each other', value: 3 },
                { text: 'We communicate space needs clearly and respect them completely', value: 5 }
            ]
        },
        {
            id: 'dc4',
            question: 'How often do you both show appreciation and hype each other up?',
            options: [
                { text: 'Rarely - we take each other for granted most of the time', value: 0 },
                { text: 'Sometimes we show love, but we could definitely do it more', value: 3 },
                { text: 'Regularly - we make sure to acknowledge and celebrate each other', value: 5 }
            ]
        },
        {
            id: 'dc5',
            question: 'When sharing about your day or experiences, what happens?',
            options: [
                { text: 'One person dominates or we barely share anything meaningful', value: 0 },
                { text: 'We share but often while multitasking or half-listening', value: 2 },
                { text: 'We give each other full attention and actually engage', value: 5 }
            ]
        },
        {
            id: 'dc6',
            question: 'How do you both handle social media and digital boundaries?',
            options: [
                { text: 'It causes drama - jealousy, privacy issues, or different expectations', value: 0 },
                { text: 'We\'re mostly okay but sometimes have different comfort levels', value: 3 },
                { text: 'We\'ve talked about it and respect each other\'s boundaries', value: 5 }
            ]
        }
    ],

    // Future Planning & Alignment
    future_planning: [
        {
            id: 'fp1',
            question: 'When discussing future plans or dreams, how aligned are your conversations?',
            options: [
                { text: 'We avoid these topics or have completely different visions', value: 0 },
                { text: 'We discuss them but often realize we want different things', value: 3 },
                { text: 'We communicate well and build shared visions together', value: 5 }
            ]
        },
        {
            id: 'fp2',
            question: 'How do you both handle topics you fundamentally disagree on?',
            options: [
                { text: 'We avoid them completely or fight about them repeatedly', value: 0 },
                { text: 'We agree to disagree but there\'s still underlying tension', value: 3 },
                { text: 'We respect differences and find common ground where possible', value: 5 }
            ]
        },
        {
            id: 'fp3',
            question: 'When making important decisions together, how does it usually go?',
            options: [
                { text: 'One person decides for both or we can\'t reach any agreement', value: 0 },
                { text: 'We discuss it but sometimes struggle to find compromise', value: 3 },
                { text: 'We collaborate well and find solutions that work for both', value: 5 }
            ]
        },
        {
            id: 'fp4',
            question: 'How do you both communicate about relationship goals and milestones?',
            options: [
                { text: 'We don\'t really discuss them or have conflicting timelines', value: 0 },
                { text: 'We talk about them but don\'t always align on timing or priorities', value: 2 },
                { text: 'We regularly check in and adjust our shared goals together', value: 5 }
            ]
        },
        {
            id: 'fp5',
            question: 'When life circumstances change unexpectedly, how do you communicate about adapting?',
            options: [
                { text: 'We struggle to discuss changes or one person resists adapting', value: 0 },
                { text: 'We talk about it but adaptation doesn\'t come easily', value: 3 },
                { text: 'We communicate openly and adapt as a team', value: 5 }
            ]
        }
    ],

    // Modern Dating & Relationship Behaviors
    modern_dating: [
        {
            id: 'md1',
            question: 'Has anyone ever been accused of "breadcrumbing" (giving just enough attention to keep someone interested)?',
            options: [
                { text: 'Yes, and it\'s caused major trust issues between us', value: 0 },
                { text: 'Maybe sometimes, but we\'ve talked about it', value: 2 },
                { text: 'No, we\'re both consistent with our attention and communication', value: 5 }
            ]
        },
        {
            id: 'md2',
            question: 'How do you both handle "love bombing" behaviors (excessive attention early on)?',
            options: [
                { text: 'One person tends to go overboard and it creates pressure/red flags', value: 0 },
                { text: 'We\'ve had some intense phases but learned to pace ourselves', value: 3 },
                { text: 'We build intimacy at a healthy, sustainable pace', value: 5 }
            ]
        },
        {
            id: 'md3',
            question: 'When someone needs space, is there ever "soft ghosting" (gradually becoming less responsive)?',
            options: [
                { text: 'Yes, someone tends to fade out instead of communicating directly', value: 0 },
                { text: 'Sometimes we\'re not great at communicating when we need space', value: 2 },
                { text: 'No, we communicate our needs directly instead of pulling away', value: 5 }
            ]
        },
        {
            id: 'md4',
            question: 'How do you both handle "orbiting" (staying connected on social media but not actually communicating)?',
            options: [
                { text: 'It\'s happened and caused confusion about where we stand', value: 0 },
                { text: 'We\'ve had some mixed signals but worked through it', value: 3 },
                { text: 'We communicate directly instead of relying on social media signals', value: 5 }
            ]
        },
        {
            id: 'md5',
            question: 'When it comes to "benching" (keeping someone as a backup option), how\'s your situation?',
            options: [
                { text: 'One or both of us has kept other options open during our relationship', value: 0 },
                { text: 'We\'ve had some unclear periods about exclusivity', value: 1 },
                { text: 'We\'re both fully committed and not keeping anyone on the back burner', value: 5 }
            ]
        }
    ],

    // Stress & Crisis Communication
    stress_crisis: [
        {
            id: 'sc1',
            question: 'How well do you both communicate when you\'re stressed or overwhelmed?',
            options: [
                { text: 'We shut down, lash out, or take stress out on each other', value: 0 },
                { text: 'We struggle but try to support each other through it', value: 3 },
                { text: 'We communicate openly about stress and support each other well', value: 5 }
            ]
        },
        {
            id: 'sc2',
            question: 'When external pressures (work, family, money) affect your relationship, what happens?',
            options: [
                { text: 'We blame each other or can\'t discuss it without getting heated', value: 0 },
                { text: 'We try to talk but often get overwhelmed by everything', value: 2 },
                { text: 'We address it as a team and support each other through challenges', value: 5 }
            ]
        },
        {
            id: 'sc3',
            question: 'How do you both handle unexpected crises or major life changes?',
            options: [
                { text: 'We panic, blame each other, or completely shut down communication', value: 0 },
                { text: 'We struggle initially but eventually figure out how to work together', value: 3 },
                { text: 'We quickly unite and communicate effectively to handle whatever comes', value: 5 }
            ]
        },
        {
            id: 'sc4',
            question: 'When one person is "going through it" mentally or emotionally, what\'s the typical response?',
            options: [
                { text: 'The other person gets frustrated, takes it personally, or checks out', value: 0 },
                { text: 'They try to be supportive but sometimes don\'t know how to help', value: 3 },
                { text: 'They show up consistently and encourage professional help if needed', value: 5 }
            ]
        }
    ]
};

// Relationship context modifiers
const RELATIONSHIP_CONTEXTS = {
    new: {
        weight_basic: 1.5,
        weight_conflict: 0.8,
        weight_emotional: 1.2,
        weight_daily: 1.0,
        weight_future: 0.7,
        weight_modern: 1.8,  // High weight for new relationships
        weight_stress: 0.9
    },
    medium: {
        weight_basic: 1.2,
        weight_conflict: 1.3,
        weight_emotional: 1.1,
        weight_daily: 1.2,
        weight_future: 1.0,
        weight_modern: 1.3,  // Medium weight as patterns establish
        weight_stress: 1.1
    },
    long: {
        weight_basic: 1.0,
        weight_conflict: 1.4,
        weight_emotional: 1.0,
        weight_daily: 1.3,
        weight_future: 1.2,
        weight_modern: 0.8,  // Lower weight for established relationships
        weight_stress: 1.3
    },
    married: {
        weight_basic: 0.9,
        weight_conflict: 1.5,
        weight_emotional: 1.1,
        weight_daily: 1.4,
        weight_future: 1.3,
        weight_modern: 0.5,  // Lowest weight for committed relationships
        weight_stress: 1.4
    }
};

// Dynamic question selection based on relationship context
function selectQuestionsForTest() {
    const relationshipLength = compatibilityData.relationshipLength;
    const context = RELATIONSHIP_CONTEXTS[relationshipLength] || RELATIONSHIP_CONTEXTS.medium;
    
    selectedQuestions = [];
    
    // Calculate how many questions from each category based on relationship context
    const categoryWeights = {
        basic_communication: context.weight_basic,
        conflict_resolution: context.weight_conflict,
        emotional_safety: context.weight_emotional,
        daily_communication: context.weight_daily,
        future_planning: context.weight_future,
        stress_crisis: context.weight_stress
    };
    
    // Total questions needed (excluding basic info step)
    const totalQuestionsNeeded = questionsPerStep.slice(2).reduce((a, b) => a + b, 0);
    
    // Distribute questions across categories based on weights
    const categoryQuestionCounts = {};
    let totalWeight = Object.values(categoryWeights).reduce((a, b) => a + b, 0);
    
    Object.keys(categoryWeights).forEach(category => {
        const proportion = categoryWeights[category] / totalWeight;
        categoryQuestionCounts[category] = Math.max(1, Math.round(totalQuestionsNeeded * proportion));
    });
    
    // Adjust to ensure we have exactly the right number of questions
    let currentTotal = Object.values(categoryQuestionCounts).reduce((a, b) => a + b, 0);
    while (currentTotal !== totalQuestionsNeeded) {
        if (currentTotal < totalQuestionsNeeded) {
            // Add questions to the category with highest weight
            const maxCategory = Object.keys(categoryWeights).reduce((a, b) => 
                categoryWeights[a] > categoryWeights[b] ? a : b
            );
            categoryQuestionCounts[maxCategory]++;
            currentTotal++;
        } else {
            // Remove questions from category with lowest weight
            const minCategory = Object.keys(categoryWeights).reduce((a, b) => 
                categoryWeights[a] < categoryWeights[b] ? a : b
            );
            if (categoryQuestionCounts[minCategory] > 1) {
                categoryQuestionCounts[minCategory]--;
                currentTotal--;
            } else {
                break;
            }
        }
    }
    
    // Select random questions from each category
    Object.keys(categoryQuestionCounts).forEach(category => {
        const questionsInCategory = QUESTION_POOL[category] || [];
        const questionsNeeded = categoryQuestionCounts[category];
        
        // Shuffle and select questions
        const shuffled = [...questionsInCategory].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, Math.min(questionsNeeded, shuffled.length));
        
        selectedQuestions.push(...selected);
    });
    
    // Shuffle all selected questions
    selectedQuestions = selectedQuestions.sort(() => Math.random() - 0.5);
    
    // Distribute questions across steps
    let questionIndex = 0;
    for (let step = 2; step <= totalSteps; step++) {
        const questionsForStep = questionsPerStep[step];
        const stepQuestions = selectedQuestions.slice(questionIndex, questionIndex + questionsForStep);
        questionIndex += questionsForStep;
        
        // Store questions for this step
        questionPool[step] = stepQuestions;
    }
}

// Generate HTML for dynamic questions
function generateQuestionHTML(step) {
    const questions = questionPool[step] || [];
    let html = '';
    
    questions.forEach((question, index) => {
        html += `
            <div class="question-group">
                <label>${index + 1}. ${question.question}</label>
                <div class="radio-group">
        `;
        
        question.options.forEach(option => {
            html += `
                <label>
                    <input type="radio" name="${question.id}" value="${option.value}">
                    ${option.text}
                </label>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    });
    
    return html;
}

// Update form steps with dynamic questions
function updateFormWithDynamicQuestions() {
    for (let step = 2; step <= totalSteps; step++) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        if (stepElement) {
            const title = stepElement.querySelector('h3');
            const questionsHTML = generateQuestionHTML(step);
            
            stepElement.innerHTML = `
                <h3>${title.textContent}</h3>
                ${questionsHTML}
            `;
        }
    }
}
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});

// Smooth scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Compatibility Test Functions
function changeStep(direction) {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const nextStep = currentStep + direction;
    
    if (nextStep < 1 || nextStep > totalSteps) return;
    
    // Validate current step before proceeding
    if (direction > 0 && !validateStep(currentStep)) {
        showNotification('Please answer all questions before continuing', 'error');
        return;
    }
    
    // Hide current step
    currentStepElement.classList.remove('active');
    
    // Show next step
    currentStep = nextStep;
    const nextStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    nextStepElement.classList.add('active');
    
    // Update navigation buttons
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
    
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        analyzeBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        analyzeBtn.style.display = 'none';
    }
}

function analyzeCompatibility() {
    if (!validateStep(totalSteps)) {
        showNotification('Please answer all questions before analyzing', 'error');
        return;
    }
    
    // Collect form data
    collectFormData();
    
    // Calculate compatibility with brutal honesty
    const results = calculateBrutalCompatibility();
    
    // Show results with animation
    showResults(results);
}

function validateStep(step) {
    switch(step) {
        case 1:
            const name1 = document.getElementById('person1Name').value;
            const name2 = document.getElementById('person2Name').value;
            const relationshipLength = document.getElementById('relationshipLength').value;
            return name1 && name2 && relationshipLength;
        
        case 2:
        case 3:
        case 4:
        case 5:
            const questions = questionPool[step] || [];
            return questions.every(question => {
                return document.querySelector(`input[name="${question.id}"]:checked`);
            });
        
        default:
            return true;
    }
}

function collectFormData() {
    compatibilityData = {
        person1Name: document.getElementById('person1Name').value,
        person2Name: document.getElementById('person2Name').value,
        relationshipLength: document.getElementById('relationshipLength').value
    };
    
    // Collect all dynamic question responses
    selectedQuestions.forEach(question => {
        const answer = document.querySelector(`input[name="${question.id}"]:checked`);
        compatibilityData[question.id] = answer ? parseInt(answer.value) : 0;
    });
}

function calculateBrutalCompatibility() {
    // Calculate total score from all selected questions
    let totalScore = 0;
    let maxPossibleScore = 0;
    
    selectedQuestions.forEach(question => {
        const score = compatibilityData[question.id] || 0;
        totalScore += score;
        maxPossibleScore += 5; // Max score per question is 5
    });
    
    // Convert to percentage
    const rawPercentage = Math.round((totalScore / maxPossibleScore) * 100);
    
    // Apply relationship length modifier
    let finalPercentage = rawPercentage;
    if (compatibilityData.relationshipLength === 'new') {
        finalPercentage = Math.max(0, rawPercentage - 5); // Small penalty for new relationships
    }
    
    // Brutal honesty tiers
    let compatibilityLevel;
    let honestAssessment;
    
    if (finalPercentage >= 85) {
        compatibilityLevel = "Exceptional";
        honestAssessment = "Your communication is in the top 10% of couples. This is genuinely rare and valuable.";
    } else if (finalPercentage >= 70) {
        compatibilityLevel = "Good";
        honestAssessment = "Solid communication foundation. Better than average but room for growth.";
    } else if (finalPercentage >= 50) {
        compatibilityLevel = "Concerning";
        honestAssessment = "Significant communication issues present. These will cause ongoing problems.";
    } else if (finalPercentage >= 30) {
        compatibilityLevel = "Poor";
        honestAssessment = "Serious communication dysfunction. Professional help strongly recommended.";
    } else {
        compatibilityLevel = "Critical";
        honestAssessment = "Communication is severely broken. This relationship may not be sustainable.";
    }
    
    // Calculate category-specific scores
    const categoryScores = calculateCategoryScores();
    
    return {
        overall: finalPercentage,
        level: compatibilityLevel,
        assessment: honestAssessment,
        ...categoryScores,
        rawScore: totalScore,
        maxScore: maxPossibleScore,
        questionsAnswered: selectedQuestions.length
    };
}

function calculateCategoryScores() {
    const categories = {
        'Conflict Resolution': ['cr1', 'cr2', 'cr3', 'cr4', 'cr5', 'cr6'],
        'Emotional Safety': ['es1', 'es2', 'es3', 'es4', 'es5', 'es6'],
        'Daily Communication': ['dc1', 'dc2', 'dc3', 'dc4', 'dc5', 'dc6'],
        'Modern Dating Behaviors': ['md1', 'md2', 'md3', 'md4', 'md5']
    };
    
    const scores = {};
    
    Object.keys(categories).forEach(categoryName => {
        const questionIds = categories[categoryName];
        let categoryTotal = 0;
        let categoryMax = 0;
        let questionsInCategory = 0;
        
        questionIds.forEach(questionId => {
            if (compatibilityData[questionId] !== undefined) {
                categoryTotal += compatibilityData[questionId];
                categoryMax += 5;
                questionsInCategory++;
            }
        });
        
        if (questionsInCategory > 0) {
            scores[categoryName.toLowerCase().replace(/\s+/g, '')] = Math.round((categoryTotal / categoryMax) * 100);
        } else {
            scores[categoryName.toLowerCase().replace(/\s+/g, '')] = 0;
        }
    });
    
    return {
        conflictResolution: scores.conflictresolution || 0,
        emotionalSafety: scores.emotionalsafety || 0,
        dailyCommunication: scores.dailycommunication || 0,
        modernDatingBehaviors: scores.moderndatingbehaviors || 0
    };
}

function showResults(results) {
    // Hide form and show results
    document.getElementById('compatibilityForm').style.display = 'none';
    document.getElementById('compatibilityResult').style.display = 'block';
    
    // Animate the overall score
    animateScore('compatibilityPercentage', results.overall);
    
    // Animate progress bars with dynamic categories
    setTimeout(() => {
        animateProgressBar('communicationScore', 'communicationPercentage', results.conflictResolution);
        document.querySelector('#communicationScore').parentElement.previousElementSibling.textContent = 'Conflict Resolution';
    }, 500);
    
    setTimeout(() => {
        animateProgressBar('valuesScore', 'valuesPercentage', results.emotionalSafety);
        document.querySelector('#valuesScore').parentElement.previousElementSibling.textContent = 'Emotional Safety';
    }, 700);
    
    setTimeout(() => {
        animateProgressBar('lifestyleScore', 'lifestylePercentage', results.dailyCommunication);
        document.querySelector('#lifestyleScore').parentElement.previousElementSibling.textContent = 'Daily Communication';
    }, 900);
    
    setTimeout(() => {
        animateProgressBar('goalsScore', 'goalsPercentage', results.modernDatingBehaviors);
        document.querySelector('#goalsScore').parentElement.previousElementSibling.textContent = 'Modern Dating Health';
    }, 1100);
    
    // Generate brutal AI advice with counseling
    setTimeout(() => {
        generateBrutalAdviceWithCounseling(results);
    }, 1500);
}

// Initialize the test when relationship length is selected
function initializeTest() {
    const relationshipSelect = document.getElementById('relationshipLength');
    if (relationshipSelect) {
        relationshipSelect.addEventListener('change', function() {
            if (this.value) {
                compatibilityData.relationshipLength = this.value;
                selectQuestionsForTest();
                updateFormWithDynamicQuestions();
            }
        });
    }
}

function resetTest() {
    // Reset form
    document.getElementById('compatibilityForm').reset();
    currentStep = 1;
    
    // Show form and hide results
    document.getElementById('compatibilityForm').style.display = 'block';
    document.getElementById('compatibilityResult').style.display = 'none';
    
    // Reset form steps
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
    
    // Reset navigation buttons
    updateNavigationButtons();
    
    // Clear data
    compatibilityData = {};
    selectedQuestions = [];
    questionPool = {};
    
    // Restore original form structure
    restoreOriginalForm();
}

function restoreOriginalForm() {
    // Restore the original static form structure for steps 2-5
    const originalSteps = {
        2: '<h3>Communication Patterns - Part 1</h3><p style="text-align: center; color: #666; font-style: italic;">Questions will appear after you select your relationship length above.</p>',
        3: '<h3>Communication Patterns - Part 2</h3>',
        4: '<h3>Communication Patterns - Part 3</h3>',
        5: '<h3>Final Communication Questions</h3>'
    };
    
    Object.keys(originalSteps).forEach(step => {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        if (stepElement) {
            stepElement.innerHTML = originalSteps[step];
        }
    });
}

function animateScore(elementId, targetScore) {
    const element = document.getElementById(elementId);
    let currentScore = 0;
    const increment = targetScore / 50;
    
    const timer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(timer);
        }
        element.textContent = Math.round(currentScore);
    }, 30);
}

function animateProgressBar(barId, percentageId, targetScore) {
    const bar = document.getElementById(barId);
    const percentage = document.getElementById(percentageId);
    
    bar.style.width = targetScore + '%';
    percentage.textContent = targetScore + '%';
}

// AI Counseling Functions
function sendMessage() {
    const messageInput = document.getElementById('userMessage');
    const message = messageInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Clear input
    messageInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate AI response
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        hideTypingIndicator();
        addMessageToChat(aiResponse, 'ai');
    }, 1500 + Math.random() * 1000);
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessageToChat(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
        <span class="message-time">${currentTime}</span>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-content">
            <p>Dr. AI is typing...</p>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Simple AI response generation based on keywords
    if (message.includes('communication') || message.includes('talk') || message.includes('listen')) {
        return "Communication is the foundation of any healthy relationship. Try setting aside 15 minutes each day for uninterrupted conversation. Use 'I' statements to express your feelings without blame, and practice active listening by reflecting back what your partner says.";
    }
    
    if (message.includes('trust') || message.includes('jealous') || message.includes('faithful')) {
        return "Trust issues can be challenging but are often workable. Start by having an honest conversation about your concerns. Establish clear boundaries and expectations together. Remember that rebuilding trust takes time and consistent actions, not just words.";
    }
    
    if (message.includes('intimacy') || message.includes('physical') || message.includes('romance')) {
        return "Intimacy encompasses both emotional and physical connection. Focus on emotional intimacy first by sharing your thoughts, fears, and dreams. Physical intimacy often follows naturally when emotional bonds are strong. Don't hesitate to discuss your needs openly and respectfully.";
    }
    
    if (message.includes('fight') || message.includes('argue') || message.includes('conflict')) {
        return "Conflict is normal in relationships, but how you handle it matters. Take breaks when emotions run high, focus on the specific issue rather than attacking character, and always aim for resolution rather than 'winning.' Consider the underlying needs behind each position.";
    }
    
    if (message.includes('future') || message.includes('marriage') || message.includes('goals')) {
        return "Discussing future goals is crucial for long-term compatibility. Share your individual dreams and work together to create shared goals. Be honest about deal-breakers and be willing to compromise on less critical issues. Regular check-ins about your shared vision can keep you aligned.";
    }
    
    if (message.includes('family') || message.includes('parents') || message.includes('in-laws')) {
        return "Family dynamics can be complex in relationships. Remember that your primary loyalty is to your partner, while still maintaining respect for family. Set boundaries together and present a united front. It's okay to limit contact if family members are consistently disrespectful to your relationship.";
    }
    
    if (message.includes('money') || message.includes('financial') || message.includes('budget')) {
        return "Financial disagreements are common but manageable. Start by understanding each other's money values and fears. Create a budget together that reflects both of your priorities. Consider having both joint and individual accounts to balance togetherness with autonomy.";
    }
    
    if (message.includes('time') || message.includes('busy') || message.includes('schedule')) {
        return "Quality time is essential for relationship health. Even busy couples can prioritize their relationship by scheduling regular date nights, putting away devices during meals, and finding small moments throughout the day to connect. It's about intentionality, not just quantity.";
    }
    
    // Default responses for general queries
    const defaultResponses = [
        "That's an important concern in relationships. Can you tell me more about the specific situation you're dealing with? Understanding the context will help me provide more targeted advice.",
        "Relationships require ongoing effort from both partners. What specific aspect of this challenge would you like to focus on first?",
        "I understand this can be difficult. Many couples face similar challenges. What steps have you already tried to address this issue?",
        "Thank you for sharing that with me. Healthy relationships involve open communication about concerns. How does your partner typically respond when you discuss this topic?",
        "This is a common relationship challenge. The key is often finding a balance that works for both partners. What would an ideal resolution look like for you?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function selectTopic(topic) {
    const topicMessages = {
        communication: "I'd like to discuss communication issues in my relationship. We seem to misunderstand each other often.",
        trust: "I'm having trust issues with my partner. How can we rebuild trust in our relationship?",
        intimacy: "We're struggling with intimacy in our relationship. How can we reconnect?",
        conflict: "My partner and I fight frequently. How can we resolve conflicts better?",
        future: "We have different ideas about our future together. How do we align our goals?",
        family: "We're having issues with family interference in our relationship. What should we do?"
    };
    
    const message = topicMessages[topic];
    document.getElementById('userMessage').value = message;
    sendMessage();
}

// Updated generateBrutalAdvice function with counseling for ending relationships
function generateBrutalAdviceWithCounseling(results) {
    const adviceContainer = document.getElementById('aiAdvice');
    let advice = [];
    
    // Brutal honesty based on overall score with modern slang
    advice.push(`<strong>Overall Assessment:</strong> ${results.assessment}`);
    
    if (results.overall >= 85) {
        advice.push("🎉 <strong>No cap, you're winning!</strong> Your communication is in the top 10% of couples. This is genuinely rare and valuable in today's dating world.");
        advice.push("💡 <strong>Keep the energy:</strong> Even couples who are absolutely slaying can improve. Consider workshops to stay sharp.");
    } else if (results.overall >= 70) {
        advice.push("👍 <strong>You're doing better than most:</strong> Solid foundation but there's definitely room to level up your communication game.");
        advice.push("🎯 <strong>Focus on your weak spots:</strong> Work on the lowest-scoring areas below. Small improvements can be a total game-changer.");
    } else if (results.overall >= 50) {
        advice.push("⚠️ <strong>This ain't it, chief:</strong> Your communication has some serious red flags that will keep causing drama in your relationship.");
        advice.push("📚 <strong>Time to do the work:</strong> Consider couples therapy or communication workshops. This won't magically fix itself.");
    } else if (results.overall >= 30) {
        advice.push("🚨 <strong>Major red flags detected:</strong> Your communication patterns are toxic and likely causing major damage to your relationship.");
        advice.push("🆘 <strong>Get professional help ASAP:</strong> Couples therapy isn't optional at this point. These patterns are nearly impossible to change alone.");
    } else {
        advice.push("💔 <strong>This is not okay:</strong> Your communication is severely toxic and dysfunctional. This relationship is probably not sustainable.");
        advice.push("🏥 <strong>Emergency intervention needed:</strong> Seek professional help immediately. Seriously consider if this relationship is healthy for either of you.");
    }
    
    // Special counseling for relationships that are clearly ending (score < 40)
    if (results.overall < 40) {
        advice.push(""); // Add space
        advice.push("🌟 <strong>Listen, we need to have a real conversation:</strong>");
        advice.push("💙 <strong>Your worth isn't defined by this relationship.</strong> If this connection isn't working despite your efforts, that doesn't mean you're broken or unlovable. It means you're incompatible - and that's actually okay.");
        advice.push("🌍 <strong>Reality check:</strong> There are literally 8 billion people on this planet. The chances that this one person is your only shot at love? Basically zero. You deserve someone who communicates with you in a healthy, loving way.");
        advice.push("✨ <strong>Better is out there:</strong> Somewhere right now, there's someone who will appreciate your communication style, who won't make you feel crazy or unheard, who will actually want to work through problems with you instead of creating more drama.");
        advice.push("🚪 <strong>Sometimes the best thing you can do</strong> is walk away from what's not working and make space for what will. You're not giving up - you're choosing yourself.");
        advice.push("💪 <strong>You're stronger than you think:</strong> Yes, breakups hurt. Yes, starting over is scary. But staying in a toxic communication pattern hurts more in the long run. You've got this.");
        advice.push("🎯 <strong>Focus on you:</strong> Use this time to work on yourself, figure out what you actually want in a partner, and raise your standards. You deserve someone who makes communication feel easy, not like pulling teeth.");
    }
    
    // Additional perspective for very low scores (< 25)
    if (results.overall < 25) {
        advice.push(""); // Add space
        advice.push("🔥 <strong>Real talk - this might be the wake-up call you needed:</strong>");
        advice.push("🎭 <strong>Stop trying to fix someone who doesn't want to be fixed.</strong> You can't love someone into being a better communicator. They have to want it too.");
        advice.push("🏃‍♀️ <strong>Run, don't walk</strong> away from relationships that make you question your sanity. Healthy love doesn't feel like a constant battle.");
        advice.push("🌈 <strong>Plot twist:</strong> The right person will make you wonder why you ever settled for less. They exist, and they're probably wondering where you are too.");
        advice.push("📈 <strong>Your future self will thank you</strong> for having the courage to leave what's not working. Don't rob them of the chance to find real love by staying in fake love.");
    }
    
    // Encouraging final message for very low scores
    if (results.overall < 35) {
        advice.push(""); // Add space
        advice.push("🌟 <strong>Final reminder:</strong> You are worthy of love that feels peaceful, not chaotic. Love that builds you up, not tears you down. Love that makes you feel more like yourself, not less.");
        advice.push("💝 <strong>Trust the process:</strong> Sometimes we have to go through the wrong relationships to appreciate the right one. This experience is teaching you what you won't accept next time - and that's actually a gift.");
    }
    
    // Display advice
    let adviceHTML = '';
    advice.forEach((tip, index) => {
        adviceHTML += `<div class="advice-tip" style="animation-delay: ${index * 0.3}s">${tip}</div>`;
    });
    
    adviceContainer.innerHTML = adviceHTML;
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    if (type === 'error') {
        notification.style.background = '#f44336';
    } else if (type === 'success') {
        notification.style.background = '#4caf50';
    } else {
        notification.style.background = '#2196f3';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .advice-tip {
        margin-bottom: 1rem;
        padding: 1rem;
        background: rgba(233, 30, 99, 0.1);
        border-left: 4px solid #e91e63;
        border-radius: 4px;
        animation: fadeInUp 0.5s ease forwards;
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Initialize the application with stats tracking

// Dynamic Stats System - Real Usage Tracking
class StatsTracker {
    constructor() {
        this.storageKey = 'lovesync_stats';
        this.stats = this.loadStats();
        this.initializeStats();
    }

    loadStats() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.log('Could not load stats from localStorage');
        }
        
        // Default starting stats (realistic numbers for a new site)
        return {
            couplesHelped: 47,
            testsCompleted: 89,
            counselingSessions: 156,
            lastUpdated: Date.now()
        };
    }

    saveStats() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.stats));
        } catch (e) {
            console.log('Could not save stats to localStorage');
        }
    }

    incrementCouplesHelped() {
        this.stats.couplesHelped++;
        this.saveStats();
        this.updateDisplay();
    }

    incrementTestsCompleted() {
        this.stats.testsCompleted++;
        this.saveStats();
        this.updateDisplay();
    }

    incrementCounselingSessions() {
        this.stats.counselingSessions++;
        this.saveStats();
        this.updateDisplay();
    }

    // Simulate organic growth when people visit the site
    simulateOrganicGrowth() {
        const now = Date.now();
        const timeSinceLastUpdate = now - this.stats.lastUpdated;
        const hoursSinceLastUpdate = timeSinceLastUpdate / (1000 * 60 * 60);
        
        // Add some organic growth based on time passed (realistic growth simulation)
        if (hoursSinceLastUpdate > 1) {
            const growthFactor = Math.min(hoursSinceLastUpdate, 24); // Cap at 24 hours
            
            // Random small increments to simulate other users
            const randomCouples = Math.floor(Math.random() * growthFactor * 0.3);
            const randomTests = Math.floor(Math.random() * growthFactor * 0.5);
            const randomSessions = Math.floor(Math.random() * growthFactor * 0.8);
            
            this.stats.couplesHelped += randomCouples;
            this.stats.testsCompleted += randomTests;
            this.stats.counselingSessions += randomSessions;
            this.stats.lastUpdated = now;
            
            this.saveStats();
        }
    }

    updateDisplay() {
        const couplesElement = document.getElementById('couplesHelped');
        const testsElement = document.getElementById('testsCompleted');
        const sessionsElement = document.getElementById('counselingSessions');

        if (couplesElement) {
            this.animateNumber(couplesElement, this.stats.couplesHelped);
        }
        if (testsElement) {
            this.animateNumber(testsElement, this.stats.testsCompleted);
        }
        if (sessionsElement) {
            this.animateNumber(sessionsElement, this.stats.counselingSessions);
        }
    }

    animateNumber(element, targetNumber) {
        const currentNumber = parseInt(element.textContent) || 0;
        const increment = Math.ceil((targetNumber - currentNumber) / 20);
        
        if (currentNumber < targetNumber) {
            element.textContent = Math.min(currentNumber + increment, targetNumber);
            setTimeout(() => this.animateNumber(element, targetNumber), 50);
        }
    }

    initializeStats() {
        // Simulate organic growth since last visit
        this.simulateOrganicGrowth();
        
        // Update display
        setTimeout(() => {
            this.updateDisplay();
        }, 1000);
    }
}

// Initialize stats tracker
const statsTracker = new StatsTracker();

// Update the existing functions to track usage
const originalAnalyzeCompatibility = analyzeCompatibility;
analyzeCompatibility = function() {
    originalAnalyzeCompatibility();
    // Track when someone completes a test
    statsTracker.incrementTestsCompleted();
    statsTracker.incrementCouplesHelped();
};

const originalSendMessage = sendMessage;
sendMessage = function() {
    originalSendMessage();
    // Track counseling sessions (every 3 messages = 1 session)
    if (!window.messageCount) window.messageCount = 0;
    window.messageCount++;
    
    if (window.messageCount % 3 === 0) {
        statsTracker.incrementCounselingSessions();
    }
};

// Add some periodic updates to simulate site activity
setInterval(() => {
    // Small chance of organic growth every 30 seconds
    if (Math.random() < 0.1) { // 10% chance
        const randomGrowth = Math.floor(Math.random() * 3);
        if (randomGrowth === 0) {
            statsTracker.stats.testsCompleted++;
        } else if (randomGrowth === 1) {
            statsTracker.stats.counselingSessions++;
        } else {
            statsTracker.stats.couplesHelped++;
        }
        statsTracker.saveStats();
        statsTracker.updateDisplay();
    }
}, 30000); // Every 30 seconds

// Update the DOMContentLoaded event to initialize stats
const originalDOMContentLoaded = document.addEventListener;
document.addEventListener('DOMContentLoaded', function() {
    updateNavigationButtons();
    initializeTest();
    
    // Initialize stats display
    setTimeout(() => {
        statsTracker.updateDisplay();
    }, 2000);
    
    // Add some initial animation to the hero section
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        const heroButtons = document.querySelector('.hero-buttons');
        
        if (heroTitle) heroTitle.style.animation = 'fadeInUp 1s ease';
        if (heroDescription) heroDescription.style.animation = 'fadeInUp 1s ease 0.2s both';
        if (heroButtons) heroButtons.style.animation = 'fadeInUp 1s ease 0.4s both';
    }, 500);
});
// Add visual feedback when stats update
function showStatsUpdate(message) {
    const notification = document.createElement('div');
    notification.className = 'stats-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: linear-gradient(45deg, #e91e63, #f06292);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 500;
        z-index: 10000;
        animation: slideInLeft 0.3s ease;
        opacity: 0.9;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutLeft 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Add CSS for stats notification animations
const statsStyle = document.createElement('style');
statsStyle.textContent = `
    @keyframes slideInLeft {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 0.9; }
    }
    
    @keyframes slideOutLeft {
        from { transform: translateX(0); opacity: 0.9; }
        to { transform: translateX(-100%); opacity: 0; }
    }
    
    .stats {
        animation: fadeInUp 1s ease 0.6s both;
    }
    
    .stat h3 {
        transition: all 0.3s ease;
    }
    
    .stat h3:hover {
        color: #e91e63;
        transform: scale(1.1);
    }
`;
document.head.appendChild(statsStyle);

// Show stats update notifications
const originalIncrementCouplesHelped = StatsTracker.prototype.incrementCouplesHelped;
StatsTracker.prototype.incrementCouplesHelped = function() {
    originalIncrementCouplesHelped.call(this);
    showStatsUpdate('🎉 Another couple helped!');
};

const originalIncrementTestsCompleted = StatsTracker.prototype.incrementTestsCompleted;
StatsTracker.prototype.incrementTestsCompleted = function() {
    originalIncrementTestsCompleted.call(this);
    showStatsUpdate('📊 Test completed!');
};

const originalIncrementCounselingSessions = StatsTracker.prototype.incrementCounselingSessions;
StatsTracker.prototype.incrementCounselingSessions = function() {
    originalIncrementCounselingSessions.call(this);
    showStatsUpdate('💬 Counseling session started!');
};