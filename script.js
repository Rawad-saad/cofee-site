// Year
document.getElementById("year").textContent = new Date().getFullYear();

// ScrollSpy
document.querySelectorAll('[data-bs-spy="scroll"]').forEach((spyEl) => {
  bootstrap.ScrollSpy.getInstance(spyEl) || new bootstrap.ScrollSpy(spyEl, {
    target: '#mainNav',
    offset: 80
  });
});

// Navbar shadow on scroll
const nav = document.getElementById('mainNav');
const toggleNavShadow = () => {
  if (window.scrollY > 10) nav.classList.add('shadow');
  else nav.classList.remove('shadow');
};
document.addEventListener('scroll', toggleNavShadow);
toggleNavShadow();

// Contact form validation + feedback
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity()) {
    e.stopPropagation();
  } else {
    contactStatus.classList.remove('d-none');
    contactForm.reset();
    setTimeout(() => contactStatus.classList.add('d-none'), 4000);
  }
  contactForm.classList.add('was-validated');
});

// Order form validation + status
const orderForm = document.getElementById('orderForm');
const orderStatus = document.getElementById('orderStatus');
orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!orderForm.checkValidity()) {
    e.stopPropagation();
  } else {
    orderStatus.classList.remove('d-none');
    setTimeout(() => orderStatus.classList.add('d-none'), 4000);
    orderForm.reset();
  }
  orderForm.classList.add('was-validated');
});

// Simple cart from "Add" buttons
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
let total = 0;

function formatCurrency(n) {
  return `$${n.toFixed(2)}`;
}

function addCartItem(name, price) {
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';
  li.textContent = name;
  const right = document.createElement('span');
  right.innerHTML = `
    <span class="me-3">${formatCurrency(price)}</span>
    <button class="btn btn-sm btn-outline-danger remove-item"><i class="bi bi-x"></i></button>
  `;
  li.appendChild(right);
  cartList.appendChild(li);

  total += price;
  cartTotal.textContent = formatCurrency(total);

  right.querySelector('.remove-item').addEventListener('click', () => {
    li.remove();
    total -= price;
    cartTotal.textContent = formatCurrency(total);
  });
}

document.querySelectorAll('.add-to-order').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-item');
    const price = parseFloat(btn.getAttribute('data-price'));
    addCartItem(name, price);
  });
});
