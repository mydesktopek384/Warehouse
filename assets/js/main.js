document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================
  // 1. SLIDER "WHAT PEOPLE SAY" (Trượt từ phải sang trái, dừng 3s mỗi slide)
  // ==========================================================
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('#testimonialDots .dot-bullet');

  if (track && dots.length > 0) {
    const originalSlides = Array.from(track.children);
    const totalSlides = originalSlides.length;

    // Nhân bản slide đầu tiên đặt ở cuối để slide 3 -> slide 1 vẫn trượt từ phải sang trái mượt mà
    const firstClone = originalSlides[0].cloneNode(true);
    track.appendChild(firstClone);

    let currentIndex = 0;
    let isTransitioning = false;
    let slideInterval;

    // Cập nhật màu đen cho dấu chấm tương ứng
    const updateDots = (index) => {
      const realIndex = index % totalSlides;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === realIndex);
      });
    };

    // Di chuyển dải trượt sang trái
    const moveToSlide = (index) => {
      if (isTransitioning) return;
      isTransitioning = true;
      currentIndex = index;

      track.style.transition = 'transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1)';
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots(currentIndex);
    };

    // Khi trượt tới bản sao cuối cùng -> âm thầm đưa vị trí về slide 0 thật mà mắt thường không thấy
    track.addEventListener('transitionend', () => {
      isTransitioning = false;
      if (currentIndex === totalSlides) {
        track.style.transition = 'none';
        currentIndex = 0;
        track.style.transform = 'translateX(0%)';
      }
    });

    // Tự động chuyển sau mỗi 3000ms (3 giây) cho tất cả các slide kể cả slide thứ 3
    const startAutoPlay = () => {
      clearInterval(slideInterval);
      slideInterval = setInterval(() => {
        moveToSlide(currentIndex + 1);
      }, 3000);
    };

    // Cho phép bấm trực tiếp vào từng dấu chấm span
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = parseInt(dot.dataset.index, 10);
        if (targetIndex === currentIndex % totalSlides) return;
        moveToSlide(targetIndex);
        startAutoPlay(); // Đặt lại bộ đếm 3 giây sau khi bấm
      });
    });

    startAutoPlay();
  }
  // ==========================================================
  // 2. SLIDER "ONLY THE BEST BRANDS" (35 ô, 6 trang: 5 trang 6 cột + trang cuối 5 cột)
  // ==========================================================
  const brandsTrack = document.getElementById('brandsTrack');
  const brandsDotsContainer = document.getElementById('brandsDots');
  const brandPrevBtn = document.getElementById('brandPrevBtn');
  const brandNextBtn = document.getElementById('brandNextBtn');

  if (brandsTrack && brandsDotsContainer) {
    // Danh sách mẫu các kiểu logo thương hiệu để tạo đủ 35 ô
    const brandTemplates = [
      { html: '<span class="brand-badge-style small fw-bold">MIGHTY<br/>FURNITURES</span>' },
      { html: '<span class="brand-badge-style box-dark">go<br/>gold<br/>golden</span>' },
      { html: '<span class="brand-badge-style box-outline">WALL<br/>PAINT<br/>SHOP</span>' },
      { html: '<span class="brand-badge-style"><strong>a</strong>vant<br/>garde</span>' },
      { html: '<span class="brand-badge-style circle-outline">nc.</span>' },
      { html: '<span class="brand-badge-style fw-bold">SWEETY<br/><small style="font-size:7px;letter-spacing:1px;">CAFETERIA</small></span>' },
      { html: '<span class="brand-badge-style box-outline">OSTRICH<br/>CAFE</span>' }
    ];

    // Tạo mảng 35 thương hiệu
    const totalItems = 35;
    const itemsPerPage = 6; // Mỗi trang 6 cột -> 5 trang đầu = 30 ô, trang 6 cuối = 5 ô
    const totalPages = Math.ceil(totalItems / itemsPerPage); // = 6 trang

    // Dựng 6 trang trượt (5 trang 6 cột + trang cuối 5 cột)
    for (let page = 0; page < totalPages; page++) {
      const pageDiv = document.createElement('div');
      pageDiv.className = 'brand-page';

      const startIdx = page * itemsPerPage;
      const endIdx = Math.min(startIdx + itemsPerPage, totalItems);

      for (let i = startIdx; i < endIdx; i++) {
        const template = brandTemplates[i % brandTemplates.length];
        const cell = document.createElement('div');
        cell.className = 'brand-item-cell';
        cell.innerHTML = template.html;
        pageDiv.appendChild(cell);
      }

      brandsTrack.appendChild(pageDiv);

      // Tạo dấu chấm span tương ứng cho từng trang
      const dot = document.createElement('span');
      dot.className = page === 0 ? 'dot-bullet active' : 'dot-bullet';
      dot.dataset.page = page;
      brandsDotsContainer.appendChild(dot);
    }

    const brandDots = brandsDotsContainer.querySelectorAll('.dot-bullet');
    const originalPages = Array.from(brandsTrack.children);

    // Nhân bản trang đầu đặt ở cuối để trượt từ phải sang trái liền mạch ở trang 6 -> trang 1
    const firstPageClone = originalPages[0].cloneNode(true);
    brandsTrack.appendChild(firstPageClone);

    let brandIndex = 0;
    let isBrandSliding = false;
    let brandTimer;

    const updateBrandDots = (idx) => {
      const realIdx = (idx + totalPages) % totalPages;
      brandDots.forEach((d, i) => d.classList.toggle('active', i === realIdx));
    };

    const goToBrandPage = (idx) => {
      if (isBrandSliding) return;
      isBrandSliding = true;
      brandIndex = idx;

      brandsTrack.style.transition = 'transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1)';
      brandsTrack.style.transform = `translateX(-${brandIndex * 100}%)`;
      updateBrandDots(brandIndex);
    };

    brandsTrack.addEventListener('transitionend', () => {
      isBrandSliding = false;
      if (brandIndex === totalPages) {
        brandsTrack.style.transition = 'none';
        brandIndex = 0;
        brandsTrack.style.transform = 'translateX(0%)';
      }
    });

    const startBrandAutoPlay = () => {
      clearInterval(brandTimer);
      brandTimer = setInterval(() => {
        goToBrandPage(brandIndex + 1);
      }, 3000);
    };

    // Nút mũi tên phải >
    brandNextBtn.addEventListener('click', () => {
      goToBrandPage(brandIndex + 1);
      startBrandAutoPlay();
    });

    // Nút mũi tên trái <
    brandPrevBtn.addEventListener('click', () => {
      if (isBrandSliding) return;
      if (brandIndex === 0) {
        // Nhảy tức thời tới bản sao cuối rồi trượt ngược về trang 5
        brandsTrack.style.transition = 'none';
        brandIndex = totalPages;
        brandsTrack.style.transform = `translateX(-${brandIndex * 100}%)`;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            goToBrandPage(totalPages - 1);
          });
        });
      } else {
        goToBrandPage(brandIndex - 1);
      }
      startBrandAutoPlay();
    });

    // Bấm vào từng dấu chấm span
    brandDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetPage = parseInt(dot.dataset.page, 10);
        if (targetPage === brandIndex % totalPages) return;
        goToBrandPage(targetPage);
        startBrandAutoPlay();
      });
    });

    startBrandAutoPlay();
  }
});