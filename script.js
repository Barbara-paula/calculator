// Calculator functionality
class Calculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetScreen = false;
        
        this.display = document.getElementById('user-input');
        this.buttons = document.querySelectorAll('button');
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.buttons.forEach(button => {
            button.addEventListener('click', () => {
                const buttonText = button.textContent;
                
                if (button.classList.contains('numbers')) {
                    this.handleNumber(buttonText);
                } else if (button.classList.contains('operations')) {
                    this.handleOperation(buttonText);
                }
            });
        });
    }
    
    handleNumber(number) {
        if (this.shouldResetScreen) {
            this.currentInput = '';
            this.shouldResetScreen = false;
        }
        
        if (number === '.' && this.currentInput.includes('.')) {
            return; // Prevent multiple decimal points
        }
        
        if (this.currentInput === '0' && number !== '.') {
            this.currentInput = number;
        } else {
            this.currentInput += number;
        }
        
        this.updateDisplay();
    }
    
    handleOperation(operation) {
        switch (operation) {
            case 'AC':
                this.clearAll();
                break;
            case 'DEL':
                this.deleteLast();
                break;
            case '=':
                this.calculate();
                break;
            case '+':
            case '-':
            case '*':
            case '/':
            case '%':
                this.setOperation(operation);
                break;
        }
    }
    
    setOperation(operation) {
        if (this.operation && this.previousInput && !this.shouldResetScreen) {
            this.calculate();
        }
        
        this.operation = operation;
        this.previousInput = this.currentInput;
        this.shouldResetScreen = true;
    }
    
    calculate() {
        if (!this.operation || !this.previousInput) {
            return;
        }
        
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result;
        
        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.currentInput = 'Error';
                    this.updateDisplay();
                    return;
                }
                result = prev / current;
                break;
            case '%':
                result = prev % current;
                break;
            default:
                return;
        }
        
        this.currentInput = result.toString();
        this.operation = null;
        this.previousInput = '';
        this.shouldResetScreen = true;
        this.updateDisplay();
    }
    
    clearAll() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetScreen = false;
        this.updateDisplay();
    }
    
    deleteLast() {
        if (this.currentInput.length === 1) {
            this.currentInput = '0';
        } else {
            this.currentInput = this.currentInput.slice(0, -1);
        }
        this.updateDisplay();
    }
    
    updateDisplay() {
        // Handle display overflow
        if (this.currentInput.length > 12) {
            if (this.currentInput.includes('.')) {
                this.currentInput = parseFloat(this.currentInput).toFixed(10);
            } else {
                this.currentInput = parseFloat(this.currentInput).toExponential(6);
            }
        }
        
        this.display.textContent = this.currentInput;
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
