const config = {
    interval: 150,
    containerID: "typing-text",
    content0: '嘿，小陈，你好啊！\n我是北水。\n我有一个故事，想慢慢讲给你听……\n从哪开始讲好呢？',
    content1: '哦，你捡到了我的小纸条。\n那是故事的开头。\n第一次看见你的资料，我就觉得这背后一定是一个阳光有趣的人。\n我鼓起大大的勇气，送了一张小小的纸条：\n“我也姓陈哈哈哈，怎么不算小陈呢？”',
    content2: '对，我们第一次见面是在奶茶店。\n2025年12月21日，双方在铁像寺水街正式会晤，展开深入友好交流(笑）。\n小陈真的瓜可爱，川味普通话瓜好听。\n明明是第一次见面，为什么这么像久别重逢呢？\n晚饭发生了尴尬的一幕，你贴心地帮我打圆场：“是这个风讨厌。”\n你知道吗，如果是这股风把你送到我身边的，那它其实一点都不讨厌。',
    content3: '2025年12月28日，我们第一次一起打乒乓球。\n小陈运动天赋max，别看小小的一个，不好欺负呢。\n乒乒乓乓好快乐，谢谢你。\n讨论晚饭的时候，我两一起说出了烤匠，怎么能默契成这样。\n你知道吗，被你带着去吃东西，是一件很幸福的事。\n晚上开车回到家，收到了你的消息：\n“还是远哇，下次我们往中间跑”\n贴心第一名！',
    content4: '一起去看电影啦！\n2026年1月3日晚场，《疯狂动物城2》，朱迪尼克真好磕。\n跨年的快乐，是拼乐高给的！每个小朋友新年都能收到心爱的玩具吗？\n愿我们新年都能发大财！\n“我能抱抱你吗？”\n抱着你的那一刻，我真的想再也不放开……',
    content5: '是的，羽毛球会让人心跳加速，特别是被技术高超的小陈溜来溜去的时候。\n知道更令人心跳加速的是什么吗？是偷偷地牵起你的手（嘿嘿）。\n怯懦的我怎么敢的呢，也许是诸葛丞相保佑，给了我勇气吧。\n你一定要小心哦，我牵住了手，一辈子都不会再松开了哟。',
    content6: '游乐场好玩吗？虽然现在的我还不知道，但我猜我们一定玩的很开心吧。\n那故事就先讲到这喽。\n别误会，这个故事很长很长，这是开头而非结尾。\n剩下的话，我想当面跟你说。',
    content7: '军师和我讨论过，这个时候：\n是在一个美好而安静的地方；\n要有音乐；\n要有花；\n要有星星；\n还有，\n两颗慢慢靠近的心……\n小陈，我喜欢你。\n真的，\n真的，\n'
}

function typeText(content, interval, containerId, button = null) {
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

    if (button) {
        setTimeout(() => {
            button.classList.add("show");
        }, totalDelay);
    }
    return totalDelay;
}

document.addEventListener('DOMContentLoaded', function () {
    const usernameInput = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
    const errorMessage = document.getElementById('error-message');
    const audio = document.getElementById('audioPlayer');
    const indexPage = document.getElementById('containerS');
    const newPage0 = document.getElementById('new-page0');
    const newPage1 = document.getElementById('new-page1');
    const newPage2 = document.getElementById('new-page2');
    const newPage3 = document.getElementById('new-page3');
    const newPage4 = document.getElementById('new-page4');
    const newPage5 = document.getElementById('new-page5');
    const newPage6 = document.getElementById('new-page6');
    const newPage7 = document.getElementById('new-page7');
    const closeBtn0 = document.getElementById('close-btn0');
    const closeBtn1 = document.getElementById('close-btn1');
    const closeBtn2 = document.getElementById('close-btn2');
    const closeBtn3 = document.getElementById('close-btn3');
    const closeBtn4 = document.getElementById('close-btn4');
    const closeBtn5 = document.getElementById('close-btn5');
    const closeBtn6 = document.getElementById('close-btn6');

    // 提交按钮点击事件
    submitBtn.addEventListener('click', function () {
        const username = usernameInput.value.trim();

        // 检查用户名是否为"小陈"
        if (username === '小陈' || username === '陈凤') {
            // 验证成功
            audio.play();

            // 添加短暂延迟，让用户看到按钮点击效果
            setTimeout(() => {
                // 显示新页面
                indexPage.innerHTML = '';
                indexPage.style.display = 'none';
                newPage0.classList.add('show');
            }, 300);
            typeText(config.content0, config.interval, 'typing-text0', closeBtn0);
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
        setTimeout(() => {
            newPage0.classList.remove('show');
            newPage1.classList.add('show');
        }, 500);
        typeText(config.content1, config.interval, 'typing-text1', closeBtn1);
    });

    closeBtn1.addEventListener('click', function () {
        setTimeout(() => {
            newPage1.classList.remove('show');
            newPage2.classList.add('show');
        }, 500);
        typeText(config.content2, config.interval, 'typing-text2', closeBtn2);
    });

    closeBtn2.addEventListener('click', function () {
        setTimeout(() => {
            newPage2.classList.remove('show');
            newPage3.classList.add('show');
        }, 500);
        typeText(config.content3, config.interval, 'typing-text3', closeBtn3);
    });

    closeBtn3.addEventListener('click', function () {
        setTimeout(() => {
            newPage3.classList.remove('show');
            newPage4.classList.add('show');
        }, 500);
        typeText(config.content4, config.interval, 'typing-text4', closeBtn4);
    });

    closeBtn4.addEventListener('click', function () {
        setTimeout(() => {
            newPage4.classList.remove('show');
            newPage5.classList.add('show');
        }, 500);
        typeText(config.content5, config.interval, 'typing-text5', closeBtn5);
    });

    closeBtn5.addEventListener('click', function () {
        setTimeout(() => {
            newPage5.classList.remove('show');
            newPage6.classList.add('show');
        }, 500);
        typeText(config.content6, config.interval, 'typing-text6', closeBtn6);
    });

    closeBtn6.addEventListener('click', function () {
        const text_test = document.getElementById('text-test');

        setTimeout(() => {
            newPage6.classList.remove('show');
            newPage7.classList.add('show');
        }, 500);
        delayTime = typeText(config.content7, config.interval, 'typing-text7');
        setTimeout(() => {
            text_test.classList.add('show');
        }, delayTime + 200);
    });

    // 初始聚焦到输入框
    usernameInput.focus();
});