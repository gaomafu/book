// 数据管理
let books = [];
let featuredBooks = [];
let reviews = [];
let currentViewMode = 'time';
let currentDeleteBook = null;
let currentReviewId = null;
let currentBookId = null;
let isBatchMode = false;
let selectedReviews = [];

// 初始化
function init() {
    loadBooks();
    loadReviews();
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        renderFeaturedBooks();
        renderAllBooks();
    } else if (window.location.pathname.includes('random.html')) {
        setupRandomPage();
    } else if (window.location.pathname.includes('review.html')) {
        setupReviewPage();
    }
    setupModals();
    setupTimeEditModal();
}

// 从book.txt加载书籍
function loadBooks() {
    fetch('book.txt')
        .then(response => response.text())
        .then(text => {
            const lines = text.split('\n');
            books = lines.filter(line => line.trim()).map((line, index) => {
                return { id: index + 1, title: line.trim(), startDate: null, endDate: null };
            });
            // 从本地存储加载书籍时间数据
            const storedBookTimes = localStorage.getItem('bookTimes');
            if (storedBookTimes) {
                const bookTimes = JSON.parse(storedBookTimes);
                books.forEach(book => {
                    const bookTime = bookTimes.find(bt => bt.id === book.id);
                    if (bookTime) {
                        book.startDate = bookTime.startDate;
                        book.endDate = bookTime.endDate;
                    }
                });
            }
            // 从本地存储加载特色书籍
            const storedFeatured = localStorage.getItem('featuredBooks');
            if (storedFeatured) {
                let storedBooks = JSON.parse(storedFeatured);
                // 验证特色书籍的有效性（确保书籍存在于当前书籍列表中）
                featuredBooks = storedBooks.filter(storedBook =>
                    books.some(book => book.id === storedBook.id && book.title === storedBook.title)
                );
                // 如果特色书籍有变化，重新保存
                if (featuredBooks.length !== storedBooks.length) {
                    saveFeaturedBooks();
                }
            }
            // 从本地存储加载已删除书籍
            const deletedBooks = localStorage.getItem('deletedBooks');
            if (deletedBooks) {
                const deletedIds = JSON.parse(deletedBooks);
                books = books.filter(book => !deletedIds.includes(book.id));
            }
            // 重新渲染
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
                renderFeaturedBooks();
                renderAllBooks();
            } else if (window.location.pathname.includes('review.html')) {
                // 确保评论在书籍加载后渲染
                renderReviews();
                // 确保评论操作事件被绑定
                setTimeout(setupReviewActions, 100);
            } else if (window.location.pathname.includes('random.html')) {
                // 确保历史推荐在书籍加载后渲染
                renderHistoryRecommendations();
            }
        });
}

// 保存书籍时间数据
function saveBookTimes() {
    const bookTimes = books.map(book => ({
        id: book.id,
        startDate: book.startDate,
        endDate: book.endDate
    }));
    localStorage.setItem('bookTimes', JSON.stringify(bookTimes));
}

// 加载评论
function loadReviews() {
    const storedReviews = localStorage.getItem('reviews');
    if (storedReviews) {
        reviews = JSON.parse(storedReviews);
    }
    if (window.location.pathname.includes('review.html')) {
        renderReviews();
    }
}

// 保存特色书籍
function saveFeaturedBooks() {
    localStorage.setItem('featuredBooks', JSON.stringify(featuredBooks));
}

// 保存已删除书籍
function saveDeletedBooks(deletedIds) {
    localStorage.setItem('deletedBooks', JSON.stringify(deletedIds));
}

// 保存评论
function saveReviews() {
    localStorage.setItem('reviews', JSON.stringify(reviews));
}

// 渲染特色书籍
function renderFeaturedBooks() {
    const container = document.getElementById('featured-books-container');
    if (!container) return;

    container.innerHTML = '';

    // 过滤有效的特色书籍（确保书籍存在且有标题）
    const validFeaturedBooks = featuredBooks.filter(book => book && book.id && book.title);

    if (validFeaturedBooks.length === 0) {
        container.innerHTML = '<p>暂无推荐书籍</p>';
        return;
    }

    validFeaturedBooks.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-item';
        bookElement.dataset.id = book.id;
        bookElement.innerHTML = `
            <h3>${book.title}</h3>
        `;
        container.appendChild(bookElement);
    });

    // 为特色书籍添加双击事件
    document.querySelectorAll('.featured-books .book-item').forEach(item => {
        item.addEventListener('dblclick', function () {
            const bookId = parseInt(this.dataset.id);
            openDeleteModal(bookId);
        });
    });
}

