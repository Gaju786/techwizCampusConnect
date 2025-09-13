
    $(document).ready(function () {
      // SPA Navigation
      $('.sidebar .nav-link').on('click', function (e) {
        e.preventDefault();
        $('.sidebar .nav-link').removeClass('active');
        $(this).addClass('active');
        $('section').removeClass('active');
        $($(this).attr('href')).addClass('active');
      });

      // Load Data from JSON
      $.getJSON('data/campusConnect.json', function (data) {
        const campus = data.campusConnect;

       




        // Show Welcome Message
        $('#welcomeMessage').text(campus.banner.welcomeMessage);

        // Show Banner Images
        
        campus.banner.banners.forEach((b, i) => {
          $('#bannerContainer').append(`
    <div class="carousel-item ${i === 0 ? 'active' : ''}">
      <img height="400px" src="assets/images/${b.image}" class="d-block w-100 rounded" alt="${b.title}">
      <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
        <h5>${b.title}</h5>
      </div>
    </div>
  `);
});

       
       
       
       
// Split Upcoming & Past Events
campus.events.forEach((ev, index) => {
  const eventId = `countdown-${index}`;
  const eventDate = new Date(ev.date).getTime();
  const now = new Date().getTime();

  // Event Card Template
  const eventCard = `
    <div class="col-md-4 mb-4 p-3">
      <div class="card h-100 shadow-sm">
        <img height="250px" src="assets/images/${ev.image}" class="card-img-top" alt="${ev.name}">
        <div class="card-body">
          <h5 class="card-title">${ev.name}</h5>
          <p><strong>Date:</strong> ${ev.date}</p>
          <p>${ev.description.substring(0, 80)}...</p>
          <p id="${eventId}" class="text-danger fw-bold"></p>
          <button class="btn btn-primary btn-sm seeMoreBtn col-6" 
                  data-event='${JSON.stringify(ev)}'>See More</button>

                    <button 
            class="btn btn-outline-danger btn-sm bookmark-btn" 
            data-id="${ev.id}">
            <i class="bi bi-bookmark"></i> Bookmark
          </button>

        </div>
      </div>
    </div>
  `;

  if (eventDate >= now) {
    // Upcoming Events
    $('#upcomingEventsContainer').append(eventCard);

    // Countdown Timer
    function updateCountdown() {
      const diff = eventDate - new Date().getTime();
      if (diff <= 0) {
        $(`#${eventId}`).text("Event Started!");
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      $(`#${eventId}`).text(`Starts in ${days}d ${hours}h ${minutes}m`);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

  } else {
    // Past Events
    $('#pastEventsContainer').append(eventCard);
    $(`#${eventId}`).text("Event Ended");
  }
});

// Show Modal on "See More" Click
$(document).on("click", ".seeMoreBtn", function () {
  const ev = $(this).data("event");

  $("#eventTitle").text(ev.name);
  $("#eventImage").attr("src", "assets/images/" + ev.image).attr("alt", ev.name);
  $("#eventDate").text(ev.date);
  $("#eventTime").text(ev.time);
  $("#eventVenue").text(ev.venue);
  $("#eventOrganizer").text(ev.organizer);
  $("#eventDescription").text(ev.description);

  $("#homeeventDetailModal").modal("show");
});



        // Home Section ///



        // About Section //



        $(window).on("scroll", function () {
          let scroll = $(window).scrollTop();
          $(".hero-section").css("background-position", "center " + (scroll * 0.5) + "px");
        });



        $('#collegeName').text(data.college.name);
        $('#collegeAffiliation').text(`${data.college.location} | ${data.college.affiliation}`);
        $('#collegeHighlights').text(data.college.highlights);
        // Set background image dynamically
        $('.hero-section').css('background-image', `url("assets/images/${data.college.image}")`);





        // Department List from campusconnect.json
fetch("campusconnect.json")
  .then(response => response.json())
  .then(data => {
    let container = document.getElementById("departmentsContainer");

    data.campusConnect.departments.forEach(dept => {
      let card = `
        <div class="col-md-4 mb-4">
          <div class="card dept-card h-100 shadow-sm">
            <img src="assets/images/${dept.picture}" class="card-img-top dept-img" alt="${dept.name}" style="height:200px;object-fit:cover;">
            <div class="card-body">
              <h5 class="card-title">${dept.name}</h5>
              <p><strong>Head:</strong> ${dept.head}</p>
              <p><strong>Email:</strong> <a href="mailto:${dept.email}">${dept.email}</a></p>
              <p><strong>Phone:</strong> ${dept.phone}</p>
            </div>
          </div>
        </div>
      `;
      container.innerHTML += card;
    });
  })

      




        // Load College Info
        $('#collegeInfo').html(`
  <h5>${data.college.name}</h5>
  <p><strong>Location:</strong> ${data.college.location}</p>
  <p><strong>Affiliation:</strong> ${data.college.affiliation}</p>
  <p><strong>Highlights:</strong> ${data.college.highlights}</p>
`);

        // Split Events into Upcoming and Past
        function splitEvents(events) {
          const now = new Date();
          const upcoming = [];
          const past = [];

          events.forEach(ev => {
            const eventDate = new Date(ev.date.trim()); // handle extra spaces in JSON
            if (eventDate >= now) {
              upcoming.push(ev);
            } else {
              past.push(ev);
            }
          });
          return { upcoming, past };
        }
        function renderEventCards(events, containerId) {
          $(`#${containerId}`).empty();
          events.forEach((ev, index) => {
            const dateObj = new Date(ev.date.trim());
            const formattedDate = dateObj.toLocaleDateString("en-GB", {
              day: "2-digit", month: "short", year: "numeric"
            });

            $(`#${containerId}`).append(`
      <div class="col-md-4 mb-3 bg-dark p-3">
        <div class="card h-100 shadow-sm">
          <img src="assets/images/${ev.image}" class="card-img-top" alt="${ev.name}" style="height:200px;object-fit:cover;">
          <div class="card-body">
            <h5 class="card-title">${ev.name}</h5>
            
            <p><strong>Date:</strong> ${formattedDate}</p>
            
            <p><strong>Venue:</strong> ${ev.venue}</p>
            <p><strong>Category:</strong> ${ev.category}</p>
            <p>${ev.description.substring(0, 80)}...</p>
            <button 
              class="btn btn-primary btn-sm see-more-btn col-10"
              data-bs-toggle="modal" 
              data-bs-target="#eventDetailModal"
              data-name="${ev.name}"
              data-image="${ev.image}"
              data-description="${ev.description}"
              data-venue="${ev.venue}"
              data-category="${ev.category}"
              data-start="${ev.startDate || ev.date}"
              data-end="${ev.endDate || ev.date}"
            >See More</button>

            

          
          </div>
        </div>
      </div>
    `);
          });
        }
        // Initial Split + Render
        const { upcoming, past } = splitEvents(campus.events);
        renderEventCards(upcoming, "upcomingEvents");
        renderEventCards(past, "pastEvents");

        // Filtering + Sorting
        function applyFilters() {
          let filteredEvents = [...campus.events];

          // Filter by Category
          const category = $('#categoryFilter').val();
          if (category !== "all") {
            filteredEvents = filteredEvents.filter(e => e.category === category);
          }

          // Sort
          const sortType = $('#sortFilter').val();
          filteredEvents.sort((a, b) => {
            if (sortType === "dateAsc") return new Date(a.date) - new Date(b.date);
            if (sortType === "dateDesc") return new Date(b.date) - new Date(a.date);
            if (sortType === "nameAsc") return a.name.localeCompare(b.name);
            if (sortType === "nameDesc") return b.name.localeCompare(a.name);
          });

          // Re-split + Render
          const { upcoming, past } = splitEvents(filteredEvents);
          renderEventCards(upcoming, "upcomingEvents");
          renderEventCards(past, "pastEvents");
        }

        // Trigger Filters
        $('#categoryFilter, #sortFilter').on('change', applyFilters);




        $('#eventDetailModal').on('show.bs.modal', function (event) {
          const button = $(event.relatedTarget); // Button that triggered the modal

          // Get data from button attributes
          const name = button.data('name');
          const image = button.data('image');
          const description = button.data('description');
          const venue = button.data('venue');
          const category = button.data('category');
          const start = new Date(button.data('start')).toLocaleDateString("en-GB");
          const end = new Date(button.data('end')).toLocaleDateString("en-GB");

          // Update modal content
          $('#modalEventImage').attr('src', `assets/images/${image}`);
          $('#modalEventName').text(name);
          $('#modalEventStart').text(start);
          $('#modalEventEnd').text(end);
          $('#modalEventDescription').text(description);
          $('#modalEventVenue').text(venue);
          $('#modalEventCategory').text(category);
        });



        function showEventDetails(event) {
          $('#modalEventImage').attr('src', `assets/images/${event.image}`);
          $('#modalEventName').text(event.name);
          $('#modalEventStart').text(new Date(event.startDate || event.date).toLocaleDateString("en-GB"));
          $('#modalEventEnd').text(new Date(event.endDate || event.date).toLocaleDateString("en-GB"));
          $('#modalEventDescription').text(event.description);
          $('#modalEventVenue').text(event.venue);
          $('#modalEventCategory').text(event.category);
        }


        $('.events').css('background-image', `url("assets/images/fas2.jpeg")`);

        // About Section //




        // Gallery Section //

        // Assuming your JSON is stored in a variable `data`
        const galleryData = data.campusConnect.events;

        // Populate filters dynamically
        function populateGalleryFilters(galleryData) {
          const years = [...new Set(galleryData.map(ev => new Date(ev.date.trim()).getFullYear()))];
          const categories = [...new Set(galleryData.map(ev => ev.category))];

          years.sort((a, b) => b - a).forEach(y => $('#yearFilter').append(`<option value="${y}">${y}</option>`));
          categories.forEach(c => $('#categoryFilterGallery').append(`<option value="${c}">${c}</option>`));
        }

        // Load gallery images
        function loadGallery(galleryData) {
          const container = $('#galleryContainer');
          container.empty();

          galleryData.forEach(ev => {
            const year = new Date(ev.date.trim()).getFullYear();
            container.append(`
      <div class="col-md-4 mb-3">
        <img height="400px" src="assets/images/${ev.image}" 
             class="gallery-img w-100 shadow-sm" 
             alt="${ev.name} - ${ev.category}" 
             data-bs-toggle="modal" 
             data-bs-target="#galleryModal" 
             data-image="assets/images/${ev.image}">
      </div>
    `);
          });
        }

        // Apply filters
        function applyGalleryFilters() {
          let filtered = [...galleryData];
          const year = $('#yearFilter').val();
          const category = $('#categoryFilterGallery').val();

          if (year !== 'all') filtered = filtered.filter(ev => new Date(ev.date.trim()).getFullYear() == year);
          if (category !== 'all') filtered = filtered.filter(ev => ev.category === category);

          loadGallery(filtered);
        }

        // Show image in modal
        $('#galleryModal').on('show.bs.modal', function (event) {
          const img = $(event.relatedTarget).data('image');
          $('#modalGalleryImage').attr('src', img);
        });

        // Event listeners
        $('#yearFilter, #categoryFilterGallery').on('change', applyGalleryFilters);

        // Initialize gallery
        populateGalleryFilters(galleryData);
        loadGallery(galleryData);


        // Gallery Section //



        






        // Contacts
        campus.contacts.forEach(c => {
          $('#contactsContainer').append(`
            <div class="col-md-4 mb-3">
              <div class="card shadow-sm">
                <div class="card-body">
                  <h5>${c.name}</h5>
                  <p>${c.designation}, ${c.department}</p>
                  <p><strong>Email:</strong> ${c.email}</p>
                  <p><strong>Phone:</strong> ${c.phone}</p>
                </div>
              </div>
            </div>
          `);
        });

        // Feedback


   document.querySelectorAll('.rating-stars i').forEach(star => {
  star.addEventListener('click', function () {
    const value = this.getAttribute('data-value');
    document.getElementById('rating').value = value;

    document.querySelectorAll('.rating-stars i').forEach(s => {
      s.classList.remove('text-warning');
      s.classList.add('text-secondary');
    });

    for (let i = 0; i < value; i++) {
      document.querySelectorAll('.rating-stars i')[i].classList.add('text-warning');
      document.querySelectorAll('.rating-stars i')[i].classList.remove('text-secondary');
    }
  });
});




// Form Validation
const form = document.getElementById('feedbackForm');
const thankYou = document.getElementById('thankYouMessage');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!form.checkValidity() || !document.getElementById('rating').value) {
    e.stopPropagation();
    form.classList.add('was-validated');
  } else {
    form.classList.remove('was-validated');
    form.reset();
    document.querySelectorAll('.rating-stars i').forEach(s => s.classList.remove('text-warning'));
    thankYou.classList.remove('d-none');
    setTimeout(() => thankYou.classList.add('d-none'), 4000);
  }
});



// Registration 


// Load events from JSON and populate dropdown
  fetch("campusconnect.json")
    .then(response => response.json())
    .then(data => {
      const events = data.campusConnect.events;
      const regEvent = document.getElementById("regEvent");

      events.forEach(event => {
        const option = document.createElement("option");
        option.value = event.name;
        option.textContent = `${event.name} (${event.date})`;
        regEvent.appendChild(option);
      });
    });
    


const regForm = document.getElementById('registrationForm');
  const regThankYou = document.getElementById('regThankYou');

  regForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!regForm.checkValidity()) {
      e.stopPropagation();
      regForm.classList.add('was-validated');
    } else {
      regForm.classList.remove('was-validated');
      regForm.reset();
      regThankYou.classList.remove('d-none');
      setTimeout(() => regThankYou.classList.add('d-none'), 4000);
    }
  });



