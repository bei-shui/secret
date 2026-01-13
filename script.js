const config = {
    interval: 150,
    containerID: "typing-text",
    content0: '嘿，小陈，你好啊！\n我是北水。\n我有一个故事，想慢慢讲给你听……\n从哪开始讲好呢？',
    content1: '哦，你捡到了我的小纸条。\n那是故事的开头。\n第一次看见你的资料，我就觉得这背后是一个阳光有趣的人。\n我鼓起大大的勇气，送了一张小小的纸条：\n“我也姓陈哈哈哈，怎么不算小陈呢？”'
}

function typeText(content, interval, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // 清空容器
    container.innerHTML = "";

    let currentLine = document.createElement("div");
    currentLine.className = "line";
    container.appendChild(currentLine);

    let totalDelay = 0;

    for (let i = 0; i < content.length; i++) {
        const char = content[i];

        if (char === "\n") {
            // 创建新的一行
            currentLine = document.createElement("div");
            currentLine.className = "line";
            container.appendChild(currentLine);
        } else {
            // 创建字符元素
            const charElement = document.createElement("span");
            charElement.className = "char";
            charElement.textContent = char;
            currentLine.appendChild(charElement);

            // 延迟显示
            setTimeout(() => {
                charElement.classList.add("show");
            }, totalDelay);

            totalDelay += interval;
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const usernameInput = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
    const errorMessage = document.getElementById('error-message');
    const audio = document.getElementById('audioPlayer');
    const indexPage = document.getElementById('containerS');
    const newPage0 = document.getElementById('new-page0');
    const newPage1 = document.getElementById('new-page1');
    const closeBtn0 = document.getElementById('close-btn0');
    const closeBtn1 = document.getElementById('close-btn1');


    // 提交按钮点击事件
    submitBtn.addEventListener('click', function () {
        const username = usernameInput.value.trim();

        // 检查用户名是否为"小陈"
        if (username === '小陈' || username === '陈凤') {
            // 验证成功
            audio.play();
            // 显示新页面
            indexPage.innerHTML = '';
            indexPage.style.display = 'none';

            // 添加短暂延迟，让用户看到按钮点击效果
            setTimeout(() => {
                newPage0.classList.add('show');
            }, 300);
            typeText(config.content0, config.interval, 'typing-text0');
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
    closeBtn0.addEventListener('click', function () {
        newPage0.classList.remove('show');
        newPage1.classList.add('show');
        typeText(config.content1, config.interval, 'typing-text1');
    });

    closeBtn1.addEventListener('click', function () {
        newPage1.classList.remove('show');
        usernameInput.value = '';
        usernameInput.focus();
    });

    // 初始聚焦到输入框
    usernameInput.focus();
});