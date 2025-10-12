import Swiper from "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.mjs";

tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#956e46',
                base: '#fffdfc',
                dark: '#201c25',
            },
        },
    },
}

// navbar modal
document.getElementById('navbar-modal').innerHTML = `
<div class="container flex flex-col lg:flex-row gap-10">
    <button id="close-navbar-modal-btn"
        class="bg-[#956e46] fixed top-4 right-4 text-white p-5 lg:h-20 h-14 rounded-lg aspect-square flex items-center justify-center hidden">
        <i class="fa-solid fa-xmark text-lg md:text-xl lg:text-2xl"></i>
    </button>
    <!-- accordion -->
    <div class="w-full lg:w-2/3 lg:border-r border-r-gray-700 p-5 lg:p-0 mt-12 lg:mt-0">
        <div id="accordion" class="divide-y divide-gray-200 w-full">
            <!-- HOME -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="index.html" class="flex items-center text-white capitalize">
                        HOME
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                            <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                                <a href="#"
                                    class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">HOME
                                    1</a>
                                <a href="#"
                                    class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">HOME
                                    2</a>
                            </div>
                        </div> -->
            </div>

            <!-- ABOUT -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="about.html" class="flex items-center text-white capitalize">
                        about
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                            <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                                <a href="#"
                                    class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">ABOUT
                                    1</a>
                                <a href="#"
                                    class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">ABOUT
                                    2</a>
                            </div>
                        </div> -->
            </div>

            <!-- shops -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="shops.html" class="flex items-center text-white capitalize">
                        shops
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                    <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">SERVICES
                            1</a>
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">SERVICES
                            2</a>
                    </div>
                </div> -->
            </div>

            <!-- offers -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="offers.html" class="flex items-center text-white capitalize">
                        offers
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                    <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">PORTFOLIO
                            1</a>
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">PORTFOLIO
                            2</a>
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">PORTFOLIO
                            SINGLE</a>
                    </div>
                </div> -->
            </div>

            <!-- faqs -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="faqs.html" class="flex items-center text-white capitalize">
                        plan your visit
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                    <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">CONTACT
                            1</a>
                        <a href="#"
                            class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">CONTACT
                            2</a>
                    </div>
                </div> -->
            </div>

            <!-- renting -->
            <div class="accordion-item">
                <button
                    class="accordion-btn flex justify-between items-center w-full p-5 text-left font-medium text-gray-700 transition-colors duration-200">
                    <a href="renting.html" class="flex items-center text-white capitalize">
                        be part of marjani mall
                    </a>
                    <!-- <i class="fas fa-chevron-down text-gray-400 transition-transform duration-300"></i> -->
                </button>
                <!-- <div class="accordion-content max-h-0 overflow-hidden">
                    <div class="pl-14 pr-5 pb-4 text-white/50 space-y-2">
                        <a href="#" class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">BLOG
                            1</a>
                        <a href="#" class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">BLOG
                            2</a>
                        <a href="#" class="block py-2 px-4 rounded hover:text-white transition-colors duration-200">BLOG
                            SINGLE</a>
                    </div>
                </div> -->
            </div>
        </div>

    </div>

    <!-- contact -->
    <div class="lg:w-1/3">
        <div class="lg:max-w-xl m-auto space-y-10 text-white p-8 lg:p-0">
            <div class=" flex">
                <div class="h-20 flex items-center gap-3">
                    <img src="./src/assets/logo.png" alt="logo" title="logo" class="h-full p-3">
                    <h1 class="uppercase text-[#956e46] font-bold text-xl">marjani mall</h1>
                </div>
            </div>
            <div class="space-y-3">
                <h3 class="text-white/50 font-bold capitalize">our address</h3>
                <p class="font-bold text-xl">123 Main St, Anytown, USA</p>
            </div>
            <div class="flex gap-10">
                <div class="space-y-3">
                    <h3 class="text-white/50 font-bold capitalize">call us on</h3>
                    <p class="font-bold text-xl">+123456789</p>
                </div>
                <div class="space-y-3">
                    <h3 class="text-white/50 font-bold capitalize">email us</h3>
                    <p class="font-bold text-xl">contact@marjani mall.com</p>
                </div>
            </div>
            <div class="flex gap-4">
                <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <i class="fa-brands fa-facebook-f text-white"></i>
                </div>
                <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <i class="fa-brands fa-dribbble text-white"></i>
                </div>
                <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <i class="fa-brands fa-twitter text-white"></i>
                </div>
                <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <i class="fa-brands fa-instagram text-white"></i>
                </div>
            </div>
        </div>
    </div>
</div>
`

