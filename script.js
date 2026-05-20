const box1 = document.getElementById('box-1');

box1.addEventListener('click', (Event) => {
    box1.style.backgroundColor = "red"
    console.log('successfuly changed to red');

})
const box2 = document.getElementById('box-2');

box2.addEventListener('click', (Event) => {
    box2.style.backgroundColor = " blue"
    console.log('successfuly changed to blue');

})
const box3 = document.getElementById('box-3');

box3.addEventListener('click', (Event) => {
    box3.style.backgroundColor = "green"
    console.log('successfuly changed to green');

})
const box4 = document.getElementById('box-4');

box4.addEventListener('click', (Event) => {
    box4.style.backgroundColor = "yellow"
    console.log('successfuly changed to yellow');

})


const btn = document.getElementById('btn');

btn.addEventListener('click', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const greet = document.getElementById('greet');

    const nameValue = nameInput.value.trim();

    if (nameValue) {
        greet.textContent = `hello ${nameValue}`;
    } else {
        greet.textContent = 'hello';
    }

    console.log('Updated greet:', greet.textContent);
});
