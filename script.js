// Login Form Logic
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const loginButton = document.getElementById('login-button');
const loginMessage = document.getElementById('login-message');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Check credentials
    if (email === 'test@test.com' && password === '123456') {
        loginMessage.textContent = 'Login Successful';
        loginMessage.className = 'message success';
    } else {
        loginMessage.textContent = 'Invalid Credentials';
        loginMessage.className = 'message error';
    }
});

// Counter Logic
const counterValue = document.getElementById('counter-value');
const incrementButton = document.getElementById('increment-button');
let counter = 0;

incrementButton.addEventListener('click', function() {
    counter++;
    counterValue.textContent = counter;
});

// Todo List Logic
const todoInput = document.getElementById('todo-input');
const addTaskButton = document.getElementById('add-task-button');
const todoList = document.getElementById('todo-list');

function addTask() {
    const taskText = todoInput.value.trim();
    
    if (taskText === '') {
        return;
    }
    
    const listItem = document.createElement('li');
    listItem.textContent = taskText;
    
    todoList.appendChild(listItem);
    todoInput.value = '';
    todoInput.focus();
}

addTaskButton.addEventListener('click', addTask);

todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

