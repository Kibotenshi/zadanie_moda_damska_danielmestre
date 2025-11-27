document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.product-details')) {
        initProductPage();
    }
    if (document.getElementById('contactForm')) {
        initContactForm();
    }
});
function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || '1';
    const products = {
        '1': {
            name: 'Bluzka Classic Fit',
            price: '89,99 PLN',
            colors: [
                { name: 'Czerwony', variant: 'wariant-1', baseImage: 'bluzka_cf_czerwony.jpg'},
                { name: 'Zielony', variant: 'wariant-2', baseImage: 'bluzka_cf_zielony.jpg'},
                { name: 'Niebieski', variant: 'wariant-3', baseImage: 'bluzka_cf_niebieski.jpg'}
            ]
        },
        '2': {
            name: 'Bluzka Oversize Comfort',
            price: '75,00 PLN',
            colors: [
                { name: 'Czerwony', variant: 'wariant-1', baseImage: 'bluzka_oc_czerwony.jpg'},
                { name: 'Zielony', variant: 'wariant-2', baseImage: 'bluzka_oc_zielony.jpg'},
                { name: 'Niebieski', variant: 'wariant-3', baseImage: 'bluzka_oc_niebieski.jpg'}
            ]
        },
        '3': {
            name: 'Bluzka Elegancka Satynowa',
            price: '119,50 PLN',
            baseImage: 'bluzka_es_czerwony.jpg',
            colors: [
{ name: 'Czerwony', variant: 'wariant-1', baseImage: 'bluzka_es_czerwony.jpg'},
                { name: 'Zielony', variant: 'wariant-2', baseImage: 'bluzka_es_zielony.jpg'},
                { name: 'Niebieski', variant: 'wariant-3', baseImage: 'bluzka_es_niebieski.jpg'}
            ]
        }
    };
    const product = products[productId];
    if (!product) return;

    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = product.price;
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = product.colors[0].baseImage;
    mainImage.className = product.colors[0].variant;
    generateThumbnails(product);
    generateColorOptions(product);
    const sizeButtons = document.querySelectorAll('.size-btn');
    const selectedSizeDisplay = document.getElementById('selectedSizeDisplay');

    sizeButtons.forEach(button => {
        button.addEventListener('click', function () {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const selectedSize = this.getAttribute('data-size');
            if (selectedSizeDisplay) {
                selectedSizeDisplay.textContent = 'Wybrany rozmiar: ' + selectedSize;
            }
            highlightSizeInTable(selectedSize);
        });
    });
    highlightSizeInTable('M');
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');

    decreaseBtn.addEventListener('click', function () {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });

    increaseBtn.addEventListener('click', function () {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue < 10) {
            quantityInput.value = currentValue + 1;
        }
    });
    const addToCartBtn = document.getElementById('addToCartBtn');
    const cartNotification = document.getElementById('cartNotification');

    addToCartBtn.addEventListener('click', function () {
        const selectedColorElement = document.querySelector('.color-option.active');
        const selectedColorName = selectedColorElement ? selectedColorElement.getAttribute('data-color-name') : 'Domyślny';
        const selectedSizeElement = document.querySelector('.size-btn.active');
        const selectedSize = selectedSizeElement ? selectedSizeElement.getAttribute('data-size') : 'M';
        const quantity = quantityInput.value;
        const productName = document.getElementById('productName').textContent;
        const productPrice = document.getElementById('productPrice').textContent;
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        const cartItem = {
            id: productId,
            name: productName,
            price: productPrice,
            color: selectedColorName,
            size: selectedSize,
            quantity: parseInt(quantity),
            timestamp: new Date().getTime()
        };

        cart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(cart));
        cartNotification.classList.add('show');
        setTimeout(() => {
            cartNotification.classList.remove('show');
        }, 3000);
        console.log('Dodano do koszyka:', cartItem);
    });
    window.currentProduct = product;
    window.currentProductId = productId;
}
function generateThumbnails(product) {
    const container = document.getElementById('thumbnailContainer');
    container.innerHTML = '';

    product.colors.forEach((color, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = color.baseImage;
        thumbnail.alt = color.name;
        thumbnail.className = 'thumbnail ' + color.variant + (index === 0 ? ' active' : '');
        thumbnail.setAttribute('data-variant', color.variant);
        thumbnail.setAttribute('data-color-name', color.name);

        thumbnail.addEventListener('click', function () {
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const mainImage = document.getElementById('mainProductImage');
            mainImage.src = color.baseImage;
            mainImage.className = this.getAttribute('data-variant');
            const colorOptions = document.querySelectorAll('.color-option');
            colorOptions.forEach((opt, i) => {
                if (i === Array.from(document.querySelectorAll('.thumbnail')).indexOf(this)) {
                    opt.classList.add('active');
                } else {
                    opt.classList.remove('active');
                }
            });
        });

        container.appendChild(thumbnail);
    });
}
function highlightSizeInTable(size) {
    const allRows = document.querySelectorAll('.size-table tbody tr');
    allRows.forEach(row => row.classList.remove('highlighted'));
    allRows.forEach(row => {
        const sizeCell = row.querySelector('td:first-child');
        if (sizeCell && sizeCell.textContent.trim() === size) {
            row.classList.add('highlighted');
        }
    });
}
function generateColorOptions(product) {
    const container = document.getElementById('colorOptionsContainer');
    container.innerHTML = '';

    product.colors.forEach((color, index) => {
        const colorOption = document.createElement('div');
        colorOption.className = 'color-option' + (index === 0 ? ' active' : '');
        colorOption.setAttribute('data-variant', color.variant);
        colorOption.setAttribute('data-color-name', color.name);

        const colorCircle = document.createElement('div');
        colorCircle.className = 'color-circle';

        const circleImg = document.createElement('img');
        circleImg.src = color.baseImage;
        circleImg.className = color.variant;
        circleImg.alt = color.name;

        colorCircle.appendChild(circleImg);

        const colorName = document.createElement('span');
        colorName.textContent = color.name;

        colorOption.appendChild(colorCircle);
        colorOption.appendChild(colorName);

        colorOption.addEventListener('click', function () {
            document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            const mainImage = document.getElementById('mainProductImage');
            mainImage.className = this.getAttribute('data-variant');
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach((thumb, i) => {
                if (i === Array.from(document.querySelectorAll('.color-option')).indexOf(this)) {
                    thumb.classList.add('active');
                } else {
                    thumb.classList.remove('active');
                }
            });
        });

        container.appendChild(colorOption);
    });
}
function initContactForm() {
    const form = document.getElementById('contactForm');
    const fileInput = document.getElementById('file');
    const fileName = document.getElementById('fileName');
    const formSuccess = document.getElementById('formSuccess');
    fileInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const fileSize = file.size / 1024 / 1024;

            if (fileSize > 2) {
                alert('Plik jest zbyt duży! Maksymalny rozmiar to 2MB.');
                this.value = '';
                fileName.textContent = 'Nie wybrano pliku';
            } else {
                fileName.textContent = file.name;
            }
        } else {
            fileName.textContent = 'Nie wybrano pliku';
        }
    });
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 9) {
            value = value.substring(0, 9);
        }

        if (value.length >= 6) {
            value = value.substring(0, 3) + '-' + value.substring(3, 6) + '-' + value.substring(6);
        } else if (value.length >= 3) {
            value = value.substring(0, 3) + '-' + value.substring(3);
        }

        e.target.value = value;
    });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value,
            file: fileInput.files[0]?.name || 'Brak pliku'
        };
        console.log('Formularz wysłany:', formData);
        formSuccess.classList.add('show');
        form.reset();
        fileName.textContent = 'Nie wybrano pliku';
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

