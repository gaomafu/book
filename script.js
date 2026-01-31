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

// 书籍数据（直接从book.txt复制）
const bookData = [
    '我的天才女友', '陨潮', '蜜汁樱桃', '重返十六岁', '桃子有喜',
    '1844年经济学哲学手稿', '门罗作品集', '爱的饥渴', '爱丽尔', '爱情和其他魔鬼',
    '安琪拉的灰烬2', '安琪拉的灰烬', '暗影中的人', '把爱情泡茶喝了吧', '白痴',
    '白鲸', '保守的人', '背叛', '被淹没和被拯救的', '彼得大帝传',
    '冰与火之歌', '博尔赫斯短片小说集', '不属于我们的世纪', '猜火车', '草莓、极光与火焰',
    '查泰莱夫人的情人', '产权与制度变迁', '肠子', '赤目四十八瀑布殉情未遂', '炽焰燃烧',
    '宠儿', '宠物公墓', '出没风波里', '春梦之结', '春琴抄', '春枝秋雨',
    '雌犬', '此生，你我皆短暫燦爛', '存在与时间', '错爱豪门：清纯前妻拒复婚',
    '大地上我们转瞬即逝的绚烂', '大地之上', '当我们不再理解世界', '德米安', '地粮',
    '邓小平时代', '第二性 合卷本', '第六病室', '第三十街的两匹斑马', '顶流夫妇有点甜',
    '动机', '豆子芝麻茶', '读书方法探寻', '恶女的告白', '鳄鱼街',
    '鳄鱼手记', '恩惠', '二手时间', '焚舟纪', '丰饶之海',
    '丰乳肥臀', '疯癫亚当', '浮士德', '富兰克林自传', '高岭之花堕落禁裔',
    '告白', '格列佛游记', '共产党宣言', '共产主义ABC', '古典时代疯狂史',
    '国家的囚徒', '哈利·波特', '好骨头', '护身符', '幻想的瘟疫',
    '荒凉山庄', '黄铜判决', '基督山伯爵', '极品双胞胎姐妹花', '饺子',
    '结婚十年', '解剖课', '金瓶梅', '九号梦', '橘子不是唯一的水果',
    '爵士乐', '军装下的绕指柔', '克苏鲁神话', '客乡', '空荡荡的家 ', '跨界演员',
    '喇吟唱的地方', '老派少女购物路线', '雷雨', '攻略po文男主反给干',
    '李贺', '李贺诗集', '两A相逢必有一O', '猎物', '六个寻找剧作家的角色 ',
    '鲁滨逊漂流记', '鲁尔福三部曲', '鲁迅文学全集', '城市与狗', '公羊的节日',
    '酒吧长谈', '绿房子', '罗西与苹果酒', '每一句话语都坐着别的眼睛', '美国牧歌',
    '美好的事物无法久存', '蒙马特遗书', '面纱', '新名字的故事', '离开的，留下的',
    '失踪的孩子', '娜嘉', '娜斯佳的眼泪', '南方高速', '你的夏天还好吗？',
    '涅朵琦卡', '纽约客', '女裁缝与风', '诺斯替宗教异乡神的信息与基督教的开端', '佩德罗·巴拉莫',
    '漂亮美人被高岭之花狠狠肉', '妻妾成群', '奇婚记', '乔瓦尼的房间', '青春',
    '清洁女工手册', '全球高考', '燃烧的原野', '人啊，人!', '人的权利',
    '人间食粮', '人生大事，真管用的还是哲学', '人性的污秽', '忍冬', '塞林格',
    '禁色', '桑青与桃红', '沙之书', '砂女', '色狼道士的掠美人生',
    '莎菲女士的日记', '少年维特的烦恼', '蛇结', '深情可抵岁月长', '神曲',
    '神谕女士', '猫眼', '荒野女士', '石床垫圣路易', '失明症漫记',
    '十日谈', '杰斐逊自传', '树犹如此', '他很撩很宠', '她来自马里乌波尔',
    '她们的眼泪', '她弥留之际', '台湾人三部曲', '苔丝', '堂吉诃德',
    '逃避统治的艺术', '逃离', '天空之蓝', '天使望故乡', '蛙',
    '瓦尔登湖', '唯有孤恒常如新', '伪装成独白的爱情', '文学少女 1', '我本芬芳',
    '我该走了吗', '我要快乐，不必正常', '五号屠场', '西西弗神话', '西绪福斯神话',
    '追逐阳光之岛', '桃金娘森林宝藏', '众神的花园', '夏伊洛公园', '现代性的后果', '陷入我们的热恋',
    '献给阿尔吉侬的花束', '象棋的故事', '小径分岔的花园', '啸風山莊',
    '性经验史', '旋风', '厌女', '遥远的救世主', '夜的命名术',
    '夜晚的潜水艇', '伊莎贝尔', '以你为名的夏天', '淫妻罗曼史', '隐谷路',
    '尤利西斯', '游戏的终结', '有花生的寻常一天', '鱼没有脚', '羽蛇',
    '雨季不再来', '玉米人', '欲望教授', '源氏物语', '远山淡影',
    '约翰尼·派尼克与梦经', '再见,埃琳娜', '在轮下', '赠我予白', '张爱玲大全集',
    '长安的荔枝', '整日午夜', '政治的人生', '置身事内', '钟形罩',
    '烛爆', '抓落叶', '追风筝的人', '追忆似水年华', '资本论',
    '走在蓝色的田野上', '最后假期', '最后之人', '最蓝的眼睛', '罪与罚', 'Beta重生之后', '历史的天使'
];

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
    // 为图片添加悬停提示
    addImageTooltips();
}