// 格式化日期为年月日格式
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}年${(date.getMonth() + 1).toString().padStart(2, '0')}月${date.getDate().toString().padStart(2, '0')}日`;
}

// 渲染全部书籍
function renderAllBooks() {
    const container = document.getElementById('all-books-container');
    if (!container) return;

    container.innerHTML = '';
    books.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-item';
        bookElement.dataset.id = book.id;

        // 生成时间显示内容
        let timeDisplay = '';
        if (book.startDate && book.endDate) {
            timeDisplay = `${formatDate(book.startDate)}-${formatDate(book.endDate)}`;
        } else if (book.startDate) {
            timeDisplay = `${formatDate(book.startDate)}-`;
        }

        bookElement.innerHTML = `
            <h3>${book.title}</h3>
            ${timeDisplay ? `<div class="book-times" data-id="${book.id}">${timeDisplay}</div>` : ''}
        `;

        // 添加双击事件监听器，设置结束时间
        bookElement.addEventListener('dblclick', function () {
            const bookId = parseInt(this.dataset.id);
            const book = books.find(b => b.id === bookId);
            if (book) {
                // 设置结束时间为当前日期
                const now = new Date();
                book.endDate = now.toISOString();
                saveBookTimes();
                // 重新渲染全部书籍
                renderAllBooks();
                // 显示提示
                alert(`已为《${book.title}》设置结束时间：${formatDate(book.endDate)}`);
            }
        });

        // 添加时间显示区域的点击事件，允许手动修改时间
        const bookTimesElement = bookElement.querySelector('.book-times');
        if (bookTimesElement) {
            bookTimesElement.addEventListener('click', function (e) {
                e.stopPropagation(); // 阻止事件冒泡，避免触发双击事件
                const bookId = parseInt(this.dataset.id);
                const book = books.find(b => b.id === bookId);
                if (book) {
                    // 显示时间编辑对话框
                    editBookTimes(book);
                }
            });
        }

        container.appendChild(bookElement);
    });
}

// 全局变量，用于存储当前编辑的书籍
let currentEditBook = null;

// 编辑书籍时间
function editBookTimes(book) {
    currentEditBook = book;
    const timeEditModal = document.getElementById('time-edit-modal');
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');

    if (!timeEditModal || !startDateInput || !endDateInput) return;

    // 格式化当前时间
    const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    };

    // 填充当前时间值
    startDateInput.value = formatDateForInput(book.startDate);
    endDateInput.value = formatDateForInput(book.endDate);

    // 显示模态框
    timeEditModal.style.display = 'block';
}

// 设置时间编辑模态框
function setupTimeEditModal() {
    const timeEditModal = document.getElementById('time-edit-modal');
    const closeBtn = timeEditModal ? timeEditModal.querySelector('.close') : null;
    const saveBtn = document.getElementById('save-time');
    const cancelBtn = document.getElementById('cancel-time');
    const clearBtn = document.getElementById('clear-time');

    if (!timeEditModal || !closeBtn || !saveBtn || !cancelBtn) return;

    // 关闭模态框
    const closeModal = () => {
        timeEditModal.style.display = 'none';
        currentEditBook = null;
    };

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        if (e.target === timeEditModal) {
            closeModal();
        }
    });

    // 保存时间
    saveBtn.addEventListener('click', () => {
        if (!currentEditBook) return;

        const startDateInput = document.getElementById('start-date');
        const endDateInput = document.getElementById('end-date');

        if (!startDateInput || !endDateInput) return;

        // 处理开始时间
        if (startDateInput.value) {
            const startDateObj = new Date(startDateInput.value);
            if (!isNaN(startDateObj.getTime())) {
                currentEditBook.startDate = startDateObj.toISOString();
            }
        } else {
            currentEditBook.startDate = null;
        }

        // 处理结束时间
        if (endDateInput.value) {
            const endDateObj = new Date(endDateInput.value);
            if (!isNaN(endDateObj.getTime())) {
                currentEditBook.endDate = endDateObj.toISOString();
            }
        } else {
            currentEditBook.endDate = null;
        }

        saveBookTimes();
        renderAllBooks();
        closeModal();
    });

    // 清除时间
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (!currentEditBook) return;

            currentEditBook.startDate = null;
            currentEditBook.endDate = null;

            saveBookTimes();
            renderAllBooks();
            closeModal();
        });
    }
}

// 设置随机推荐页面
function setupRandomPage() {
    const randomBtn = document.getElementById('random-btn');
    if (randomBtn) {
        randomBtn.addEventListener('click', recommendRandomBook);
    }
    // 渲染历史推荐
    renderHistoryRecommendations();
}

// 渲染历史推荐
function renderHistoryRecommendations() {
    const container = document.getElementById('history-books');
    if (!container) return;

    // 清空容器
    container.innerHTML = '';

    // 历史推荐书籍从特色书籍中获取
    if (featuredBooks.length === 0) {
        container.innerHTML = '<p>暂无历史推荐书籍</p>';
        return;
    }

    // 创建卡片容器
    const card = document.createElement('div');
    card.className = 'card';

    // 为每本特色书籍创建一个项目
    featuredBooks.forEach(book => {
        if (book && book.title) {
            const bookItem = document.createElement('p');
            const bookTitle = document.createElement('span');
            bookTitle.textContent = book.title;
            bookItem.appendChild(bookTitle);
            card.appendChild(bookItem);
        }
    });

    container.appendChild(card);
}

// 随机推荐书籍
function recommendRandomBook() {
    // 过滤掉已推荐和已删除的书籍
    const availableBooks = books.filter(book =>
        !featuredBooks.some(fb => fb.id === book.id)
    );

    if (availableBooks.length === 0) {
        document.getElementById('recommended-book').innerHTML = '<p>没有可推荐的书籍了</p>';
        return;
    }

    const randomIndex = Math.floor(Math.random() * availableBooks.length);
    const selectedBook = availableBooks[randomIndex];

    // 设置开始时间为当前日期
    const now = new Date();
    selectedBook.startDate = now.toISOString();
    saveBookTimes();

    // 添加到特色书籍
    featuredBooks.push(selectedBook);
    saveFeaturedBooks();

    // 显示推荐结果
    const recommendedBookElement = document.getElementById('recommended-book');
    recommendedBookElement.innerHTML = `
        <h3>${selectedBook.title}</h3>
        <p>已添加到主页推荐</p>
        <p>开始时间：${formatDate(selectedBook.startDate)}</p>
    `;

    // 更新历史推荐
    renderHistoryRecommendations();
}

// 设置点评页面
function setupReviewPage() {
    setupBookSearch();
    setupViewModeButtons();
    setupSubmitReview();
    setupBatchDelete();
    setupCalendar();
    setupBookSearchBox();
    setupCommentDeleteModal();
    renderReviews();
    // 确保评论操作事件被绑定
    setTimeout(setupReviewActions, 100);
}

// 设置批量删除功能
function setupBatchDelete() {
    const batchDeleteBtn = document.getElementById('batch-delete');
    if (batchDeleteBtn) {
        batchDeleteBtn.addEventListener('click', function () {
            if (isBatchMode) {
                // 执行批量删除
                if (selectedReviews.length > 0) {
                    if (confirm(`确定要删除选中的 ${selectedReviews.length} 条评论吗？`)) {
                        reviews = reviews.filter(review => !selectedReviews.includes(review.id));
                        saveReviews();
                    }
                }
                // 无论是否有选中的评论，都退出批量模式
                isBatchMode = false;
                selectedReviews = [];
                this.classList.remove('active');
                document.querySelector('.review-section').classList.remove('batch-mode');
                renderReviews();
            } else {
                // 进入批量选择模式
                isBatchMode = true;
                selectedReviews = [];
                this.classList.add('active');
                document.querySelector('.review-section').classList.add('batch-mode');
                renderReviews();
            }
        });

        // 添加拖放事件监听器
        batchDeleteBtn.addEventListener('dragover', function (e) {
            e.preventDefault(); // 阻止默认行为，允许放置
            this.classList.add('active'); // 激活红色模式
        });

        batchDeleteBtn.addEventListener('dragleave', function (e) {
            this.classList.remove('active'); // 移除红色模式
        });

        batchDeleteBtn.addEventListener('drop', function (e) {
            e.preventDefault(); // 阻止默认行为
            this.classList.remove('active'); // 移除红色模式

            const reviewId = parseInt(e.dataTransfer.getData('text/plain'));
            if (reviewId) {
                // 打开评论删除模态框
                openCommentDeleteModal(reviewId);
            }
        });
    }
}

// 实现书籍搜索功能
let selectedBookId = null;

function setupBookSearch() {
    const bookSearch = document.getElementById('book-search');
    const searchResults = document.getElementById('search-results');

    if (!bookSearch || !searchResults) return;

    // 显示书籍列表
    function showBooks(searchTerm = '') {
        const matchedBooks = searchTerm.length === 0 ? books : books.filter(book =>
            book.title.toLowerCase().includes(searchTerm)
        );

        // 显示搜索结果
        searchResults.innerHTML = '';
        if (matchedBooks.length > 0) {
            matchedBooks.forEach(book => {
                const resultItem = document.createElement('div');
                resultItem.textContent = book.title;
                resultItem.dataset.bookId = book.id;
                resultItem.addEventListener('click', () => {
                    // 选择书籍
                    selectedBookId = book.id;
                    bookSearch.value = book.title;
                    searchResults.classList.remove('show');
                });
                searchResults.appendChild(resultItem);
            });
            searchResults.classList.add('show');
        } else {
            searchResults.innerHTML = '<div>没有找到匹配的书籍</div>';
            searchResults.classList.add('show');
        }
    }

    // 点击搜索框显示所有书籍
    bookSearch.addEventListener('click', () => {
        showBooks();
    });

    // 搜索输入事件
    bookSearch.addEventListener('input', () => {
        const searchTerm = bookSearch.value.toLowerCase().trim();
        showBooks(searchTerm);
    });

    // 点击外部关闭搜索结果
    document.addEventListener('click', (e) => {
        if (!bookSearch.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('show');
        }
    });
}

// 日历和书籍搜索功能
let selectedDate = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let clickCount = 0;
let clickTimer = null;
let bookClickCount = 0;
let bookClickTimer = null;

function setupCalendar() {
    const timeBtn = document.getElementById('view-by-time');
    const calendarContainer = document.getElementById('calendar-container');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const confirmDateBtn = document.getElementById('confirm-date');

    if (timeBtn) {
        timeBtn.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 1) {
                clickTimer = setTimeout(() => {
                    clickCount = 0;
                }, 300);
            } else if (clickCount === 2) {
                clearTimeout(clickTimer);
                clickCount = 0;
                toggleCalendar();
            }
        });
    }

    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
    }

    if (confirmDateBtn) {
        confirmDateBtn.addEventListener('click', () => {
            if (selectedDate) {
                filterReviewsByDate(selectedDate);
                toggleCalendar();
            }
        });
    }

    // 点击外部关闭日历
    document.addEventListener('click', (e) => {
        if (calendarContainer && !calendarContainer.contains(e.target) && e.target !== timeBtn) {
            calendarContainer.style.display = 'none';
        }
    });
}

function setupBookSearchBox() {
    const bookBtn = document.getElementById('view-by-book');
    const bookSearchContainer = document.getElementById('book-search-container');
    const bookTitleSearch = document.getElementById('book-title-search');
    const bookSearchResults = document.getElementById('book-search-results');
    const confirmBookBtn = document.getElementById('confirm-book');

    if (bookBtn) {
        bookBtn.addEventListener('click', () => {
            bookClickCount++;
            if (bookClickCount === 1) {
                bookClickTimer = setTimeout(() => {
                    bookClickCount = 0;
                }, 300);
            } else if (bookClickCount === 2) {
                clearTimeout(bookClickTimer);
                bookClickCount = 0;
                toggleBookSearch();
            }
        });
    }

    if (bookTitleSearch) {
        // 显示书籍列表
        function showBooks(searchTerm = '') {
            const matchedBooks = searchTerm.length === 0 ? books : books.filter(book =>
                book.title.toLowerCase().includes(searchTerm)
            );

            // 显示搜索结果
            bookSearchResults.innerHTML = '';
            if (matchedBooks.length > 0) {
                matchedBooks.forEach(book => {
                    const resultItem = document.createElement('div');
                    resultItem.textContent = book.title;
                    resultItem.dataset.bookId = book.id;
                    resultItem.addEventListener('click', () => {
                        selectedBookId = book.id;
                        bookTitleSearch.value = book.title;
                        // 高亮选中的结果
                        document.querySelectorAll('.book-search-results div').forEach(item => {
                            item.style.backgroundColor = '';
                        });
                        resultItem.style.backgroundColor = '#e3f2fd';
                    });
                    bookSearchResults.appendChild(resultItem);
                });
            } else {
                bookSearchResults.innerHTML = '<div>没有找到匹配的书籍</div>';
            }
        }

        // 点击搜索框显示所有书籍
        bookTitleSearch.addEventListener('click', () => {
            showBooks();
        });

        // 搜索输入事件
        bookTitleSearch.addEventListener('input', () => {
            const searchTerm = bookTitleSearch.value.toLowerCase().trim();
            showBooks(searchTerm);
        });
    }

    if (confirmBookBtn) {
        confirmBookBtn.addEventListener('click', () => {
            if (selectedBookId) {
                filterReviewsByBook(selectedBookId);
                toggleBookSearch();
            }
        });
    }

    // 点击外部关闭搜索框
    document.addEventListener('click', (e) => {
        if (bookSearchContainer && !bookSearchContainer.contains(e.target) && e.target !== bookBtn) {
            bookSearchContainer.style.display = 'none';
        }
    });
}

function toggleBookSearch() {
    const bookSearchContainer = document.getElementById('book-search-container');
    if (bookSearchContainer) {
        if (bookSearchContainer.style.display === 'block') {
            bookSearchContainer.style.display = 'none';
        } else {
            bookSearchContainer.style.display = 'block';
            // 重置搜索框
            document.getElementById('book-title-search').value = '';
            document.getElementById('book-search-results').innerHTML = '';
            selectedBookId = null;
        }
    }
}

function filterReviewsByBook(bookId) {
    currentViewMode = 'book';
    document.getElementById('view-by-book').classList.add('active');
    document.getElementById('view-by-time').classList.remove('active');

    const reviewList = document.getElementById('review-list');
    if (!reviewList) return;

    reviewList.innerHTML = '';

    // 过滤出指定书籍的评论
    const bookReviews = reviews.filter(review => review.bookId === bookId);

    if (bookReviews.length === 0) {
        const book = books.find(b => b.id === bookId);
        const bookTitle = book ? book.title : '未知书籍';
        reviewList.innerHTML = `<p>《${bookTitle}》没有评论</p>`;
        return;
    }

    const book = books.find(b => b.id === bookId);
    if (book) {
        const bookContainer = document.createElement('div');
        bookContainer.className = 'book-review-container';
        bookContainer.dataset.bookId = bookId;

        bookContainer.innerHTML = `<h3>${book.title}</h3>`;

        // 为书籍评论容器添加双击事件
        bookContainer.addEventListener('dblclick', function (e) {
            // 确保点击的是书籍容器本身，而不是评论项
            if (this.contains(e.target) && !e.target.closest('.review-item')) {
                currentBookId = parseInt(bookId);
                openBookModal();
            }
        });

        // 按时间排序
        const sortedReviews = [...bookReviews].sort((a, b) => new Date(a.date) - new Date(b.date));

        sortedReviews.forEach((review, index) => {
            const reviewElement = createReviewElement(review, index + 1);
            bookContainer.appendChild(reviewElement);
        });

        reviewList.appendChild(bookContainer);
        setupReviewActions();
    }
}

function toggleCalendar() {
    const calendarContainer = document.getElementById('calendar-container');
    if (calendarContainer) {
        if (calendarContainer.style.display === 'block') {
            calendarContainer.style.display = 'none';
        } else {
            calendarContainer.style.display = 'block';
            renderCalendar();
        }
    }
}

function renderCalendar() {
    const currentMonthEl = document.getElementById('current-month');
    const calendarDaysEl = document.getElementById('calendar-days');

    if (!currentMonthEl || !calendarDaysEl) return;

    // 设置当前月份标题
    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    currentMonthEl.textContent = `${currentYear}年${monthNames[currentMonth]}`;

    // 清空日历天数
    calendarDaysEl.innerHTML = '';

    // 获取当月第一天是星期几
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    // 获取当月的天数
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // 添加空白格子
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.classList.add('calendar-day');
        calendarDaysEl.appendChild(emptyDay);
    }

    // 添加日期格子
    for (let i = 1; i <= daysInMonth; i++) {
        const dayEl = document.createElement('div');
        dayEl.classList.add('calendar-day');
        dayEl.textContent = i;

        // 格式化日期为 YYYY-MM-DD
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;

        // 检查是否有评论
        const hasReview = reviews.some(review => review.date === dateStr);
        if (hasReview) {
            dayEl.style.fontWeight = 'bold';
        }

        // 点击选择日期
        dayEl.addEventListener('click', () => {
            // 移除其他日期的选中状态
            document.querySelectorAll('.calendar-day').forEach(day => {
                day.classList.remove('selected');
            });
            // 添加当前日期的选中状态
            dayEl.classList.add('selected');
            selectedDate = dateStr;
        });

        calendarDaysEl.appendChild(dayEl);
    }
}

function filterReviewsByDate(date) {
    currentViewMode = 'time';
    document.getElementById('view-by-time').classList.add('active');
    document.getElementById('view-by-book').classList.remove('active');

    const reviewList = document.getElementById('review-list');
    if (!reviewList) return;

    reviewList.innerHTML = '';

    // 过滤出指定日期的评论
    const dateReviews = reviews.filter(review => review.date === date);

    if (dateReviews.length === 0) {
        reviewList.innerHTML = '<p>该日期没有评论</p>';
        return;
    }

    const dateContainer = document.createElement('div');
    dateContainer.className = 'date-review-container';
    dateContainer.dataset.date = date;

    dateContainer.innerHTML = `<h3>${date}</h3>`;

    dateReviews.forEach((review, index) => {
        const book = books.find(b => b.id === review.bookId);
        if (book) {
            const reviewElement = createReviewElement(review, index + 1, book.title);
            dateContainer.appendChild(reviewElement);
        }
    });

    reviewList.appendChild(dateContainer);
    setupReviewActions();
}

// 设置查看模式按钮
function setupViewModeButtons() {
    const timeBtn = document.getElementById('view-by-time');
    const bookBtn = document.getElementById('view-by-book');

    if (timeBtn && bookBtn) {
        timeBtn.addEventListener('click', () => {
            currentViewMode = 'time';
            timeBtn.classList.add('active');
            bookBtn.classList.remove('active');
            renderReviews();
        });

        bookBtn.addEventListener('click', () => {
            currentViewMode = 'book';
            bookBtn.classList.add('active');
            timeBtn.classList.remove('active');
            renderReviews();
        });
    }
}

// 设置提交评论
function setupSubmitReview() {
    const submitBtn = document.getElementById('submit-review');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const bookId = selectedBookId;
            const text = document.getElementById('review-text').value.trim();

            if (!bookId) {
                alert('请选择一本书');
                return;
            }

            if (!text) {
                alert('请输入评论内容');
                return;
            }

            const newReview = {
                id: Date.now(),
                bookId,
                text,
                date: new Date().toISOString().split('T')[0]
            };

            reviews.push(newReview);
            saveReviews();
            renderReviews();
            document.getElementById('review-text').value = '';
            document.getElementById('book-search').value = '';
            selectedBookId = null;
        });
    }
}

// 渲染评论
function renderReviews() {
    const reviewList = document.getElementById('review-list');
    if (!reviewList) return;

    reviewList.innerHTML = '';

    if (currentViewMode === 'time') {
        // 按日期分组
        const reviewsByDate = {};
        reviews.forEach(review => {
            if (!reviewsByDate[review.date]) {
                reviewsByDate[review.date] = [];
            }
            reviewsByDate[review.date].push(review);
        });

        // 按日期排序
        const sortedDates = Object.keys(reviewsByDate).sort((a, b) => new Date(a) - new Date(b));

        sortedDates.forEach(date => {
            const dateReviews = reviewsByDate[date];
            const dateContainer = document.createElement('div');
            dateContainer.className = 'date-review-container';
            dateContainer.dataset.date = date;

            dateContainer.innerHTML = `<h3>${date}</h3>`;

            dateReviews.forEach((review, index) => {
                const book = books.find(b => b.id === review.bookId);
                if (book) {
                    const reviewElement = createReviewElement(review, index + 1, book.title);
                    dateContainer.appendChild(reviewElement);
                }
            });

            reviewList.appendChild(dateContainer);
        });
    } else {
        // 按书分区
        const reviewsByBook = {};
        reviews.forEach(review => {
            if (!reviewsByBook[review.bookId]) {
                reviewsByBook[review.bookId] = [];
            }
            reviewsByBook[review.bookId].push(review);
        });

        Object.entries(reviewsByBook).forEach(([bookId, bookReviews]) => {
            const book = books.find(b => b.id === parseInt(bookId));
            if (book) {
                const bookContainer = document.createElement('div');
                bookContainer.className = 'book-review-container';
                bookContainer.dataset.bookId = bookId;

                // 按时间排序
                const sortedReviews = [...bookReviews].sort((a, b) => new Date(a.date) - new Date(b.date));

                bookContainer.innerHTML = `<h3>${book.title}</h3>`;

                // 书籍操作按钮
                const bookDot = document.createElement('div');
                bookDot.className = 'book-dot';
                bookDot.addEventListener('click', () => {
                    currentBookId = parseInt(bookId);
                    openBookModal();
                });
                bookContainer.appendChild(bookDot);

                sortedReviews.forEach((review, index) => {
                    const reviewElement = createReviewElement(review, index + 1);
                    bookContainer.appendChild(reviewElement);
                });

                reviewList.appendChild(bookContainer);
            }
        });
    }

    // 添加评论操作事件
    setupReviewActions();
}

// 创建评论元素
function createReviewElement(review, index, bookTitle) {
    const reviewElement = document.createElement('div');
    reviewElement.className = 'review-item';
    reviewElement.dataset.reviewId = review.id;
    reviewElement.draggable = true; // 启用拖动功能

    const checkboxHtml = isBatchMode ? `<input type="checkbox" class="review-checkbox" data-review-id="${review.id}">` : '';

    if (bookTitle && currentViewMode === 'time') {
        reviewElement.innerHTML = `
            <span class="review-index">${index}.</span>
            <p>${review.text}</p>
            <span class="review-time">${review.date} - ${bookTitle}</span>
            ${checkboxHtml}
        `;
    } else {
        reviewElement.innerHTML = `
            <span class="review-index">${index}.</span>
            <p>${review.text}</p>
            <span class="review-time">${review.date}</span>
            ${checkboxHtml}
        `;
    }

    // 添加拖动事件监听器
    reviewElement.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', review.id);
        // 拖动开始时的视觉效果
        this.style.opacity = '0.2';
        this.style.backgroundColor = '#f9f9f9';

        // 创建拖动时跟随鼠标的元素
        const dragImage = document.createElement('div');
        dragImage.style.width = '60px';
        dragImage.style.height = '60px';
        dragImage.style.backgroundColor = '#ec6c6c';
        dragImage.style.borderRadius = '50%';
        dragImage.style.display = 'flex';
        dragImage.style.alignItems = 'center';
        dragImage.style.justifyContent = 'center';
        dragImage.style.color = 'white';
        dragImage.style.fontSize = '12px';
        dragImage.style.fontWeight = 'bold';
        dragImage.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
        dragImage.textContent = '删除';
        document.body.appendChild(dragImage);

        // 设置拖动图像
        e.dataTransfer.setDragImage(dragImage, 30, 30);

        // 拖动结束后移除拖动图像
        setTimeout(() => {
            document.body.removeChild(dragImage);
        }, 0);
    });

    reviewElement.addEventListener('dragend', function (e) {
        // 拖动结束时恢复视觉效果
        this.style.opacity = '1';
        this.style.backgroundColor = '';
    });

    // 添加复选框事件监听器
    if (isBatchMode) {
        const checkbox = reviewElement.querySelector('.review-checkbox');
        if (checkbox) {
            checkbox.addEventListener('change', function () {
                const reviewId = parseInt(this.dataset.reviewId);
                if (this.checked) {
                    if (!selectedReviews.includes(reviewId)) {
                        selectedReviews.push(reviewId);
                    }
                } else {
                    selectedReviews = selectedReviews.filter(id => id !== reviewId);
                }
            });
        }
    }

    return reviewElement;
}

// 设置评论操作
function setupReviewActions() {
    // 为评论项添加双击事件，直接进入编辑模式
    document.querySelectorAll('.review-item').forEach(item => {
        item.addEventListener('dblclick', function () {
            const reviewId = parseInt(this.dataset.reviewId);
            currentReviewId = reviewId;
            enterEditMode(this);
        });
    });
}

// 进入编辑模式
function enterEditMode(reviewElement) {
    // 找到评论的p元素
    const reviewTextElement = reviewElement.querySelector('p');
    if (!reviewTextElement) return;

    // 获取原始评论内容
    const originalText = reviewTextElement.textContent;

    // 保存原始内容，用于取消编辑
    reviewElement.dataset.originalText = originalText;

    // 将p元素转换为textarea
    const textarea = document.createElement('textarea');
    textarea.className = 'review-edit';
    textarea.value = originalText;
    textarea.style.width = '100%';
    textarea.style.minHeight = '80px';
    textarea.style.padding = '8px';
    textarea.style.border = '1px solid #1340bd';
    textarea.style.borderRadius = '4px';
    textarea.style.fontSize = '14px';

    // 替换p元素为textarea
    reviewTextElement.replaceWith(textarea);



    // 自动聚焦到textarea
    textarea.focus();

    // 添加保存和取消编辑的事件
    textarea.addEventListener('blur', function () {
        saveEdit(reviewElement, this.value);
    });

    textarea.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            // Ctrl+Enter 保存编辑
            saveEdit(reviewElement, this.value);
        } else if (e.key === 'Escape') {
            // Esc 取消编辑
            cancelEdit(reviewElement);
        }
    });
}

// 保存编辑
function saveEdit(reviewElement, newText) {
    // 获取评论ID
    const reviewId = parseInt(reviewElement.dataset.reviewId);

    // 更新评论内容
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
        review.text = newText.trim();
        saveReviews();
    }

    // 重新渲染评论
    renderReviews();
}

// 取消编辑
function cancelEdit(reviewElement) {
    // 重新渲染评论
    renderReviews();
}

// 设置模态框
function setupModals() {
    // 删除模态框
    const deleteModal = document.getElementById('delete-modal');
    const closeDeleteModal = document.querySelector('#delete-modal .close');
    const removeFromFeatured = document.getElementById('remove-from-featured');
    const clearStartTime = document.getElementById('clear-start-time');
    const deleteAll = document.getElementById('delete-all');

    if (deleteModal) {
        closeDeleteModal.addEventListener('click', () => {
            deleteModal.style.display = 'none';
            currentDeleteBook = null;
        });

        // 删除推荐书籍
        if (removeFromFeatured) {
            removeFromFeatured.addEventListener('click', () => {
                if (currentDeleteBook) {
                    // 从特色书籍中移除
                    featuredBooks = featuredBooks.filter(book => book.id !== currentDeleteBook);
                    saveFeaturedBooks();
                    renderFeaturedBooks();
                    renderAllBooks();
                    deleteModal.style.display = 'none';
                    currentDeleteBook = null;
                }
            });
        }

        // 删除开始时间
        if (clearStartTime) {
            clearStartTime.addEventListener('click', () => {
                if (currentDeleteBook) {
                    // 找到对应的书籍
                    const book = books.find(b => b.id === currentDeleteBook);
                    if (book) {
                        // 清除开始时间
                        book.startDate = null;
                        saveBookTimes();
                        renderAllBooks();
                    }
                    deleteModal.style.display = 'none';
                    currentDeleteBook = null;
                }
            });
        }

        // 全部删除
        if (deleteAll) {
            deleteAll.addEventListener('click', () => {
                if (currentDeleteBook) {
                    // 从特色书籍中移除
                    featuredBooks = featuredBooks.filter(book => book.id !== currentDeleteBook);
                    // 找到对应的书籍
                    const book = books.find(b => b.id === currentDeleteBook);
                    if (book) {
                        // 清除开始时间和结束时间
                        book.startDate = null;
                        book.endDate = null;
                        saveBookTimes();
                    }
                    saveFeaturedBooks();
                    renderFeaturedBooks();
                    renderAllBooks();
                    deleteModal.style.display = 'none';
                    currentDeleteBook = null;
                }
            });
        }
    }

    // 评论模态框
    const reviewModal = document.getElementById('review-modal');
    const closeReviewModal = document.querySelector('#review-modal .close');
    const editReview = document.getElementById('edit-review');
    const deleteReview = document.getElementById('delete-review');

    if (reviewModal) {
        closeReviewModal.addEventListener('click', () => {
            reviewModal.style.display = 'none';
            currentReviewId = null;
        });

        editReview.addEventListener('click', () => {
            if (currentReviewId) {
                const review = reviews.find(r => r.id === currentReviewId);
                if (review) {
                    // 打开修改评论模态框
                    const editModal = document.getElementById('edit-review-modal');
                    const editTextarea = document.getElementById('edit-review-text');
                    editTextarea.value = review.text;
                    editModal.style.display = 'block';
                }
                reviewModal.style.display = 'none';
            }
        });

        deleteReview.addEventListener('click', () => {
            if (currentReviewId) {
                reviews = reviews.filter(r => r.id !== currentReviewId);
                saveReviews();
                renderReviews();
                reviewModal.style.display = 'none';
                currentReviewId = null;
            }
        });
    }

    // 书籍模态框
    const bookModal = document.getElementById('book-modal');
    const closeBookModal = document.querySelector('#book-modal .close');
    const deleteBookReviews = document.getElementById('delete-book-reviews');
    const addBookReview = document.getElementById('add-book-review');

    if (bookModal) {
        closeBookModal.addEventListener('click', () => {
            bookModal.style.display = 'none';
            currentBookId = null;
        });

        deleteBookReviews.addEventListener('click', () => {
            if (currentBookId) {
                reviews = reviews.filter(r => r.bookId !== currentBookId);
                saveReviews();
                renderReviews();
                bookModal.style.display = 'none';
                currentBookId = null;
            }
        });

        addBookReview.addEventListener('click', () => {
            if (currentBookId) {
                // 找到当前书籍
                const book = books.find(b => b.id === currentBookId);
                if (book) {
                    // 自动填充书籍搜索框
                    const bookSearch = document.getElementById('book-search');
                    if (bookSearch) {
                        bookSearch.value = book.title;
                        selectedBookId = book.id;
                    }
                }
                bookModal.style.display = 'none';
                currentBookId = null;
            }
        });
    }

    // 修改评论模态框
    const editReviewModal = document.getElementById('edit-review-modal');
    const closeEditReviewModal = document.querySelector('#edit-review-modal .close');
    const saveReview = document.getElementById('save-review');
    const cancelEdit = document.getElementById('cancel-edit');

    if (editReviewModal) {
        closeEditReviewModal.addEventListener('click', () => {
            editReviewModal.style.display = 'none';
        });

        cancelEdit.addEventListener('click', () => {
            editReviewModal.style.display = 'none';
        });

        saveReview.addEventListener('click', () => {
            if (currentReviewId) {
                const newText = document.getElementById('edit-review-text').value.trim();
                if (newText) {
                    const review = reviews.find(r => r.id === currentReviewId);
                    if (review) {
                        review.text = newText;
                        saveReviews();
                        renderReviews();
                    }
                }
                editReviewModal.style.display = 'none';
                currentReviewId = null;
            }
        });

        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (editReviewModal && e.target === editReviewModal) {
                editReviewModal.style.display = 'none';
                currentReviewId = null;
            }
        });
    }

    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        if (deleteModal && e.target === deleteModal) {
            deleteModal.style.display = 'none';
            currentDeleteBook = null;
        }
        if (reviewModal && e.target === reviewModal) {
            reviewModal.style.display = 'none';
            currentReviewId = null;
        }
        if (bookModal && e.target === bookModal) {
            bookModal.style.display = 'none';
            currentBookId = null;
        }
    });
}

// 打开删除模态框
function openDeleteModal(bookId) {
    const deleteModal = document.getElementById('delete-modal');
    if (deleteModal) {
        currentDeleteBook = bookId;
        deleteModal.style.display = 'block';
    }
}

// 打开评论模态框
function openReviewModal() {
    const reviewModal = document.getElementById('review-modal');
    if (reviewModal) {
        reviewModal.style.display = 'block';
    }
}

// 打开书籍模态框
function openBookModal() {
    const bookModal = document.getElementById('book-modal');
    if (bookModal) {
        bookModal.style.display = 'block';
    }
}

// 打开评论删除模态框
let commentToDelete = null;
function openCommentDeleteModal(reviewId) {
    const commentDeleteModal = document.getElementById('comment-delete-modal');
    if (!commentDeleteModal) return;

    commentToDelete = reviewId;
    commentDeleteModal.style.display = 'block';
}

// 设置评论删除模态框
function setupCommentDeleteModal() {
    const commentDeleteModal = document.getElementById('comment-delete-modal');
    const closeCommentDeleteModal = document.querySelector('#comment-delete-modal .close');
    const confirmCommentDelete = document.getElementById('confirm-comment-delete');

    if (commentDeleteModal && closeCommentDeleteModal && confirmCommentDelete) {
        // 关闭模态框
        closeCommentDeleteModal.addEventListener('click', () => {
            commentDeleteModal.style.display = 'none';
            commentToDelete = null;
        });

        // 确认删除
        confirmCommentDelete.addEventListener('click', () => {
            if (commentToDelete) {
                reviews = reviews.filter(review => review.id !== commentToDelete);
                saveReviews();
                renderReviews();
                commentDeleteModal.style.display = 'none';
                commentToDelete = null;
            }
        });

        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target === commentDeleteModal) {
                commentDeleteModal.style.display = 'none';
                commentToDelete = null;
            }
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);