// ── CHATBOT (unchanged) ──────────────────────────────────────────
function toggleChat() {
  document.getElementById("chatWindow").classList.toggle("open");
}

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

function toggleTheme() {
  const body = document.body;
  const icon = document.getElementById("themeIcon");
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
  localStorage.setItem("theme", isLight ? "light" : "dark");
}

// Apply saved theme on load
(function () {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    document.getElementById("themeIcon").className = "fas fa-moon";
  }
})();

async function sendMessage() {
  const input = document.getElementById("input");
  const msg = input.value.trim();
  if (!msg) return;

  const messages = document.getElementById("messages");

  messages.innerHTML += `
    <div class="user-bubble">
      <div class="user-msg">${msg}</div>
    </div>`;

  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  const typingId = "typing-" + Date.now();
  messages.innerHTML += `
    <div class="bot-bubble" id="${typingId}">
      <i class="fas fa-robot bot-icon"></i>
      <div class="bot-msg">...</div>
    </div>`;
  messages.scrollTop = messages.scrollHeight;

  const res = await fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: msg })
  });

  const data = await res.json();
  const typingEl = document.getElementById(typingId);
  if (typingEl) typingEl.remove();

  messages.innerHTML += `
    <div class="bot-bubble">
      <i class="fas fa-robot bot-icon"></i>
      <div class="bot-msg">${marked.parse(data.reply)}</div>
    </div>`;

  messages.scrollTop = messages.scrollHeight;
}

// ── DATA ─────────────────────────────────────────────────────────
const placeData = {
  meenakshi: {
    name: "Meenakshi Amman Temple",
    tag: "Spiritual",
    tagClass: "tag",
    description: "Step into the enchanting Meenakshi Amman Temple, a marvel of Dravidian architecture adorned with intricate sculptures. Dedicated to goddess Meenakshi and her consort Sundareshwarar, it is one of the Paadal Petra Sthalams revered in Tamil Saiva literature of the 6th–9th century.",
    address: "Madurai Main, Madurai - 625001",
    timings: "5:00–12:00 & 16:00–22:00",
    entryFee: "Free (Camera ₹50)",
    rating: 5,
    duration: "2–3 Hours",
    lat: 9.9195, lng: 78.1193,
    img: "https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2023/12/21/a87540ce5aa169669e49bad274149709_1000x1000.jpg"
  },
  nayakkar: {
    name: "Thirumalai Nayakkar Mahal",
    tag: "History",
    tagClass: "tag",
    description: "A spectacular testament to Madurai's royal history, boasting majestic pillars, stunning domes, and intricate Indo-Saracenic detailing. The original palace complex was four times bigger than the present structure and was considered one of the wonders of the South.",
    address: "Mahal Area, Madurai - 625001",
    timings: "9:00–17:00 (All days)",
    entryFee: "₹50 (Indians), ₹200 (Foreigners)",
    rating: 4,
    duration: "1–2 Hours",
    lat: 9.9146, lng: 78.1208,
    img: "https://i.ytimg.com/vi/4YLDvh8wvmQ/sddefault.jpg"
  },
  gandhi: {
    name: "Gandhi Memorial Museum",
    tag: "History",
    tagClass: "tag",
    description: "Inaugurated by PM Jawaharlal Nehru on 15 April 1959, this museum preserves the legacy of the Mahatma including a part of the blood-stained garment worn by Gandhi when he was assassinated. Contains 124 rare photographs depicting various phases of Gandhi's life.",
    address: "Tamukkam Palace, Madurai - 625020",
    timings: "10:00–17:00 (Closed Fridays)",
    entryFee: "Free",
    rating: 4,
    duration: "1–2 Hours",
    lat: 9.9281, lng: 78.1281,
    img: "https://www.mkgandhi.org/images/madurai%20museum.jpg"
  },
  keeladi: {
    name: "Keeladi Archaeological Site",
    tag: "Archaeology",
    tagClass: "tag",
    description: "A significant archaeological site revealing insights into the ancient Sangam-era civilization. Excavations have uncovered artifacts like pottery, inscriptions, and urban planning structures dating back to 6th century BCE, indicating a highly advanced and literate society.",
    address: "Keeladi Village, Sivaganga Dist.",
    timings: "9:00–17:00 (Closed Mondays)",
    entryFee: "₹20 (Indians), ₹100 (Foreigners)",
    rating: 4,
    duration: "1–2 Hours",
    lat: 9.7667, lng: 78.7833,
    img: "https://media.assettype.com/outlooktraveller/2024-04/4516854d-3477-4f71-aaab-110ed8313df6/keeladi_musuem_1.jpg?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true"
  },
  alagar: {
    name: "Alagar Kovil",
    tag: "Spiritual",
    tagClass: "tag",
    description: "A famous temple dedicated to Lord Vishnu, known here as Kallazhagar. Nestled amidst the scenic Alagar Hills, it is renowned for its intricate architecture and serene surroundings. A key site during the annual Chithirai Festival.",
    address: "Alagar Hills, Madurai - 625301",
    timings: "6:00–12:00 & 16:00–20:00",
    entryFee: "Free",
    rating: 5,
    duration: "2 Hours",
    lat: 9.9902, lng: 78.2224,
    img: "https://live.staticflickr.com/4504/37467464386_5d5ef4b5cb_b.jpg"
  },
  kutladampatti: {
    name: "Kutladampatti Falls",
    tag: "Nature",
    tagClass: "tag nature-tag",
    description: "A beautiful waterfall located in the village of Kutladampatti near Vadipatti. Situated in a reserve forest managed by the Tamil Nadu Forest Department, the water falls from a height of about 27 metres (89 ft). Best visited during and after monsoon season.",
    address: "Kutladampatti, Vadipatti, Madurai",
    timings: "6:00–18:00 (All days)",
    entryFee: "₹10 per person",
    rating: 4,
    duration: "1–2 Hours",
    lat: 10.0667, lng: 78.2167,
    img: "https://i.ytimg.com/vi/SeLPXv_9HVQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC6CF53UGi0FeMTgC1i7nhC8Jd84Q"
  }
};

