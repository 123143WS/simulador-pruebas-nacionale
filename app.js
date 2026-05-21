import questionsData from './questions.js';

// DOM Elements
const elements = {
    tabs: document.querySelectorAll('.tab-btn'),
    statTotal: document.getElementById('statTotal'),
    statCorrect: document.getElementById('statCorrect'),
    statIncorrect: document.getElementById('statIncorrect'),
    statScore: document.getElementById('statScore'),
    progressText: document.getElementById('progressText'),
    progressBar: document.getElementById('progressBar'),
    questionSection: document.getElementById('questionSection'),
    badgesRow: document.getElementById('badgesRow'),
    questionText: document.getElementById('questionText'),
    optionsGrid: document.getElementById('optionsGrid'),
    explanationBox: document.getElementById('explanationBox'),
    explanationText: document.getElementById('explanationText'),
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    questionCounter: document.getElementById('questionCounter'),
    btnShuffle: document.getElementById('btnShuffle'),
    btnRestart: document.getElementById('btnRestart'),
    btnViewExplanation: document.getElementById('btnViewExplanation'),
    explanationModal: document.getElementById('explanationModal'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    modalBodyText: document.getElementById('modalBodyText')
};

// State
let state = {
    subject: 'Todas',
    questions: [], // Current filtered list
    currentIndex: 0,
    answers: {} // questionId -> optionIndex
};

// Initialization
function init() {
    loadState();
    filterQuestions();
    setupEventListeners();
}

// State Persistence
function saveState() {
    localStorage.setItem('pruebasNacionalesState', JSON.stringify({
        answers: state.answers,
        subject: state.subject
    }));
}

function loadState() {
    const saved = localStorage.getItem('pruebasNacionalesState');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state.answers = parsed.answers || {};
            state.subject = parsed.subject || 'Todas';
            
            // Update active tab
            elements.tabs.forEach(tab => {
                if (tab.dataset.subject === state.subject) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
        } catch (e) {
            console.error("Could not load state");
        }
    }
}

// Logic functions
function filterQuestions() {
    let filtered = [...questionsData];
    if (state.subject !== 'Todas') {
        filtered = filtered.filter(q => q.subject === state.subject);
    }
    state.questions = filtered;
    
    // Ensure index is valid
    if (state.currentIndex >= state.questions.length) {
        state.currentIndex = 0;
    }
    
    renderAll();
}

function shuffleQuestions() {
    // Fisher-Yates shuffle on the current list
    for (let i = state.questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.questions[i], state.questions[j]] = [state.questions[j], state.questions[i]];
    }
    // Also shuffle options within each question
    state.questions.forEach(q => {
        // Deep copy options to avoid mutating original
        if (!q.shuffledOptions) {
            q.shuffledOptions = [...q.options];
        }
        for (let i = q.shuffledOptions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [q.shuffledOptions[i], q.shuffledOptions[j]] = [q.shuffledOptions[j], q.shuffledOptions[i]];
        }
    });
    state.currentIndex = 0;
    renderAll();
}

function getActiveOptions(q) {
    return q.shuffledOptions || q.options;
}

function restart() {
    if(confirm("¿Estás seguro de que quieres borrar todas tus respuestas y empezar de nuevo?")) {
        state.answers = {};
        state.currentIndex = 0;
        // Reset shuffled options
        state.questions.forEach(q => q.shuffledOptions = null);
        saveState();
        renderAll();
    }
}

function handleAnswer(questionId, optionIndex) {
    state.answers[questionId] = optionIndex;
    saveState();
    renderAll();
}

// Rendering
function renderAll() {
    renderStats();
    renderQuestion();
}

function renderStats() {
    const total = state.questions.length;
    let correct = 0;
    let incorrect = 0;

    state.questions.forEach(q => {
        const answerIndex = state.answers[q.id];
        if (answerIndex !== undefined) {
            const options = getActiveOptions(q);
            if (options[answerIndex].isCorrect) {
                correct++;
            } else {
                incorrect++;
            }
        }
    });

    const answered = correct + incorrect;
    const score = answered === 0 ? 0 : Math.round((correct / total) * 100);

    elements.statTotal.textContent = total;
    elements.statCorrect.textContent = correct;
    elements.statIncorrect.textContent = incorrect;
    elements.statScore.textContent = `${score}%`;

    const progressPercentage = total === 0 ? 0 : ((state.currentIndex + 1) / total) * 100;
    elements.progressBar.style.width = `${progressPercentage}%`;
    elements.progressText.textContent = total > 0 ? `Pregunta ${state.currentIndex + 1} de ${total}` : 'No hay preguntas';
    
    if (total > 0) {
        elements.questionCounter.textContent = `${state.currentIndex + 1} / ${total}`;
    } else {
        elements.questionCounter.textContent = `0 / 0`;
    }

    elements.btnPrev.disabled = state.currentIndex === 0 || total === 0;
    elements.btnNext.disabled = state.currentIndex === total - 1 || total === 0;
}

