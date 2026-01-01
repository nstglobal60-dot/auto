const services = [
  { name: "Engine Repair", description: "Full engine diagnostics and repair for all car models.", image: "images/Engine Repair.jpeg" },
  { name: "Oil Change", description: "Fast and reliable oil change services to keep your engine smooth.", image: "images/Oil Change.jpeg" },
  { name: "Brake Service", description: "Brake inspection, repair, and replacement.", image: "images/Brake Service.jpeg" },
  { name: "Tire Service", description: "Tire replacement, rotation, and alignment services.", image: "images/Tire Service.jpeg" },
  { name: "Battery Replacement", description: "High-quality battery replacement and check-ups.", image: "images/Battery Replacement.jpeg" },
  { name: "AC Repair", description: "Keep your car cool with professional air conditioning service.", image: "images/AC Repair.jpeg" }
  
];

const serviceList = document.getElementById("serviceList");

function displayServices() {
  services.forEach(service => {
    serviceList.innerHTML += `
      <div class="service">
        <img src="${service.image}" alt="${service.name}">
        <h3>${service.name}</h3>
        <p>${service.description}</p>
      </div>
    `;
  });
}

displayServices();

// Appointment form handling
const form = document.getElementById("appointmentForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const car = document.getElementById("car").value;
  const date = document.getElementById("date").value;

  message.innerText = `Thank you ${name}! Your appointment for ${car} on ${date} has been booked.`;
  form.reset();
});

// Testimonials Slider
let testimonialIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
  testimonials.forEach(t => t.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
}

function autoSlideTestimonials() {
  testimonialIndex++;
  if (testimonialIndex >= testimonials.length) {
    testimonialIndex = 0;
  }
  showTestimonial(testimonialIndex);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    testimonialIndex = index;
    showTestimonial(testimonialIndex);
  });
});

setInterval(autoSlideTestimonials, 4000);

const whatsappBtn = document.querySelector(".whatsapp-float");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const car = document.getElementById("car").value;
  const date = document.getElementById("date").value;

  const message = `Hello ProAuto Workshop, my name is ${name}. I want to book a repair for my ${car} on ${date}.`;

  whatsappBtn.href =
    "https://wa.me/2348012345678?text=" + encodeURIComponent(message);

  messageBox.innerText = "Click the WhatsApp button below to confirm your booking.";
});

// Advanced Booking Calendar
const bookingForm = document.getElementById("bookingForm");
const bookingResult = document.getElementById("bookingResult");

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("timeSlot").value;

  bookingResult.innerHTML = `
    ✅ <strong>Booking Confirmed!</strong><br><br>
    Name: ${name}<br>
    Phone: ${phone}<br>
    Service: ${service}<br>
    Date: ${date}<br>
    Time: ${time}
  `;

  bookingForm.reset();
});







