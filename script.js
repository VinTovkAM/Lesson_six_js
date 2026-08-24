let open__modal = document.querySelector("#open__modal");
let send__button = document.querySelector(".send__button");
let modal = document.querySelector(".modal");
let container = document.querySelector(".container");
let image__close = document.querySelector(".image__close");
let my_name = document.querySelector('#name');
let surname = document.querySelector('#surname');

function close () {
    modal.classList.remove("active");
    container.classList.remove("active");
    my_name.value = "";
    surname.value = "";
};

function open () {
    modal.classList.add("active");
    container.classList.add("active");
    send__button.removeAttribute("disabled");
};

open__modal.addEventListener('click', open);

container.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) {
        close();
    }
});
image__close.addEventListener('click', close);
send__button.addEventListener('click', (event) => {
    event.preventDefault()
    if (my_name.value === "" && surname.value === "") {
        let result = confirm("Оба поля пустые");
        if (result === true) {
            open();
        }
        else {
            close();
        }
    }
    else if (my_name.value === "") {
        let result = confirm("Поле имени пустое");
        if (result === true) {
            open();
        }
        else {
            close();
        }
    }
    else if (surname.value === "") {
        let result = confirm("Поле фамилии пустое");
        if (result === true) {
            open();
        }
        else {
            close();
        }
    }
    else {
        close();
    }
});