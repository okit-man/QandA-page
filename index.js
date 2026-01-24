

// using selectors inside the element
const questions = document.querySelectorAll('.question');

questions.forEach(function (qustn) {
    // console.log (questions)
    const btns = qustn.querySelector('.question-button')
    // console.log(btns);
    btns.addEventListener('click', function() {
        questions.forEach(function (items) {
            // console.log(items);
            if(items !== qustn) {
                items.classList.remove('show-text');
            };
            
        });

        qustn.classList.toggle('show-text');
    });
    
})




