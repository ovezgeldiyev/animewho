// menu start
var menu = document.getElementById("menu");
if (menu) {
  var menuBtn = document.getElementById("menuBtn");
  var body = document.body;
  let header = document.getElementById("header");
  menuBtn.onclick = function () {
    menu.classList.toggle("active");
    menuBtn.classList.toggle("active");
    body.classList.toggle("active");
    header.classList.toggle("active");
  };
  window.onclick = function (event) {
    if (event.target == menu) {
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      body.classList.remove("active");
      header.classList.remove("active");
    }
  };
  // menu end

  // scroll start
  function scrollFunc() {
    if (window.scrollY >= 60) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  }
  window.onscroll = function () {
    scrollFunc();
  };
}
// scroll end
// menu start
var sidebar = document.getElementById("sidebar");
if (sidebar) {
  var sidebarBtn = document.getElementById("sidebarBtn");
  var sidebarClose = document.getElementById("sidebarClose");

  var body = document.body;
  sidebarBtn.onclick = function () {
    sidebar.classList.toggle("active");
    body.classList.toggle("active");
  };
  sidebarClose.onclick = function () {
    sidebar.classList.remove("active");
    body.classList.remove("active");
  };
  window.onclick = function (event) {
    if (event.target == sidebar) {
      sidebar.classList.remove("active");
      body.classList.remove("active");
    }
  };
  // menu end
}
// search start
const search = document.getElementById("search");
if (search) {
  const searchBtn = document.getElementById("searchBtn");
  const searchClose = document.getElementById("searchClose");
  searchBtn.onclick = () => {
    search.classList.add("active");
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  };
  searchClose.onclick = () => {
    search.classList.remove("active");
  };
}
// search end
// swiper start
const swiperWrapper = document.getElementById("swiperWrapper");
if (swiperWrapper) {
  var swiper1 = new Swiper(".swiper1", {
    loop: true,
    speed: 800,
    spaceBetween: 0,
    slidesPerView: 1,
    centeredSlides: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      540: {},
    },
  });

  var swiper2 = new Swiper(".swiper2", {
    loop: true,
    speed: 600,
    slidesPerView: 6,
    spaceBetween: 32,
    // watchSlidesProgress: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    scrollbar: {
      el: ".swiper-scrollbar",
      hide: false,
      draggable: true,
    },
    breakpoints: {
      1180: {
        slidesPerView: 6,
        spaceBetween: 32,
      },
      1024: {
        slidesPerView: 6,
        spaceBetween: 16,
      },
      840: {
        slidesPerView: 5,
        spaceBetween: 16,
      },
      650: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      540: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      440: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      150: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
    },
  });
  var swiper3 = new Swiper(".swiper3", {
    loop: false,
    speed: 600,
    slidesPerView: 1,
    spaceBetween: 0,
    effect: "fade",
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}
// swiper end
// showMore start
const showMoreWrapper = document.getElementById("showMoreWrapper");
if (showMoreWrapper) {
  const showMoreBtns = document.querySelectorAll(".showMoreBtn");
  showMoreBtns.forEach((showMoreBtn) => {
    showMoreBtn.onclick = () => {
      const parentElement = showMoreBtn.parentNode;
      const showMore = parentElement.querySelector(".showMore");
      showMore.classList.toggle("active");
      showMoreBtn.classList.toggle("active");
      if (showMoreBtn.classList.contains("active")) {
        if (showMoreBtn.classList.contains("read")) {
          showMoreBtn.innerHTML = "Read Less...";
        } else {
          showMoreBtn.innerHTML = "Show Less...";
        }
      } else {
        showMoreBtn.innerHTML = "Read More...";
        if (showMoreBtn.classList.contains("read")) {
          showMoreBtn.innerHTML = "Read More...";
        } else {
          showMoreBtn.innerHTML = "Show More...";
        }
      }
    };
  });
}
// showMore end

const dropBtn = document.getElementById("dropBtn");
if (dropBtn) {
  const dropMenu = document.getElementById("dropMenu");
  dropBtn.onclick = () => {
    dropMenu.classList.toggle("active");
  };
  window.addEventListener("click", (e) => {
    if (e.target !== dropMenu && e.target !== dropBtn) {
      dropMenu.classList.remove("active");
    }
  });
}

// lang start
const langSelect = document.getElementById("langSelect");
if (langSelect) {
  const selectFunc = () => {
    const selects = document.querySelectorAll(".select");

    selects.forEach((select) => {
      const selected = select.querySelector(".select__selected");
      const selectOptions = select.querySelector(".select__options");
      const listItems = selectOptions.querySelectorAll("li");
      const input = select.querySelector("input[type='hidden']");
      selected.onclick = () => {
        select.classList.toggle("active");
        eventHandler();
      };
      listItems.forEach((listItem) => {
        listItem.onclick = () => {
          selected.innerHTML = listItem.innerHTML;
          select.classList.remove("active");
          input.value = listItem.getAttribute("data-value");
          eventHandler();
        };
      });
      const eventHandler = () => {
        window.addEventListener("click", (e) => {
          if (!select.contains(e.target)) {
            select.classList.remove("active");
          }
        });
      };
    });
  };
  selectFunc();
}
// lang end