// Registration



//Bookmarked //


    function getBookmarks() {
        return JSON.parse(sessionStorage.getItem("bookmarks") || "[]");
    }

      function saveBookmarks(bookmarks) {
        sessionStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      }

// Bookmark toggle
$(document).on("click", ".bookmark-btn", function () {
  const eventId = $(this).data("id");
  let bookmarks = getBookmarks();

  if (bookmarks.includes(eventId)) {
    // Remove if already bookmarked
    bookmarks = bookmarks.filter(id => id !== eventId);
    $(this).removeClass("btn-danger").addClass("btn-outline-danger")
           .html('<i class="bi bi-bookmark"></i> Bookmark');
  } else {
    // Add to bookmarks
    bookmarks.push(eventId);
    $(this).removeClass("btn-outline-danger").addClass("btn-danger")
           .html('<i class="bi bi-bookmark-fill"></i> Bookmarked');
  }

  saveBookmarks(bookmarks);
  renderBookmarkedEvents();
});





// Render Bookmarked Events
function renderBookmarkedEvents() {
  const bookmarks = getBookmarks();
  $("#bookmarkedEvents").empty();

  campus.events.forEach(ev => {
    if (bookmarks.includes(ev.id)) {
      $("#bookmarkedEvents").append(`
        <div class="col-md-4 mb-3">
          <div class="card h-100 shadow-sm">
            <img height="300px" src="assets/images/${ev.image}" class="card-img-top" alt="${ev.name}">
            <div class="card-body">
              <h5 class="card-title">${ev.name}</h5>
              <p>${ev.description.substring(0, 80)}...</p>
              <button class="btn btn-sm btn-danger bookmark-btn" data-id="${ev.id}">
                <i class="bi bi-bookmark-fill"></i> Bookmarked
              </button>
            </div>
          </div>
        </div>
      `);
    }
  });
}




