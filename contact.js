const products = [];

const form = document.getElementById('contact-form');
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const email = document.getElementById('contact-email').value.trim();

    if (!validateContact(name, phone, email)) {
        return;
    }
});
