/**
 * A股港股网站 PE(TTM) 数据源（cn/index.html "PE (TTM)" 列的唯一数据来源）
 *
 * 用法：
 *   1. 只需修改下方 pe 对象（按股票代码索引，键与 cn/stocks_data.js 的 code 完全一致；
 *      A股为6位代码，港股为纯数字代码）。
 *   2. 主页 cn/index.html 已通过 <script src="pe_data.js"></script> 加载本文件（cn/ 内部相对路径），
 *      保存后主页自动生效，不要把 PE 数字写死到 index.html 里。
 *   3. 字段格式：
 *        代码: 数值     —— 滚动市盈率 PE(TTM) = 总市值 / 最近四个季度归母净利润；
 *                          负数表示最近四季归母净利润为亏损，主页显示为红色的“亏损”
 *        代码: null     —— 无数据，主页显示占位 "—"
 *      notes 对象（可选）：代码 -> 说明文字，解释口径或为何无数据，鼠标悬停数值时显示。
 *   4. meta 对象：数据来源、取数日期等，更新数据时务必同步修改 dataDate。
 *   5. 更新步骤：
 *        A股：hithink-finance valuation snapshot --thscodes <代码.交易所后缀> --format json，取 pe_ttm
 *        港股：东方财富港股F10主要经营指标（最近年报 + 最近中报 - 上年同期中报 的归母净利润）/ 最新收盘总市值
 *        然后修改 pe / notes / meta.dataDate -> node -c pe_data.js -> backup.py verify -> cn/changelog.html -> 提交推送
 *
 * 注意：notes 中的字符串若含单引号必须转义为 \'
 */
(function() {
    var meta = {
        dataDate: '2026-12-31',
        source: 'A股：同花顺金融数据（hithink-finance valuation snapshot，pe_ttm）；港股：东方财富港股F10归母净利润滚动十二个月 + 腾讯行情收盘总市值',
        updatedAt: '2027-01-01'
    };
    var pe = {
        '002080': 23.03,
        '6181': 6.23,
        '9992': 14.29,
        '603298': 17.26,
        '600066': 14.19,
        '603444': 11.25,
        '920599': 8.84,
        '603871': 12.32,
        '600885': 24.71
    };
    var notes = {
        '9992': '港股：收盘总市值1891.46亿港元 / TTM归母净利润132.40亿港元（2025年报127.76 + 2026中报50.38 - 2025中报45.74）',
        '6181': '港股：收盘总市值428.08亿港元 / TTM归母净利润68.68亿港元（2025年报48.68 + 2026中报42.67 - 2025中报22.68）'
    };
    window.PE_DATA = { meta: meta, pe: pe, notes: notes };
})();
