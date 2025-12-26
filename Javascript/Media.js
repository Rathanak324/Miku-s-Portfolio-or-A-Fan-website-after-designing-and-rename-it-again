let Button_Games = document.querySelector('#Games');
let Button_Concert = document.querySelector('#Concert');
let Button_Collaboration = document.querySelector('#Collab');
let Button_Movies = document.querySelector('#Movies');

let Content_Games = document.querySelector('.games');
let Content_Concert = document.querySelector('.concert');
let Content_Collaboration = document.querySelector('.collaboration');
let Content_Movies = document.querySelector('.movie');

Content_Games.style.display = 'block';
Content_Concert.style.display = 'none';
Content_Collaboration.style.display = 'none';
Content_Movies.style.display = 'none';

Button_Games.addEventListener('click', () => {
    Button_Games.classList.add('active');
    Button_Concert.classList.remove('active');
    Button_Collaboration.classList.remove('active');
    Button_Movies.classList.remove('active');

    Content_Games.style.display = 'block';
    Content_Concert.style.display = 'none';
    Content_Collaboration.style.display = 'none';
    Content_Movies.style.display = 'none';

});

Button_Concert.addEventListener('click', () => {
    Button_Games.classList.remove('active');
    Button_Concert.classList.add('active');
    Button_Collaboration.classList.remove('active');
    Button_Movies.classList.remove('active');

    Content_Games.style.display = 'none';
    Content_Concert.style.display = 'block';
    Content_Collaboration.style.display = 'none';
    Content_Movies.style.display = 'none';

});

Button_Collaboration.addEventListener('click', () => {
    Button_Games.classList.remove('active');
    Button_Concert.classList.remove('active');
    Button_Collaboration.classList.add('active');
    Button_Movies.classList.remove('active');

    Content_Games.style.display = 'none';
    Content_Concert.style.display = 'none';
    Content_Collaboration.style.display = 'block';
    Content_Movies.style.display = 'none';

});

Button_Movies.addEventListener('click', () => {
    Button_Games.classList.remove('active');
    Button_Concert.classList.remove('active');
    Button_Collaboration.classList.remove('active');
    Button_Movies.classList.add('active');

    Content_Games.style.display = 'none';
    Content_Concert.style.display = 'none';
    Content_Collaboration.style.display = 'none';
    Content_Movies.style.display = 'block';

});