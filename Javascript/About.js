let buttons_Bio = document.querySelector('#Bio');
let buttons_Appearance = document.querySelector('#Appearance');
let buttons_Voicebank = document.querySelector('#Voicebank');

let content_Bio = document.querySelector('#bio');
let content_Appearance = document.querySelector('#appearance');
let content_Voicebank = document.querySelector('#voicebank');

content_Bio.style.display = 'block';
content_Appearance.style.display = 'none';
content_Voicebank.style.display = 'none';


buttons_Bio.addEventListener('click', () => {
    buttons_Bio.classList.add('active');
    buttons_Appearance.classList.remove('active');
    buttons_Voicebank.classList.remove('active');

    content_Bio.style.display = 'block';
    content_Appearance.style.display = 'none';
    content_Voicebank.style.display = 'none';

    
});

buttons_Appearance.addEventListener('click', () => {
    buttons_Appearance.classList.add('active');
    buttons_Bio.classList.remove('active');
    buttons_Voicebank.classList.remove('active');

    content_Appearance.style.display = 'block';
    content_Bio.style.display = 'none';
    content_Voicebank.style.display = 'none';
});

buttons_Voicebank.addEventListener('click', () => {
    buttons_Voicebank.classList.add('active');
    buttons_Bio.classList.remove('active');
    buttons_Appearance.classList.remove('active');

    content_Voicebank.style.display = 'block';
    content_Bio.style.display = 'none';
    content_Appearance.style.display = 'none';
});
