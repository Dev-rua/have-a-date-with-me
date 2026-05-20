// --- KHỞI TẠO EMAILJS ---
// NHỚ THAY "YOUR_PUBLIC_KEY" BẰNG KEY CỦA CẬU
(function () {
  emailjs.init("GHTklQRM_J_PlpEUW");
})();

// --- LOGIC CHUYỂN TRANG ---
function goToSlide(slideNumber) {
  const slides = document.querySelectorAll(".slide");
  slides.forEach((slide) => slide.classList.remove("active"));

  const nextSlide = document.getElementById(`slide-${slideNumber}`);
  if (nextSlide) {
    setTimeout(() => nextSlide.classList.add("active"), 10);
  }
}

// --- LOGIC CHỌN 2 MÀU ---
const colorCircles = document.querySelectorAll(".color-circle");
const btnNextSlide5 = document.getElementById("btn-next-slide5");
let selectedColors = [];

colorCircles.forEach((circle) => {
  circle.addEventListener("click", () => {
    const colorName = circle.getAttribute("data-color");

    if (selectedColors.includes(colorName)) {
      selectedColors = selectedColors.filter((c) => c !== colorName);
      circle.classList.remove("selected-color");
    } else {
      if (selectedColors.length < 2) {
        selectedColors.push(colorName);
        circle.classList.add("selected-color");
      } else {
        alert("Cậu chỉ được chọn 2 màu thôi nhé! 🥺");
      }
    }

    if (selectedColors.length === 2) {
      btnNextSlide5.style.display = "block";
      btnNextSlide5.classList.remove("btn-pop-active");
      void btnNextSlide5.offsetWidth;
      btnNextSlide5.classList.add("btn-pop-active");
    } else {
      btnNextSlide5.style.display = "none";
      btnNextSlide5.classList.remove("btn-pop-active");
    }
  });
});

// --- LOGIC GỬI MAIL ---
function sendToGmailAndGoNext() {
  // ĐIỀN SERVICE ID VÀ TEMPLATE ID 
  emailjs
    .send("service_ij8h0j6", "template_6658xfs", {
      message:
        "Người ấy đã chọn 2 màu Dresscode là: " + selectedColors.join(" và "),
    })
    .then(
      function (response) {
        console.log("SUCCESS!", response.status, response.text);
      },
      function (error) {
        console.log("FAILED...", error);
      },
    );

  goToSlide(6);
}

// Lấy thẻ audio
const bgMusic = document.getElementById("bg-music");

// Hàm phát nhạc
function playAudio() {
  if (bgMusic.paused) {
    bgMusic.play().catch((error) => {
      console.log("Trình duyệt chặn phát nhạc:", error);
    });
  }
}

// Bắt sự kiện click hoặc chạm (touch) trên toàn bộ trang web
// Dùng { once: true } để sự kiện này chỉ chạy đúng 1 lần đầu tiên, tránh việc click nào cũng gọi lại hàm gây lỗi
document.addEventListener("click", playAudio, { once: true });
