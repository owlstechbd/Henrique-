;


const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".project-item");

  buttons.forEach(btn => {
    btn.addEventListener("click", function () {

      document.querySelector(".filter-btn.active").classList.remove("active");
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");

      items.forEach(item => {
        const category = item.getAttribute("data-category");

        if (filter === "all" || category === filter) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });

    });
  });


  document.addEventListener("click", function (e) {

  const ripple = document.createElement("div");
  ripple.className = "premium-ripple";

  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";

  document.body.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 1000);

});

//animated
AOS.init();
