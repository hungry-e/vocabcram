// Configuration
const SESSION_ROUNDS = 16;
const NEW_WORDS_COUNT = 15;
const REVIEW_WORDS_COUNT = 5;

class MatchGame {
    constructor() {
        // Get the last 15 words as "new words"
        const newWords = VOCAB_DATA.slice(-NEW_WORDS_COUNT);
        
        // Get review words from the remaining pool
        const reviewPool = VOCAB_DATA.slice(0, -NEW_WORDS_COUNT);
        const reviewWords = this.getRandomSample(reviewPool, Math.min(REVIEW_WORDS_COUNT, reviewPool.length));
        
        // Combine to create the session pool (20 words total)
        this.pool = [...newWords, ...reviewWords];
        
        // Initialize the deck for pseudo-random distribution
        this.deck = [];
        
        this.currentRoundNum = 0;
        this.currentRoundData = [];
        this.selectedJp = null;
        this.selectedEn = null;
        
        // DOM elements
        this.roundLabel = document.getElementById('roundLabel');
        this.kanjiSwitch = document.getElementById('kanjiSwitch');
        this.leftColumn = document.getElementById('leftColumn');
        this.rightColumn = document.getElementById('rightColumn');
        this.completionScreen = document.getElementById('completionScreen');
        
        // Event listeners
        this.kanjiSwitch.addEventListener('change', () => this.refreshDisplay());
        
        // Start the game
        this.startNewRound();
    }
    
    getRandomSample(array, count) {
        const shuffled = [...array].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }
    
    getNext5FromDeck() {
        // If deck has fewer than 5 cards, refill it
        if (this.deck.length < 5) {
            const newShuffle = [...this.pool].sort(() => Math.random() - 0.5);
            this.deck.push(...newShuffle);
        }
        
        // Take the top 5 cards
        const batch = this.deck.splice(0, 5);
        return batch;
    }
    
    startNewRound() {
        this.currentRoundNum++;
        
        if (this.currentRoundNum > SESSION_ROUNDS) {
            this.showCompletion();
            return;
        }
        
        this.roundLabel.textContent = `Round ${this.currentRoundNum}/${SESSION_ROUNDS}`;
        this.currentRoundData = this.getNext5FromDeck();
        this.refreshDisplay();
    }
    
    refreshDisplay() {
        // Clear columns
        this.leftColumn.innerHTML = '';
        this.rightColumn.innerHTML = '';
        
        // Reset selections
        this.selectedJp = null;
        this.selectedEn = null;
        
        const useKanji = this.kanjiSwitch.checked;
        
        // Shuffle the display order
        const shuffledJp = [...this.currentRoundData].sort(() => Math.random() - 0.5);
        const shuffledEn = [...this.currentRoundData].sort(() => Math.random() - 0.5);
        
        // Create Japanese buttons
        shuffledJp.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'btn jp-btn';
            btn.textContent = useKanji ? item.kanji : item.reading;
            btn.dataset.english = item.english;
            btn.dataset.reading = item.reading;
            btn.onclick = () => this.selectJp(item, btn);
            this.leftColumn.appendChild(btn);
        });
        
        // Create English buttons
        shuffledEn.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'btn en-btn';
            btn.textContent = item.english;
            btn.dataset.english = item.english;
            btn.onclick = () => this.selectEn(item, btn);
            this.rightColumn.appendChild(btn);
        });
    }
    
    playAudio(text) {
        // Use Web Speech API for Japanese pronunciation
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        }
    }
    
    selectJp(item, btn) {
        this.selectedJp = { item, btn };
        this.playAudio(item.reading);
        this.checkMatch();
    }
    
    selectEn(item, btn) {
        this.selectedEn = { item, btn };
        this.checkMatch();
    }
    
    checkMatch() {
        if (this.selectedJp && this.selectedEn) {
            if (this.selectedJp.item.english === this.selectedEn.item.english) {
                this.handleCorrect();
            } else {
                this.handleWrong();
            }
        }
    }
    
    handleCorrect() {
        const jpBtn = this.selectedJp.btn;
        const enBtn = this.selectedEn.btn;
        
        jpBtn.classList.add('correct');
        enBtn.classList.add('correct');
        jpBtn.disabled = true;
        enBtn.disabled = true;
        
        this.selectedJp = null;
        this.selectedEn = null;
        
        // Check if all pairs are matched
        const allButtons = this.leftColumn.querySelectorAll('.btn');
        const allDisabled = Array.from(allButtons).every(btn => btn.disabled);
        
        if (allDisabled) {
            setTimeout(() => this.startNewRound(), 600);
        }
    }
    
    handleWrong() {
        const jpBtn = this.selectedJp.btn;
        const enBtn = this.selectedEn.btn;
        
        jpBtn.classList.add('wrong');
        enBtn.classList.add('wrong');
        
        setTimeout(() => {
            jpBtn.classList.remove('wrong');
            enBtn.classList.remove('wrong');
            this.selectedJp = null;
            this.selectedEn = null;
        }, 500);
    }
    
    showCompletion() {
        this.leftColumn.innerHTML = '';
        this.rightColumn.innerHTML = '';
        this.completionScreen.classList.add('show');
    }
}

// Start the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MatchGame();
});