document.getElementById('navbar').innerHTML = `
<div class="h-full lg:ps-10 ps-1 flex items-center gap-3">
    <a href='./index.html' class='h-full'><img src="./src/assets/logo.png" alt="logo" title="logo" class="h-full p-3"></a>
    <a href='./index.html' class="uppercase text-primary font-bold text-xl hidden lg:block">marjani mall</a>
</div>
<div class="flex items-center gap-2 md:gap-4">
    <!-- Social Icons -->
    <div class="hidden md:flex items-center gap-2 lg:gap-3 px-2">
        <i class="fa-brands fa-facebook-f text-sm lg:text-primary"></i>
        <i class="fa-brands fa-dribbble text-sm lg:text-primary"></i>
        <i class="fa-brands fa-twitter text-sm lg:text-primary"></i>
        <i class="fa-brands fa-instagram text-sm lg:text-primary"></i>
    </div>
    <!-- Menu Icons -->
    <div class="flex">
        <div class="bg-[#f8f7f8] p-5 h-20 aspect-square flex items-center justify-center">
            <i class="fa-solid fa-magnifying-glass text-lg md:text-xl lg:text-2xl"></i>
        </div>
        <button id="navbar-modal-btn"
            class="bg-[#956e46] text-white p-5 h-20 aspect-square flex items-center justify-center">
            <i class="fa-solid fa-bars text-lg md:text-xl lg:text-2xl"></i>
        </button>
    </div>
</div>
`

document.getElementById('footer').innerHTML = `
<div class="lg:w-1/2 bg-[#201c25] lg:py-32 p-8 py-10 text-white">
    <div class="lg:max-w-xl m-auto space-y-10">
        <div class="flex">
            <div class="h-20 flex items-center gap-3">
                <img src="./src/assets/logo.png" alt="logo" title="logo" class="h-full p-3">
                <h1 class="uppercase text-[#956e46] font-bold text-xl">marjani mall</h1>
            </div>
        </div>
        <div class="space-y-3">
            <h3 class="text-white/50 font-bold capitalize">our address</h3>
            <p class="font-bold text-xl">123 Main St, Anytown, USA</p>
        </div>
        <div class="flex gap-10">
            <div class="space-y-3">
                <h3 class="text-white/50 font-bold capitalize">call us on</h3>
                <p class="font-bold text-xl">+123456789</p>
            </div>
            <div class="space-y-3">
                <h3 class="text-white/50 font-bold capitalize">email us</h3>
                <p class="font-bold text-xl">contact@marjani mall.com</p>
            </div>
        </div>
        <div class="flex gap-4">
            <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <i class="fa-brands fa-facebook-f text-white"></i>
            </div>
            <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <i class="fa-brands fa-dribbble text-white"></i>
            </div>
            <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <i class="fa-brands fa-twitter text-white"></i>
            </div>
            <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <i class="fa-brands fa-instagram text-white"></i>
            </div>
        </div>
    </div>
</div>
<div class="w-full lg:w-1/2 flex justify-start items-center bg-[#956e46] text-white p-8 py-10 ">
    <div
        class="space-y-8 lg:max-w-xl w-full flex flex-col items-start lg:ps-32 ps-7 relative text-white before:content-[''] before:absolute lg:before:w-28 before:w-14 before:h-2 before:bg-[#fff] before:top-8 before:-left-10 before:z-10">
        <h2 class="font-bold lg:text-6xl text-4xl capitalize">Have an idea in your mind?</h2>
        <p class="text-lg">Lorem ipsum dolor sit amet, consetetur sadipscing elit </p>
        <button
            class=" text-[#956e46] bg-white hover:bg-black font-semibold py-3 px-8 transition duration-300 uppercase w-max">
            drop us mail
        </button>
    </div>
</div>
`
// Define functions globally
function openNavbarModal() {
    console.log('navbar modal opened');
    const navbarModal = document.getElementById('navbar-modal');
    const closeNavbarModalBtn = document.getElementById('close-navbar-modal-btn');
    navbarModal.classList.remove('top-[-100vh]');
    navbarModal.classList.add('top-0');
    closeNavbarModalBtn.classList.remove('hidden');
}

