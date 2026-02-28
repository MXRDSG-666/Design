// js/main.js
function generateAI() {
    const type = document.getElementById('buildType').value;
    const roof = document.getElementById('roofType').value;
    const size = document.getElementById('sizeVal').innerText;
    const textEl = document.getElementById('ai-text');
    
    textEl.innerText = "数据链载入中...\n正在进行 AI 结构力学演算...";
    textEl.style.color = "var(--accent-green)";
    
    // 前端模拟 AI 生成过程 (实战中需换为 fetch 调用后端大模型接口)
    setTimeout(() => {
        textEl.innerHTML = `<b>演算完成</b><br><br>形态：${type}<br>规制：${size} 面阔<br>结构：${roof}<br><br>
        <span style="font-size:16px; color:#888;">[ 结构蓝图已生成至缓冲区 ]</span>`;
        // 若有真实图片，可在此处插入： 
        // textEl.innerHTML += `<br><img src="../assets/images/result.jpg" style="max-height:150px; margin-top:10px;">`;
        textEl.style.color = "var(--accent-gold)";
    }, 2000);
}