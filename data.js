/* ============================================================
   站点数据 · 日常更新只改本文件即可
   也可用同目录的 admin.html 表单编辑后导出覆盖本文件

   字段说明：
   achievements: type = weekly(周刊) | milestone(里程碑), date = YYYY-MM-DD
   shares:       level = 可分享 | 在打磨, tags = 字符串数组
   records:      month 可省略，由 date 自动推导；mood = good | normal | quiet | tired
   ============================================================ */
window.SITE_DATA = {
  achievements: [
    { type: "weekly", title: "个人周刊 · 第 1 期", date: "2026-12-06", desc: "我缺的不是才华，而是那个每天都会亮一下的位置" },
    { type: "weekly", title: "个人周刊 · 第 2 期", date: "2026-12-13", desc: "传递价值，不做一个苦恋、自我感动的人" },
    { type: "weekly", title: "个人周刊 · 第 3 期", date: "2026-12-20", desc: "开口是钻石，回应是金矿" },
    { type: "milestone", title: "上线个人网站", date: "2026-12-23", desc: "https://wuyouhao.top" }
  ],

  shares: [

  ],

  records: [

  ]
};
