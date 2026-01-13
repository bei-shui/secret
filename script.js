document.addEventListener('DOMContentLoaded', function () {
    const usernameInput = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
    const errorMessage = document.getElementById('error-message');
    const newPage = document.getElementById('new-page');
    const closeBtn = document.getElementById('close-btn');
    const audio = document.getElementById('audioPlayer');

    // 提交按钮点击事件
    submitBtn.addEventListener('click', function () {
        const username = usernameInput.value.trim();

        // 检查用户名是否为"小陈"
        if (username === '小陈' || username === '陈凤') {
            // 验证成功
            audio.play();
            // 显示新页面
            errorMessage.classList.remove('show');

            // 添加短暂延迟，让用户看到按钮点击效果
            setTimeout(() => {
                newPage.classList.add('show');
            }, 300);

        } else {
            // 验证失败，显示错误提示
            errorMessage.classList.add('show');

            // 添加红色边框到输入框
            usernameInput.style.borderColor = '#ff4757';

            // 3秒后移除错误提示
            setTimeout(() => {
                errorMessage.classList.remove('show');
                usernameInput.style.borderColor = usernameInput === document.activeElement ? '#6a11cb' : '#e1e1e1';
            }, 3000);
        }
    });

    // 输入框获取焦点时的事件
    usernameInput.addEventListener('focus', function () {
        this.style.borderColor = '#6a11cb';
        errorMessage.classList.remove('show');
    });

    // 输入框失去焦点时的事件
    usernameInput.addEventListener('blur', function () {
        if (!errorMessage.classList.contains('show')) {
            this.style.borderColor = '#e1e1e1';
        }
    });

    // 按Enter键也可以提交
    usernameInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });

    // 关闭新页面按钮
    closeBtn.addEventListener('click', function () {
        newPage.classList.remove('show');
        usernameInput.value = '';
        usernameInput.focus();
    });

    // 初始聚焦到输入框
    usernameInput.focus();
});