const foodData = {
  jigarthanda: {
    name: "Jigarthanda",
    tag: "Drink",
    description: "A popular, unique, and refreshing drink originating from Madurai. The name 'Jigarthanda' literally translates to 'cooling the heart' in Tamil. Made with milk, almond gum, nannari syrup, and ice cream — a must-try cold dessert drink that defines Madurai summers.",
    restaurant: "Famous Ice House & Murugan Idli Shop",
    price: "₹40 – ₹80",
    location: "North Chitrai Street & Town Hall Road, Madurai",
    img: "https://i0.wp.com/cookingfromheart.com/wp-content/uploads/2019/04/Jigarthanda-7.jpg?resize=720%2C540&ssl=1"
  },
  bunparotta: {
    name: "Bun Parotta",
    tag: "Street Food",
    description: "A layered, flaky flatbread (parotta) served with a side of spicy vegetable or meat curry, and often accompanied by a dollop of butter or a sprinkle of sugar. A beloved street food staple of Madurai found at every corner.",
    restaurant: "Amma Mess & Hotel Murugan",
    price: "₹30 – ₹60",
    location: "West Masi Street & Anna Nagar, Madurai",
    img: "https://www.mistay.in/travel-blog/content/images/2022/11/BunParotta.jpg"
  },
  mallipoidly: {
    name: "Mallipo Idly",
    tag: "Breakfast",
    description: "A signature dish from Madurai — a type of idly (steamed rice cake) infused with the sweetness of mallipoo, a fragrant syrup made from jaggery and ghee. Soft, fluffy, and uniquely flavored — a delightful local breakfast specialty.",
    restaurant: "Murugan Idli Shop (All branches)",
    price: "₹20 – ₹50",
    location: "West Masi Street, Madurai",
    img: "https://images.yourstory.com/cs/7/6f8dcd00-2d6d-11e9-aa97-9329348d4c3e/Untitled_design_(2)1564466136190.png"
  },
  karidosa: {
    name: "Kari Dosa",
    tag: "Non-Veg",
    description: "A beloved local specialty — a thin, crispy dosa wrapped around a flavorful, spicy mutton or chicken curry. Known for its unique blend of spices and the perfect balance of crispy dosa and juicy curry filling. A true Madurai breakfast experience.",
    restaurant: "Selvam Kari Dosa & Hotel Aariya Bhavan",
    price: "₹60 – ₹120",
    location: "Bypass Road & Kalavasal, Madurai",
    img: "https://images.slurrp.com/prod/articles/wo7tn1tzwb.webp"
  },
  muttonchukka: {
    name: "Mutton Chukka",
    tag: "Non-Veg",
    description: "A signature dish from Madurai. The mutton is slow-cooked to tender perfection with a rich blend of spices, resulting in a rich, intense flavor. Often served with idlis, dosas, or parotta — a true Madurai classic that every meat lover must try.",
    restaurant: "Amma Mess & Pandian Restaurant",
    price: "₹150 – ₹300",
    location: "Dindigul Road & Town Hall Road, Madurai",
    img: "https://www.lekhafoods.com/media/1051277/virudhunagar-mutton-sukka.jpg"
  }
};

