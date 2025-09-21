window.addEventListener('load', () => {
    let btnNav = document.querySelector('.nav__btn ');
    let pageBox = document.querySelector('.layout__pages');
    let nav = document.querySelector('.layout__list');
    let navItem = document.querySelectorAll('.list__item');
    let pagesItem = document.querySelectorAll('.pages__page');

    btnNav.addEventListener('click', () => {
        btnNav.classList.toggle('nav__btn--active');
        pageBox.classList.toggle('layout__pages--show');
        nav.classList.toggle('layout__list--show');
    })

    let activatePage = (index) => {
        pagesItem.forEach(page => {
            // se borran todas las clases active de la navegación
            page.classList.remove('pages__page--active');
        })
        // para que solo se ponga la clase active en la que se de click
        pagesItem[index].classList.add('pages__page--active');
    }

    navItem.forEach((item, index) => {
        item.addEventListener('click', () => {
            activatePage(index);
        })
    });

})