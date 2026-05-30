// 定義遊戲主要物件
var game = {
    secretNumber: 0, 
    low: 0,          
    up: 1000,        
    gameOver: false, 
    
    // --- 新增資料記錄變數 ---
    count: 0,          // 當前這局猜了幾次
    totalCount: 0,     // 所有局數累計猜了幾次
    gameRounds: 0,     // 共玩了幾局
    history: "",       // 用來儲存歷程文字

    // 開始新局
    start: function () {
        this.secretNumber = Math.floor(Math.random() * 1001);
        this.low = 0;
        this.up = 1000;
        this.gameOver = false;
        
        // 重設單局計數與歷程
        this.count = 0;
        this.history = "";
        this.gameRounds++; // 局數加 1

        $('#textarea').val(`[第 ${this.gameRounds} 局開始] \n請輸入 ${this.low} ~ ${this.up} 之間的數字。`);  
        console.log('答案：', this.secretNumber);
    },

    // 猜數字的判斷
    guess: function (num) {
        if (this.gameOver) {
            return 'The game is over';
        }

        var guessNum = parseInt(num, 10);

        if (isNaN(guessNum) || guessNum < this.low || guessNum > this.up) {
            return 'Invalid input';
        }

        // --- 處理邏輯與紀錄 ---
        this.count++;      // 單局 +1
        this.totalCount++; // 總累計 +1
        
        var resultText = "";
        var status = "";

        if (guessNum === this.secretNumber) {
            this.gameOver = true;
            status = "答對";
        } else if (guessNum > this.secretNumber) {
            this.up = guessNum;
            status = "太大";
        } else {
            this.low = guessNum;
            status = "太小";
        }

        // 第 X 次 猜：Y 結果：Z
        this.history += `第 ${this.count} 次  猜：${guessNum}  結果：${status}\n`;
        
        // 計算平均次數
        var average = (this.totalCount / this.gameRounds).toFixed(1);

        // 更新總次數與平均次數到畫面上
        var output = this.history + 
        `\n------------------------\n` +
        `本局次數：${this.count}\n` +
        `平均次數：${average}`;
        $('#textarea').val(output);
        
        // 讓捲軸自動捲到底部
        var textarea = document.getElementById('textarea');
        textarea.scrollTop = textarea.scrollHeight;

        return status;
    }
};

// --- 按鈕事件 ---
$('#guessByYourself').click(function () {
    if (game.gameOver) game.start();
    var g = prompt(`請輸入數字 (${game.low}-${game.up}):`);
    if (g !== null && g !== "") game.guess(g);
});

$('#BruteForceAttack').click(function () {
    game.start(); 
    for (var i = 0; i <= 1000; i++) {
        if (game.guess(i) === "答對") break;
    }
});

$('#BisectionMethod').click(function () {
    game.start(); 
    for(var i = 0; i < 20; i++) {
        var center = Math.floor((game.low + game.up) / 2);
        if (game.guess(center) === "答對") break;
    }
});

$(document).ready(function() {
    game.start();
});