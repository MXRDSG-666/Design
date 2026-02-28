// js/charts.js
const lightTheme = { 
    textStyle: { color: '#555', fontSize: 14 }, 
    color: ['#c04851', '#5c7a29', '#e29c45', '#7a8b8b'] 
};
let activeChart = null;

document.addEventListener('DOMContentLoaded', () => {
    // 根据页面中存在的容器 ID 来渲染对应的图表
    if (document.getElementById('chart-palace')) initChartPalace();
    if (document.getElementById('chart-office')) initChartOffice();
    if (document.getElementById('chart-house')) initChartHouse();
    if (document.getElementById('chart-bridge')) initChartBridge();
});

window.addEventListener('resize', () => {
    if (activeChart) activeChart.resize();
});

function initChartPalace() {
    activeChart = echarts.init(document.getElementById('chart-palace'));
    activeChart.setOption({
        ...lightTheme,
        title: { text: '太和殿立面模数解构', textStyle: { color: '#333' }, top: 20, left: 20 },
        tooltip: { trigger: 'axis' },
        grid: { left: '10%', right: '10%', bottom: '15%', top: '20%' },
        xAxis: { type: 'category', data: ['台基高度', '柱网高度', '屋顶高度', '总面阔', '总进深'], axisLine: {lineStyle: {color: '#999'}} },
        yAxis: { type: 'value', name: '尺寸比例基数', splitLine: {lineStyle: {color: '#eee'}} },
        series: [{
            data: [8.13, 10.5, 16.6, 60.1, 33.3], type: 'bar', barWidth: '40%',
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: '#c04851'}, {offset: 1, color: 'rgba(192, 72, 81, 0.2)'}]) }
        }]
    });
}

function initChartOffice() {
    activeChart = echarts.init(document.getElementById('chart-office'));
    activeChart.setOption({
        ...lightTheme,
        title: { text: '平遥县衙空间规制量化模型', textStyle: { color: '#333' }, top: 20, left: 20 },
        radar: {
            indicator: [
                { name: '中轴对称度', max: 100 }, { name: '防卫严密度', max: 100 },
                { name: '功能分区数', max: 100 }, { name: '空间进深阶层', max: 100 }, { name: '礼制等级分', max: 100 }
            ],
            shape: 'polygon', splitNumber: 5, center: ['50%', '55%'], radius: '65%',
            axisName: { color: '#c04851', fontWeight: 'bold' }, 
            splitLine: { lineStyle: { color: ['rgba(192, 72, 81, 0.2)'] } }, 
            splitArea: { show: false }
        },
        series: [{
            type: 'radar', data: [{ value: [95, 80, 85, 90, 88], name: '平遥县衙', areaStyle: { color: 'rgba(192, 72, 81, 0.3)' }, lineStyle: { color: '#c04851', width: 2 } }]
        }]
    });
}

function initChartHouse() {
    activeChart = echarts.init(document.getElementById('chart-house'));
    activeChart.setOption({
        ...lightTheme,
        title: { text: '典型民居四季微气候热力响应', textStyle: { color: '#333' }, top: 20, left: 20 },
        tooltip: { trigger: 'axis' },
        legend: { data: ['北方四合院 (温感)', '徽州天井院 (温感)'], textStyle: { color: '#333' }, top: 20, right: 20 },
        grid: { left: '10%', right: '10%', bottom: '15%', top: '25%' },
        xAxis: { type: 'category', data: ['春分', '夏至', '秋分', '冬至'], axisLine: {lineStyle: {color: '#999'}} },
        yAxis: { type: 'value', name: '相对温感 ℃', min: 0, splitLine: {lineStyle: {color: '#eee'}} },
        series: [
            { name: '北方四合院 (温感)', type: 'line', smooth: true, data: [15, 26, 18, 12], lineStyle: { width: 4 }, areaStyle: { opacity: 0.1 } },
            { name: '徽州天井院 (温感)', type: 'line', smooth: true, data: [18, 24, 20, 8], lineStyle: { width: 4 }, areaStyle: { opacity: 0.1 } }
        ]
    });
}

function initChartBridge() {
    activeChart = echarts.init(document.getElementById('chart-bridge'));
    activeChart.setOption({
        ...lightTheme,
        title: { text: '敞肩石拱桥（赵州桥）受力分布曲线', textStyle: { color: '#333' }, top: 20, left: 20 },
        grid: { left: '5%', right: '5%', bottom: '10%', top: '20%' },
        xAxis: { type: 'category', show: false, data: ['0','1','2','3','4','5','6','7','8','9','10'] },
        yAxis: { type: 'value', show: false },
        series: [{
            data: [0, 5, 8, 10, 11, 11.2, 11, 10, 8, 5, 0], 
            type: 'line', smooth: true, symbol: 'none',
            areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: 'rgba(192, 72, 81, 0.3)'}, {offset: 1, color: 'rgba(192, 72, 81, 0)'}]) },
            lineStyle: { color: '#c04851', width: 5 }
        }]
    });
}