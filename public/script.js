// Lấy các phần tử từ DOM
const giftBox = document.getElementById('giftBox');
const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const music = document.getElementById('bgMusic');
let isOpened = false;

// Animation xuất hiện ban đầu cho hộp quà
gsap.from(".gift-box-container", { duration: 1.2, y: -300, opacity: 0, ease: "bounce.out" });
gsap.from(".main-title", { duration: 1, opacity: 0, delay: 0.5 });

// Sự kiện click vào hộp quà
giftBox.addEventListener('click', () => {
    if (isOpened) return;
    isOpened = true;

    // 1. Phát nhạc nền (Trình duyệt yêu cầu tương tác người dùng để phát nhạc)
    if (music) {
        music.play().catch(error => console.log("Cần tương tác để phát nhạc."));
        music.volume = 0.5; // Điều chỉnh âm lượng
    }

    const tl = gsap.timeline();

    // 2. Hiệu ứng mở hộp quà
    tl.to(".gift-box-container", { duration: 0.1, x: -5, rotate: -5 }) // Rung nhẹ
      .to(".gift-box-container", { duration: 0.1, x: 5, rotate: 5 })
      .to(".gift-box-container", { duration: 0.1, x: 0, rotate: 0 })
      .to(".box-lid", { // Nắp hộp bay lên
          duration: 0.5,
          y: -150,
          rotation: -30,
          opacity: 0,
          ease: "back.in"
      })
      .to(".gift-box-container", { // Cả hộp biến mất
          duration: 0.3,
          scale: 0,
          opacity: 0,
          ease: "back.in"
      }, "-=0.2"); // Bắt đầu sớm hơn một chút

    // 3. Chuyển cảnh
    tl.to(scene1, { // Ẩn Scene 1
        duration: 0.5,
        opacity: 0,
        onComplete: () => {
            scene1.style.display = 'none'; // Ẩn hoàn toàn khỏi layout
        }
    })
    .to(scene2, { // Hiện Scene 2
        duration: 0.5,
        opacity: 1,
        pointerEvents: "auto", // Cho phép tương tác trở lại
        onStart: () => {
            startSnow(); // Bắt đầu hiệu ứng tuyết rơi
        }
    });

    // 4. Hiệu ứng chữ "Happy New Year" rơi xuống
    // Sử dụng 'stagger' để tạo hiệu ứng rơi lần lượt từng chữ
    tl.to("#happyText span", {
        duration: 1,
        y: 0, // Rơi về vị trí gốc
        opacity: 1,
        stagger: 0.08, // Mỗi chữ cách nhau 0.08s
        ease: "bounce.out" // Hiệu ứng nảy khi chạm đất
    }, "-=0.3"); // Bắt đầu hiệu ứng này sớm hơn một chút khi scene 2 vừa hiện
});


// Hàm tạo hiệu ứng tuyết rơi
function startSnow() {
    const container = document.querySelector('.snow-container');
    
    // Tạo bông tuyết mới mỗi 100ms
    setInterval(() => {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Kích thước ngẫu nhiên (2px - 8px)
        const size = Math.random() * 6 + 2 + 'px';
        snowflake.style.width = size;
        snowflake.style.height = size;
        
        // Vị trí xuất phát ngẫu nhiên theo chiều ngang
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.top = '-10px';
        
        container.appendChild(snowflake);

        // Animation rơi xuống bằng GSAP
        gsap.to(snowflake, {
            y: '100vh', // Rơi xuống đáy màn hình
            x: (Math.random() - 0.5) * 100, // Gió thổi nhẹ sang hai bên
            rotation: Math.random() * 360, // Xoay tròn
            duration: Math.random() * 5 + 3, // Thời gian rơi từ 3s - 8s
            ease: "linear",
            onComplete: () => snowflake.remove() // Xóa bông tuyết khi rơi xong
        });
    }, 100);
}