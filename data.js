/* ============================================================
   站点数据 · 日常更新只改本文件即可
   也可用同目录的 admin.html 表单编辑后导出覆盖本文件

   字段说明：
   achievements: type = weekly(周刊) | milestone(里程碑), date = YYYY-MM-DD
   shares:       level = 可分享 | 在打磨, tags = 字符串数组
   records:      month 可省略，由 date 自动推导；mood = good | normal | quiet | tired
   ============================================================ */
window.SITE_DATA = {
  "achievements": [
    {
      "type": "weekly",
      "title": "个人周刊 · 第 1 期",
      "date": "2026-12-06",
      "desc": "我缺的不是才华，而是那个每天都会亮一下的位置"
    },
    {
      "type": "weekly",
      "title": "个人周刊 · 第 2 期",
      "date": "2026-12-13",
      "desc": "传递价值，不做一个苦恋、自我感动的人"
    },
    {
      "type": "weekly",
      "title": "个人周刊 · 第 3 期",
      "date": "2026-12-20",
      "desc": "开口是钻石，回应是金矿"
    },
    {
      "type": "milestone",
      "title": "上线个人网站",
      "date": "2026-12-23",
      "desc": "https://wuyouhao.top"
    },
    {
      "type": "milestone",
      "date": "2026-12-25",
      "title": "github发布项目工作台",
      "desc": "https://github.com/KGTYSDS/my-workbench"
    }
  ],
  "shares": [
    {
      "title": "打造专属个人工作台",
      "level": "可分享",
      "tags": [
        "AI赋能"
      ],
      "desc": "提高效率，在电脑上建立项目工作台，把需要跟进处理的事项放在同一处管理。数据安全保存本地。"
    }
  ],
  "records": []
};
