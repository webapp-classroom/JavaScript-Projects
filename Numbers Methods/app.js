
const h2 = document.querySelector('h2');
const image = document.querySelector('img');

function toss(btn) {
    const randomNumber = Math.ceil(Math.random()  *2);

    if (
        (btn === 'head' && randomNumber === 1) ||
        (btn === 'tail' && randomNumber === 2)
    ) {
        h2.innerHTML = 'You won the toss!';
    } else {
        h2.innerHTML = 'You lost the toss!';
    }

    if (randomNumber === 1) {
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj_igI_tE6gO4YMeR71Wkob_E0JLAchYURh_N4Ob2nuQ&s=10";
    } else {
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZsE9dGlzFgTbbsm-7qLNlHgEa6AhMjMIKZeiY4-lOyg&s=10";
    }
}
