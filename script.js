
/* =========================
   GLASS BAR MOUSE EFFECT
========================= */
const bars = document.querySelectorAll(".glass-bar");

if (window.innerWidth > 767 && bars.length) {
  let mouseX = 0, mouseY = 0;
  let ticking = false;

  document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 14;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 16;

    if (!ticking) {
      requestAnimationFrame(() => {
        bars.forEach((bar, index) => {
          const speed = (index + 1) * 0.10;
          bar.style.transform =
            `skewY(-18deg) translate(${mouseX * speed}px, ${mouseY * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  });
}


/* =========================
   HERO COUNTER ANIMATION
========================= */
const counters = document.querySelectorAll(".counter");
let counted = false;

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1600;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);

    counter.textContent = value + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target + suffix;
    }
  }

  requestAnimationFrame(update);
}

function runCounters() {
  if (counted) return;

  const statsSection = document.querySelector(".hero-stats");
  if (!statsSection) return;

  const rect = statsSection.getBoundingClientRect();

  if (rect.top < window.innerHeight - 40) {
    counters.forEach(animateCounter);
    counted = true;
  }
}

window.addEventListener("load", runCounters);
window.addEventListener("scroll", runCounters, { passive: true });


/* =========================
   MOBILE MENU
========================= */
// Mobile menu toggle - FIXED
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", function() {
    mobileNav.classList.toggle("show");
  });
  
  // Close mobile nav when clicking a link
  mobileNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("show");
    });
  });
}


/* =========================
   TESTIMONIAL SYSTEM
========================= */
const testimonials = [
  { text: "This was my first time using their service. The process was clearly explained.", name: "Ramesh Kumar", textKey: "testimonial.1.text", nameKey: "testimonial.1.name" },
  { text: "No hidden charges, very trustworthy experience.", name: "Keerthana S", textKey: "testimonial.2.text", nameKey: "testimonial.2.name" },
  { text: "Subscription made follow-ups easier.", name: "Arun Prakash", textKey: "testimonial.3.text", nameKey: "testimonial.3.name" },
  { text: "Smooth registration process.", name: "Sathish", textKey: "testimonial.4.text", nameKey: "testimonial.4.name" },
  { text: "Regular updates were helpful.", name: "Divya", textKey: "testimonial.5.text", nameKey: "testimonial.5.name" },
  { text: "Good results overall.", name: "Karthik", textKey: "testimonial.6.text", nameKey: "testimonial.6.name" },
  { text: "Very professional handling.", name: "Priya", textKey: "testimonial.7.text", nameKey: "testimonial.7.name" },
  { text: "They kept me informed.", name: "Manoj", textKey: "testimonial.8.text", nameKey: "testimonial.8.name" },
  { text: "Simple communication.", name: "Naveen", textKey: "testimonial.9.text", nameKey: "testimonial.9.name" }
];

let currentSlide = 0;
let testimonialSlides = [];

function getChunkSize() {
  if (window.innerWidth <= 767) return 1;
  if (window.innerWidth <= 1199) return 2;
  return 3;
}

function chunkTestimonials(data, size) {
  const chunks = [];
  for (let i = 0; i < data.length; i += size) {
    chunks.push(data.slice(i, i + size));
  }
  return chunks;
}

function renderTestimonials() {
  const track = document.getElementById("testimonialTrack");
  if (!track) return;

  testimonialSlides = chunkTestimonials(testimonials, getChunkSize());

  track.innerHTML = testimonialSlides.map(group => `
    <div class="testimonial-slide">
      ${group.map(item => `
        <div class="testimonial-card">
          <div class="stars">★★★★★</div>
          <p data-i18n="${item.textKey}">${item.text}</p>
          <strong data-i18n="${item.nameKey}">${item.name}</strong>
        </div>
      `).join("")}
    </div>
  `).join("");

  currentSlide = 0;
  updateSlider();
}

function updateSlider() {
  const track = document.getElementById("testimonialTrack");
  if (!track) return;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextTestimonial() {
  currentSlide = (currentSlide + 1) % testimonialSlides.length;
  updateSlider();
}

function prevTestimonial() {
  currentSlide =
    (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
  updateSlider();
}

renderTestimonials();
window.addEventListener("resize", renderTestimonials);


/* =========================
   REVEAL ANIMATION
========================= */
const revealElements = document.querySelectorAll(".reveal");

let revealTick = false;

function revealOnScroll() {
  if (!revealTick) {
    requestAnimationFrame(() => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          el.classList.add("show");
        }
      });
      revealTick = false;
    });
    revealTick = true;
  }
}

window.addEventListener("scroll", revealOnScroll, { passive: true });
window.addEventListener("load", revealOnScroll);


/* =========================
   SCROLL TO TOP BUTTON
========================= */
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.style.display = window.scrollY > 500 ? "block" : "none";
}, { passive: true });

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* =========================
   HEADER SHOW AFTER HERO
========================= */
const hero = document.querySelector("#home");
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (!hero || !header) return;

  const heroHeight = hero.offsetHeight;

  if (window.scrollY > heroHeight - 80) {
    header.classList.add("show");
  } else {
    header.classList.remove("show");
  }
}, { passive: true });


/* =========================
   SMOOTH SCROLL
========================= */
document.documentElement.style.scrollBehavior = "smooth";


/* =========================
   SUBSCRIPTION BUTTON LOGIC (FINAL FIXED)
========================= */
document.querySelectorAll(".subscribe-btn").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const card = this.closest(".price-card");
    if (!card) return;

    const planName = card.querySelector(".plan-name").innerText.trim();
    const price = this.dataset.price;

    const serviceSelect = document.getElementById("service");
    const messageBox = document.getElementById("message");

    if (serviceSelect) {
      serviceSelect.value = "Subscription Enquiry";
    }

    if (messageBox) {
      messageBox.value = `${planName} plan பற்றி மேலும் தெரிந்துகொள்ள வேண்டும்.`;
    }

    localStorage.setItem("selectedPlan", planName);
    localStorage.setItem("planAmount", price);

    window.location.href =
      "subscription.html?plan=" +
      encodeURIComponent(planName) +
      "&amount=" +
      price;
  });
});
/* =========================
   COMPLETE FIXED TRANSLATION SYSTEM WITH POPUP
========================= */

// Complete translations - MATCHES YOUR HTML data-i18n keys
const translations = {
  'en': {
    // Navigation
    "nav.overview": "Explore",
    "nav.services": "Services",
    "nav.plans": "Plans",
    "nav.benefits": "Benefits",
    "nav.testimonials": "Reviews",
    "nav.contact": "Contact",
    "nav.login": "Member Login",
    
    // Hero
    "hero.title.line1": "Prince Group of",
    "hero.title.line2": "Company",
    "hero.badge": "Trusted Registration & Subscription Services",
    "hero.subtitle.strong": "20+ branches across Kanyakumari district",
    "hero.subtitle.text": "The one trusted destination for documentation, registration, subscription benefits, and customer-focused support.",
    "hero.btn.explore": "Explore Services",
    "hero.btn.plans": "Subscription Plans",
    "hero.btn.contact": "Contact Us",
    "hero.stat1.label": "Branches Across District",
    "hero.stat2.label": "Years of Service Trust",
    "hero.stat3.label": "Customers Supported",

    // Overview
    "overview.eyebrow": "Why Customers Stay With Us",
    "overview.title": "Built for ",
    "overview.title.highlight": "Trust, Value & Long-Term Support",
    "overview.subtitle": "Our subscription model is designed to provide consistent value, reduced costs, clear communication, and a dependable documentation experience for every customer.",
    "overview.card1.title": "Trusted Documentation",
    "overview.card1.text": "We handle registration and documentation work with accuracy, clarity, and a process customers can rely on from start to finish.",
    "overview.card2.title": "Subscription Benefits",
    "overview.card2.text": "Flexible plans help customers save more, access faster assistance, and enjoy better value across repeated service needs.",
    "overview.card3.title": "We Stay With You",
    "overview.card3.text": "Our focus is not one-time service alone. We aim to build a strong, ongoing customer relationship through support and reliability.",

    // Services
    "services.eyebrow": "Our Expertise",
    "services.title": "Professional ",
    "services.title.highlight": "Documentation Services",
    "services.subtitle": "We provide complete documentation, legal processing, registration guidance, follow-up support, and customer assistance under one premium service platform.",

    "service.1.title": "Property Documentation Services",
    "service.1.desc": "Complete support for property transfer, deed preparation, and registration assistance.",
    "service.2.title": "Loan & Mortgage Services",
    "service.2.desc": "Professional support for home loan, mortgage, banking, and finance-related documentation.",
    "service.3.title": "Agreement & Contract Services",
    "service.3.desc": "Drafting and processing support for rental, lease, commercial, and contract agreements.",
    "service.4.title": "Legal & Verification Services",
    "service.4.desc": "Legal validation, document checks, and expert review services for safe documentation.",
    "service.5.title": "Registration & Government Services",
    "service.5.desc": "Support for official registration work and essential government-related documentation services.",
    "service.6.title": "Land & Revenue Services",
    "service.6.desc": "Land records, survey support, and revenue document assistance for property-related needs.",
    "service.7.title": "Business & Commercial Documentation",
    "service.7.desc": "Business registration and commercial compliance support for companies and enterprises.",
    "service.8.title": "Follow-up & Processing Services",
    "service.8.desc": "End-to-end status tracking, office follow-up, and process coordination for smoother completion.",
    "service.9.title": "Premium / Member Services",
    "service.9.desc": "Exclusive benefits, quicker handling, and dedicated support for subscribed customers.",
    "service.10.title": "Digital & Support Services",
    "service.10.desc": "Modern communication and digital support services for convenience, updates, and record access.",

    // Plans
    "plans.eyebrow": "Subscription Plans",
    "plans.title": "Choose the Right ",
    "plans.title.highlight": "Membership Plan",
    "plans.subtitle": "Flexible subscription plans designed to give customers better savings, priority service, and long-term value.",

    "plan.starter.badge": "STARTER",
    "plan.starter.name": "Quick Access",
    "plan.starter.price": "₹1",
    "plan.starter.period": "/ day",
    "plan.starter.desc": "Start small, experience smart. Perfect entry plan to explore our services with minimal cost.",
    "plan.starter.feature1": "Basic service access",
    "plan.starter.feature2": "Standard response support",
    "plan.starter.feature3": "Starter level benefits",
    "plan.starter.feature4": "Perfect for first-time users",
    "plan.starter.btn": "Get Started",

    "plan.prime.badge": "MOST CHOSEN",
    "plan.prime.name": "FastTrack",
    "plan.prime.price": "₹10",
    "plan.prime.period": "/ day",
    "plan.prime.desc": "Upgrade your experience with better savings and faster support — the most balanced plan.",
    "plan.prime.feature1": "Up to 40% savings advantage",
    "plan.prime.feature2": "Priority response support",
    "plan.prime.feature3": "Faster service processing",
    "plan.prime.feature4": "Best value for regular users",
    "plan.prime.btn": "Choose Smart",

    "plan.apex.badge": "PREMIUM",
    "plan.apex.name": "Express Priority",
    "plan.apex.price": "₹100",
    "plan.apex.period": "/ day",
    "plan.apex.desc": "Experience the highest level of service with maximum benefits, speed, and priority.",
    "plan.apex.feature1": "75% discount advantage",
    "plan.apex.feature2": "Top priority service access",
    "plan.apex.feature3": "Instant processing support",
    "plan.apex.feature4": "Exclusive premium benefits",
    "plan.apex.btn": "Go Premium",

    // Benefits
    "benefits.eyebrow": "Member Advantages",
    "benefits.title": "Why Customers Choose ",
    "benefits.title.highlight": "Subscription",
    "benefits.subtitle": "Our subscription plans are designed to deliver better value, faster service, and a more dependable documentation experience for every customer.",
    "benefits.main.eyebrow": "Premium Customer Experience",
    "benefits.main.title": "Smarter Savings, Priority Support, and Better Service Continuity",
    "benefits.main.text": "Customers who stay connected through subscription plans receive stronger value, more convenience, reduced fees, and better overall service consistency across every visit.",
    "benefits.point1.title": "Reduced Documentation Cost",
    "benefits.point1.text": "Customers can enjoy better pricing and stronger value compared to standard service visits.",
    "benefits.point2.title": "Priority Service Flow",
    "benefits.point2.text": "Subscription members receive quicker response handling and smoother support coordination.",
    "benefits.point3.title": "Long-Term Relationship Benefit",
    "benefits.point3.text": "Ongoing support helps customers continue their documentation needs with greater confidence and trust.",
    "benefits.mini1.title": "Faster Response",
    "benefits.mini1.text": "Customers get better communication flow and quicker action on service requests.",
    "benefits.mini2.title": "Better Value",
    "benefits.mini2.text": "Plans are designed to give stronger benefits than repeated one-time service usage.",
    "benefits.mini3.title": "Trusted Process",
    "benefits.mini3.text": "Clear handling, reliable guidance, and a consistent process build stronger trust.",
    "benefits.mini4.title": "Ongoing Support",
    "benefits.mini4.text": "Members stay connected with the company for smoother follow-up and service continuation.",

    // Testimonials
    "testimonials.eyebrow": "Customer Reviews",
    "testimonials.title": "What Customers Say ",
    "testimonials.title.highlight": "About Us",
    "testimonials.subtitle": "Real feedback from customers who experienced our documentation services, follow-up support, and subscription value.",

    "testimonial.1.text": "This was my first time using their service. The process was clearly explained.",
    "testimonial.1.name": "Ramesh Kumar",
    "testimonial.2.text": "No hidden charges, very trustworthy experience.",
    "testimonial.2.name": "Keerthana S",
    "testimonial.3.text": "Subscription made follow-ups easier.",
    "testimonial.3.name": "Arun Prakash",
    "testimonial.4.text": "Smooth registration process.",
    "testimonial.4.name": "Sathish",
    "testimonial.5.text": "Regular updates were helpful.",
    "testimonial.5.name": "Divya",
    "testimonial.6.text": "Good results overall.",
    "testimonial.6.name": "Karthik",
    "testimonial.7.text": "Very professional handling.",
    "testimonial.7.name": "Priya",
    "testimonial.8.text": "They kept me informed.",
    "testimonial.8.name": "Manoj",
    "testimonial.9.text": "Simple communication.",
    "testimonial.9.name": "Naveen",

    // Contact
    "contact.eyebrow": "Contact Us",
    "contact.title": "Let’s Help You ",
    "contact.title.highlight": "Faster",
    "contact.subtitle": "Reach out to our team for documentation services, subscription plans, follow-up support, and service consultation.",
    "contact.box.title": "Reach Our Support Team",
    "contact.box.text": "Connect with us for registration support, subscription details, office follow-up, and service guidance.",
    "contact.phone.label": "Phone Support",
    "contact.email.label": "Email Address",
    "contact.location.label": "Office Address",
    "contact.hours.label": "Working Hours",
    "contact.hours.value": "Monday to Saturday · 9:00 AM to 6:00 PM",
    "contact.branches": "Branches",
    "contact.customers": "Customers",
    "contact.response": "Response",
    "contact.form.title": "Send Your Enquiry",
    "contact.form.text": "Fill in your details and our team will contact you shortly with the right support.",
    "contact.form.name": "Full Name",
    "contact.form.phone": "Phone Number",
    "contact.form.email": "Email Address",
    "contact.form.service": "Service Type",
    "contact.form.message": "Message",
    "contact.form.submit": "Send Enquiry",
    "contact.form.note": "Your enquiry has been submitted successfully.",
    "contact.form.name.placeholder": "Enter your name",
    "contact.form.phone.placeholder": "Enter your mobile number",
    "contact.form.email.placeholder": "Enter your email",
    "contact.form.message.placeholder": "Tell us what support you need",

    // Footer
    "footer.brand": "Prince Groups",
    "footer.desc": "Trusted registration and subscription services with a customer-focused approach, better value plans, and dependable support across Kanniyakumari District.",
    "footer.quicklinks": "Quick Links",
    "footer.more": "More",
    "footer.contact": "Contact",
    "footer.copyright": "© 2026 Prince Groups. All rights reserved.",
    "footer.designed": "Designed for a premium customer service experience.",
    "footer.link.overview": "Overview",
    "footer.link.services": "Services",
    "footer.link.plans": "Plans",
    "footer.link.benefits": "Benefits",
    "footer.link.reviews": "Reviews",
    "footer.link.contact": "Contact",
    "footer.link.login": "Member Login"
  },
  'ta': {
    // Navigation
    "nav.overview": "ஆராய்க",
    "nav.services": "சேவைகள்",
    "nav.plans": "திட்டங்கள்",
    "nav.benefits": "நன்மைகள்",
    "nav.testimonials": "மதிப்புரைகள்",
    "nav.contact": "தொடர்பு",
    "nav.login": "உறுப்பினர் உள்நுழைவு",
    
    // Hero
    "hero.title.line1": "பிரின்ஸ்  குரூப்",
    "hero.title.line2": "நிறுவனம்",
    "hero.badge": "நம்பகமான பதிவு & சந்தா சேவைகள்",
    "hero.subtitle.strong": "கன்னியாகுமரி மாவட்டம் முழுவதும் 20+ கிளைகள் உள்ளன",
    "hero.subtitle.text": "ஆவணப் பணிகள், பதிவு சேவைகள், சந்தா நன்மைகள் மற்றும் வாடிக்கையாளர் ஆதரவுக்கான நம்பகமான ஒரே இடம்.",
    "hero.btn.explore": "எங்கள் சேவைகள்",
    "hero.btn.plans": "சந்தா திட்டங்கள்",
    "hero.btn.contact": "எங்களை அணுகுக",
    "hero.stat1.label": "மாவட்டம் முழுவதும் கிளைகள்",
    "hero.stat2.label": "சேவை நம்பிக்கையின் ஆண்டுகள்",
    "hero.stat3.label": "ஆதரவு பெற்ற வாடிக்கையாளர்கள்",

    // Overview
    "overview.eyebrow": "ஏன் எங்கள் சேவை?",
    "overview.title": "நம்பிக்கையுடன் தொடங்கி, ",
    "overview.title.highlight": "நீண்டநாள் மதிப்பை வழங்கும் சேவை",
    "overview.subtitle": "எங்கள் சந்தா முறை தெளிவான தகவல், குறைந்த செலவு மற்றும் நம்பகமான சேவையை வழங்க வடிவமைக்கப்பட்டுள்ளது.",
    "overview.card1.title": "நம்பகமான ஆவணப்படுத்தல்",
    "overview.card1.text": "நாங்கள் பதிவு மற்றும் ஆவணப்படுத்தல் பணிகளை துல்லியம், தெளிவு மற்றும் வாடிக்கையாளர்கள் நம்பக கூடிய செயல்முறையுடன் கையாளுகிறோம்.",
    "overview.card2.title": "சந்தா நன்மைகள்",
    "overview.card2.text": "நமனீய திட்டங்கள் வாடிக்கையாளர்களை அதிக சேமிப்பு, வேகமான உதவி மற்றும் பல சேவை தேவைகளில் சிறந்த மதிப்பு பெற உதவுகிறது.",
    "overview.card3.title": "நாங்கள் உங்களுடன் இருக்கிறோம்",
    "overview.card3.text": "ஒரு முறை சேவை மட்டுமல்ல, ஆதரவு மற்றும் நம்பகத்தன்மை மூலம் வலுவான, நீண்ட கால வாடிக்கையாளர் உறவை கட்ட நாங்கள் குறிவைக்கிறோம்.",

    // Services
    "services.eyebrow": "எங்களின் திறமை",
    "services.title": "நம்பகமான ",
    "services.title.highlight": " ஆவண பதிவு சேவைகள்",
    "services.subtitle": "ஒரு முதன்மை சேவை தளத்தின் கீழ் முழு ஆவணப்படுத்தல், சட்ட செயல்முறை, பதிவு வழிகாட்டுதல், பின்தொடர்தல் ஆதரவு மற்றும் வாடிக்கையாளர் உதவி வழங்குகிறோம்.",

    "service.1.title": "சொத்து ஆவணப்படுத்தல் சேவைகள்",
    "service.1.desc": "சொத்து மாற்றம், செயல் தயாரிப்பு மற்றும் பதிவு உதவிக்கான முழு ஆதரவு.",
    "service.2.title": "கடன் மற்றும் மானிய சேவைகள்",
    "service.2.desc": "வீட்டு கடன், மானிய, வங்கி மற்றும் நிதி தொடர்பான ஆவணப்படுத்தலுக்கான தொழிலாளர் ஆதரவு.",
    "service.3.title": "ஒப்பந்தம் மற்றும் ஒப்பந்த சேவைகள்",
    "service.3.desc": "வாடகை, குத்தகை, வணிக மற்றும் ஒப்பந்த ஒப்பந்தங்களுக்கான வரைவு மற்றும் செயல்முறை ஆதரவு.",
    "service.4.title": "சட்ட மற்றும் சரிபார்ப்பு சேவைகள்",
    "service.4.desc": "பாதுகாப்பான ஆவணப்படுத்தலுக்கான சட்ட சரிபார்ப்பு, ஆவண சரிபார்ப்புகள் மற்றும் நிபுணர் மதிப்பாய்வு சேவைகள்.",
    "service.5.title": "பதிவு மற்றும் அரசாங்க சேவைகள்",
    "service.5.desc": "அதிகாரப்பூர்வ பதிவு பணி மற்றும் அத்தியாவசிய அரசாங்க தொடர்பான ஆவணப்படுத்தல் சேவைகளுக்கான ஆதரவு.",
    "service.6.title": "நிலம் மற்றும் வருவாய் சேவைகள்",
    "service.6.desc": "சொத்து தொடர்பான தேவைகளுக்கு நில பதிவுகள், கணக்கெடுப்பு ஆதரவு மற்றும் வருவாய் ஆவண உதவி.",
    "service.7.title": "வணிக மற்றும் வணிக ஆவணப்படுத்தல்",
    "service.7.desc": "நிறுவனங்கள் மற்றும் நிறுவனங்களுக்கான வணிக பதிவு மற்றும் வணிக இணங்கல் ஆதரவு.",
    "service.8.title": "பின்தொடர்தல் மற்றும் செயல்முறை சேவைகள்",
    "service.8.desc": "மென்மையான முடிவுக்கு முடிவு முதல் முடிவு நிலை கண்காணிப்பு, அலுவலக பின்தொடர்தல் மற்றும் செயல்முறை ஒருங்கிணைப்பு.",
    "service.9.title": "பிரீமியம் / உறுப்பினர் சேவைகள்",
    "service.9.desc": "சந்தாதாரர்களுக்கு பிரத்யேக நன்மைகள், விரைவான கையாளுதல் மற்றும் அர்ப்பணிப்பு ஆதரவு.",
    "service.10.title": "டிஜிட்டல் மற்றும் ஆதரவு சேவைகள்",
    "service.10.desc": "வசதிக்கு, புதுப்பித்தல்களுக்கு மற்றும் பதிவு அணுகலுக்கு நவீன தகவல் தொடர்பு மற்றும் டிஜிட்டல் ஆதரவு சேவைகள்.",

    // Plans
    "plans.eyebrow": "சந்தா திட்டங்கள்",
    "plans.title": "சரியானதை தேர்வு செய்யுங்கள் ",
    "plans.title.highlight": "உறுப்பினர் திட்டம்",
    "plans.subtitle": "வாடிக்கையாளர்களுக்கு சிறந்த சேமிப்பு, முன்னுரிமை சேவை மற்றும் நீண்ட கால மதிப்பு வழங்க வடிவமைக்கப்பட்ட நெகிழ்வான சந்தா திட்டங்கள்.",

    "plan.starter.badge": "தொடங்குபவர்",
    "plan.starter.name": "விரைவு அணுகல்",
    "plan.starter.price": "₹1",
    "plan.starter.period": "/ நாள்",
    "plan.starter.desc": "சிறியதாக தொடங்கவும், புத்திசாலியாக அனுபவிக்கவும். எங்கள் சேவைகளை குறைந்த செலவில் ஆராய்வதற்கான சிறந்த நுழைய திட்டம்.",
    "plan.starter.feature1": "அடிப்படை சேவை அணுகல்",
    "plan.starter.feature2": "நிலையான பதிலளிப்பு ஆதரவு",
    "plan.starter.feature3": "தொடங்குபவர் அளவு நன்மைகள்",
    "plan.starter.feature4": "முதல் முறை பயனர்களுக்கு சிறந்தது",
    "plan.starter.btn": "தொடங்குக",

    "plan.prime.badge": "மிக தேர்ந்தெடுக்கப்பட்ட",
    "plan.prime.name": "விரைவு பாதை",
    "plan.prime.price": "₹10",
    "plan.prime.period": "/ நாள்",
    "plan.prime.desc": "சிறந்த சேமிப்பு மற்றும் வேகமான ஆதரவுடன் உங்கள் அனுபவை மேம்படுத்தவும் — மிகச் சாருடைய திட்டம்.",
    "plan.prime.feature1": "40% வரை சேமிப்பு நன்மை",
    "plan.prime.feature2": "முன்னுரிமை பதிலளிப்பு ஆதரவு",
    "plan.prime.feature3": "வேகமான சேவை செயலாக்கம்",
    "plan.prime.feature4": "வழக்கமான பயனர்களுக்கு சிறந்த மதிப்பு",
    "plan.prime.btn": "சிறந்த தேர்வு",

    "plan.apex.badge": "பிரீமியம்",
    "plan.apex.name": "அதிவேக அணுகல்",
    "plan.apex.price": "₹100",
    "plan.apex.period": "/ நாள்",
    "plan.apex.desc": "அதிகபட்ச நன்மைகள், வேகம் மற்றும் முன்னுரிமையுடன் உயர்தர சேவையை அனுபவிக்கவும்.",
    "plan.apex.feature1": "75% தள்ளுபடி நன்மை",
    "plan.apex.feature2": "மிக உயர்ந்த முன்னுரிமை சேவை",
    "plan.apex.feature3": "உடனடி செயலாக்க உதவி",
    "plan.apex.feature4": "தனிப்பட்ட பிரீமியம் நன்மைகள்",
    "plan.apex.btn": "பிரீமியம் பெறுங்கள்",

    // Benefits
    "benefits.eyebrow": "உறுப்பினர் நன்மைகள்",
    "benefits.title": "வாடிக்கையாளர்கள் ஏன் தேர்ந்தெடுக்கிறார்கள்",
    "benefits.title.highlight": "சந்தா",
    "benefits.subtitle": "எங்கள் சந்தா திட்டங்கள் சிறந்த மதிப்பு, விரைவான சேவை மற்றும் மிகவும் நம்பகமான ஆவணப்படுத்தல் அனுபவத்தை வழங்குவதற்காக வடிவமைக்கப்பட்டுள்ளன.",
    "benefits.main.eyebrow": "பிரீமியம் வாடிக்கையாளர் அனுபவம்",
    "benefits.main.title": "புத்திசாலியான சேமிப்புகள், முன்னுரிமை ஆதரவு மற்றும் சிறந்த சேவை தொடர்ச்சி",
    "benefits.main.text": "சந்தா திட்டங்கள் மூலம் இணைந்திருக்கும் வாடிக்கையாளர்களுக்கு வலுவான மதிப்பு, அதிக வசதி, குறைந்த கட்டணம் மற்றும் சிறந்த சேவை நிலைத்தன்மை கிடைக்கிறது.",
    "benefits.point1.title": "குறைந்த ஆவணப்படுத்தல் செலவு",
    "benefits.point1.text": "வாடிக்கையாளர்கள் நிலையான சேவை வருகைகளுடன் ஒப்பிடும்போது சிறந்த விலை மற்றும் வலுவான மதிப்பைப் பெறலாம்.",
    "benefits.point2.title": "முன்னுரிமை சேவை ஓட்டம்",
    "benefits.point2.text": "சந்தாதாரர்களுக்கு விரைவான பதிலளிப்பு கையாளுதல் மற்றும் மென்மையான ஆதரவு ஒருங்கிணைப்பு கிடைக்கிறது.",
    "benefits.point3.title": "நீண்ட கால உறவு நன்மை",
    "benefits.point3.text": "நடைபெறும் ஆதரவு வாடிக்கையாளர்களுக்கு அதிக நம்பிக்கை மற்றும் நம்பிக்கையுடன் தங்கள் ஆவணப்படுத்தல் தேவைகளை தொடர உதவுகிறது.",
    "benefits.mini1.title": "விரைவான பதில்",
    "benefits.mini1.text": "வாடிக்கையாளர்களுக்கு சிறந்த தகவல் தொடர்பு ஓட்டம் மற்றும் சேவை கோரிக்கைகளில் விரைவான செயல் கிடைக்கிறது.",
    "benefits.mini2.title": "சிறந்த மதிப்பு",
    "benefits.mini2.text": "திட்டங்கள் மீண்டும் மீண்டும் ஒரு முறை சேவை பயன்பாட்டுடன் ஒப்பிடும்போது வலுவான நன்மைகளை வழங்குவதற்காக வடிவமைக்கப்பட்டுள்ளன.",
    "benefits.mini3.title": "நம்பகமான செயல்முறை",
    "benefits.mini3.text": "தெளிவான நிர்வாகம், நம்பகமான வழிகாட்டுதல் மற்றும் நிலையான செயல்முறை வலுவான நம்பிக்கையை உருவாக்குகிறது.",
    "benefits.mini4.title": "நடைபெறும் ஆதரவு",
    "benefits.mini4.text": "உறுப்பினர்கள் மென்மையான பின்தொடர்தல் மற்றும் சேவை தொடர்ச்சிக்காக நிறுவனத்துடன் இணைந்திருக்கிறார்கள்.",

    // Testimonials
    "testimonials.eyebrow": "வாடிக்கையாளர் மதிப்புரைகள்",
    "testimonials.title": "வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்",
    "testimonials.title.highlight": "எங்களைப் பற்றி",
    "testimonials.subtitle": "எங்கள் ஆவணப்படுத்தல் சேவைகள், பின்தொடர்தல் ஆதரவு மற்றும் சந்தா மதிப்பை அனுபவித்த வாடிக்கையாளர்களிடமிருந்து உண்மையான கருத்துகள்.",

    "testimonial.1.text": "இது அவர்களின் சேவையைப் பயன்படுத்திய எனது முதல் முறை. செயல்முறை தெளிவாக விளக்கப்பட்டது.",
    "testimonial.1.name": "ரமேஷ் குமார்",
    "testimonial.2.text": "மறைக்கப்பட்ட கட்டணங்கள் இல்லை, மிகவும் நம்பகமான அனுபவம்.",
    "testimonial.2.name": "கீர்த்தனா எஸ்",
    "testimonial.3.text": "சந்தா பின்தொடர்தல்களை எளிதாக்கியது.",
    "testimonial.3.name": "அருண் பிரகாஷ்",
    "testimonial.4.text": "மென்மையான பதிவு செயல்முறை.",
    "testimonial.4.name": "சதீஷ்",
    "testimonial.5.text": "தொடர்ந்த புதுப்பித்தல்கள் உதவியாக இருந்தன.",
    "testimonial.5.name": "திவ்யா",
    "testimonial.6.text": "ஒட்டுமொத்தமாக நல்ல முடிவுகள்.",
    "testimonial.6.name": "கார்த்திக்",
    "testimonial.7.text": "மிகவும் தொழில்முறை கையாளுதல்.",
    "testimonial.7.name": "பிரியா",
    "testimonial.8.text": "அவர்கள் என்னை தகவலறிவித்தனர்.",
    "testimonial.8.name": "மனோஜ்",
    "testimonial.9.text": "எளிய தகவல் தொடர்பு.",
    "testimonial.9.name": "நவீன்",

    // Contact
    "contact.eyebrow": "எங்களைத் தொடர்பு கொள்ளுங்கள்",
    "contact.title": "உதவி செய்வோம்",
    "contact.title.highlight": "விரைவாக",
    "contact.subtitle": "ஆவணப்படுத்தல் சேவைகள், சந்தா திட்டங்கள், பின்தொடர்தல் ஆதரவு மற்றும் சேவை ஆலோசனைக்கு எங்கள் குழுவைத் தொடர்பு கொள்ளுங்கள்.",
    "contact.box.title": "எங்கள் ஆதரவு குழுவை அணுகுங்கள்",
    "contact.box.text": "பதிவு ஆதரவு, திட்ட விவரங்கள், அலுவலக பின்தொடர்தல் மற்றும் சேவை வழிகாட்டலுக்கு எங்களுடன் இணையுங்கள்.",
    "contact.phone.label": "தொலைபேசி ஆதரவு",
    "contact.email.label": "மின்னஞ்சல் முகவரி",
    "contact.location.label": "அலுவலக முகவரி",
    "contact.hours.label": "வேலை நேரம்",
    "contact.hours.value": "திங்கள் முதல் சனி · காலை 9:00 முதல் மாலை 6:00 வரை",
    "contact.branches": "கிளைகள்",
    "contact.customers": "வாடிக்கையாளர்கள்",
    "contact.response": "பதில்",
    "contact.form.title": "உங்கள் கேள்வியை அனுப்புங்கள்",
    "contact.form.text": "உங்கள் விவரங்களை நிரப்புங்கள், எங்கள் குழு விரைவில் உங்களை தொடர்பு கொள்ள்வார்கள்.",
    "contact.form.name": "முழு பெயர்",
    "contact.form.phone": "தொலைபேசி எண்",
    "contact.form.email": "மின்னஞ்சல் முகவரி",
    "contact.form.service": "சேவை வகை",
    "contact.form.message": "செய்தி",
    "contact.form.submit": "விசாரணையை அனுப்பு",
    "contact.form.note": "உங்கள் விசாரணை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது.",
    "contact.form.name.placeholder": "உங்கள் பெயரை உள்ளீடு செய்யவும்",
    "contact.form.phone.placeholder": "உங்கள் மொபைல் எண்ணை உள்ளீடு செய்யவும்",
    "contact.form.email.placeholder": "உங்கள் மின்னஞ்சலை உள்ளீடு செய்யவும்",
    "contact.form.message.placeholder": "எந்த ஆதரவு தேவை என்பதை எங்களுக்கு சொல்லுங்கள்",

    // Footer
    "footer.brand": "பிரின்ஸ்  குரூப்",
    "footer.desc": "கன்னியாகுமரி மாவட்டம் முழுவதும் நம்பகமான பதிவு மற்றும் சந்தா சேவைகள் வாடிக்கையாளர் கவனம், சிறந்த மதிப்பு திட்டங்கள் மற்றும் நம்பகமான ஆதரவு.",
    "footer.quicklinks": "விரைவு இணைப்புகள்",
    "footer.more": "மேலும்",
    "footer.contact": "தொடர்பு",
    "footer.copyright": "© 2026 பிரின்ஸ்  குரூப். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டுள்ளன.",
    "footer.designed": "ஒரு பிரீமியம் வாடிக்கையாளர் சேவை அனுபவத்திற்காக வடிவமைக்கப்பட்டது.",
    "footer.link.overview": "ஒப்புமை",
    "footer.link.services": "சேவைகள்",
    "footer.link.plans": "திட்டங்கள்",
    "footer.link.benefits": "நன்மைகள்",
    "footer.link.reviews": "மதிப்புரைகள்",
    "footer.link.contact": "தொடர்பு",
    "footer.link.login": "உறுப்பினர் உள்நுழைவு"
  }
};


// ============================================
// LANGUAGE SYSTEM - COMPLETELY FIXED (Popup WILL appear)
// ============================================

let currentLang = 'en';
let popupShown = false;

// Prevent browser translation popup
document.documentElement.setAttribute('translate', 'no');
document.body.setAttribute('translate', 'no');

// Function to translate page
function translatePage(lang) {
  currentLang = lang;
  localStorage.setItem('selectedLanguage', lang);
  localStorage.setItem('languageSelected', 'true');
  
  // Translate all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
  
  // Update language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    }
  });
  
  document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
}

// Switch language from navbar
function switchLanguage(lang) {
  translatePage(lang);
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) mobileNav.classList.remove('show');
}

// Select language from popup
function selectLanguage(lang) {
  translatePage(lang);
  const overlay = document.getElementById('langOverlay');
  if (overlay) {
    overlay.style.display = 'none';
    overlay.classList.add('hidden');
  }
  document.body.style.overflow = '';
  popupShown = true;
}

// Show popup function
function showLanguagePopup() {
  const overlay = document.getElementById('langOverlay');
  
  console.log('showLanguagePopup called');
  console.log('localStorage languageSelected:', localStorage.getItem('languageSelected'));
  console.log('popupShown:', popupShown);
  
  // Don't show if language already selected
  if (localStorage.getItem('languageSelected') === 'true') {
    console.log('Language already selected, popup not shown');
    return;
  }
  
  // Don't show if popup already shown
  if (popupShown) {
    console.log('Popup already shown, not showing again');
    return;
  }
  
  if (!overlay) {
    console.log('Overlay element not found!');
    return;
  }
  
  console.log('Showing language popup');
  popupShown = true;
  overlay.style.display = 'flex';
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Add selectPlan function
function selectPlan(event, btn) {
  event.preventDefault();
  const card = btn.closest('.price-card');
  if (card) {
    const planName = card.querySelector('.plan-name').innerText;
    const price = btn.getAttribute('data-price');
    localStorage.setItem('selectedPlan', planName);
    localStorage.setItem('planAmount', price);
    window.location.href = 'subscription.html?plan=' + encodeURIComponent(planName) + '&amount=' + price;
  }
}

// On page load
document.addEventListener('DOMContentLoaded', function() {
  const savedLang = localStorage.getItem('selectedLanguage');
  const languageSelected = localStorage.getItem('languageSelected');
  
  console.log('DOMContentLoaded - Page loaded');
  console.log('Saved language:', savedLang);
  console.log('Language selected flag:', languageSelected);
  
  // If user already selected a language before, apply it
  if (savedLang === 'ta') {
    translatePage('ta');
  } else if (savedLang === 'en') {
    translatePage('en');
  } else {
    // First time - set default English but DON'T mark as selected yet
    translatePage('en');
    // Clear the selected flag so popup shows
    localStorage.removeItem('languageSelected');
  }
  
  // Show popup for first-time visitors after 2 seconds
  setTimeout(function() {
    const hasSelected = localStorage.getItem('languageSelected');
    console.log('Timeout check - hasSelected:', hasSelected);
    
    // Only show if language not selected yet
    if (hasSelected !== 'true') {
      showLanguagePopup();
    } else {
      console.log('Language already selected, popup skipped');
    }
  }, 2000);
});

// Make functions global
window.switchLanguage = switchLanguage;
window.selectLanguage = selectLanguage;
window.selectPlan = selectPlan;