const festivalData = {
  float: {
    name: "Float Festival",
    tag: "Festival",
    month: "January / February",
    duration: "2 Days",
    description: "Celebrated at Mariamman Teppakulam, this festival features beautifully decorated deities of Lord Sundareshwarar and Goddess Meenakshi floating on the large temple tank, accompanied by traditional music and grand festivities. A spectacular visual celebration unique to Madurai.",
    img: "https://th-i.thgim.com/public/incoming/rxk3rd/article66472237.ece/alternates/LANDSCAPE_1200/9864_4_2_2023_20_38_29_4_FLOATTEPPAKULAM_04.JPG"
  },
  chithirai: {
    name: "Chithirai Festival",
    tag: "Festival",
    month: "April (Tamil month of Chithirai)",
    duration: "30 Days",
    description: "An annual Tamil Hindu celebration in Madurai during April. Associated with the Meenakshi Temple, dedicated to goddess Meenakshi and her consort Sundareshvara. One of the grandest and longest festivals in Tamil Nadu, drawing millions of devotees.",
    img: "https://divineinfoguru.com/wp-content/uploads/2023/04/madurai-Chithirai-festival-2023-1024x683.jpg"
  },
  kalyanam: {
    name: "Meenakshi Kalyanam",
    tag: "Festival",
    month: "April (First 15 days of Chithirai)",
    duration: "15 Days",
    description: "The first 15 days of the Chithirai festival mark the coronation of Meenakshi as the divine ruler of Madurai and her celestial marriage to Sundareshvara. The next 15 days celebrate the journey of Kallazhagar from his temple to Meenakshi Amman Temple in Madurai.",
    img: "https://static.toiimg.com/thumb/msid-99950400,width-1070,height-580,imgsize-2100200,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg"
  },
  jallikattu: {
    name: "Jallikattu",
    tag: "Traditional Sport",
    month: "January (Mattu Pongal Day)",
    duration: "1 Day",
    description: "Also known as Eru Taḻuvuṭal and Manju-virattu, this traditional bull-taming event is practised in southern Tamil Nadu as part of Pongal celebrations. A symbol of Tamil pride, culture, and tradition that has been practiced for over 2,000 years.",
    img: "https://media.assettype.com/thequint/2020-01/c6d34212-23f9-4652-897f-45c1b41346e9/Jallikattu_5.jpg?auto=format,compress&fmt=webp&format=webp&w=1200&h=900&dpr=1.0"
  }
};

// ── MODAL LOGIC ──────────────────────────────────────────────────
function starsHTML(rating) {
  let s = "";
  for (let i = 1; i <= 5; i++) {
    s += `<i class="fas fa-star" style="color:${i <= rating ? '#fbbf24' : '#3a3a5a'}"></i>`;
  }
  return s;
}

