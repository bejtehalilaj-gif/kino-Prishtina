const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

class Elem {

    constructor(tag) {
        this.tagName = tag;
        this.children = [];
        this.value = '';
        this.textContent = '';
        this.hidden = false;
        this.listeners = {};
        this.classList = {
            toggle() {}
        };
    }

    append(...nodes) {
        this.children.push(...nodes);
    }

    replaceChildren() {
        this.children = [];
    }

    addEventListener(event, fn) {
        this.listeners[event] = fn;
    }

    focus() {}

    scrollIntoView() {}

    reset() {
        el.customer.value = '';
        el.screening.value = '';
        el.quantity.value = '1';
    }
}

const el = {};

const doc = {
    getElementById: id => el[id] ?? (el[id] = new Elem(id)),
    createElement: tag => new Elem(tag)
};

for (const match of fs.readFileSync("index.html", "utf8").matchAll(/id="([^"]+)"/g)) {
    doc.getElementById(match[1]);
}

let stored = {};

const storage = {
    getItem: k => stored[k] ?? null,
    setItem: (k, v) => stored[k] = v
};

const ctx = vm.createContext({
    document: doc,
    localStorage: storage,
    window: {
        confirm: () => true
    }
});

const source = fs.readFileSync("js/app.js", "utf8");

vm.runInContext(source, ctx);

const run = s => vm.runInContext(s, ctx);

function reset() {
    stored = {};

    run(`
        bookings = initialBookings.map(b => ({ ...b }));
        resetForm();
        get('film-search').value = '';
        get('booking-search').value = '';
        render();
    `);
}

function fill(name = 'Test 06', qty = '1', screen = '1') {
    doc.getElementById('customer').value = name;
    doc.getElementById('quantity').value = qty;
    doc.getElementById('screening').value = screen;

    run('saveBooking({ preventDefault() {} })');
}

function count(n, q, total) {
    assert.equal(el['stat-reservations'].textContent, n);
    assert.equal(el['stat-tickets'].textContent, q);

    if (total) {
        assert.equal(el['stat-total'].textContent, total);
    }
}

let output = [];

function test(id, fn) {
    try {
        reset();
        fn();
        output.push([id, 'PASS']);
    } catch (e) {
        output.push([id, 'FAIL ' + e.message]);
    }
}


// TC01 - Shfaqja dhe kërkimi i filmave

test('TC01', () => {
    assert.equal(el['film-list'].children.length, 5);

    el['film-search'].value = 'Përtej Yjeve';

    run('renderFilms()');

    assert.equal(el['film-list'].children.length, 1);
});


// TC02 - Shtimi i rezervimit

test('TC02', () => {
    fill();

    count(6, 13, '63,00 €');
});


// TC03 - Validimi i emrit

test('TC03', () => {
    fill('');

    count(5, 12);

    assert.match(
        el['form-message'].textContent,
        /Emri/
    );
});


// TC04 - Validimi i numrit të biletave

test('TC04', () => {

    for (const q of ['0', '7', '2.5', '']) {
        fill('Test', q);

        count(5, 12);

        assert.match(
            el['form-message'].textContent,
            /1 deri në 6/
        );
    }
});


// TC05 - Ndryshimi i rezervimit

test('TC05', () => {
    run('startEdit(1)');

    el.quantity.value = '6';

    run('saveBooking({ preventDefault() {} })');

    count(5, 16, '79,50 €');
});


// TC06 - Fshirja e rezervimit

test('TC06', () => {
    ctx.window.confirm = () => false;

    run('deleteBooking(1)');

    count(5, 12);

    ctx.window.confirm = () => true;

    run('deleteBooking(1)');

    count(4, 10, '46,50 €');
});


// TC07 - Kërkimi i rezervimeve

test('TC07', () => {
    el['booking-search'].value = 'Vizitori 03';

    run('renderBookings()');

    assert.equal(el['booking-list'].children.length, 1);

    el['booking-search'].value = 'zzzz';

    run('renderBookings()');

    assert.equal(el['booking-empty'].hidden, false);

    count(5, 12, '57,50 €');
});


// TC08 - Ruajtja në localStorage

test('TC08', () => {
    fill('Test Reload', '2');

    run(`
        bookings = loadBookings();
        render();
    `);

    count(6, 14);

    assert(
        run("bookings.some(b => b.customer === 'Test Reload')")
    );
});


// TC09 - Siguria gjatë shfaqjes së tekstit

test('TC09', () => {
    const val = '<img src=x onerror=alert(1)>';

    fill(val);

    assert.equal(
        el['booking-list'].children.at(-1).children[0].textContent,
        val
    );

    assert(!source.includes('.innerHTML'));
});


// Testimi i kapacitetit të sallës

test('Kapaciteti', () => {

    for (let i = 0; i < 13; i++) {
        fill('Test Kapacitet ' + i, '6');
    }

    count(18, 90);

    fill('Test Extra', '1');

    assert.match(
        el['form-message'].textContent,
        /Nuk ka vende/
    );

    count(18, 90);
});


// Shfaqja e rezultateve të testimit

for (const [id, res] of output) {
    console.log(id + '|' + res);
}

if (output.some(x => x[1] !== 'PASS')) {
    process.exitCode = 1;
}