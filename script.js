// script.js - Tech Fest Portal

// Registration Form Validation & Progress
const registrationForm = document.getElementById('registrationForm');
const formProgress = document.getElementById('formProgress');
const requiredFields = ['name', 'email', 'phone', 'dob', 'photo', 'year', 'event'];

function updateProgress() {
    let filled = 0;
    requiredFields.forEach(id => {
        const el = registrationForm.querySelector(`[name='${id}']`);
        if (el && el.value && (el.type !== 'radio' || el.checked)) filled++;
    });
    formProgress.value = Math.round((filled / requiredFields.length) * 100);
}
registrationForm.addEventListener('input', updateProgress);
registrationForm.addEventListener('change', updateProgress);

registrationForm.addEventListener('submit', function(e) {
    let valid = true;
    requiredFields.forEach(id => {
        const el = registrationForm.querySelector(`[name='${id}']`);
        if (!el || !el.value || (el.type === 'radio' && !registrationForm.querySelector(`[name='${id}']:checked`))) {
            el && (el.style.borderColor = 'red');
            valid = false;
        } else {
            el && (el.style.borderColor = '#bdbdbd');
        }
    });
    // Email pattern
    const email = registrationForm.email.value;
    if (!/^([\w-.]+)@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
        registrationForm.email.style.borderColor = 'red';
        valid = false;
    }
    // Phone pattern
    const phone = registrationForm.phone.value;
    if (!/^\d{10}$/.test(phone)) {
        registrationForm.phone.style.borderColor = 'red';
        valid = false;
    }
    // File upload
    const fileInput = registrationForm.photo;
    if (fileInput.files.length) {
        const file = fileInput.files[0];
        if (!file.type.startsWith('image/')) {
            fileInput.style.borderColor = 'red';
            valid = false;
        }
        if (file.name.endsWith('.exe')) {
            fileInput.style.borderColor = 'red';
            valid = false;
        }
    }
    if (!valid) {
        e.preventDefault();
        alert('Please fill all required fields correctly.');
    }
});

// BMI Calculator (Plain JS)
document.getElementById('calcBMI').onclick = function() {
    const w = parseFloat(document.getElementById('bmiWeight').value);
    const h = parseFloat(document.getElementById('bmiHeight').value) / 100;
    let result = '';
    let category = '';
    if (w > 0 && h > 0) {
        const bmi = (w / (h * h)).toFixed(2);
        result = `Your BMI is ${bmi}`;
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal weight';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';
        document.getElementById('bmiResult').textContent = result;
        document.getElementById('bmiCategory').textContent = category;
        document.getElementById('bmiResult').style.animation = 'fadeInDown 0.7s';
        document.getElementById('bmiCategory').style.animation = 'fadeInDown 0.7s';
    } else {
        result = 'Please enter valid weight and height.';
        document.getElementById('bmiResult').textContent = result;
        document.getElementById('bmiCategory').textContent = '';
    }
};

// Currency Converter (jQuery)
$(document).ready(function() {
    $('#inrAmount').on('keyup change', function() {
        const inr = parseFloat($(this).val());
        let usd = '';
        if (inr > 0) {
            usd = 'USD $' + (inr * 0.012).toFixed(2);
        }
        $('#usdResult').text(usd);
    });
});

// Login Form (Demo Only)
document.getElementById('loginForm').onsubmit = function(e) {
    e.preventDefault();
    alert('Login feature is for demo only.');
};
