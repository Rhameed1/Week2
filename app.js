console.log('submit')
const form = document.querySelector('#signupForm');
const status = document.querySelector('#form-message');

const submitButton = document.querySelector('button[type="submit"]');

submitButton.disabled = true;

form.addEventListener('input', () => {
    if (form.checkValidity()) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }
});

form.addEventListener('submit',  (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    let title ;
    if (gender === 'Male') {
        title = 'Mr.';
    } else if (gender === 'Female') {
        title = 'Ms.';
    } else {
        title = 'Mx.';
    }
    alert(`Thank you for signing up, ${title} ${name}!`.trim());

    message.textContent = 'Account Created!';
});