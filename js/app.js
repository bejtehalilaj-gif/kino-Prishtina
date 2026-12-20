"use strict";
// Të gjitha të dhënat janë të sajuara për projektin.
const films = [
  {id:1, title:"Përtej Yjeve", genre:"Fantashkencë", duration:110},
  {id:2, title:"Hapat e Fundit", genre:"Dramë", duration:95},
  {id:3, title:"Mbrëmje me Miq", genre:"Komedi", duration:100},
  {id:4, title:"Kodi i Humbur", genre:"Aksion", duration:120},
  {id:5, title:"Mbretëria e Erës", genre:"Animacion", duration:85}
];
const screenings = [
  {id:1, filmId:1, cinema:"Kino Qendra", date:"2026-12-20", time:"18:00", price:5.50, capacity:80},
  {id:2, filmId:2, cinema:"Kino Drita", date:"2026-12-20", time:"19:30", price:5.00, capacity:60},
  {id:3, filmId:3, cinema:"Kino Aurora", date:"2026-12-21", time:"17:00", price:4.50, capacity:70},
  {id:4, filmId:4, cinema:"Kino Horizont", date:"2026-12-21", time:"20:00", price:6.00, capacity:90},
  {id:5, filmId:5, cinema:"Kino Parku", date:"2026-12-22", time:"16:00", price:4.00, capacity:50}
];
const initialBookings = [
  {id:1, customer:"Vizitori 01", screeningId:1, quantity:2},
  {id:2, customer:"Vizitori 02", screeningId:2, quantity:1},
  {id:3, customer:"Vizitori 03", screeningId:3, quantity:3},
  {id:4, customer:"Vizitori 04", screeningId:4, quantity:2},
  {id:5, customer:"Vizitori 05", screeningId:5, quantity:4}
];
const STORAGE_KEY = "kino-prishtina-bookings-v1";
const get = id => document.getElementById(id);
const money = value => value.toFixed(2).replace(".", ",") + " €";
const getScreening = id => screenings.find(s => s.id === id);
const getFilm = screening => films.find(f => f.id === screening.filmId);
const normalize = text => text.toLowerCase().trim();
let storageWarning = false;
let editingId = null;