// 从bookData加载书籍
function loadBooks() {
    // 直接从bookData数组创建书籍对象
    books = bookData.map((title, index) => {
        return { id: index + 1, title: title.trim(), startDate: null, endDate: null };
    });

    // 从本地存储加载新添加的书籍
    const addedBooks = localStorage.getItem('addedBooks');
    if (addedBooks) {
        try {
            const parsedAddedBooks = JSON.parse(addedBooks);
            parsedAddedBooks.forEach(book => {
                // 确保新书籍的ID不与现有书籍冲突
                if (!books.some(b => b.id === book.id)) {
                    books.push(book);
                }
            });
        } catch (e) {
            console.error('Failed to parse added books:', e);
        }
    }

    processBookData();
}

// 处理书籍数据
function processBookData() {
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
            <div class="tooltip" style="position: absolute; top: 50%; left: -10px; transform: translate(-100%, -50%); background: rgba(255, 255, 255, 0.8); border: 1px solid black; color: gray; font-size: 12px; padding: 4px 8px; white-space: nowrap; display: none; z-index: 1000;">双击跳转，右键删除弹窗</div>
        `;

        // 添加鼠标悬停事件
        bookElement.addEventListener('mouseover', function (e) {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
                tooltip.style.display = 'block';
            }
        });

        bookElement.addEventListener('mouseout', function () {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

        // 添加鼠标移动事件，使提示框跟随鼠标
        bookElement.addEventListener('mousemove', function (e) {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip && tooltip.style.display === 'block') {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
            }
        });

        container.appendChild(bookElement);
    });

    // 为特色书籍添加双击事件
    document.querySelectorAll('.featured-books .book-item').forEach(item => {
        item.addEventListener('dblclick', function () {
            const bookId = parseInt(this.dataset.id);

            // 跳转到全部书籍中对应书籍的位置
            const allBooksContainer = document.getElementById('all-books-container');
            if (allBooksContainer) {
                const targetBook = allBooksContainer.querySelector(`.book-item[data-id="${bookId}"]`);
                if (targetBook) {
                    targetBook.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // 高亮显示目标书籍
                    targetBook.style.backgroundColor = '#e3f2fd';
                    setTimeout(() => {
                        targetBook.style.backgroundColor = '';
                    }, 2000);
                }
            }
        });

        // 为特色书籍添加右键菜单事件
        item.addEventListener('contextmenu', function (e) {
            e.preventDefault(); // 阻止默认右键菜单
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

    // 添加添加书籍的纯色框
    const addBookElement = document.createElement('div');
    addBookElement.className = 'book-item';
    addBookElement.style.backgroundColor = '#d8e0f4';
    addBookElement.style.display = 'flex';
    addBookElement.style.alignItems = 'center';
    addBookElement.style.justifyContent = 'center';
    addBookElement.style.minHeight = '100px';
    addBookElement.style.border = '2px dashed #1340bd';
    addBookElement.innerHTML = '<p style="color: #1340bd; font-style: italic;">双击添加新书籍</p>';

    // 添加双击事件，用于添加新书籍
    addBookElement.addEventListener('dblclick', function () {
        // 显示添加书籍弹窗
        const addBookModal = document.getElementById('add-book-modal');
        if (addBookModal) {
            addBookModal.style.display = 'block';
            // 聚焦到输入框
            const newBookTitleInput = document.getElementById('new-book-title');
            if (newBookTitleInput) {
                newBookTitleInput.value = '';
                newBookTitleInput.focus();
            }
        }
    });

    container.appendChild(addBookElement);

    // 渲染现有书籍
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
            <div class="tooltip" style="position: absolute; top: 50%; left: -10px; transform: translate(-100%, -50%); background: rgba(255, 255, 255, 0.8); border: 1px solid black; color: gray; font-size: 12px; padding: 4px 8px; white-space: nowrap; display: none; z-index: 1000;">双击设置时间，右键删除</div>
        `;

        // 添加鼠标悬停事件
        bookElement.addEventListener('mouseover', function (e) {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
                tooltip.style.display = 'block';
            }
        });

        bookElement.addEventListener('mouseout', function () {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

        // 添加鼠标移动事件，使提示框跟随鼠标
        bookElement.addEventListener('mousemove', function (e) {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip && tooltip.style.display === 'block') {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
            }
        });

        // 添加双击事件监听器，打开设置时间的界面
        bookElement.addEventListener('dblclick', function () {
            const bookId = parseInt(this.dataset.id);
            const book = books.find(b => b.id === bookId);
            if (book) {
                // 打开设置时间的界面
                editBookTimes(book);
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

    // 为全部书籍添加右键菜单事件
    document.querySelectorAll('.all-books .book-item').forEach(item => {
        item.addEventListener('contextmenu', function (e) {
            e.preventDefault(); // 阻止默认右键菜单
            const bookId = parseInt(this.dataset.id);

            // 显示自定义右键菜单
            const contextMenu = document.getElementById('context-menu');
            if (contextMenu) {
                contextMenu.style.display = 'block';
                contextMenu.style.left = e.clientX + 'px';
                contextMenu.style.top = e.clientY + 'px';

                // 存储当前书籍ID
                contextMenu.dataset.bookId = bookId;
            }
        });
    });

    // 点击页面其他地方关闭右键菜单
    document.addEventListener('click', function (e) {
        const contextMenu = document.getElementById('context-menu');
        if (contextMenu && !contextMenu.contains(e.target)) {
            contextMenu.style.display = 'none';
        }
    });

    // 为右键菜单按钮添加事件
    const contextMenu = document.getElementById('context-menu');
    if (contextMenu) {
        // 永久删除书籍
        const permDeleteBtn = document.getElementById('perm-delete');
        if (permDeleteBtn) {
            permDeleteBtn.addEventListener('click', function () {
                const bookId = parseInt(contextMenu.dataset.bookId);
                if (bookId) {
                    // 显示删除警告弹窗
                    openDeleteWarningModal(bookId, 'perm');
                    // 关闭右键菜单
                    contextMenu.style.display = 'none';
                }
            });
        }

        // 时间转评论记录
        const timeToReviewBtn = document.getElementById('time-to-review');
        if (timeToReviewBtn) {
            timeToReviewBtn.addEventListener('click', function () {
                const bookId = parseInt(contextMenu.dataset.bookId);
                if (bookId) {
                    const book = books.find(b => b.id === bookId);
                    if (book && book.startDate) {
                        // 创建评论记录
                        const reviewText = `阅读时间：${formatDate(book.startDate)}${book.endDate ? ` - ${formatDate(book.endDate)}` : ''}`;
                        const newReview = {
                            id: Date.now(),
                            bookId,
                            text: reviewText,
                            date: new Date().toISOString().split('T')[0]
                        };
                        reviews.push(newReview);
                        saveReviews();
                        // 显示提示
                        alert(`已为《${book.title}》创建评论记录`);
                        // 关闭右键菜单
                        contextMenu.style.display = 'none';
                    } else {
                        alert('这本书没有开始时间，无法创建评论记录');
                    }
                }
            });
        }

        // 记录后删除
        const recordThenDeleteBtn = document.getElementById('record-then-delete');
        if (recordThenDeleteBtn) {
            recordThenDeleteBtn.addEventListener('click', function () {
                const bookId = parseInt(contextMenu.dataset.bookId);
                if (bookId) {
                    // 显示删除警告弹窗
                    openDeleteWarningModal(bookId, 'record');
                    // 关闭右键菜单
                    contextMenu.style.display = 'none';
                }
            });
        }
    }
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
            bookItem.style.position = 'relative';
            const bookTitle = document.createElement('span');
            bookTitle.textContent = book.title;
            bookItem.appendChild(bookTitle);
            bookItem.dataset.bookId = book.id;
            bookItem.dataset.bookTitle = book.title;

            // 添加悬停提示
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.style.position = 'absolute';
            tooltip.style.top = '50%';
            tooltip.style.left = '-10px';
            tooltip.style.transform = 'translate(-100%, -50%)';
            tooltip.style.background = 'rgba(255, 255, 255, 0.8)';
            tooltip.style.border = '1px solid black';
            tooltip.style.color = 'gray';
            tooltip.style.fontSize = '12px';
            tooltip.style.padding = '4px 8px';
            tooltip.style.whiteSpace = 'nowrap';
            tooltip.style.display = 'none';
            tooltip.style.zIndex = '1000';
            tooltip.textContent = '右键跳转zlibrary';
            bookItem.appendChild(tooltip);

            // 添加鼠标悬停事件
            bookItem.addEventListener('mouseover', function (e) {
                const tooltip = this.querySelector('.tooltip');
                if (tooltip) {
                    // 调整提示框的位置到鼠标左侧
                    tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                    tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
                    tooltip.style.display = 'block';
                }
            });

            bookItem.addEventListener('mouseout', function () {
                const tooltip = this.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.style.display = 'none';
                }
            });

            // 添加鼠标移动事件，使提示框跟随鼠标
            bookItem.addEventListener('mousemove', function (e) {
                const tooltip = this.querySelector('.tooltip');
                if (tooltip && tooltip.style.display === 'block') {
                    // 调整提示框的位置到鼠标左侧
                    tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
                    tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
                }
            });

            // 添加右键菜单事件
            bookItem.addEventListener('contextmenu', function (e) {
                e.preventDefault(); // 阻止默认右键菜单
                const bookTitle = this.dataset.bookTitle;

                // 显示自定义右键菜单
                const contextMenu = document.getElementById('context-menu');
                if (contextMenu) {
                    contextMenu.style.display = 'block';
                    contextMenu.style.left = e.clientX + 'px';
                    contextMenu.style.top = e.clientY + 'px';

                    // 存储当前书籍标题
                    contextMenu.dataset.bookTitle = bookTitle;
                }
            });

            card.appendChild(bookItem);
        }
    });

    container.appendChild(card);

    // 为右键菜单按钮添加事件
    const contextMenu = document.getElementById('context-menu');
    if (contextMenu) {
        const zlibraryBtn = document.getElementById('zlibrary-btn');
        if (zlibraryBtn) {
            zlibraryBtn.addEventListener('click', function () {
                const bookTitle = contextMenu.dataset.bookTitle;
                if (bookTitle) {
                    // 询问用户是否要跳转到Z-Library
                    if (confirm('是否要跳转到Z-Library下载《' + bookTitle + '》？')) {
                        // 复制书名
                        navigator.clipboard.writeText(bookTitle).then(function () {
                            console.log('Book title copied to clipboard: ' + bookTitle);
                            // 打开Z-Library网站，并通过URL参数传递搜索关键词，尝试直接执行搜索操作
                            const encodedTitle = encodeURIComponent(bookTitle);
                            // 使用完整的搜索URL，尝试直接执行搜索
                            window.open('https://zh.znanjing.ru/s/?q=' + encodedTitle, '_blank');
                        }).catch(function (err) {
                            console.error('Failed to copy book title: ', err);
                            // 即使复制失败，也打开Z-Library网站，并通过URL参数传递搜索关键词，尝试直接执行搜索操作
                            const encodedTitle = encodeURIComponent(bookTitle);
                            // 使用完整的搜索URL，尝试直接执行搜索
                            window.open('https://zh.znanjing.ru/s/?q=' + encodedTitle, '_blank');
                        });
                    }
                    // 关闭右键菜单
                    contextMenu.style.display = 'none';
                }
            });
        }
    }

    // 点击页面其他地方关闭右键菜单
    document.addEventListener('click', function (e) {
        const contextMenu = document.getElementById('context-menu');
        if (contextMenu && !contextMenu.contains(e.target)) {
            contextMenu.style.display = 'none';
        }
    });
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
        <div style="position: relative;">
            <h3 id="current-recommended-book" data-book-id="${selectedBook.id}" data-book-title="${selectedBook.title}">${selectedBook.title}</h3>
            <div class="tooltip" style="position: absolute; top: 50%; left: -10px; transform: translate(-100%, -50%); background: rgba(255, 255, 255, 0.8); border: 1px solid black; color: gray; font-size: 12px; padding: 4px 8px; white-space: nowrap; display: none; z-index: 1000;">右键跳转zlibrary</div>
        </div>
        <p>已添加到主页推荐</p>
        <p>开始时间：${formatDate(selectedBook.startDate)}</p>
    `;

    // 为随机推荐的书籍添加右键菜单事件
    const currentRecommendedBook = document.getElementById('current-recommended-book');
    if (currentRecommendedBook) {
        // 添加鼠标悬停事件
        currentRecommendedBook.addEventListener('mouseover', function (e) {
            const tooltip = this.parentElement.querySelector('.tooltip');
            if (tooltip) {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.parentElement.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.parentElement.getBoundingClientRect().top) + 'px';
                tooltip.style.display = 'block';
            }
        });

        currentRecommendedBook.addEventListener('mouseout', function () {
            const tooltip = this.parentElement.querySelector('.tooltip');
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

        // 添加鼠标移动事件，使提示框跟随鼠标
        currentRecommendedBook.addEventListener('mousemove', function (e) {
            const tooltip = this.parentElement.querySelector('.tooltip');
            if (tooltip && tooltip.style.display === 'block') {
                // 调整提示框的位置到鼠标左侧
                tooltip.style.left = (e.clientX - this.parentElement.getBoundingClientRect().left - 10) + 'px';
                tooltip.style.top = (e.clientY - this.parentElement.getBoundingClientRect().top) + 'px';
            }
        });

        currentRecommendedBook.addEventListener('contextmenu', function (e) {
            e.preventDefault(); // 阻止默认右键菜单
            const bookTitle = this.dataset.bookTitle;

            // 显示自定义右键菜单
            const contextMenu = document.getElementById('context-menu');
            if (contextMenu) {
                contextMenu.style.display = 'block';
                contextMenu.style.left = e.clientX + 'px';
                contextMenu.style.top = e.clientY + 'px';

                // 存储当前书籍标题
                contextMenu.dataset.bookTitle = bookTitle;
            }
        });
    }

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

// 设置评论删除模态框
function setupCommentDeleteModal() {
    // 这个函数现在是空的，因为我们已经在setupModals函数中处理了评论删除模态框
    // 保留这个函数是为了保持代码的一致性
}

// 设置批量删除功能
function setupBatchDelete() {
    const batchDeleteBtn = document.getElementById('batch-delete');
    if (batchDeleteBtn) {
        // 设置相对定位，以便提示框绝对定位
        batchDeleteBtn.style.position = 'relative';

        // 创建提示框
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.style.position = 'absolute';
        tooltip.style.bottom = '100%';
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%) translateY(-5px)';
        tooltip.style.background = 'rgba(255, 255, 255, 0.9)';
        tooltip.style.border = '1px solid black';
        tooltip.style.color = 'gray';
        tooltip.style.fontSize = '12px';
        tooltip.style.padding = '6px 10px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.display = 'none';
        tooltip.style.zIndex = '9999'; // 提高z-index确保不被遮挡
        tooltip.style.pointerEvents = 'none'; // 确保提示框不干扰鼠标事件
        tooltip.textContent = '单击后选择要删除的对象，再单击';

        // 将提示框添加到批量删除按钮
        batchDeleteBtn.appendChild(tooltip);

        // 添加鼠标悬停事件
        batchDeleteBtn.addEventListener('mouseover', function (e) {
            if (tooltip) {
                // 将提示框固定在按钮上方
                tooltip.style.display = 'block';
            }
        });

        batchDeleteBtn.addEventListener('mouseout', function (e) {
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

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
        // 设置相对定位，以便提示框绝对定位
        timeBtn.style.position = 'relative';

        // 创建提示框
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.style.position = 'absolute';
        tooltip.style.top = '50%';
        tooltip.style.left = '-10px';
        tooltip.style.transform = 'translate(-100%, -50%)';
        tooltip.style.background = 'rgba(255, 255, 255, 0.8)';
        tooltip.style.border = '1px solid black';
        tooltip.style.color = 'gray';
        tooltip.style.fontSize = '12px';
        tooltip.style.padding = '4px 8px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.display = 'none';
        tooltip.style.zIndex = '1000';
        tooltip.textContent = '单击按时间分类，双击选时间';

        // 将提示框添加到时间键按钮
        timeBtn.appendChild(tooltip);

        // 添加鼠标悬停事件
        timeBtn.addEventListener('mouseover', function (e) {
            if (tooltip) {
                // 调整提示框的位置到鼠标左侧
                const rect = this.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                tooltip.style.top = (e.clientY - rect.top) + 'px';
                tooltip.style.display = 'block';
            }
        });

        timeBtn.addEventListener('mouseout', function () {
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

        // 添加鼠标移动事件，使提示框跟随鼠标
        timeBtn.addEventListener('mousemove', function (e) {
            if (tooltip && tooltip.style.display === 'block') {
                // 调整提示框的位置到鼠标左侧
                const rect = this.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                tooltip.style.top = (e.clientY - rect.top) + 'px';
            }
        });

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
        // 设置相对定位，以便提示框绝对定位
        bookBtn.style.position = 'relative';

        // 创建提示框
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.style.position = 'absolute';
        tooltip.style.top = '50%';
        tooltip.style.left = '-10px';
        tooltip.style.transform = 'translate(-100%, -50%)';
        tooltip.style.background = 'rgba(255, 255, 255, 0.8)';
        tooltip.style.border = '1px solid black';
        tooltip.style.color = 'gray';
        tooltip.style.fontSize = '12px';
        tooltip.style.padding = '4px 8px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.display = 'none';
        tooltip.style.zIndex = '1000';
        tooltip.textContent = '单击按书名分类，双击选书名';

        // 将提示框添加到书名键按钮
        bookBtn.appendChild(tooltip);

        // 添加鼠标悬停事件
        bookBtn.addEventListener('mouseover', function (e) {
            if (tooltip) {
                // 调整提示框的位置到鼠标左侧
                const rect = this.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                tooltip.style.top = (e.clientY - rect.top) + 'px';
                tooltip.style.display = 'block';
            }
        });

        bookBtn.addEventListener('mouseout', function () {
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });

        // 添加鼠标移动事件，使提示框跟随鼠标
        bookBtn.addEventListener('mousemove', function (e) {
            if (tooltip && tooltip.style.display === 'block') {
                // 调整提示框的位置到鼠标左侧
                const rect = this.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                tooltip.style.top = (e.clientY - rect.top) + 'px';
            }
        });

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
            let dateReviews = reviewsByDate[date];
            // 过滤掉空评论或无效评论
            dateReviews = dateReviews.filter(review => review && review.text);

            // 只有当该日期有评论时，才显示日期框
            if (dateReviews.length > 0) {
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
            }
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
                bookContainer.style.position = 'relative';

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

                // 添加悬停提示：点击蓝点可修改删除
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.style.position = 'absolute';
                tooltip.style.top = '50%';
                tooltip.style.left = '-10px';
                tooltip.style.transform = 'translate(-100%, -50%)';
                tooltip.style.background = 'rgba(255, 255, 255, 0.8)';
                tooltip.style.border = '1px solid black';
                tooltip.style.color = 'gray';
                tooltip.style.fontSize = '12px';
                tooltip.style.padding = '4px 8px';
                tooltip.style.whiteSpace = 'nowrap';
                tooltip.style.display = 'none';
                tooltip.style.zIndex = '1000';
                tooltip.textContent = '点击蓝点可修改删除';

                // 将提示框添加到书籍容器
                bookContainer.appendChild(tooltip);

                // 添加鼠标悬停事件
                bookContainer.addEventListener('mouseover', function (e) {
                    // 检查鼠标是否在评论div上，如果是则不显示提示
                    if (e.target.closest('.review-item')) {
                        return;
                    }
                    if (tooltip) {
                        // 调整提示框的位置到鼠标左侧
                        const rect = this.getBoundingClientRect();
                        tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                        tooltip.style.top = (e.clientY - rect.top) + 'px';
                        tooltip.style.transform = 'translate(-100%, -50%)';
                        tooltip.style.display = 'block';
                    }
                });

                bookContainer.addEventListener('mouseout', function (e) {
                    // 检查鼠标是否仍然在书框内（不在评论div上）
                    if (!this.contains(e.relatedTarget) || e.relatedTarget.closest('.review-item')) {
                        if (tooltip) {
                            tooltip.style.display = 'none';
                        }
                    }
                });

                // 添加鼠标移动事件，使提示框跟随鼠标
                bookContainer.addEventListener('mousemove', function (e) {
                    // 检查鼠标是否在评论div上，如果是则不更新提示位置
                    if (e.target.closest('.review-item')) {
                        return;
                    }
                    if (tooltip && tooltip.style.display === 'block') {
                        // 调整提示框的位置到鼠标左侧
                        const rect = this.getBoundingClientRect();
                        tooltip.style.left = (e.clientX - rect.left - 10) + 'px';
                        tooltip.style.top = (e.clientY - rect.top) + 'px';
                        tooltip.style.transform = 'translate(-100%, -50%)';
                    }
                });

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
    reviewElement.style.position = 'relative';

    const checkboxHtml = isBatchMode ? `<input type="checkbox" class="review-checkbox" data-review-id="${review.id}">` : '';

    if (bookTitle && currentViewMode === 'time') {
        reviewElement.innerHTML = `
            <span class="review-index">${index}.</span>
            <p>${review.text}</p>
            <span class="review-time">${review.date} - ${bookTitle}</span>
            ${checkboxHtml}
            <div class="tooltip" style="position: absolute; top: 50%; left: -10px; transform: translate(-100%, -50%); background: rgba(255, 255, 255, 0.8); border: 1px solid black; color: gray; font-size: 12px; padding: 4px 8px; white-space: nowrap; display: none; z-index: 1000;">双击修改，拖动至垃圾桶删除</div>
        `;
    } else {
        reviewElement.innerHTML = `
            <span class="review-index">${index}.</span>
            <p>${review.text}</p>
            <span class="review-time">${review.date}</span>
            ${checkboxHtml}
            <div class="tooltip" style="position: absolute; top: 50%; left: -10px; transform: translate(-100%, -50%); background: rgba(255, 255, 255, 0.8); border: 1px solid black; color: gray; font-size: 12px; padding: 4px 8px; white-space: nowrap; display: none; z-index: 1000;">双击修改，拖动至垃圾桶删除</div>
        `;
    }

    // 添加鼠标悬停事件
    reviewElement.addEventListener('mouseover', function (e) {
        const tooltip = this.querySelector('.tooltip');
        if (tooltip) {
            // 调整提示框的位置到鼠标左侧
            tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
            tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
            tooltip.style.display = 'block';
        }
    });

    reviewElement.addEventListener('mouseout', function () {
        const tooltip = this.querySelector('.tooltip');
        if (tooltip) {
            tooltip.style.display = 'none';
        }
    });

    // 添加鼠标移动事件，使提示框跟随鼠标
    reviewElement.addEventListener('mousemove', function (e) {
        const tooltip = this.querySelector('.tooltip');
        if (tooltip && tooltip.style.display === 'block') {
            // 调整提示框的位置到鼠标左侧
            tooltip.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
            tooltip.style.top = (e.clientY - this.getBoundingClientRect().top) + 'px';
        }
    });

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
    // 获取原始评论内容
    const originalText = reviewElement.dataset.originalText;

    // 重新渲染评论
    renderReviews();
}

// 打开书籍模态框
function openBookModal() {
    const bookModal = document.getElementById('book-modal');
    if (bookModal) {
        bookModal.style.display = 'block';
    }
}

// 打开评论删除模态框
function openCommentDeleteModal(reviewId) {
    const commentDeleteModal = document.getElementById('comment-delete-modal');
    if (commentDeleteModal) {
        currentReviewId = reviewId;
        commentDeleteModal.style.display = 'block';
    }
}

// 关闭所有模态框
function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// 设置模态框
function setupModals() {
    // 关闭按钮事件
    const closeButtons = document.querySelectorAll('.modal .close');
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModals);
    });

    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });

    // 确认删除推荐书籍
    const deleteModal = document.getElementById('delete-modal');
    if (deleteModal) {
        const removeFromFeaturedBtn = document.getElementById('remove-from-featured');
        const clearStartTimeBtn = document.getElementById('clear-start-time');
        const deleteAllBtn = document.getElementById('delete-all');

        if (removeFromFeaturedBtn) {
            removeFromFeaturedBtn.addEventListener('click', function () {
                if (currentDeleteBook) {
                    // 从特色书籍中删除
                    featuredBooks = featuredBooks.filter(book => book.id !== currentDeleteBook);
                    saveFeaturedBooks();
                    renderFeaturedBooks();
                    renderAllBooks();
                    closeModals();
                }
            });
        }

        if (clearStartTimeBtn) {
            clearStartTimeBtn.addEventListener('click', function () {
                if (currentDeleteBook) {
                    // 清除开始时间
                    const book = books.find(b => b.id === currentDeleteBook);
                    if (book) {
                        book.startDate = null;
                        book.endDate = null;
                        saveBookTimes();
                        renderFeaturedBooks();
                        renderAllBooks();
                        closeModals();
                    }
                }
            });
        }

        if (deleteAllBtn) {
            deleteAllBtn.addEventListener('click', function () {
                if (currentDeleteBook) {
                    // 从特色书籍中删除
                    featuredBooks = featuredBooks.filter(book => book.id !== currentDeleteBook);
                    saveFeaturedBooks();
                    // 清除时间
                    const book = books.find(b => b.id === currentDeleteBook);
                    if (book) {
                        book.startDate = null;
                        book.endDate = null;
                        saveBookTimes();
                    }
                    // 从已删除书籍中添加
                    const deletedBooks = localStorage.getItem('deletedBooks');
                    const deletedIds = deletedBooks ? JSON.parse(deletedBooks) : [];
                    if (!deletedIds.includes(currentDeleteBook)) {
                        deletedIds.push(currentDeleteBook);
                        saveDeletedBooks(deletedIds);
                    }
                    renderFeaturedBooks();
                    renderAllBooks();
                    closeModals();
                }
            });
        }
    }

    // 确认删除评论
    const commentDeleteModal = document.getElementById('comment-delete-modal');
    if (commentDeleteModal) {
        const deleteBtn = document.getElementById('confirm-comment-delete');
        const cancelBtn = document.getElementById('cancel-comment-delete');
        const closeBtn = commentDeleteModal.querySelector('.close');

        if (deleteBtn) {
            deleteBtn.addEventListener('click', function () {
                if (currentReviewId) {
                    // 从评论中删除
                    reviews = reviews.filter(review => review.id !== currentReviewId);
                    saveReviews();
                    renderReviews();
                    closeModals();
                }
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', closeModals);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }

    // 评论操作模态框
    const reviewModal = document.getElementById('review-modal');
    if (reviewModal) {
        const editReviewBtn = document.getElementById('edit-review');
        const deleteReviewBtn = document.getElementById('delete-review');
        const closeBtn = reviewModal.querySelector('.close');

        if (editReviewBtn) {
            editReviewBtn.addEventListener('click', function () {
                if (currentReviewId) {
                    // 进入编辑模式
                    const review = reviews.find(r => r.id === currentReviewId);
                    if (review) {
                        const editReviewModal = document.getElementById('edit-review-modal');
                        if (editReviewModal) {
                            const editReviewText = document.getElementById('edit-review-text');
                            if (editReviewText) {
                                editReviewText.value = review.text;
                            }
                            editReviewModal.style.display = 'block';
                        }
                    }
                }
            });
        }

        if (deleteReviewBtn) {
            deleteReviewBtn.addEventListener('click', function () {
                if (currentReviewId) {
                    // 打开评论删除模态框
                    openCommentDeleteModal(currentReviewId);
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }

    // 编辑评论模态框
    const editReviewModal = document.getElementById('edit-review-modal');
    if (editReviewModal) {
        const saveReviewBtn = document.getElementById('save-review');
        const cancelEditBtn = document.getElementById('cancel-edit');
        const closeBtn = editReviewModal.querySelector('.close');

        if (saveReviewBtn) {
            saveReviewBtn.addEventListener('click', function () {
                if (currentReviewId) {
                    const editReviewText = document.getElementById('edit-review-text');
                    if (editReviewText) {
                        const review = reviews.find(r => r.id === currentReviewId);
                        if (review) {
                            review.text = editReviewText.value.trim();
                            saveReviews();
                            renderReviews();
                            closeModals();
                        }
                    }
                }
            });
        }

        if (cancelEditBtn) {
            cancelEditBtn.addEventListener('click', closeModals);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }

    // 书籍操作模态框
    const bookModal = document.getElementById('book-modal');
    if (bookModal) {
        const addBookReviewBtn = document.getElementById('add-book-review');
        const deleteBookReviewsBtn = document.getElementById('delete-book-reviews');
        const closeBtn = bookModal.querySelector('.close');

        if (addBookReviewBtn) {
            addBookReviewBtn.addEventListener('click', function () {
                if (currentBookId) {
                    // 打开评论输入框并选择当前书籍
                    const book = books.find(b => b.id === currentBookId);
                    if (book) {
                        const bookSearch = document.getElementById('book-search');
                        if (bookSearch) {
                            bookSearch.value = book.title;
                            selectedBookId = currentBookId;
                        }
                        // 滚动到评论输入区域
                        const reviewInputSection = document.querySelector('.review-input-section');
                        if (reviewInputSection) {
                            reviewInputSection.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                    closeModals();
                }
            });
        }

        if (deleteBookReviewsBtn) {
            deleteBookReviewsBtn.addEventListener('click', function () {
                if (currentBookId) {
                    // 删除该书籍的所有评论
                    if (confirm('确定要删除该书籍的所有评论吗？')) {
                        reviews = reviews.filter(review => review.bookId !== currentBookId);
                        saveReviews();
                        renderReviews();
                        closeModals();
                    }
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }

    // 删除警告弹窗
    const deleteWarningModal = document.getElementById('delete-warning-modal');
    if (deleteWarningModal) {
        const confirmBtn = document.getElementById('confirm-delete');
        const cancelBtn = document.getElementById('cancel-delete');
        const closeBtn = deleteWarningModal.querySelector('.close');

        if (confirmBtn) {
            confirmBtn.addEventListener('click', function () {
                // 执行删除操作
                executeDeleteOperation();
                // 关闭模态框
                closeModals();
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', closeModals);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }

    // 添加书籍弹窗
    const addBookModal = document.getElementById('add-book-modal');
    if (addBookModal) {
        const confirmBtn = document.getElementById('confirm-add-book');
        const cancelBtn = document.getElementById('cancel-add-book');
        const closeBtn = addBookModal.querySelector('.close');

        if (confirmBtn) {
            confirmBtn.addEventListener('click', function () {
                const newBookTitle = document.getElementById('new-book-title').value.trim();
                if (newBookTitle) {
                    addNewBook(newBookTitle);
                    // 清空输入框
                    document.getElementById('new-book-title').value = '';
                    // 关闭模态框
                    closeModals();
                }
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', closeModals);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModals);
        }
    }
}

// 打开删除模态框
function openDeleteModal(bookId) {
    currentDeleteBook = bookId;
    const deleteModal = document.getElementById('delete-modal');
    if (deleteModal) {
        deleteModal.style.display = 'block';
    }
}

// 全局变量，用于存储当前要删除的书籍和操作类型
let currentDeleteOperation = null;

// 打开删除警告弹窗
function openDeleteWarningModal(bookId, operation) {
    currentDeleteBook = bookId;
    currentDeleteOperation = operation;
    const deleteWarningModal = document.getElementById('delete-warning-modal');
    if (deleteWarningModal) {
        deleteWarningModal.style.display = 'block';
    }
}

// 执行删除操作
function executeDeleteOperation() {
    if (!currentDeleteBook || !currentDeleteOperation) return;

    const bookId = currentDeleteBook;
    const book = books.find(b => b.id === bookId);
    const bookTitle = book ? book.title : '未知书籍';

    if (currentDeleteOperation === 'perm') {
        // 永久删除书籍
        // 从特色书籍中删除
        featuredBooks = featuredBooks.filter(book => book.id !== bookId);
        saveFeaturedBooks();
        // 从已删除书籍中添加
        const deletedBooks = localStorage.getItem('deletedBooks');
        const deletedIds = deletedBooks ? JSON.parse(deletedBooks) : [];
        if (!deletedIds.includes(bookId)) {
            deletedIds.push(bookId);
            saveDeletedBooks(deletedIds);
        }
        // 重新加载书籍数据
        processBookData();
    } else if (currentDeleteOperation === 'record') {
        // 记录后删除
        if (book) {
            // 创建评论记录
            let reviewText = `书籍：${book.title}`;
            if (book.startDate) {
                const startDateStr = formatDate(book.startDate);
                const endDateStr = book.endDate ? formatDate(book.endDate) : '';
                reviewText += `\n阅读时间：${startDateStr}${endDateStr ? ` - ${endDateStr}` : ''}`;
                // 添加一条"年月日-年月日"格式的评论
                const timeReviewText = `${startDateStr}${endDateStr ? ` - ${endDateStr}` : ''}`;
                const timeReview = {
                    id: Date.now() + 1, // 确保ID唯一
                    bookId,
                    text: timeReviewText,
                    date: new Date().toISOString().split('T')[0]
                };
                reviews.push(timeReview);
            }
            const newReview = {
                id: Date.now(),
                bookId,
                text: reviewText,
                date: new Date().toISOString().split('T')[0]
            };
            reviews.push(newReview);
            saveReviews();
        }
        // 从特色书籍中删除
        featuredBooks = featuredBooks.filter(b => b.id !== bookId);
        saveFeaturedBooks();
        // 从已删除书籍中添加
        const deletedBooks = localStorage.getItem('deletedBooks');
        const deletedIds = deletedBooks ? JSON.parse(deletedBooks) : [];
        if (!deletedIds.includes(bookId)) {
            deletedIds.push(bookId);
            saveDeletedBooks(deletedIds);
        }
        // 重新加载书籍数据
        processBookData();
        // 显示提示
        alert(`已为《${bookTitle}》创建评论记录并删除书籍`);
    }

    // 重置全局变量
    currentDeleteBook = null;
    currentDeleteOperation = null;
    // 关闭模态框
    closeModals();
}

// 添加新书籍
function addNewBook(bookName) {
    // 生成唯一ID
    const newId = Date.now();
    // 创建新书籍对象
    const newBook = {
        id: newId,
        title: bookName,
        startDate: null,
        endDate: null
    };
    // 将新书籍添加到书籍列表中
    books.push(newBook);
    // 保存书籍数据
    saveBookTimes();
    // 保存新书籍到本地存储
    const addedBooks = localStorage.getItem('addedBooks');
    const existingAddedBooks = addedBooks ? JSON.parse(addedBooks) : [];
    existingAddedBooks.push(newBook);
    localStorage.setItem('addedBooks', JSON.stringify(existingAddedBooks));
    // 确保新书籍不会被已删除书籍列表过滤掉
    const deletedBooks = localStorage.getItem('deletedBooks');
    const deletedIds = deletedBooks ? JSON.parse(deletedBooks) : [];
    // 如果新书籍ID在已删除列表中，移除它
    if (deletedIds.includes(newId)) {
        const updatedDeletedIds = deletedIds.filter(id => id !== newId);
        saveDeletedBooks(updatedDeletedIds);
    }
    // 重新加载书籍数据
    processBookData();
    // 显示添加成功的提示
    alert('添加成功');
}

// 为图片添加悬停提示
function addImageTooltips() {
    document.querySelectorAll('.logo-img').forEach(img => {
        // 设置相对定位，以便提示框绝对定位
        const parent = img.parentElement;
        if (parent) {
            parent.style.position = 'relative';
        }

        // 创建提示框
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.style.position = 'absolute';
        tooltip.style.bottom = '-30px';
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%)';
        tooltip.style.background = 'rgba(255, 255, 255, 0.8)';
        tooltip.style.border = '1px solid black';
        tooltip.style.color = 'gray';
        tooltip.style.fontSize = '12px';
        tooltip.style.padding = '4px 8px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.display = 'none';
        tooltip.style.zIndex = '1000';
        tooltip.textContent = '返回首页顶部';

        // 将提示框添加到父元素
        if (parent) {
            parent.appendChild(tooltip);
        }

        // 添加鼠标悬停事件
        img.addEventListener('mouseover', function (e) {
            if (tooltip) {
                // 固定提示框在照片下面
                tooltip.style.display = 'block';
            }
        });

        img.addEventListener('mouseout', function () {
            if (tooltip) {
                tooltip.style.display = 'none';
            }
        });
    });
}

// 页面加载完成后初始化
window.onload = init;