function closeNavbarModal() {
    console.log('navbar modal closed');
    const navbarModal = document.getElementById('navbar-modal');
    const closeNavbarModalBtn = document.getElementById('close-navbar-modal-btn');
    navbarModal.classList.remove('top-0');
    navbarModal.classList.add('top-[-100vh]');
    closeNavbarModalBtn.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', function () {

    const swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        autoplay: {
            delay: 2000,
            disableOnInteraction: false
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 5 }
        }
    });

    const accordionButtons = document.querySelectorAll('.accordion-btn');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function () {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.fa-chevron-down');

            // Toggle the active class on the icon
            icon.classList.toggle('rotate-180');

            // Close all other accordion items
            accordionButtons.forEach(otherButton => {
                if (otherButton !== button) {
                    const otherContent = otherButton.nextElementSibling;
                    const otherIcon = otherButton.querySelector('.fa-chevron-down');

                    otherContent.style.maxHeight = null;
                    otherIcon.classList.remove('rotate-180');
                }
            });

            // Toggle the current accordion item
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // Open the first accordion by default
    if (accordionButtons.length > 0) {
        accordionButtons[0].click();
    }

    console.log('DOM fully loaded');
    // Get the web projects element and right section image container
    const webProjects = document.getElementById('web-projects');
    const rightSection = document.getElementById('web-projects-image');
    const aboutAgency = document.getElementById('about-agency');

    if (!webProjects) console.error('web-projects element not found!');
    if (!rightSection) console.error('web-projects-image element not found!');
    if (!aboutAgency) console.error('about-agency element not found!');

    let currentTranslateClass = '';

    function updateTranslateY() {
        if (!webProjects || !rightSection) return;

        // Remove previous translate class if it exists
        if (currentTranslateClass) {
            rightSection.classList.remove(currentTranslateClass);
        }

        // Calculate the height and create the new translate class
        const webProjectsHeight = webProjects.offsetHeight;
        currentTranslateClass = `-translate-y-[${webProjectsHeight}px]`;

        if (window.innerWidth >= 1024) {
            // Apply the new translate class
            rightSection.classList.add('transition-transform', 'duration-300');
            rightSection.classList.add(currentTranslateClass);
            aboutAgency.classList.add('transition-transform', 'duration-300');
            aboutAgency.classList.add(currentTranslateClass);
        }
    }

    // Initial update
    updateTranslateY();

    // Update on window resize with debounce
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(updateTranslateY, 250);
    });

    // navbar modal - add event listeners
    const navbarModalBtn = document.getElementById('navbar-modal-btn');
    const closeNavbarModalBtn = document.getElementById('close-navbar-modal-btn');

    if (navbarModalBtn) {
        navbarModalBtn.addEventListener('click', openNavbarModal);
    }

    if (closeNavbarModalBtn) {
        closeNavbarModalBtn.addEventListener('click', closeNavbarModal);
    }

    // carousel rendering
    function carouselCardTemplate(title, imageUrl) {
        return `
<div class="swiper-slide">
    <div class="bg-white overflow-hidden h-full">
        <div class="overflow-hidden aspect-square">
            <img src="${imageUrl}" class="w-full h-full object-cover" alt="${title} Image">
        </div>
        <div class="p-6 flex flex-col justify-between flex-1">
            <h3 class="text-xl font-bold mb-2">${title}</h3>
        </div>
    </div>
</div>
`;
    }
    const cards = [
        {
            title: "Web Development",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
        {
            title: "App Development",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
        {
            title: "UI/UX Design",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
        {
            title: "Digital Marketing",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
        {
            title: "Data Analytics",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
        {
            title: "Cloud Solutions",
            image: "./src/assets/3e2820ad-46f8-4e26-b456-83c9cf339fde.png"
        },
    ];
    const carouselWrapper = document.getElementById('carousel-wrapper');
    if (carouselWrapper) {
        cards.forEach(card => {
            carouselWrapper.innerHTML += carouselCardTemplate(card.title, card.image);
        });
    }

    // Tab functionality
    document.getElementById('offers-tab').addEventListener('click', () => showTab('offers'));
    document.getElementById('events-tab').addEventListener('click', () => showTab('events'));

    // Show offers tab by default
    showTab('offers');

    function showTab(tab) {
        const offersTab = document.getElementById('offers-tab');
        const eventsTab = document.getElementById('events-tab');
        const offersContent = document.getElementById('offers-content');
        const eventsContent = document.getElementById('events-content');

        if (tab === 'offers') {
            // Update buttons
            offersTab.classList.remove('bg-gray-100', 'text-primary', 'hover:bg-gray-200');
            offersTab.classList.add('bg-primary', 'text-white', 'shadow-lg');

            eventsTab.classList.remove('bg-primary', 'text-white', 'shadow-lg');
            eventsTab.classList.add('bg-gray-100', 'text-primary', 'hover:bg-gray-200');

            // Update content
            offersContent.classList.remove('hidden');
            eventsContent.classList.add('hidden');
        } else {
            // Update buttons
            eventsTab.classList.remove('bg-gray-100', 'text-primary', 'hover:bg-gray-200');
            eventsTab.classList.add('bg-primary', 'text-white', 'shadow-lg');

            offersTab.classList.remove('bg-primary', 'text-white', 'shadow-lg');
            offersTab.classList.add('bg-gray-100', 'text-primary', 'hover:bg-gray-200');

            // Update content
            eventsContent.classList.remove('hidden');
            offersContent.classList.add('hidden');
        }
    }
});

// FAQ Toggle Function
document.querySelectorAll('[data-faq-toggle]').forEach(button => {
    button.addEventListener('click', function () {
        const num = this.getAttribute('data-faq-toggle');
        const content = document.querySelector(`[data-faq-content="${num}"]`);
        const icon = document.querySelector(`[data-faq-icon="${num}"]`);

        // Close all other FAQs
        document.querySelectorAll('[data-faq-content]').forEach((otherContent, index) => {
            const otherNum = index + 1;
            if (otherNum != num && !otherContent.classList.contains('hidden')) {
                otherContent.classList.add('hidden');
                document.querySelector(`[data-faq-icon="${otherNum}"]`).classList.remove('rotate-180');
            }
        });

        // Toggle current FAQ
        content.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
});