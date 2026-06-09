document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ЛОГИКА КАРУСЕЛИ
    // ==========================================
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const carouselContainer = document.querySelector('.carousel-container');
    
    let currentIndex = 0;
    const totalSlides = slides.length;

    // Функция обновления позиции трека
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // Обработчики кнопок
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex >= totalSlides) currentIndex = 0;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        updateCarousel();
    });

    // Автопрокрутка с паузой при наведении
    let autoPlayInterval = setInterval(() => {
        currentIndex++;
        if (currentIndex >= totalSlides) currentIndex = 0;
        updateCarousel();
    }, 15000);

    // Останавливаем таймер, когда мышь над каруселью
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    // Запускаем снова, когда мышь уходит
    carouselContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(() => {
            currentIndex++;
            if (currentIndex >= totalSlides) currentIndex = 0;
            updateCarousel();
        }, 15000);
    });

    // ==========================================
    // 2. ЛОГИКА ИНТЕРАКТИВНОЙ КАРТЫ
    // ==========================================
    const mapSvg = document.getElementById('franceMap');
    const regionInfo = document.getElementById('regionInfo');

    // Словарь названий (из твоего JSON)
        const regionNames = {
        'FRIDF': 'Иль-де-Франс',
        'FRPAC': 'Прованс — Альпы — Лазурный берег',
        'FRBRE': 'Бретань',
        'FRARA': 'Овернь — Рона — Альпы',
        'FRBFC': 'Бургундия — Франш-Конте',
        'FRCVL': 'Центр — Долина Луары',
        'FRGES': 'Гранд-Эст',
        'FRHDF': 'О-де-Франс',
        'FRNAQ': 'Новая Аквитания',
        'FRNOR': 'Нормандия',
        'FROCC': 'Окситания',
        'FRPDL': 'Пеи-де-ла-Луар',
        'FR20R': 'Корсика'
    };

    // ЕДИНАЯ ФУНКЦИЯ ВЫБОРА РЕГИОНА
    function selectRegion(regionId) {
        // 1. Обновляем состояние кнопок в списке
        regionButtons.forEach(btn => {
            if (btn.getAttribute('data-region') === regionId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // 2. Обновляем состояние путей на карте
        const mapRegions = mapSvg.querySelectorAll('path[id^="FR"]');
        mapRegions.forEach(path => {
            if (path.id === regionId) {
                path.classList.add('active');
            } else {
                path.classList.remove('active');
            }
        });

        // 3. Показываем название
        const name = regionNames[regionId] || regionId;
        regionInfo.textContent = `Выбран регион: ${name}`;
        regionInfo.classList.add('visible');
    }

    // ОБРАБОТЧИКИ ДЛЯ КНОПОК СПИСКА
    const regionButtons = document.querySelectorAll('.region-btn');

    regionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const regionId = btn.getAttribute('data-region');
            selectRegion(regionId);
            
            // Плавный скролл к карте
            document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ОБРАБОТЧИКИ ДЛЯ КАРТЫ (SVG PATHS)
    if (mapSvg) {
        const mapPaths = mapSvg.querySelectorAll('path[id^="FR"]');
        
        mapPaths.forEach(path => {
            path.addEventListener('click', () => {
                selectRegion(path.id);
            });

            // Наведение (только если регион НЕ выбран)
            path.addEventListener('mouseenter', () => {
                if (!path.classList.contains('active')) {
                    const name = regionNames[path.id];
                    if (name) {
                        regionInfo.textContent = name;
                        regionInfo.style.opacity = '0.7';
                    }
                }
            });

            // Уход мыши
            path.addEventListener('mouseleave', () => {
                if (!path.classList.contains('active')) {
                    regionInfo.textContent = '';
                    regionInfo.style.opacity = '0';
                }
            });
        });
    }
});