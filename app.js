// COUNTER PROGRAM
const btns = document.querySelector(".btns");

// QUERY ===> Class
const decreaseBtn = document.querySelector(".decreaseBtn");

const resetBtn = document.querySelector(".resetBtn");

const increaseBtn = document.querySelector(".increaseBtn");

const value = document.getElementById("value");

let count = 0;

btns.addEventListener("click", function (e) {
  if (e.target.classList.contains("decreaseBtn")) {
    count -= 1;
    value.innerHTML = count;
  } else if (e.target.classList.contains("resetBtn")) {
    count = 0;
    value.innerHTML = count;
  } else if (e.target.classList.contains("increaseBtn")) {
    count += 1;
    value.innerHTML = count;
  }
  if (count < 0) {
    value.style.color = "tomato";
  } else {
    value.style.color = "white";
  }
});