renderBookmarkedEvents();

  // Set button states
  const bookmarks = getBookmarks();
  bookmarks.forEach(id => {
    $(`.bookmark-btn[data-id='${id}']`)
      .removeClass("btn-outline-danger")
      .addClass("btn-danger")
      .html('<i class="bi bi-bookmark-fill"></i> Bookmarked');
  });




//Bookmark //


  // Feedback 


        // Chart.js
        const ctx = document.getElementById('eventsChart').getContext('2d');
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: campus.events.map(e => e.name),
            datasets: [{
              label: 'Events by Department',
              data: campus.events.map(e => e.id), // dummy data (use real counts if available)
              backgroundColor: '#2DDBE3'
            }]
          }
        });
      });
});



 $.getJSON("campusconnect.json", function(data) {
    var contacts = data.campusConnect.contacts;
    var html = "";

    $.each(contacts, function(i, c) {
      html += `
        <div class="col-md-4 mb-4 bg-dark p-3">
          <div class="card contact-card h-100">
            <img src="assets/images/${c.image}" class="card-img-top contact-img" alt="${c.name}">
            <div class="card-body">
              <h5 class="card-title text-dark fw-bold">${c.name}</h5>
              <p class="card-text mb-1"><strong>${c.designation}</strong></p>
              <p class="text-muted mb-1">${c.department}</p>
              <p class="mb-1"><i class="bi bi-telephone text-primary"></i> ${c.phone}</p>
              <p class="mb-1"><i class="bi bi-envelope text-primary"></i> ${c.email}</p>
              <span class="badge bg-${c.role === 'Faculty' ? 'success' : 'info'}">${c.role}</span>
            </div>
          </div>
        </div>`;
    });

    $("#contact-list").html(html);
  });





  

