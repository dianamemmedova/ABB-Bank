const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
        menuBtn.classList.toggle('is-open');
        if (navLinks.classList.contains('show')) {
            menuBtn.textContent = '\u2715';
        } else {
            menuBtn.textContent = '\u2630';
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('show');
                menuBtn.classList.remove('is-open');
                menuBtn.textContent = '\u2630';
            }
        });
    });
}

function showTab(id) {
    document.querySelectorAll('.calc-grid').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-label').forEach(l => l.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    const labels = document.querySelectorAll('.tab-label');
    labels.forEach(label => {
        if (label.getAttribute('onclick') === `showTab('${id}')`) {
            label.classList.add('active');
        }
    });
}


function updateSlider() {
    document.querySelectorAll('.slider').forEach(s => {
        const p = ((s.value - s.min) / (s.max - s.min)) * 100;
        s.style.background = `linear-gradient(to right, rgb(61, 167, 61) ${p}%, #d3d3d3 ${p}%)`;
    });
}

function calcK() {
    const m = document.getElementById('k-mebleg').value;
    const t = document.getElementById('k-muddet').value;
    const f = document.getElementById('k-faiz').value;
    document.getElementById('k-m').textContent = m;
    document.getElementById('k-mud').textContent = t;
    document.getElementById('k-f').textContent = f;
    const r = (f / 100) / 12;
    const x = Math.pow(1 + r, t);
    document.getElementById('k-ay').textContent = ((m * r * x) / (x - 1)).toFixed(2);
}

function calcD() {
    const m = document.getElementById('d-mebleg').value;
    const activeBtn = document.querySelector('.dep-month-btn.active');
    const t = activeBtn ? parseInt(activeBtn.dataset.month) : 3;
    const currBtn = document.querySelector('.currency-btn.active');
    const curr = currBtn ? currBtn.dataset.currency : 'AZN';
    const currSymbol = curr === 'AZN' ? '₼' : '$';

    document.getElementById('d-m').textContent = m;
    document.getElementById('d-curr').textContent = currSymbol;
    document.getElementById('d-curr-min').textContent = currSymbol;
    document.getElementById('d-curr-max').textContent = currSymbol;
    document.getElementById('d-result-curr').textContent = currSymbol;
    document.getElementById('d-result-curr2').textContent = currSymbol;

    const annualRate = 0.08;
    const totalIncome = (m * annualRate * (t / 12)).toFixed(2);
    const monthlyIncome = ((m * annualRate) / 12).toFixed(2);

    document.getElementById('d-qaz').textContent = totalIncome;
    document.getElementById('d-ay').textContent = monthlyIncome;
    document.getElementById('d-faiz').textContent = (annualRate * 100).toFixed(0);
}

document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        calcD();
    });
});

document.querySelectorAll('.currency-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        calcD();
    });
});

document.querySelectorAll('.dep-month-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.dep-month-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        calcD();
    });
});

function calcA() {
    const q = document.getElementById('a-qiymet').value;
    const i = document.getElementById('a-ilkin').value;
    const t = document.getElementById('a-muddet').value;

    document.getElementById('a-q').textContent = q;
    document.getElementById('a-i').textContent = i;
    document.getElementById('a-mud').textContent = t;

    const k = q - (q * i / 100);
    document.getElementById('a-kr').textContent = k.toFixed(0);

    const r = 0.14 / 12;
    const x = Math.pow(1 + r, t);
    const monthly = ((k * r * x) / (x - 1));
    document.getElementById('a-ay').textContent = monthly.toFixed(2);
    document.getElementById('a-faiz').textContent = '14';

    const commission = Math.max((k * 0.005), 20);
    document.getElementById('a-kom').textContent = commission.toFixed(0);

    const total = (monthly * t) + commission + (q * i / 100);
    document.getElementById('a-umumi').textContent = total.toFixed(2);
}

document.querySelectorAll('.car-type-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.car-type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        calcA();
    });
});

function calcI() {
    const m = document.getElementById('i-mebleg').value;
    const y = document.getElementById('i-muddet').value;
    const activeBtn = document.querySelector('.ipoteka-rate-btn.active');
    const f = activeBtn ? activeBtn.dataset.rate : 8;
    const total = m - 1;

    document.getElementById('i-m').textContent = total;
    document.getElementById('i-m-display').textContent = m;
    document.getElementById('i-mud').textContent = y;
    document.getElementById('i-f-display').textContent = f;

    const t = y * 12;
    const r = (f / 100) / 12;
    const x = Math.pow(1 + r, t);
    document.getElementById('i-ay').textContent = ((m * r * x) / (x - 1)).toFixed(2);
}

document.querySelectorAll('.ipoteka-rate-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.ipoteka-rate-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        calcI();
    });
});

function convert() {
    const p1 = parseFloat(document.getElementById('pul1').value);
    const v1 = parseFloat(document.getElementById('val1').value); 
    const v2 = parseFloat(document.getElementById('val2').value); 


    if (isNaN(p1)) {
        document.getElementById('pul2').value = "";
        return;
    }

    let result = (p1 * v1) / v2;

    document.getElementById('pul2').value = result.toFixed(2);
}


const inputs = document.querySelectorAll('#pul1, #val1, #val2');
inputs.forEach(input => {
    input.addEventListener('input', convert);
    input.addEventListener('change', convert);
});
function swap() {
    const s1 = document.getElementById('val1');
    const s2 = document.getElementById('val2');
    [s1.value, s2.value] = [s2.value, s1.value];
    convert();
}

document.getElementById('k-mebleg').oninput = () => {
    calcK();
    updateSlider();
};
document.getElementById('k-muddet').oninput = () => {
    calcK();
    updateSlider();
};
document.getElementById('k-faiz').oninput = () => {
    calcK();
    updateSlider();
};
document.getElementById('d-mebleg').oninput = () => {
    calcD();
    updateSlider();
};
document.getElementById('a-qiymet').oninput = () => {
    calcA();
    updateSlider();
};
document.getElementById('a-ilkin').oninput = () => {
    calcA();
    updateSlider();
};
document.getElementById('a-muddet').oninput = () => {
    calcA();
    updateSlider();
};
document.getElementById('i-mebleg').oninput = () => {
    calcI();
    updateSlider();
};
document.getElementById('i-muddet').oninput = () => {
    calcI();
    updateSlider();
};
document.getElementById('pul1').oninput = convert;
document.getElementById('val1').onchange = convert;
document.getElementById('val2').onchange = convert;

document.addEventListener('DOMContentLoaded', () => {
    calcK();
    calcD();
    calcA();
    calcI();
    convert();
    updateSlider();
    showTab('tab2');
});

setInterval(() => {
    const slides = document.querySelectorAll('.slide');
    const activeSlideIndex = Array.from(slides).findIndex(s => s.classList.contains('active'));
    const nextSlideIndex = (activeSlideIndex + 1) % slides.length;

    slides.forEach((s, i) => {
        s.classList.toggle('active', i === nextSlideIndex);
    });
}, 5000);