function openModal(id, type) {
  const overlay = document.getElementById("modalOverlay");
  const modalImg = document.getElementById("modalImg");
  const modalBody = document.getElementById("modalBody");

  let html = "";

  if (type === "place") {
    const d = placeData[id];
    modalImg.src = d.img;
    modalImg.alt = d.name;
    html = `
      <span class="modal-tag ${d.tagClass}" style="margin-bottom:12px">${d.tag}</span>
      <h2>${d.name}</h2>
      <div style="margin-bottom:14px">${starsHTML(d.rating)}</div>
      <p class="modal-desc">${d.description}</p>
      <div class="modal-info-grid">
        <div class="modal-info-item"><span>📍 Address</span><strong>${d.address}</strong></div>
        <div class="modal-info-item"><span>🕐 Timings</span><strong>${d.timings}</strong></div>
        <div class="modal-info-item"><span>🎟️ Entry Fee</span><strong>${d.entryFee}</strong></div>
        <div class="modal-info-item"><span>⏱️ Visit Duration</span><strong>${d.duration}</strong></div>
      </div>
      <div class="modal-map">
        <iframe
          src="https://maps.google.com/maps?q=${d.lat},${d.lng}&z=15&output=embed"
          allowfullscreen loading="lazy">
        </iframe>
      </div>
      <div class="modal-actions">
        <a class="modal-btn-map" href="https://www.google.com/maps?q=${d.lat},${d.lng}" target="_blank">
          <i class="fas fa-map-marker-alt"></i> View on Map
        </a>
      </div>`;
  }

  else if (type === "food") {
    const d = foodData[id];
    modalImg.src = d.img;
    modalImg.alt = d.name;
    html = `
      <span class="modal-tag tag food-tag" style="margin-bottom:12px">${d.tag}</span>
      <h2>${d.name}</h2>
      <p class="modal-desc">${d.description}</p>
      <div class="modal-info-grid">
        <div class="modal-info-item"><span>🍽️ Famous At</span><strong>${d.restaurant}</strong></div>
        <div class="modal-info-item"><span>💰 Price Range</span><strong>${d.price}</strong></div>
        <div class="modal-info-item" style="grid-column:1/-1"><span>📍 Location</span><strong>${d.location}</strong></div>
      </div>`;
  }

  else if (type === "festival") {
    const d = festivalData[id];
    modalImg.src = d.img;
    modalImg.alt = d.name;
    html = `
      <span class="modal-tag tag festival-tag" style="margin-bottom:12px">${d.tag}</span>
      <h2>${d.name}</h2>
      <p class="modal-desc">${d.description}</p>
      <div class="modal-info-grid">
        <div class="modal-info-item"><span>📅 Month</span><strong>${d.month}</strong></div>
        <div class="modal-info-item"><span>⏳ Duration</span><strong>${d.duration}</strong></div>
      </div>`;
  }

  modalBody.innerHTML = html;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function closeModalOutside(e) {
  if (e.target.id === "modalOverlay") closeModal();
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// ── CONTACT MESSAGES ─────────────────────────────────────────────
const STORAGE_KEY = "madurai_messages";
const SHOW_LIMIT  = 3;
let showAll = false;

function getMessages() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveMessage(msg) {
  const msgs = getMessages();
  msgs.unshift(msg); // newest first
  localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
}

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    + " · " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function renderMessages() {
  const msgs    = getMessages();
  const list    = document.getElementById("umList");
  const empty   = document.getElementById("umEmpty");
  const footer  = document.getElementById("umFooter");
  const btn     = document.getElementById("umToggleBtn");

  list.innerHTML = "";

  if (msgs.length === 0) {
    empty.style.display = "block";
    footer.style.display = "none";
    return;
  }

  empty.style.display = "none";
  const visible = showAll ? msgs : msgs.slice(0, SHOW_LIMIT);

  visible.forEach(m => {
    const initial = m.name.trim().charAt(0).toUpperCase();
    const card = document.createElement("div");
    card.className = "um-card";
    card.innerHTML = `
      <div class="um-card-top">
        <div class="um-avatar">${initial}</div>
        <div class="um-meta">
          <div class="um-name">${escapeHTML(m.name)}</div>
          <div class="um-time">${formatTime(m.time)}</div>
        </div>
      </div>
      <div class="um-text">${escapeHTML(m.message)}</div>`;
    list.appendChild(card);
  });

  // Show/hide toggle button
  if (msgs.length > SHOW_LIMIT) {
    footer.style.display = "block";
    btn.innerHTML = showAll
      ? `Show Less <i class="fas fa-chevron-up"></i>`
      : `Show More <i class="fas fa-chevron-down"></i>`;
  } else {
    footer.style.display = "none";
  }
}

function toggleMessages() {
  showAll = !showAll;
  renderMessages();
}

function submitMessage(e) {
  e.preventDefault();
  const name    = document.getElementById("contactName").value.trim();
  const message = document.getElementById("contactMsg").value.trim();
  const error   = document.getElementById("formError");

  if (!name) { error.textContent = "Please enter your name."; return; }
  if (!message) { error.textContent = "Please enter a message."; return; }
  error.textContent = "";

  saveMessage({ name, message, time: new Date().toISOString() });
  renderMessages();

  document.getElementById("contactForm").reset();

  // Scroll to messages
  document.getElementById("userMessagesSection").scrollIntoView({ behavior: "smooth" });
}

function escapeHTML(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

// Load on page start
document.addEventListener("DOMContentLoaded", renderMessages);
