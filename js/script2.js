window.addEventListener("DOMContentLoaded", function () {
  const listItems = document.querySelectorAll("#menulist li");

  listItems.forEach((item) => {
    item.addEventListener("click", () => {
      listItems.forEach((li) => li.classList.remove("selected"));
      item.classList.add("selected");
    });
  });

  const track = document.querySelector(".carousel-track");
  const prevBtn = document.querySelector(".button.prev");
  const nextBtn = document.querySelector(".button.next");
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;

  function updateSlidePosition() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  if (nextBtn && prevBtn && slides.length && track) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlidePosition();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlidePosition();
    });
  }

  function updateSlide() {
    updateSlidePosition();
  }

  window.addEventListener("resize", updateSlide);

  const id = parseInt(new URLSearchParams(window.location.search).get("id"));
  const course = [
    {
      id: 1,
      title: "Introduction to User Experience Design",
      author: "Ronald Richards",
      image: "assets/images/Rectangle 1080.png",
      icon: "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      description:
        "This course is meticulously crafted to provide you with a foundational understanding of the principles, methodologies, and tools that drive exceptional user experiences in the digital landscape.",
    },
    {
      id: 2,
      title: "Introduction to User Experience Trade",
      author: "Cristiano",
      image: "assets/images/Rectangle 1080.png",
      icon: "assets/images/ratings.png",
      rating: 1200,
      hours: 18,
      lectures: 120,
      level: "Beginner",
      price: "$149.9",
      description:
        "Trade remains an important driver of economic prosperity that has lifted millions out of poverty. The OECD provides data, insights and tools to monitor trade and supply chain resilience and sustainability.",
    },
    {
      id: 3,
      title: "Introduction to User Experience Devops",
      author: "Messi",
      image: "assets/images/Rectangle 1080.png",
      icon: "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      description:
        "The DevOps methodology aims to shorten the systems development lifecycle and provide continuous delivery with high software quality. It emphasizes collaboration, automation",
    },
    {
      id: 4,
      title: "Introduction to User Experience Cyber",
      author: "Neymar",
      image: "assets/images/Rectangle 1080.png",
      icon: "assets/images/ratings.png",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      description:
        "Cyber refers to anything related to computer networks and the internet. It encompasses the vast realm of online activities, technologies, and interactions",
    },
  ].find((course) => course.id === id);

  const container = document.getElementById("user");

  if (course && container) {
    container.innerHTML = `
      <section class="wrapper">
        <div class="ronal">
          <div class="user">
            <div class="bread">
              <a href="#">Home</a>
              <span class="separator"><img src="assets/logo/chevron.svg" alt="" /></span>
              <a href="#">Categories</a>
              <span class="separator"><img src="assets/logo/chevron.svg" alt="" /></span>
              <span>${course.title}</span>
            </div>

            <div class="course">
              <h1>${course.title}</h1>
              <p>${course.description}</p>

              <div class="stats">
                <div class="rating">
                  <span class="score">4.6</span>
                  <div class="stars">
                    <img src="assets/images/Rating.png" alt="Stars" />
                  </div>
                  <span class="count">(${course.rating} ratings) | ${course.hours} Total Hours. ${course.lectures} Lectures. ${course.level} level</span>
                </div>
              </div>

              <div class="instructor">
                <div class="avatar">
                  <img src="assets/images/Ellipse 5.png" alt="${course.author}" />
                </div>
                <div class="info">
                  <span>Created by </span>
                  <a href="#" class="button">${course.author}</a>
                </div>
              </div>

              <div class="languages">
                <span class="globe"><img src="assets/images/globe-02.png" alt="Languages" /></span>
                <span>English, Spanish, Italian, German</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div style="position: relative">
              <img class="image" src="assets/images/image 4.png" alt="Course Image" />
            </div>

            <div class="product">
              <div class="price">
                <span class="current">${course.price}</span>
                <span class="original">$299.9</span>
                <span class="discount">50% Off</span>
              </div>
            </div>

            <div class="button">
              <button class="primary">Add To Cart</button>
              <button class="secondary">Buy Now</button>
            </div>

            <div class="share">
              <h4>Share</h4>
              <div class="icon">
                <img src="assets/images/image 13.png" alt="Share Icon" />
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  } else {
    container.innerHTML = "<p>Course not found.</p>";
  }
});
