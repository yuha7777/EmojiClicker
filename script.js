// 変数定義等
const score = document.getElementById("score");
const textElement = document.getElementById("text");

// クリックイベントの設定
textElement.addEventListener("click", () => {
    // スコアを1増やす
    score.textContent = parseInt(score.textContent) + 1;
    // HTMLに反映
    score.textContent = score.textContent;
});