function renderQuestion() {
    if (state.questions.length === 0) {
        elements.questionSection.style.display = 'none';
        return;
    }
    
    elements.questionSection.style.display = 'block';
    const q = state.questions[state.currentIndex];
    const options = getActiveOptions(q);
    const answerIndex = state.answers[q.id];
    const hasAnswered = answerIndex !== undefined;

    // Badges
    elements.badgesRow.innerHTML = `
        <span class="badge badge-subject">${q.subject}</span>
        <span class="badge badge-topic">${q.topic}</span>
        ${q.isFrequent ? '<span class="badge badge-frequent"><i class="ph ph-star-fill"></i> Tema frecuente</span>' : ''}
    `;

    // Text
    elements.questionText.textContent = q.text;

    // Options
    elements.optionsGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        let stateClass = '';
        if (hasAnswered) {
            btn.disabled = true;
            if (idx === answerIndex) {
                stateClass = opt.isCorrect ? 'selected-correct' : 'selected-incorrect';
            } else if (opt.isCorrect) {
                stateClass = 'show-correct';
            }
        }
        
        if(stateClass) btn.classList.add(stateClass);
        
        btn.innerHTML = `
            <span class="option-letter">${letters[idx]}.</span>
            <span class="option-text">${opt.text}</span>
            <div style="flex: 1"></div>
            ${stateClass === 'selected-correct' || stateClass === 'show-correct' ? '<i class="ph ph-check-circle" style="font-size: 1.25rem;"></i>' : ''}
            ${stateClass === 'selected-incorrect' ? '<i class="ph ph-x-circle" style="font-size: 1.25rem;"></i>' : ''}
        `;
        
        if (!hasAnswered) {
            btn.addEventListener('click', () => handleAnswer(q.id, idx));
        }
        
        elements.optionsGrid.appendChild(btn);
    });

    // Explanation
    if (hasAnswered) {
        elements.explanationBox.classList.remove('hidden');
        elements.explanationText.textContent = q.explanation;
        elements.btnViewExplanation.style.display = 'flex';
    } else {
        elements.explanationBox.classList.add('hidden');
        elements.btnViewExplanation.style.display = 'none';
    }
}

function openModal() {
    if (state.questions.length === 0) return;
    const q = state.questions[state.currentIndex];
    elements.modalBodyText.innerHTML = `
        <p><strong>Tema:</strong> ${q.topic}</p>
        <p style="margin-top: 1rem;">${q.explanation}</p>
        <p style="margin-top: 1rem; color: var(--text-muted); font-size: 0.875rem;">
            Este tipo de pregunta evalúa tu capacidad para identificar y aplicar conceptos de ${q.subject}.
            Asegúrate de repasar los principios fundamentales de esta área antes de la prueba.
        </p>
    `;
    elements.explanationModal.classList.remove('hidden');
}

function closeModal() {
    elements.explanationModal.classList.add('hidden');
}

// Events Setup
function setupEventListeners() {
    elements.tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            elements.tabs.forEach(t => t.classList.remove('active'));
            const clicked = e.target;
            clicked.classList.add('active');
            state.subject = clicked.dataset.subject;
            state.currentIndex = 0;
            saveState();
            filterQuestions();
        });
    });

    elements.btnPrev.addEventListener('click', () => {
        if (state.currentIndex > 0) {
            state.currentIndex--;
            renderAll();
        }
    });

    elements.btnNext.addEventListener('click', () => {
        if (state.currentIndex < state.questions.length - 1) {
            state.currentIndex++;
            renderAll();
        }
    });

    elements.btnShuffle.addEventListener('click', shuffleQuestions);
    elements.btnRestart.addEventListener('click', restart);
    elements.btnViewExplanation.addEventListener('click', openModal);

    // Modal
    elements.btnCloseModal.addEventListener('click', closeModal);
    elements.explanationModal.addEventListener('click', (e) => {
        if (e.target === elements.explanationModal) {
            closeModal();
        }
    });
}

// Start App
document.addEventListener('DOMContentLoaded', init);

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      }, err => {
        console.log('ServiceWorker registration failed: ', err);
      });
  });
}
