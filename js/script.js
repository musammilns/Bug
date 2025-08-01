document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("loginButton").addEventListener("click", function () {
    alert("You are logged in");
  });
  document
    .getElementById("signUpButton")
    .addEventListener("click", function () {
      alert("Thank you for signing up");
    });
  
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.button.prev');
  const nextBtn = document.querySelector('.button.next');
  const slides = document.querySelectorAll('.slide');
  let currentIndex = 0;

  function updateSlidePosition() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
  });

  const courses = [
    {
      id: 1,
      title: "Beginner’s Guide to Design",
      author: "Ronald Richards",
      image: "assets/images/Rectangle 1080.png",
      icon: "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      description: "A complete beginner’s introduction to design principles and tools."
    },
    {
      id: 2,
      title: "Beginner’s Guide to Trade",
      author: "Cristiano",
      image: "assets/images/Rectangle 1080.png",
      icon:  "assets/images/ratings.png",
      rating: 1200,
      hours: 18,
      lectures: 120,
      level: "Beginner",
      price: "$149.9",
      description: "Learn the basics of user interface and user experience design."
    },
    {
      id: 3,
      title: "Beginner’s Guide to Devops",
      author: "Messi",
      image: "assets/images/Rectangle 1080.png",
      icon:  "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      description: "A complete beginner’s introduction to design principles and tools."
    },
    {
      id: 4,
      title: "Beginner’s Guide to Cyber",
      author: "Neymar",
      image: "assets/images/Rectangle 1080.png",
      icon:  "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,     
      level: "Beginner",
      price: "$149.9",
      description: "A complete beginner’s introduction to design principles and tools."
    },
  ];

  const courseList = document.getElementById("course-list");

  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <a href="./index2.html?id=${course.id}">
        <img src="${course.image}" alt="${course.title}" />
        <h3>${course.title}</h3>
        <p>By ${course.author}</p>
        <div class="rating">
          <img src="${course.icon}" width="80" />
          <small>(${course.rating} Ratings)</small>
        </div>
        <p>${course.hours} Total Hours. ${course.lectures} Lectures. ${course.level}</p>
        <p><strong>${course.price}</strong></p>
      </a>
    `;
    courseList.appendChild(card);
  });


});