// Leximi i të dhënave të ruajtura; vargu bosh ruhet si varg bosh.
function loadBookings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const data = JSON.parse(stored);
      if (Array.isArray(data) && data.every(b => Number.isInteger(b.id) &&
        typeof b.customer === "string" && !!getScreening(b.screeningId) &&
        Number.isInteger(b.quantity) && b.quantity >= 1 && b.quantity <= 6)) return data;
    }
  } catch (error) { storageWarning = true; }
  return initialBookings.map(b => ({...b}));
}
let bookings = loadBookings();
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)); return true; }
  catch (error) { return false; }
}
function message(id, text, error = false) {
  const element = get(id);
  element.textContent = text;
  element.classList.toggle("error", error);
}
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function availableSeats(screeningId, excludeId = null) {
  const screening = getScreening(screeningId);
  let reserved = 0;
  for (const booking of bookings) {
    if (booking.screeningId === screeningId && booking.id !== excludeId) {
      reserved += booking.quantity;
    }
  }
  return screening.capacity - reserved;
}
function setupSelect() {
  for (const screening of screenings) {
    const option = make("option", getFilm(screening).title + " · " + screening.time);
    option.value = screening.id;
    get("screening").append(option);
  }
}
function renderFilms() {
  const search = normalize(get("film-search").value);
  const list = get("film-list");
  list.replaceChildren();
  let count = 0;
  for (const screening of screenings) {
    const film = getFilm(screening);
    if (!normalize(film.title + " " + screening.cinema + " " + film.genre).includes(search)) continue;
    const card = make("article", undefined, "film-card");
    const cover = make("div", undefined, "film-cover tone-" + (film.id - 1));
    cover.append(make("span", film.title));
    const info = make("div", undefined, "film-info");
    info.append(make("p", film.genre + " · " + film.duration + " min"),
      make("p", screening.cinema), make("p", screening.date + " · " + screening.time),
      make("p", availableSeats(screening.id) + " vende të lira"),
      make("p", money(screening.price) + " / biletë", "price"));
    const button = make("button", "Rezervo", "button secondary");
    button.type = "button";
    button.addEventListener("click", () => {
      resetForm();
      get("screening").value = String(screening.id);
      updateEstimate();
      get("customer").focus();
      get("rezervimi").scrollIntoView({block:"start"});
    });
    info.append(button); card.append(cover, info); list.append(card); count++;
  }
  get("film-empty").hidden = count !== 0;
}
function renderBookings() {
  const search = normalize(get("booking-search").value);
  const list = get("booking-list");
  list.replaceChildren();
  let visible = 0, quantity = 0, total = 0;
  for (const booking of bookings) {
    const screening = getScreening(booking.screeningId);
    const film = getFilm(screening);
    const subtotal = screening.price * booking.quantity;
    quantity += booking.quantity; total += subtotal;
    if (!normalize(booking.customer + " " + film.title).includes(search)) continue;
    const row = make("tr");
    row.append(make("td", booking.customer), make("td", film.title),
      make("td", booking.quantity), make("td", money(subtotal)));
    const actions = make("td", undefined, "actions");
    const edit = make("button", "Ndrysho", "small");
    const remove = make("button", "Fshi", "small danger");
    edit.type = remove.type = "button";
    edit.addEventListener("click", () => startEdit(booking.id));
    remove.addEventListener("click", () => deleteBooking(booking.id));
    actions.append(edit, remove); row.append(actions); list.append(row); visible++;
  }
  get("booking-empty").hidden = visible !== 0;
  get("booking-count").textContent = visible + " nga " + bookings.length + " rezervime";
  get("stat-reservations").textContent = bookings.length;
  get("stat-tickets").textContent = quantity;
  get("stat-total").textContent = money(total);
}
function render() { renderFilms(); renderBookings(); }
function updateEstimate() {
  const screening = getScreening(Number(get("screening").value));
  const quantity = Number(get("quantity").value);
  get("estimate").textContent = screening && Number.isInteger(quantity) && quantity >= 1 && quantity <= 6
    ? money(screening.price * quantity) : "—";
}
function resetForm() {
  editingId = null;
  get("booking-form").reset();
  get("form-title").textContent = "Rezervim i ri";
  get("save-button").textContent = "Ruaj rezervimin";
  get("cancel-edit").hidden = true;
  message("form-message", "");
  updateEstimate();
}
function startEdit(id) {
  const booking = bookings.find(b => b.id === id);
  editingId = id;
  get("customer").value = booking.customer;
  get("screening").value = String(booking.screeningId);
  get("quantity").value = booking.quantity;
  get("form-title").textContent = "Ndrysho rezervimin";
  get("save-button").textContent = "Ruaj ndryshimin";
  get("cancel-edit").hidden = false;
  message("form-message", "");
  updateEstimate();
  get("customer").focus();
  get("rezervimi").scrollIntoView({block:"start"});
}
function saveBooking(event) {
  event.preventDefault();
  const customer = get("customer").value.trim();
  const screeningId = Number(get("screening").value);
  const quantity = Number(get("quantity").value);
  if (customer.length < 2 || customer.length > 60) {
    message("form-message", "Emri duhet të ketë 2–60 karaktere.", true); return;
  }
  if (!getScreening(screeningId)) {
    message("form-message", "Zgjidh një shfaqje të vlefshme.", true); return;
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 6) {
    message("form-message", "Shkruaj një numër të plotë nga 1 deri në 6.", true); return;
  }
  if (quantity > availableSeats(screeningId, editingId)) {
    message("form-message", "Nuk ka vende të mjaftueshme.", true); return;
  }
  const wasEditing = editingId !== null;
  if (wasEditing) {
    bookings = bookings.map(b => b.id === editingId ? {id:b.id, customer, screeningId, quantity} : b);
  } else {
    const id = bookings.reduce((max, b) => Math.max(max, b.id), 0) + 1;
    bookings.push({id, customer, screeningId, quantity});
  }
  const saved = persist();
  resetForm();
  message("form-message", saved ? (wasEditing ? "Rezervimi u ndryshua." : "Rezervimi u shtua.") :
    "Rezervimi u ndryshua vetëm për këtë sesion. Ruajtja lokale dështoi.", !saved);
  render();
}
function deleteBooking(id) {
  if (!window.confirm("A dëshiron ta fshish këtë rezervim?")) return;
  bookings = bookings.filter(b => b.id !== id);
  if (editingId === id) resetForm();
  const saved = persist();
  message("list-message", saved ? "Rezervimi u fshi." : "U fshi vetëm për këtë sesion.", !saved);
  render();
}
setupSelect();
get("booking-form").addEventListener("submit", saveBooking);
get("cancel-edit").addEventListener("click", resetForm);
get("film-search").addEventListener("input", renderFilms);
get("booking-search").addEventListener("input", renderBookings);
get("screening").addEventListener("change", updateEstimate);
get("quantity").addEventListener("input", updateEstimate);
render();
if (storageWarning) message("list-message", "Ruajtja lokale nuk u lexua; u përdorën të dhënat fillestare.", true);
