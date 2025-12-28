document.addEventListener('DOMContentLoaded', function() {

    const services = [
        { name: 'Plumber', description: 'For all your plumbing and pipe-fitting needs.', img: 'plumber.png', contacts: [
            { person: 'Sunny', number: '9041xxxx97' },
             { person: 'Jagdish', number:'7837xxxx03' },
              { person: 'Sandeep', number: '8360xxxx41' },
               { person: 'Roop', number: '9780xxxx56' },
                { person: 'Mani', number: '9041xxxx98' },
                 { person: 'Teji', number: '8196xxxx42' },
                  { person: 'Saleem', number: '887xxxx786' },
                   { person: 'Bahadar', number:' 9592xxxx86' },
                    { person: 'Salam', number: '9781xxxx60' },
                     { person: 'Mangal', number: '9592xxxx82' },
                       { person: 'Jajji', number: '8837xxxx58' },
                        { person: 'Soni', number: '8872xxxx14' },
                       
        ]},
        { name: 'Electrician', description: 'Wiring, fixture installation, and repairs.', img: 'electrician.png', contacts: [
            { person: 'Karamjit', number: '9914xxxx10' },
            { person: 'Kulwinder', number: '9780xxxx87' },
             { person: 'Inder', number: '9569xxxx03' },
              { person: 'Soni', number: '9814xxxx90' },
               { person: 'Kammi', number: '9876xxxx50' },
               { person: 'Monu', number: '9876xxxx72' },
               { person: 'Preet', number: '9781xxxx33' },
               { person: 'Laddi', number: '9780xxxx13' },
               { person: 'Sukhi', number: '8264xxxx02' },
               { person: 'Aman', number: '9888xxxx01' },


        ]},
        { name: 'Carpenter', description: 'Custom furniture, repairs, and woodwork.', img: 'carpenter.png', contacts: [
            { person: 'Raju', number: '9876xxxx65' },
            { person: 'Sahibzade CNC Wood Works', number: '628xxxx313' },
            { person: 'Shinda', number: '9855xxxx53' },
            { person: 'Amardeep', number: '555xxxx589' },
            { person: 'Shubham', number: '452xxxx256' },
        ]},
        { name: 'Best Tuition Teachers', description: 'Find highly qualified tuition teachers at their dedicated centers or coaching areas.', img: 'tuition.png', contacts: [
        { person: 'Raman Sir (Maths-Higher Classes)', number: '9815xxxx40' },
        { person: 'Shweta Ma\'am (Physics-Higher Classes)', number: '9465xxxx03' },
        { person: 'Mishra Sir (Chemistry-Higher Classes)', number: '9417xxxx82' },
        { person: 'Sanjeev Sir (Chemistry-Higher Classes)', number: '8727xxxx01' },
        { person: 'Aditya Sir (9th,10th,NEET)', number: '9914xxxx87' },
        { person: 'Vikas Sir (Maths,Sci)', number: '7009xxxx71' },
        ]},
        { name: 'Music Teacher', description: 'Learn instruments and vocal music.', img: 'music teacher.png', contacts: [
            { person: 'Manpreet Sir', number: '4857xxxx45' },
            { person: 'Shubham Sir', number: '4857xxxx45' },
            { person: 'Arnav Sir', number: '4857xxxx45' },
            { person: 'Vinod Sir', number: '4857xxxx45' },
            { person: 'Aman Sir', number: '4857xxxx45' },
        ]},
        { name: 'Gardener', description: 'Lawn care, planting, and garden design.', img: 'gardener.png', contacts: [
            { person: 'Suman', number: '4587xxxx58' },
            { person: 'Shubh', number: '4587xxxx52' },
            { person: 'Arvind', number: '487xxxx145' },
            { person: 'Ramesh', number: '5678xxxx85' },
            { person: 'Alok', number: '6789xxxx45' },
        ]},
        { name: 'Tile Applier', description: 'Professional floor and wall tiling.', img: 'tile.png', contacts: [
            { person: 'Simardeep', number: '9463xxxx80' },
            { person: 'Harsh', number: '9463xxxx80' },
            { person: 'Amar', number: '9463xxxx80' },
            { person: 'Amit', number: '9463xxxx80' },
            { person: 'Manjot', number: '9463xxxx80' },
        ]},
        { name: 'Filter Repair', description: 'RO and water filter maintenance.', img: 'filterrepair.png', contacts: [
            { person: 'Daman', number: '9915xxxx43' },
            { person: 'Samar', number: '9915xxxx43' },
            { person: 'Shravan', number: '9915xxxx43'},
            { person: 'Aman', number: '9915xxxx43'},
            { person: 'Darshpreet', number: '9915xxxx43' },
        ]},
        { name: 'Painter', description: 'Interior and exterior home painting.', img: 'painter.png', contacts: [
            { person: 'Sonu', number: '8194xxxx61' },
            { person: 'Sonu', number: '8194xxxx61' },
            { person: 'Sonu', number: '8194xxxx61' },
            { person: 'Sonu', number: '8194xxxx61' },
            { person: 'Sonu', number: '8194xxxx61' },
            
        ]},
        { name: 'AC Service', description: 'AC installation, repair, and servicing.', img: 'ac.png', contacts: [
            { person: 'Vicky', number: '7529xxxx01' },
            { person: 'Manav', number: '7529xxxx01' },
            { person: 'Ashok', number: '7529xxxx01' },
            { person: 'Shubh', number: '7529xxxx01' },
             { person: 'Amit', number: '9915xxxx84' },
        ]},
        { name: 'Tours & Travels', description: 'Book local and outstation tours, car rentals, and travel packages.', img: 'tours and travels.png', contacts: [
            { person: 'Harpal Travels', number: '9780xxxx82' },
            { person: 'Babbi Travels', number: '9417xxxx62' },
            { person: 'Manpreet Travels', number: '9855xxxx10' },
            { person: 'Pal Motors', number: '9814xxxx98' },
            { person: 'Sehaj Tour and Travels', number: '9815xxxx76' },
            { person: 'Thukral Travels', number: '7041xxxx72' },
        ]},
         { name: 'Driving School', description: 'Learn to drive cars safely with certified instructors and practical lessons.', img: 'driving school.png', contacts: [
        { person: 'Perfect Car Driving School', number: '98720xxxx0' },
        { person: 'Lucky Driving School', number: '9780xxxx91' },
        { person: 'Fatehgarh Sahib Driving Training School', number: '9814xxxx47' }
        ]},
        { name: 'Phlebotomist (Blood Test)', description: 'Professional blood sample collection at your home or office.', img: 'phlebotomist.png', contacts: [
         { person: 'Ranjit', number: '98145xxxx7' },
         { person: 'Dr. Lal PathLabs', number: '9781xxxx21' },
         { person: 'Lifecare Foundation', number: '8847xxxx62' },
         { person: 'Mansukh', number: '9914xxxx61' },
         { person: 'Jaspreet', number: '8196xxxx17' },
        ]},
        
        
        { name: 'Halwai', description: 'Sweets and snacks for events.', img: 'halwai.png', contacts: [
            { person: 'Sona', number: '95305xxxx1' },
            { person: 'Sukhjit', number: '95305xxxx1' },
            { person: 'Ramesh', number: '95305xxxx1' },
            { person: 'Sandeep', number: '95305xxxx1' },
            { person: 'Alok', number: '95305xxxx1' },
            { person: 'Agam', number: '95305xxxx1' },
            
        ]},

        { name: 'Catering', description: 'Food services for weddings and events.', img: 'caterer.png', contacts: [
            { person: 'Pal Ji Caterers', number: '98557xxxx0' },
            { person: 'The Country Caterers', number: ' 9416xxxx20' },
            { person: 'New Sharma Caterers', number: '7009xxxx09' },
              { person: 'Guru Kirpa Caterers', number: '98xxxx7400' },
                { person: 'KC Catering', number: '959xxxx404' },
                 { person: 'Cheema Food Catering', number: '991xxxx001' },
        ]},
       
        { name: 'Tents & Mats', description: 'Tents and seating for all occasions.', img: 'tent.png', contacts: [
            { person: 'Chopra Tents', number: '981xxxx972' },
            { person: 'KC Tents', number: '9592xxxx04' },
            { person: 'Punjab Tents', number: '987xxxx881' },
            { person: 'Khalsa Tents', number: '9417xxxx78' },
            { person: 'New Gautam Tents', number: '94xxxx1011' },
        ]},
       
      { name: 'Home Flower & Net Decor (Weddings)', description: 'Elegant flower and net decoration services for wedding ceremonies at home.', img: 'decor.png', contacts: [
       { person: 'Event Decorators', number: '8427xxxx50' },
       { person: 'Amit Flower House', number: '6284xxxx91' },
       { person: 'Divine Decorators', number: '9988xxxx78' },
       { person: 'Bhagat Ji Decorators', number: '902xxxx408' },
       { person: 'Ansari Event Decorators', number: '9814xxxx08' },
       ]},
        { name: 'Photographer/Videographer', description: 'Capture your special moments with professional photography and videography.', img: 'photographer.png', contacts: [
            { person: 'Kamal Studio', number: '981xxxx619' },
            { person: 'Sukha Randhawa Studio', number: '9041xxxx80' },
            { person: 'Rai Film Studio', number: '9463xxxx72' },
            { person: 'New Kaushal Portraits', number: '9872xxxx83' },
            { person: 'Star Studio', number: '9814xxxx54' },
            { person: 'Sony Art Studio', number: '846xxxx672' },
            { person: 'Bajwa Photography', number: '7947xxxx60' },
            { person: 'Sahil Photography', number: '959xxxx046' },
            { person: 'Celebrate Movies(Chandigarh)', number: '9814xxxx52' },
            { person: 'Mehram Studio', number: '98145xxxx6' },

        ]},
        { name: 'Lehenga Rental', description: 'Rent beautiful lehengas for weddings, parties, and special occasions.', img: 'lehenga.png', contacts: [
        { person: 'Shagna Da Ghar(Rajpura)', number: '78xxxx8720' },
        { person: 'CM Collection(Khanna)', number: '8271xxxx11' },
        { person: 'Attract Bridal Studio(Khanna)', number: '780920xxxx' },
        { person: 'Vastraa Lehenga Rental(SAS Nagar)', number: '84xxxx1494' },
        { person: 'Kvira Designer(SAS Nagar)', number: '797xxxx676' },
       
        ]},
        { name: 'Mehndi Artist', description: 'Beautiful and intricate henna designs for weddings, festivals, and events.', img: 'mehndi artist.png', contacts: [
        { person: 'Ginniz Studio', number: '964xxxx691' },
        { person: 'Dinesh Mehendi Art', number: '9876xxxx25' },
        { person: 'Krishna Mehendi Art', number: '9988xxxx18' },
        { person: 'Praveen Mehendi Art', number: '78308xxxx8' },
        ]},
        { name: 'DJs & Speakers', description: 'Sound systems and DJs for parties.', img: 'dj.png', contacts: [
            { person: 'Jugni Professional DJ', number: '98151xxxx07' },
            { person: 'DJ Sunny', number: '9888xxxx86' },
            { person: 'Gagan DJ', number: '96466xxxx6' },
            { person: 'Italian Professional Entertainers', number: '9569xxxx72' },
        ]},
        
        { name: 'Turban Tying and Training Center', description: 'Professional turban tying for grooms and Teaching Center.', img: 'turban tyer.png', contacts: [
            { person: 'Navrinder Singh(Sirhind)', number: ' 872xxxx998' },
              { person: 'Kartar Singh(Sirhind)', number: '97804xxxx0' },
              { person: 'Khalsa Turban Training(Mandi Gobindgarh)', number: '9781xxxx67' },
              { person: 'Shan-E-Dastar(Khanna)', number: '9888xxxx55' },
              { person: 'Wedding Pagdi(Chandigarh)', number: '8699xxxx08' },
        ]},
        
        { name: 'Geyser Repair & Installation', description: 'Installation, repair, and servicing of all types of water geysers.', img: 'geyser.png', contacts: [
                   { person: 'Karamjit', number: '9914xxxx10' },
               { person: 'Kulwinder', number: '9780xxxx87' },
               { person: 'Pinta', number: '9569xxxx03' },
               { person: 'Soni', number: '9814xxxx90' },
               { person: 'Kammi', number: '987xxxx950' },
               { person: 'Mani', number: '9876xxxx72' },
               { person: 'Preet', number: '9781xxxx33' },
               { person: 'Laddi', number: '9780xxxx13' },
               { person: 'Sukhi', number: '8264xxxx02' },
               { person: 'Aman', number: '98886xxxx1' },
        ]},
        { name: 'Borewell Service', description: 'Drilling of borewells for water supply.', img: 'borewell.png', contacts: [
        { person: 'Hakam', number: '9988xxxx47' },
        { person: 'Amrik', number: '9914xxxx59' },
        { person: 'Samar', number: '9914xxxx22' },
        { person: 'Karam', number: '9592xxxx81' },
        { person: 'Soni', number: '9316xxxx50' },
        ]},
         

        { name: 'Glass Installation', description: 'Installation of glass for windows, doors, and partitions.', img: 'glass.png', contacts: [
        { person: 'Gurmeet Glass House', number: '9888xxxx53' },
        { person: 'Manav Glass House', number: '98152xxxx3' },
        { person: 'Abhi Glass House', number: '98152xxxx3' },
        { person: 'Azad Glass House', number: '98152xxxx3' },
        { person: 'Ashok Glass House', number: '98152xxxx3' },
        
        ]},
        { name: 'Solar Panel Installation', description: 'Install and maintain solar panels for sustainable energy solutions.', img: 'solar panel.png', contacts: [
        { person: 'Electromac Solar Systems', number: '9780xxx01' },
        { person: 'SK Solar', number: '8699xxx62' },
        { person: 'Sukhnoor Solar', number: '8437xxx27' },
        { person: 'Industrial Engineers', number: '6280xxx40' },
        { person: 'SB Solar', number: '9056xxx22' },
        ]},
        
        
        { name: 'CCTV Camera Installation', description: 'Installation of CCTV cameras for homes and businesses.', img: 'cctv.png', contacts: [
        { person: 'Sonu CCTV', number: '9988xxx00' },
        { person: 'Sahil CCTV', number: '964xxx057' },
        { person: 'Raj Infosys', number: '9569xxx34' },
        { person: 'CCTV Camera Hub', number: '9855xxx93' },
        { person: 'Navi CCTV', number: '9814xxx86' },
        ]},
            { name: 'Wallpaper Installer', description: 'Professional application of wallpapers for homes and offices.', img: 'wallpaper.png', contacts: [
            { person: 'Alishan Wallpaper', number: '09999xxx04' },
            { person: 'Fateh Home Decor', number: '7009xxx90' },
            { person: 'Rana Art', number: '9592xxx98' },
            { person: 'Dhiman Wallpaper', number: '97808xxx8' },
            { person: 'Bhadohi Wallpaper', number: '9667xxx84' },
        ]},
        { name: 'Flex Printing', description: 'High-quality flex printing services for banners, hoardings, and promotional materials.', img: 'flex.png', contacts: [
        { person: 'Ocean Printing', number: '8528xxx25' },
        { person: 'Sirhind Graphics', number: '902xxx400' },
        { person: 'Manish Graphics', number: '981xxx389' },
        { person: 'Guru Bakhash Printing', number: '98887xxx6' },
        { person: 'Harshit Printing', number: '8699xxx49' },
        { person: 'Sharma Graphics', number: '90413xxx4' },
           { person: 'Singh Arts', number: '9023xxx77' },
           { person: 'Chandan Printing', number: '8427xxx27' },
           { person: 'Pixel Print Zone', number: '9465xxx56' },
           { person: 'Bindra Flex', number: '90415xxx9' },
        ]},
        
    ];

    const serviceGrid = document.getElementById('service-grid');
    const searchBar = document.getElementById('search-bar');
    const noResultsMessage = document.getElementById('no-results');
    const messageBox = document.getElementById('message-box');
    const messageBoxCard = document.getElementById('message-box-card'); // Get reference to the inner card
    const messageBoxTitle = document.getElementById('message-box-title');
    const messageBoxContent = document.getElementById('message-box-content');

    const closeMessageBoxButton = document.getElementById('close-message-box');
    
    



    // --- Function to open the message box with contact details
    function openMessageBox(service) {
        messageBoxTitle.textContent = service.name; // Set the title of the message box
        messageBoxContent.innerHTML = ''; // Clear previous content
        
        // Dynamically add contact details
        if (service.contacts && service.contacts.length > 0) {
            service.contacts.forEach(contact => {
                const contactDiv = document.createElement('div');
                contactDiv.className = 'mb-2 p-2 rounded-md bg-gray-50 flex justify-between items-center';
               
                // Added flex and items-center for vertical alignment
            
               contactDiv.innerHTML = `
                    <span class="font-medium text-text-dark">${contact.person}</span>
                    <div class="flex items-center space-x-2">
                        <span class="font-bold text-primary-color text-lg blur-number"
      style="${unlocked ? '' : 'filter:blur(6px)'}">
  ${contact.number}
</span>
<a href="tel:${contact.number.replace(/-/g, '')}"
   class="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white ${unlocked ? '' : 'locked-link'}"
   style="${unlocked ? '' : 'pointer-events:none;opacity:0.4'}"
   title="${unlocked ? 'Call ' + contact.person : 'Locked. Pay ₹19 to unlock'}">
   <i class="fas fa-phone"></i>
</a>

<a href="https://wa.me/91${contact.number.replace(/-/g, '')}"
   target="_blank"
   rel="noopener noreferrer"
   class="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white ${unlocked ? '' : 'locked-link'}"
   style="${unlocked ? '' : 'pointer-events:none;opacity:0.4'}"
   title="${unlocked ? 'Chat on WhatsApp with ' + contact.person : 'Locked. Pay ₹19 to unlock'}">
   <i class="fab fa-whatsapp"></i>
</a>

                    </div>
                `;
                messageBoxContent.appendChild(contactDiv);
                messageBoxContent.appendChild(contactDiv);
            });
        } else {
            messageBoxContent.innerHTML = '<p class="text-text-light">No contact numbers available for this service yet.</p>';
        }// Add a general informational message about WhatsApp links
            messageBoxContent.innerHTML += `<p class="text-xs text-gray-500 mt-4 text-center">WhatsApp links will attempt to open the app. Availability depends on the number's registration.</p>`;

        messageBox.classList.remove('hidden'); // Show the outer overlay
        // Trigger the transition for the inner card
        // Use a small timeout to ensure 'hidden' is removed before transition classes are manipulated
        setTimeout(() => {
            messageBoxCard.classList.remove('opacity-0', 'scale-95');
            messageBoxCard.classList.add('opacity-100', 'scale-100');
        }, 10); // Small delay to allow browser to register 'hidden' removal
    }





    // --- Function to create and display service cards
    function displayServices(servicesToDisplay) {
        // Clear the existing grid content
        serviceGrid.innerHTML = '';

        if (servicesToDisplay.length === 0) {
            noResultsMessage.style.display = 'block';
        } else {
            noResultsMessage.style.display = 'none';
        }

        servicesToDisplay.forEach(service => {
            // Create the main card element
            const card = document.createElement('div');
            card.className = 'service-card';
            card.setAttribute('data-service-name', service.name.toLowerCase());

            const img = document.createElement('img');
            img.src = service.img;
            img.alt = service.name;
            img.onerror = function() {
                this.onerror=null;
                this.src='https://placehold.co/400x300/e0e0e0/757575?text=Image+Not+Found';
            };

            const cardContent = document.createElement('div');
            cardContent.className = 'card-content';

            const title = document.createElement('h3');
            title.textContent = service.name;

            const description = document.createElement('p');
            description.textContent = service.description;

            const button = document.createElement('button');
            button.className = 'cta-button';
            button.textContent = 'Show Numbers';

            cardContent.appendChild(title);
            cardContent.appendChild(description);
            cardContent.appendChild(button);
            card.appendChild(img);
            card.appendChild(cardContent);
// --- Scroll to Top Button Elements ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    // --- Scroll to Top Functions ---
    // Function to show/hide the button based on scroll position
    function toggleScrollToTopButton() {
        if (window.scrollY > 300) { // Show button after scrolling 300px down
            scrollToTopBtn.classList.remove('scale-0', 'opacity-0');
            scrollToTopBtn.classList.add('scale-100', 'opacity-100');
        } else {      
            scrollToTopBtn.classList.remove('scale-100', 'opacity-100');
            scrollToTopBtn.classList.add('scale-0', 'opacity-0');
        }
    }

    // Function to scroll to the top of the page 
    function scrollToTop() {
        window.scrollTo({
            top: 0,    
            behavior: 'smooth' // This CSS property is also important for smooth scroll
        });
    }

    // --- Scroll to Top Event Listeners ---
    // Listen for scroll events to show/hide the button
    window.addEventListener('scroll', toggleScrollToTopButton);

    // Listen for click event on the button to scroll to top
    scrollToTopBtn.addEventListener('click', scrollToTop);
            // Add click event listener to the entire card
            card.addEventListener('click', function() {
                openMessageBox(service);
            });

            // Add click event listener to the button (preventing card click from also firing)
            button.addEventListener('click', function(event) {
                event.stopPropagation(); // Prevent the card's click event from bubbling up
                openMessageBox(service);
            });


            // Add the completed card to the grid
            serviceGrid.appendChild(card);
        });
    }

    // --- Function to handle the search/filter logic ---
    function filterServices() {
        const searchTerm = searchBar.value.toLowerCase().trim();

        const filteredServices = services.filter(service =>
            service.name.toLowerCase().includes(searchTerm)
        );

        displayServices(filteredServices);
    }

    // --- Event Listeners ---
    searchBar.addEventListener('keyup', filterServices);

    // Event listener to close the message box
    closeMessageBoxButton.addEventListener('click', function() {
        // Trigger the transition for the inner card to hide it
        messageBoxCard.classList.remove('opacity-100', 'scale-100');
        messageBoxCard.classList.add('opacity-0', 'scale-95');

        // Hide the outer overlay after the transition completes
        messageBoxCard.addEventListener('transitionend', function handler() {
            messageBox.classList.add('hidden');
            messageBoxCard.removeEventListener('transitionend', handler); // Remove listener to prevent multiple calls
        });
    });

    // --- Initial Load ---
    displayServices(services);

// --- Preloader Elements ---
    const preloader = document.getElementById('preloader');
    const loadingFillBar = document.getElementById('loading-fill-bar');
    // --- Preloader Control ---
    window.addEventListener('load', function() {
        // Ensure the loading bar animation completes before hiding
        const loadingBar = document.querySelector('.loading-bar');
      // Start the loading bar animation explicitly
       // Start the loading bar animation explicitly after a tiny delay
        setTimeout(() => {
            loadingFillBar.style.animation = 'load-progress 1.5s forwards ease-out';
        }, 50); // Small delay to ensure initial render
        loadingFillBar.addEventListener('animationend', () => {
            preloader.style.opacity = '0'; // Start fade out
            preloader.addEventListener('transitionend', () => {
                preloader.style.display = 'none'; // Hide completely after fade
                // Define the text to be typed
                const textToType = "Crafted with Passion by Shamreet Singh";

                // Start the typing effect after a small delay
                setTimeout(() => {
                    typeWriter(textToType, 0, function() {
                        // Callback after typing is complete (optional actions here)
                        console.log("Typing animation complete!");
                    });
                }, 300); // Small delay after preloader fades out
                craftedBySection.style.opacity = '1'; // Ensure the crafted by section fades in
            }, { once: true }); // Ensure listener runs only once
        }, { once: true }); // Ensure listener runs only once

    });
    
// --- Typewriter Effect Function ---
    function typeWriter(text, i, fnCallback) {
        if (i < text.length) {
            typedTextSpan.textContent = text.substring(0, i + 1);
            typedTextSpan.style.width = 'auto'; // Allow width to adjust
            typedTextSpan.classList.add('typed'); // Add class to allow wrapping
            setTimeout(function() {
                typeWriter(text, i + 1, fnCallback);
            }, 70); // Typing speed (milliseconds per character)
        } else if (typeof fnCallback == 'function') {
            // Text finished typing, now apply the glow and remove cursor animation
            typedTextSpan.classList.add('animate-text-glow');
            typedTextSpan.classList.remove('animate-typing-cursor');
            typedTextSpan.style.borderRight = 'none'; // Remove cursor
            fnCallback();
        }
    }

    

const typedTextSpan = document.getElementById('typed-text');
// ===== PRIVACY BLUR + UNLOCK (SAFE PATCH) =====
let unlocked = false;

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("unlock-btn")) {
    const otp = prompt("Enter OTP (demo: 123456)");
    if (otp === "123456") {
      unlocked = true;
      document.querySelectorAll(".blur-number").forEach(el => {
        el.style.filter = "none";
      });
      document.querySelectorAll(".locked-link").forEach(el => {
        el.style.pointerEvents = "auto";
        el.style.opacity = "1";
      });
    }
  }
});

});
