// 自动生成，请编辑「小程序内容.xlsx」后同步。
module.exports = {
  "groups": [
    {
      "key": "emotion",
      "title": "情绪",
      "options": [
        {
          "label": "6",
          "tags": [
            "无语"
          ],
          "order": 10
        },
        {
          "label": "平静",
          "tags": [
            "平静"
          ],
          "order": 20
        },
        {
          "label": "赢麻了",
          "tags": [
            "开心"
          ],
          "order": 30
        },
        {
          "label": "很烦，我现在很烦",
          "tags": [
            "烦躁"
          ],
          "order": 40
        },
        {
          "label": "红温中",
          "tags": [
            "生气",
            "烦躁"
          ],
          "order": 50
        },
        {
          "label": "爱咋咋地",
          "tags": [
            "摆烂"
          ],
          "order": 60
        },
        {
          "label": "人机模式",
          "tags": [
            "疲惫"
          ],
          "order": 70
        },
        {
          "label": "我没事，我很好",
          "tags": [
            "emo",
            "低落"
          ],
          "order": 80
        },
        {
          "label": "累了，毁灭吧",
          "tags": [
            "崩溃",
            "疲惫"
          ],
          "order": 90
        }
      ],
      "rules": [
        {
          "tag": "平静",
          "primary": "清淡",
          "secondary": "清爽"
        },
        {
          "tag": "开心",
          "primary": "高快乐",
          "secondary": "辣味"
        },
        {
          "tag": "烦躁",
          "primary": "甜口",
          "secondary": "辣味"
        },
        {
          "tag": "生气",
          "primary": "辣味",
          "secondary": "重口"
        },
        {
          "tag": "摆烂",
          "primary": "高快乐",
          "secondary": "重口"
        },
        {
          "tag": "疲惫",
          "primary": "咸口",
          "secondary": "温热"
        },
        {
          "tag": "emo",
          "primary": "家常",
          "secondary": "温热"
        },
        {
          "tag": "低落",
          "primary": "家常",
          "secondary": "辣味"
        },
        {
          "tag": "崩溃",
          "primary": "温热",
          "secondary": "家常"
        },
        {
          "tag": "无语",
          "primary": "苦味",
          "secondary": "甜口"
        },
        {
          "tag": "焦虑",
          "primary": "酸味",
          "secondary": "清爽"
        }
      ]
    },
    {
      "key": "sleep",
      "title": "睡眠",
      "options": [
        {
          "label": "睡满了",
          "tags": [
            "睡得好",
            "满电"
          ],
          "order": 10
        },
        {
          "label": "一般",
          "tags": [
            "一般睡眠"
          ],
          "order": 20
        },
        {
          "label": "小熬一下",
          "tags": [
            "小熬夜",
            "低电量"
          ],
          "order": 30
        },
        {
          "label": "生物钟离职",
          "tags": [
            "严重熬夜",
            "恢复模式"
          ],
          "order": 40
        }
      ],
      "rules": [
        {
          "tag": "睡得好"
        },
        {
          "tag": "满电"
        },
        {
          "tag": "一般睡眠"
        },
        {
          "tag": "小熬夜"
        },
        {
          "tag": "低电量"
        },
        {
          "tag": "严重熬夜"
        },
        {
          "tag": "恢复模式"
        }
      ]
    },
    {
      "key": "wallet",
      "title": "钱包",
      "options": [
        {
          "label": "月底模式",
          "tags": [
            "省钱"
          ],
          "order": 10
        },
        {
          "label": "正常消费",
          "tags": [
            "正常消费"
          ],
          "order": 20
        },
        {
          "label": "短暂富裕",
          "tags": [
            "短暂富裕"
          ],
          "order": 30
        }
      ],
      "rules": [
        {
          "tag": "省钱",
          "match": 1.16,
          "miss": 0.86
        },
        {
          "tag": "正常消费",
          "match": 1.06,
          "miss": 0.96
        },
        {
          "tag": "短暂富裕",
          "match": 1.12,
          "miss": 0.94
        }
      ]
    },
    {
      "key": "scene",
      "title": "场景",
      "options": [
        {
          "label": "加班中",
          "tags": [
            "加班",
            "工作日"
          ],
          "order": 10
        },
        {
          "label": "宅家中",
          "tags": [
            "宅家"
          ],
          "order": 20
        },
        {
          "label": "下班了",
          "tags": [
            "下班"
          ],
          "order": 30
        },
        {
          "label": "周末模式",
          "tags": [
            "周末"
          ],
          "order": 40
        },
        {
          "label": "摸鱼中",
          "tags": [
            "摸鱼"
          ],
          "order": 50
        },
        {
          "label": "深夜模式",
          "tags": [
            "深夜"
          ],
          "order": 60
        },
        {
          "label": "社交局",
          "tags": [
            "社交"
          ],
          "order": 70
        },
        {
          "label": "夏天",
          "tags": [
            "夏天"
          ],
          "order": 80
        }
      ],
      "rules": [
        {
          "tag": "加班"
        },
        {
          "tag": "工作日"
        },
        {
          "tag": "宅家"
        },
        {
          "tag": "下班"
        },
        {
          "tag": "周末"
        },
        {
          "tag": "摸鱼"
        },
        {
          "tag": "深夜"
        },
        {
          "tag": "社交"
        },
        {
          "tag": "夏天"
        }
      ]
    },
    {
      "key": "diet",
      "title": "减肥状态",
      "options": [
        {
          "label": "不减了",
          "tags": [
            "热量自由"
          ],
          "order": 10
        },
        {
          "label": "轻度控制",
          "tags": [
            "轻控制"
          ],
          "order": 20
        },
        {
          "label": "认真减脂",
          "tags": [
            "减脂",
            "认真减脂"
          ],
          "order": 30
        },
        {
          "label": "明天开始",
          "tags": [
            "明天开始"
          ],
          "order": 40
        }
      ],
      "rules": [
        {
          "tag": "热量自由",
          "match": 1.06,
          "miss": 0.98
        },
        {
          "tag": "轻控制",
          "match": 1.12,
          "miss": 0.9
        },
        {
          "tag": "减脂",
          "match": 1.18,
          "miss": 0.78
        },
        {
          "tag": "认真减脂",
          "match": 1.22,
          "miss": 0.72
        },
        {
          "tag": "明天开始",
          "match": 1.08,
          "miss": 0.96
        }
      ]
    }
  ],
  "foods": [
    {
      "name": "板面",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "低落",
          "烦躁",
          "崩溃"
        ],
        "sleep": [
          "小熬夜",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "加班",
          "下班"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "碳水修复",
        "热乎",
        "高能量",
        "生存模式"
      ],
      "baseCopy": [
        "今天适合来碗热乎的",
        "先吃饱，再继续面对生活。"
      ],
      "encourageCopy": "最近辛苦了；允许自己先补充一点能量。"
    },
    {
      "name": "火锅",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "开心",
          "生气",
          "低落"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "热闹",
        "快乐补偿",
        "高能量",
        "社交回血"
      ],
      "baseCopy": [
        "今天适合吃点热热闹闹的",
        "允许快乐大声一点。"
      ],
      "encourageCopy": "认真生活的人，也值得认真开心。"
    },
    {
      "name": "小蛋糕",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "烦躁",
          "开心",
          "emo"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "周末",
          "摸鱼"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "奖励感",
        "仪式感",
        "小快乐",
        "被哄一下"
      ],
      "baseCopy": [
        "不用等特别理由",
        "今天也值得一点甜。"
      ],
      "encourageCopy": "普通的一天，也可以被庆祝。"
    },
    {
      "name": "奶茶",
      "kind": "drink",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "烦躁",
          "摆烂",
          "无语"
        ],
        "sleep": [
          "小熬夜",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "工作日"
        ],
        "diet": [
          "明天开始"
        ]
      },
      "flavorTags": [
        "液体快乐",
        "甜口安慰",
        "低成本多巴胺"
      ],
      "baseCopy": [
        "先来点液体快乐",
        "今天适合喝点甜的。"
      ],
      "encourageCopy": "偶尔被糖分安慰一下，也没关系。"
    },
    {
      "name": "酸辣粉",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "焦虑",
          "烦躁"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "深夜",
          "下班"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "酸辣重启",
        "清醒校准",
        "性价比"
      ],
      "baseCopy": [
        "今天适合来点酸酸辣辣的。"
      ],
      "encourageCopy": "慢慢来，不是所有事情都需要现在解决。"
    },
    {
      "name": "柠檬茶",
      "kind": "drink",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "焦虑",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "摸鱼"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "清爽",
        "提神",
        "情绪校准"
      ],
      "baseCopy": [
        "来点酸酸的提提神",
        "今天适合清醒一点。"
      ],
      "encourageCopy": "深呼吸一下，你已经做得很好了。"
    },
    {
      "name": "牛肉面",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "下班"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "日常补给",
        "热乎",
        "稳定续航"
      ],
      "baseCopy": [
        "今天适合好好吃顿饭",
        "先补充点续航。"
      ],
      "encourageCopy": "记得照顾一下自己的胃。"
    },
    {
      "name": "黄焖鸡",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "外卖稳定器",
        "日常",
        "饱腹"
      ],
      "baseCopy": [
        "稳定发挥的一餐",
        "今天主打一个好好吃饭。"
      ],
      "encourageCopy": "稳定补给，也是一种照顾。"
    },
    {
      "name": "冰美式",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "严重熬夜",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "加班",
          "工作日",
          "摸鱼"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "续命",
        "成年人模式",
        "清醒",
        "低热量"
      ],
      "baseCopy": [
        "成年人模式启动",
        "先续命，再说别的。"
      ],
      "encourageCopy": "咖啡可以撑一会儿，但也别忘了早点休息。"
    },
    {
      "name": "妈妈做的饭",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "emo",
          "低落",
          "崩溃",
          "疲惫"
        ],
        "sleep": [
          "恢复模式",
          "严重熬夜"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "安全感",
        "被照顾",
        "回家",
        "温暖"
      ],
      "baseCopy": [
        "今天适合吃顿家常饭",
        "不是所有时候都要自己撑。"
      ],
      "encourageCopy": "你也值得被好好照顾。"
    },
    {
      "name": "热粥",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "崩溃",
          "emo"
        ],
        "sleep": [
          "严重熬夜",
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家",
          "深夜"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "温热",
        "轻恢复",
        "慢慢回血"
      ],
      "baseCopy": [
        "今天适合吃点热乎的",
        "慢慢把状态找回来。"
      ],
      "encourageCopy": "不用着急恢复满电，慢一点也没关系。"
    },
    {
      "name": "炸鸡",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "摆烂",
          "烦躁",
          "开心"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "周末",
          "下班"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "高快乐",
        "放纵",
        "快乐补偿"
      ],
      "baseCopy": [
        "今天适合来点高快乐食物",
        "偶尔被炸鸡治愈一下。"
      ],
      "encourageCopy": "偶尔放过自己，也不算失败。"
    },
    {
      "name": "烧烤",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "生气",
          "摆烂",
          "开心"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "深夜",
          "下班",
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "烟火气",
        "情绪释放",
        "夜宵局"
      ],
      "baseCopy": [
        "今天适合搞点烟火气",
        "烧烤局，启动。"
      ],
      "encourageCopy": "今晚允许自己松一口气。"
    },
    {
      "name": "泡面",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "摆烂",
          "无语",
          "疲惫"
        ],
        "sleep": [
          "小熬夜",
          "严重熬夜"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "深夜",
          "宅家"
        ],
        "diet": [
          "明天开始"
        ]
      },
      "flavorTags": [
        "深夜陪伴",
        "快速补给",
        "生存模式"
      ],
      "baseCopy": [
        "深夜限定补给",
        "今天先简单活一下。"
      ],
      "encourageCopy": "有些夜晚确实不容易，先照顾好自己。"
    },
    {
      "name": "麻辣烫",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "低落",
          "生气"
        ],
        "sleep": [
          "小熬夜",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "下班",
          "周末"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "热辣",
        "自选快乐",
        "碳水修复"
      ],
      "baseCopy": [
        "今天适合来点热热辣辣的",
        "给自己补充一点快乐值。"
      ],
      "encourageCopy": "最近有点累了吧，先吃顿热乎的。"
    },
    {
      "name": "轻食碗",
      "taste": "清淡",
      "matchTags": {
        "emotion": [
          "平静",
          "疲惫"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "减脂",
          "认真减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "低负担",
        "健康模式",
        "重启秩序"
      ],
      "baseCopy": [
        "今天适合轻一点",
        "给身体放个轻量模式。"
      ],
      "encourageCopy": "不是苛刻自己，只是想认真照顾身体。"
    },
    {
      "name": "沙拉",
      "taste": "清淡",
      "matchTags": {
        "emotion": [
          "平静"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "清爽",
        "低负担",
        "自律"
      ],
      "baseCopy": [
        "今天适合清爽一点",
        "慢慢把生活拉回正轨。"
      ],
      "encourageCopy": "努力生活的人，也值得被认真对待。"
    },
    {
      "name": "番茄鸡蛋面",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "低落",
          "疲惫",
          "emo"
        ],
        "sleep": [
          "一般睡眠",
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "安全感",
        "温柔",
        "热乎"
      ],
      "baseCopy": [
        "今天适合吃点简单温柔的。"
      ],
      "encourageCopy": "不用一直强撑，慢慢恢复就很好。"
    },
    {
      "name": "鸡汤面",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "崩溃"
        ],
        "sleep": [
          "严重熬夜",
          "恢复模式"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "宅家",
          "下班"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "温暖",
        "恢复",
        "被照顾"
      ],
      "baseCopy": [
        "今天适合吃点暖暖的",
        "让胃先安静下来。"
      ],
      "encourageCopy": "慢慢把自己照顾回来。"
    },
    {
      "name": "寿司",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "开心",
          "平静"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "精致感",
        "轻养生",
        "清爽"
      ],
      "baseCopy": [
        "今天适合精致一点",
        "认真吃饭，也认真生活。"
      ],
      "encourageCopy": "偶尔慢下来，也很好。"
    },
    {
      "name": "三明治",
      "taste": "清淡",
      "matchTags": {
        "emotion": [
          "疲惫",
          "平静"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "快速解决",
        "轻负担",
        "稳定"
      ],
      "baseCopy": [
        "今天主打一个稳定发挥",
        "简单一点，也挺好。"
      ],
      "encourageCopy": "忙归忙，也别忘记吃饭。"
    },
    {
      "name": "披萨",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "快乐扩容",
        "芝士",
        "分享感"
      ],
      "baseCopy": [
        "今天适合快乐扩容",
        "允许自己狠狠开心一下。"
      ],
      "encourageCopy": "认真生活的人，值得一顿喜欢的饭。"
    },
    {
      "name": "烤肉",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "生气"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "大口吃肉",
        "满足",
        "奖励感",
        "炭火焦香"
      ],
      "baseCopy": [
        "今天适合大口吃肉",
        "快乐需要一点真实的满足感。",
        "烤肉滋滋响，卷上生菜再加一片蒜。"
      ],
      "encourageCopy": "辛苦这么久，这顿饭你值得。"
    },
    {
      "name": "回家吃饭",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "emo",
          "疲惫",
          "低落"
        ],
        "sleep": [
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "回家",
        "安全感",
        "陪伴"
      ],
      "baseCopy": [
        "今天适合回家吃饭",
        "不一定是真的回家。"
      ],
      "encourageCopy": "只是提醒你，你也值得被好好照顾。"
    },
    {
      "name": "布丁",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "烦躁",
          "emo"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "周末"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "软乎",
        "被哄一下",
        "小甜头"
      ],
      "baseCopy": [
        "今天适合吃个布丁，让情绪软下来一点。"
      ],
      "encourageCopy": "不需要很大的奖励，一点甜就够了。"
    },
    {
      "name": "冰淇淋",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "烦躁",
          "开心",
          "摆烂"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "周末",
          "下班"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "冰凉快乐",
        "短暂逃离",
        "甜口安慰"
      ],
      "baseCopy": [
        "今天适合来点冰冰甜甜的。"
      ],
      "encourageCopy": "偶尔让快乐先上线，也没关系。"
    },
    {
      "name": "蛋挞",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "开心",
          "烦躁"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "工作日"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "酥皮",
        "小奖励",
        "下午茶"
      ],
      "baseCopy": [
        "今天适合来个蛋挞，给普通日子加点香气。"
      ],
      "encourageCopy": "你值得拥有一点刚刚好的快乐。"
    },
    {
      "name": "提拉米苏",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "emo",
          "开心"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "仪式感",
        "温柔甜",
        "精致奖励"
      ],
      "baseCopy": [
        "今天适合一点精致的甜。"
      ],
      "encourageCopy": "不是一定要庆祝什么，只是你值得。"
    },
    {
      "name": "麦旋风",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "无语",
          "摆烂"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "周末"
        ],
        "diet": [
          "明天开始"
        ]
      },
      "flavorTags": [
        "麦门",
        "冰甜快乐",
        "精神回血"
      ],
      "baseCopy": [
        "今天适合麦旋风，快乐直接搅进生活里。"
      ],
      "encourageCopy": "先让心情好一点，其他晚点再说。"
    },
    {
      "name": "可丽饼",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "开心",
          "烦躁"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "甜口仪式",
        "少女感",
        "小确幸"
      ],
      "baseCopy": [
        "今天适合一个可丽饼，给自己一点漂亮的甜。"
      ],
      "encourageCopy": "普通周末也可以有仪式感。"
    },
    {
      "name": "黑巧克力",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "无语",
          "疲惫"
        ],
        "sleep": [
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "清醒",
        "微苦",
        "成年人甜点"
      ],
      "baseCopy": [
        "今天适合一点黑巧，苦一点但很清醒。"
      ],
      "encourageCopy": "你可以辛苦，但别忘了给自己留一点余味。"
    },
    {
      "name": "抹茶拿铁",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "疲惫",
          "焦虑"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "摸鱼"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "抹茶",
        "温柔提神",
        "微苦回甘"
      ],
      "baseCopy": [
        "今天适合抹茶拿铁，慢慢把状态拉回来。"
      ],
      "encourageCopy": "焦虑的时候，也可以用温柔一点的方式清醒。"
    },
    {
      "name": "黑咖啡",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "严重熬夜",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "清醒",
        "低热量",
        "续命"
      ],
      "baseCopy": [
        "今天适合一杯黑咖啡，简单直接地重启。"
      ],
      "encourageCopy": "可以撑一会儿，但别长期透支自己。"
    },
    {
      "name": "双倍浓缩美式",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "崩溃",
          "疲惫"
        ],
        "sleep": [
          "严重熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "加班"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "强制清醒",
        "高浓度续命",
        "打工人燃料"
      ],
      "baseCopy": [
        "今天适合双倍浓缩，给系统强制唤醒一下。"
      ],
      "encourageCopy": "撑过这一阵，也要记得真正休息。"
    },
    {
      "name": "70%黑巧",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "无语",
          "焦虑"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "克制",
        "回甘",
        "低糖安慰"
      ],
      "baseCopy": [
        "今天适合一点70%黑巧，清醒但不委屈。"
      ],
      "encourageCopy": "控制不是惩罚自己，也可以有一点快乐。"
    },
    {
      "name": "水果碗",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "焦虑"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "周末"
        ],
        "diet": [
          "减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "清爽",
        "维生素感",
        "轻恢复"
      ],
      "baseCopy": [
        "今天适合吃点清爽的水果碗。"
      ],
      "encourageCopy": "照顾身体，也是在照顾心情。"
    },
    {
      "name": "希腊酸奶碗",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "疲惫"
        ],
        "sleep": [
          "睡得好",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "高蛋白",
        "轻负担",
        "清爽"
      ],
      "baseCopy": [
        "今天适合希腊酸奶碗，轻一点但不空。"
      ],
      "encourageCopy": "认真生活不是苦撑，是更好地照顾自己。"
    },
    {
      "name": "冷面",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "焦虑",
          "烦躁"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "夏天",
          "下班"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "冰凉",
        "酸甜",
        "清醒"
      ],
      "baseCopy": [
        "今天适合冷面，给情绪降个温。"
      ],
      "encourageCopy": "心里乱的时候，吃点清爽的也很好。"
    },
    {
      "name": "沙拉卷",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "焦虑"
        ],
        "sleep": [
          "睡得好",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "轻食",
        "清爽",
        "便携"
      ],
      "baseCopy": [
        "今天适合沙拉卷，轻松一点解决一餐。"
      ],
      "encourageCopy": "不需要用力过猛，稳稳地照顾自己就好。"
    },
    {
      "name": "越南春卷",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "开心",
          "平静"
        ],
        "sleep": [
          "睡得好"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "清爽",
        "新鲜感",
        "轻盈"
      ],
      "baseCopy": [
        "今天适合越南春卷，换个轻盈的口味。"
      ],
      "encourageCopy": "给生活一点新鲜感，也是一种奖励。"
    },
    {
      "name": "酸奶碗",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "疲惫"
        ],
        "sleep": [
          "睡得好",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "宅家"
        ],
        "diet": [
          "减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "酸甜",
        "轻恢复",
        "温和"
      ],
      "baseCopy": [
        "今天适合酸奶碗，温和地补一点能量。"
      ],
      "encourageCopy": "慢慢调整，也是一种进步。"
    },
    {
      "name": "馄饨",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "emo",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "恢复模式"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "下班",
          "宅家"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "热乎",
        "被照顾",
        "小份安心"
      ],
      "baseCopy": [
        "今天适合一碗馄饨，热热乎乎地落胃。"
      ],
      "encourageCopy": "不需要太复杂，吃点暖的就很好。"
    },
    {
      "name": "牛肉汤",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "低落"
        ],
        "sleep": [
          "低电量",
          "恢复模式"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "下班",
          "工作日"
        ],
        "diet": [
          "热量自由",
          "轻控制"
        ]
      },
      "flavorTags": [
        "热汤",
        "补给",
        "踏实"
      ],
      "baseCopy": [
        "今天适合牛肉汤，先把身体暖起来。"
      ],
      "encourageCopy": "状态慢慢回来就好。"
    },
    {
      "name": "南瓜粥",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "emo"
        ],
        "sleep": [
          "严重熬夜",
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "软糯",
        "温和",
        "胃部友好"
      ],
      "baseCopy": [
        "今天适合南瓜粥，给身体一个缓冲。"
      ],
      "encourageCopy": "慢一点，今天不用逼自己太紧。"
    },
    {
      "name": "菌菇汤",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "疲惫",
          "平静"
        ],
        "sleep": [
          "恢复模式",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "宅家",
          "工作日"
        ],
        "diet": [
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "温热",
        "清淡",
        "恢复"
      ],
      "baseCopy": [
        "今天适合菌菇汤，轻轻地把状态养回来。"
      ],
      "encourageCopy": "照顾自己，不一定要很用力。"
    },
    {
      "name": "玉米排骨汤",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "emo",
          "疲惫",
          "低落"
        ],
        "sleep": [
          "恢复模式"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "宅家",
          "周末"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "家常汤",
        "安全感",
        "被照顾"
      ],
      "baseCopy": [
        "今天适合玉米排骨汤，像被好好照顾了一下。"
      ],
      "encourageCopy": "辛苦的时候，吃点有温度的。"
    },
    {
      "name": "蒸蛋",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "疲惫",
          "emo"
        ],
        "sleep": [
          "一般睡眠",
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "减脂",
          "轻控制"
        ]
      },
      "flavorTags": [
        "软嫩",
        "家常",
        "温柔"
      ],
      "baseCopy": [
        "今天适合蒸蛋，简单但很温柔。"
      ],
      "encourageCopy": "照顾自己可以从一口热乎的开始。"
    },
    {
      "name": "土豆炖牛肉",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "低落",
          "疲惫",
          "开心"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "宅家",
          "周末"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "家常硬菜",
        "饱腹",
        "安心"
      ],
      "baseCopy": [
        "今天适合土豆炖牛肉，踏踏实实吃一顿。"
      ],
      "encourageCopy": "生活再忙，也值得一顿像样的饭。"
    },
    {
      "name": "沙县套餐",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语",
          "摆烂"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "工作日",
          "下班"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "打工人基地",
        "性价比",
        "稳定"
      ],
      "baseCopy": [
        "今天适合沙县套餐，稳稳当当解决一餐。"
      ],
      "encourageCopy": "经济适用的快乐，也是真快乐。"
    },
    {
      "name": "饭团",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "便利店",
        "快速补给",
        "便携"
      ],
      "baseCopy": [
        "今天适合饭团，先把这顿饭安排上。"
      ],
      "encourageCopy": "忙归忙，别空着肚子硬撑。"
    },
    {
      "name": "KFC疯狂星期四",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂",
          "无语"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "周末",
          "摸鱼"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "V我50",
        "快乐补偿",
        "整活"
      ],
      "baseCopy": [
        "今天适合疯狂星期四，快乐需要一点仪式感。"
      ],
      "encourageCopy": "偶尔整点快乐，不算过分。"
    },
    {
      "name": "肠粉",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "平静"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "早餐感",
        "温和",
        "日常"
      ],
      "baseCopy": [
        "今天适合肠粉，简单舒服地开始一餐。"
      ],
      "encourageCopy": "普通日子，也要认真吃饭。"
    },
    {
      "name": "煎饼果子",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "开心"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "早餐之光",
        "碳水启动",
        "烟火气"
      ],
      "baseCopy": [
        "今天适合煎饼果子，给早晨一点启动能量。"
      ],
      "encourageCopy": "先吃好，今天再慢慢来。"
    },
    {
      "name": "兰州拉面",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日",
          "下班"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "热汤面",
        "稳定",
        "性价比"
      ],
      "baseCopy": [
        "今天适合兰州拉面，一碗热汤面就很踏实。"
      ],
      "encourageCopy": "先让身体暖起来，心也会慢慢稳一点。"
    },
    {
      "name": "全家便当",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "便利店晚餐",
        "稳定",
        "打工续航"
      ],
      "baseCopy": [
        "今天适合全家便当，现实一点但不亏待自己。"
      ],
      "encourageCopy": "再忙也要给自己留一顿饭的时间。"
    },
    {
      "name": "包子",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语",
          "平静"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "早餐",
        "便宜",
        "快速补给"
      ],
      "baseCopy": [
        "今天适合来两个包子，简单把这一顿垫住。",
        "包子不复杂，但很适合忙的时候快速补给。",
        "早上或加班时，包子是稳定省钱的选择。"
      ],
      "encourageCopy": "先别空腹硬撑，吃点热乎的。"
    },
    {
      "name": "烤冷面",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "摆烂",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "下班",
          "摸鱼",
          "深夜"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "街头小吃",
        "酸甜",
        "便宜快乐"
      ],
      "baseCopy": [
        "今天适合一份烤冷面。",
        "酸甜酱香很直接，适合快速获得一点快乐。",
        "烤冷面适合不想吃正餐但想垫一口的时候。"
      ],
      "encourageCopy": "小吃也能把这一刻接住。"
    },
    {
      "name": "炸串",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂",
          "烦躁"
        ],
        "sleep": [
          "小熬夜",
          "一般睡眠"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "下班",
          "深夜",
          "摸鱼"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "街头快乐",
        "酥脆",
        "放纵"
      ],
      "baseCopy": [
        "今天适合来点炸串。",
        "酥脆和酱料一起上，快乐来得很直接。",
        "炸串适合想短暂放过自己的时候。"
      ],
      "encourageCopy": "偶尔吃点痛快的，不必过度解释。"
    },
    {
      "name": "肉夹馍",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班",
          "摸鱼"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "碳水肉香",
        "顶饿",
        "快速"
      ],
      "baseCopy": [
        "今天适合来个肉夹馍。",
        "肉香和饼一起顶上来，省时又顶饿。",
        "肉夹馍适合忙到没空好好点菜的时候。"
      ],
      "encourageCopy": "先把这一口吃扎实。"
    },
    {
      "name": "凉皮",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "焦虑",
          "烦躁",
          "平静"
        ],
        "sleep": [
          "一般睡眠",
          "满电"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "夏天",
          "下班",
          "工作日"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "清爽",
        "酸辣",
        "夏天"
      ],
      "baseCopy": [
        "今天适合一份凉皮。",
        "酸爽一点，适合给状态降温。",
        "天气热或者心里躁的时候，凉皮很合适。"
      ],
      "encourageCopy": "吃点清爽的，先把节奏慢下来。"
    },
    {
      "name": "西瓜",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "开心",
          "焦虑"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "夏天",
          "宅家",
          "周末"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "夏天",
        "清甜",
        "降温"
      ],
      "baseCopy": [
        "今天适合吃点西瓜。",
        "西瓜清爽直接，适合给夏天降温。",
        "不想吃太重的时候，西瓜能先救一下口腔和心情。"
      ],
      "encourageCopy": "轻轻松松补一点甜，也很好。"
    },
    {
      "name": "车厘子",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "开心",
          "emo",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "满电"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "宅家",
          "社交"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "水果奖励",
        "精致",
        "小奢侈"
      ],
      "baseCopy": [
        "今天适合吃点车厘子。",
        "车厘子适合给普通日子加一点小奢侈。",
        "想奖励自己但不想太重，车厘子可以。"
      ],
      "encourageCopy": "你可以拥有一点不必解释的好东西。"
    },
    {
      "name": "榴莲",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "满电"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "宅家",
          "周末"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "强烈快乐",
        "高满足",
        "水果之王"
      ],
      "baseCopy": [
        "今天适合吃榴莲。",
        "榴莲的满足感很强，适合认真奖励自己。",
        "想吃点有存在感的甜，榴莲可以直接到位。"
      ],
      "encourageCopy": "喜欢就认真喜欢，今天可以不委屈自己。"
    },
    {
      "name": "臭豆腐",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "摆烂",
          "无语",
          "开心"
        ],
        "sleep": [
          "一般睡眠",
          "满电"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "周末",
          "下班",
          "摸鱼"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "夜市",
        "重口",
        "外酥里嫩"
      ],
      "baseCopy": [
        "今天适合来点臭豆腐。",
        "重口味小吃适合把无聊打断。",
        "臭豆腐外酥里嫩，适合下班后的街头快乐。"
      ],
      "encourageCopy": "偶尔吃点有存在感的，也不错。"
    },
    {
      "name": "螺蛳粉",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "摆烂",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "宅家",
          "下班",
          "深夜"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "酸辣",
        "重存在感",
        "宅家友好"
      ],
      "baseCopy": [
        "今天适合一碗螺蛳粉。",
        "酸辣和鲜香都很强，适合需要一点存在感的时候。",
        "螺蛳粉适合宅家放开吃。"
      ],
      "encourageCopy": "让味觉先热闹起来。"
    },
    {
      "name": "火鸡面",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "生气",
          "烦躁",
          "摆烂"
        ],
        "sleep": [
          "小熬夜",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "深夜",
          "宅家"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "重辣",
        "挑战",
        "情绪释放",
        "辣酱拌面"
      ],
      "baseCopy": [
        "今天适合火鸡面，把味觉拉满。",
        "辣到出汗的时候，情绪也会有个出口。",
        "火鸡面适合想和生活正面对线的时候。"
      ],
      "encourageCopy": "吃完这口，很多事可以晚点再想。"
    },
    {
      "name": "小龙虾",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "开心",
          "生气",
          "摆烂"
        ],
        "sleep": [
          "小熬夜",
          "一般睡眠"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "深夜",
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "夜宵局",
        "社交",
        "重口快乐"
      ],
      "baseCopy": [
        "今天适合小龙虾。",
        "剥虾这件事很适合把注意力从烦心事上挪开。",
        "小龙虾适合周末或夜宵局认真快乐一下。"
      ],
      "encourageCopy": "今天可以把快乐吃得具体一点。"
    },
    {
      "name": "炒拉条",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "摆烂",
          "无语"
        ],
        "sleep": [
          "低电量",
          "一般睡眠"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "工作日",
          "下班",
          "加班"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "西北碳水",
        "管饱",
        "酱香"
      ],
      "baseCopy": [
        "今天适合一份炒拉条。",
        "酱香和碳水一起上，适合把能量补回来。",
        "炒拉条适合饿得比较实在的时候。"
      ],
      "encourageCopy": "先吃饱，很多问题会变得没那么尖锐。"
    },
    {
      "name": "蛋炒饭",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语",
          "摆烂"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "宅家",
          "加班",
          "工作日"
        ],
        "diet": [
          "明天开始",
          "热量自由"
        ]
      },
      "flavorTags": [
        "管饱",
        "省钱",
        "基础快乐"
      ],
      "baseCopy": [
        "今天适合一份简单管饱的蛋炒饭。",
        "蛋炒饭不复杂，但能把这一顿稳稳解决。",
        "不知道吃什么时，蛋炒饭是很基础但可靠的答案。"
      ],
      "encourageCopy": "先别追求完美，能吃饱就是有效推进。"
    },
    {
      "name": "蜜雪冰城甜蜜蜜",
      "kind": "drink",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "开心",
          "烦躁",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "工作日",
          "下班"
        ],
        "diet": [
          "明天开始"
        ]
      },
      "flavorTags": [
        "低成本多巴胺",
        "甜口",
        "快乐水"
      ],
      "baseCopy": [
        "今天适合蜜雪冰城甜蜜蜜。",
        "低成本甜口快乐，适合给今天补一点糖。",
        "想喝点甜但不想花太多，可以选它。"
      ],
      "encourageCopy": "一点小甜头，也能让今天好过一些。"
    },
    {
      "name": "瑞幸咖啡",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "疲惫",
          "无语",
          "焦虑"
        ],
        "sleep": [
          "低电量",
          "严重熬夜",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班",
          "摸鱼"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "打工续命",
        "清醒",
        "咖啡因"
      ],
      "baseCopy": [
        "今天适合来杯瑞幸咖啡。",
        "需要清醒一点的时候，咖啡是很现实的选择。",
        "瑞幸适合工作日快速补一口精神。"
      ],
      "encourageCopy": "咖啡能续一阵，但别忘了真正休息。"
    },
    {
      "name": "星巴克咖啡",
      "kind": "drink",
      "taste": "苦味",
      "matchTags": {
        "emotion": [
          "疲惫",
          "焦虑",
          "平静"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "短暂富裕",
          "正常消费"
        ],
        "scene": [
          "工作日",
          "摸鱼",
          "社交"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "咖啡因",
        "空间感",
        "慢一点"
      ],
      "baseCopy": [
        "今天适合星巴克咖啡。",
        "想慢一点处理状态，可以给自己一杯咖啡的时间。",
        "星巴克适合把工作日切出一点喘息空间。"
      ],
      "encourageCopy": "你可以慢一点，不必一直高速运转。"
    },
    {
      "name": "送自己一束鲜花",
      "kind": "activity",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "低落",
          "emo",
          "焦虑",
          "平静"
        ],
        "sleep": [
          "一般睡眠",
          "恢复模式"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "下班",
          "宅家"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "非食物奖励",
        "情绪照顾",
        "仪式感"
      ],
      "baseCopy": [
        "今天不一定非要吃点什么，也可以送自己一束鲜花。",
        "如果胃口一般，先把心情照顾一下。",
        "鲜花不是饭，但能提醒你今天也值得被认真对待。"
      ],
      "encourageCopy": "照顾自己不只有吃饭一种方式。"
    },
    {
      "name": "大盘鸡拌面",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "低落",
          "生气",
          "摆烂"
        ],
        "sleep": [
          "低电量",
          "小熬夜",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "下班",
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "西北硬菜",
        "高能量",
        "拌面快乐"
      ],
      "baseCopy": [
        "今天适合大盘鸡拌面。",
        "鸡肉、土豆和面一起上，满足感很扎实。",
        "大盘鸡拌面适合饿得认真、想吃重一点的时候。"
      ],
      "encourageCopy": "好好吃一顿，状态才有机会回来。"
    },
    {
      "name": "黑森林蛋糕",
      "taste": "甜口",
      "matchTags": {
        "emotion": [
          "开心",
          "无语"
        ],
        "sleep": [
          "睡得好",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "巧克力碎",
        "樱桃夹心",
        "庆祝一下"
      ],
      "baseCopy": [
        "挖一勺黑森林，奶油和樱桃要一起吃。",
        "先尝可可的微苦，再碰上樱桃的酸甜。",
        "把巧克力碎最多的那一角留给自己。"
      ],
      "encourageCopy": "不等生日，也可以为今天庆祝一下。"
    },
    {
      "name": "油泼面",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "生气",
          "低落"
        ],
        "sleep": [
          "低电量",
          "一般睡眠"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "下班",
          "宅家"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "宽面",
        "蒜香",
        "热油滋啦"
      ],
      "baseCopy": [
        "热油一泼，蒜末和辣子同时冒香。",
        "宽面翻个身，把碗底的醋和辣油都裹上。",
        "挑起一根油泼面，筋道得很。"
      ],
      "encourageCopy": "今天的事先放一放，面得趁热拌。"
    },
    {
      "name": "霸王茶姬",
      "kind": "drink",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "开心"
        ],
        "sleep": [
          "一般睡眠",
          "满电"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "摸鱼",
          "夏天"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "原叶茶香",
        "奶香",
        "午后小憩"
      ],
      "baseCopy": [
        "今天来杯霸王茶姬，慢慢喝出茶香。",
        "第一口是奶香，咽下去还有茶的回甘。",
        "选杯喜欢的鲜奶茶，听冰块在杯里轻轻响。"
      ],
      "encourageCopy": "给自己留十分钟，消息待会儿再回。"
    },
    {
      "name": "干煸鸡",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "生气",
          "摆烂"
        ],
        "sleep": [
          "满电",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "干香",
        "焦边",
        "花椒麻香"
      ],
      "baseCopy": [
        "干煸鸡的边角最香，先挑一块焦脆的。",
        "在干辣椒里翻一翻，找出裹满花椒香的鸡块。",
        "鸡块煸得干香，越嚼越有滋味。"
      ],
      "encourageCopy": "挑自己喜欢的那一块，今天你做主。"
    },
    {
      "name": "香辣肉丝",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "宅家",
          "下班"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "辣椒丝",
        "嫩肉丝",
        "下饭菜"
      ],
      "baseCopy": [
        "肉丝和辣椒丝一起夹，香辣刚好。",
        "一筷子香辣肉丝，配一大口热米饭。",
        "肉丝嫩，辣椒香，盘底的汁也别浪费。"
      ],
      "encourageCopy": "再忙也给自己留一顿踏实的饭。"
    },
    {
      "name": "芹菜炒肉",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "低落",
          "平静"
        ],
        "sleep": [
          "睡得好"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "工作日"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "芹香",
        "爽脆",
        "家常小炒"
      ],
      "baseCopy": [
        "芹菜脆，肉片嫩，咬一口就知道火候刚好。",
        "瘦肉片滑嫩，衬得芹菜格外清香。",
        "夹几根翠绿的芹菜，和肉片一起配饭。"
      ],
      "encourageCopy": "平常的一餐，也值得坐下来慢慢吃。"
    },
    {
      "name": "鱼香肉丝盖饭",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "低落",
          "摆烂"
        ],
        "sleep": [
          "小熬夜",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "加班",
          "工作日"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "酸甜微辣",
        "木耳脆",
        "浇汁拌饭"
      ],
      "baseCopy": [
        "鱼香汁浇进米饭，第一勺就酸甜开胃。",
        "脆木耳和嫩肉丝，一勺刚好都装得下。",
        "先拌半碗饭，剩下的留着收鱼香汁。"
      ],
      "encourageCopy": "先把饭吃香，剩下的事一件件来。"
    },
    {
      "name": "鸡蛋炒辣椒",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "emo",
          "无语"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家",
          "下班"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "蛋香",
        "青椒",
        "快手菜"
      ],
      "baseCopy": [
        "鸡蛋炒出金黄的边，正好裹住青椒香。",
        "辣椒脆生生的，和蓬松的鸡蛋很搭。",
        "两颗蛋配一把青椒，热饭有着落了。"
      ],
      "encourageCopy": "今天简单点，也能把自己照顾好。"
    },
    {
      "name": "小炒肉",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "开心",
          "生气"
        ],
        "sleep": [
          "睡得好",
          "满电"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "下班",
          "社交"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "锅气",
        "鲜辣",
        "米饭搭档"
      ],
      "baseCopy": [
        "小炒肉一出锅，辣椒比肉还抢手。",
        "肉片煸出焦边，青椒吸足了肉香。",
        "夹一片小炒肉，带一瓣炒软的蒜。"
      ],
      "encourageCopy": "把工作留在门外，今晚只管好好吃饭。"
    },
    {
      "name": "酱牛肉",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫"
        ],
        "sleep": [
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "加班"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "酱香",
        "牛腱",
        "切片冷盘"
      ],
      "baseCopy": [
        "切几片酱牛肉，筋花一圈圈看得见。",
        "牛腱带点嚼劲，薄薄一片也够香。",
        "酱牛肉蘸一点蒜醋，旁边配几片黄瓜。"
      ],
      "encourageCopy": "再赶时间，也可以给自己加一道喜欢的菜。"
    },
    {
      "name": "黄油鳕鱼",
      "taste": "清淡",
      "matchTags": {
        "emotion": [
          "平静",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "恢复模式"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "下班"
        ],
        "diet": [
          "轻控制"
        ]
      },
      "flavorTags": [
        "黄油香",
        "细嫩",
        "柠檬点睛"
      ],
      "baseCopy": [
        "轻轻一拨，黄油鳕鱼就散成雪白的鱼瓣。",
        "鳕鱼煎得微黄，挤几滴柠檬汁正好。",
        "先吃焦香的边，再尝中间细嫩的鱼肉。"
      ],
      "encourageCopy": "偶尔把平常的一晚过得讲究些。"
    },
    {
      "name": "冷吃兔",
      "taste": "重口",
      "matchTags": {
        "emotion": [
          "摆烂",
          "生气"
        ],
        "sleep": [
          "小熬夜",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "夏天",
          "深夜"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "麻辣",
        "越嚼越香",
        "自贡风味"
      ],
      "baseCopy": [
        "挑一粒冷吃兔，先是辣香，后是回味。",
        "兔丁放凉了，花椒和辣椒的香气更足。",
        "一小碟冷吃兔，配上刚打开的那集剧。"
      ],
      "encourageCopy": "忙完这一阵，今晚的时间归你。"
    },
    {
      "name": "麻婆豆腐",
      "taste": "辣味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "低落"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家",
          "工作日"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "麻辣鲜香",
        "嫩豆腐",
        "拌饭"
      ],
      "baseCopy": [
        "舀一勺麻婆豆腐，让红油慢慢渗进米饭。",
        "花椒面刚撒上，麻香就从热豆腐里冒出来。",
        "嫩豆腐用勺子一舀，连着肉末一起拌饭。"
      ],
      "encourageCopy": "先吹一吹再入口，今天不用事事都赶。"
    },
    {
      "name": "鸡爪煲",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂"
        ],
        "sleep": [
          "小熬夜"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "社交",
          "深夜"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "软糯脱骨",
        "浓酱",
        "围锅吃"
      ],
      "baseCopy": [
        "鸡爪炖到轻轻一抿就脱骨。",
        "鸡爪煲里吸满酱汁的土豆也值得抢。",
        "锅里咕嘟咕嘟，软糯的鸡爪可以开吃了。"
      ],
      "encourageCopy": "和朋友坐下来，边吃边聊聊最近的事。"
    },
    {
      "name": "凉拌皮蛋",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "无语"
        ],
        "sleep": [
          "满电",
          "一般睡眠"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "夏天",
          "宅家"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "姜醋",
        "溏心",
        "开胃凉菜"
      ],
      "baseCopy": [
        "姜末香醋一淋，皮蛋的醇香就出来了。",
        "夹一瓣皮蛋，蘸点盘底的蒜醋汁。",
        "皮蛋切成小月牙，撒把葱花就能上桌。"
      ],
      "encourageCopy": "没胃口的时候，从一口喜欢的小菜开始。"
    },
    {
      "name": "番茄炒蛋",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "低落",
          "崩溃"
        ],
        "sleep": [
          "恢复模式",
          "一般睡眠"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家",
          "下班"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "酸甜",
        "蓬松鸡蛋",
        "家里的味道"
      ],
      "baseCopy": [
        "番茄炒出沙，刚好让鸡蛋吸饱汤汁。",
        "把番茄炒蛋盖在饭上，红黄相间真好看。",
        "先舀一勺番茄汁，拌出小时候的味道。"
      ],
      "encourageCopy": "累了就吃点熟悉的，歇一歇再出发。"
    },
    {
      "name": "酸辣土豆丝",
      "taste": "酸味",
      "matchTags": {
        "emotion": [
          "烦躁",
          "无语"
        ],
        "sleep": [
          "满电",
          "一般睡眠"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "下班",
          "夏天"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "醋香",
        "爽脆",
        "快手小炒"
      ],
      "baseCopy": [
        "土豆丝根根分明，咬起来咔嚓脆。",
        "锅边一圈醋，酸香和辣香一起上桌。",
        "夹一筷子酸辣土豆丝，卷进薄饼也好吃。"
      ],
      "encourageCopy": "花得不多，也能吃到惦记的那一口。"
    },
    {
      "name": "宫保鸡丁",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂"
        ],
        "sleep": [
          "满电",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "工作日",
          "加班"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "糊辣荔枝味",
        "花生",
        "下饭"
      ],
      "baseCopy": [
        "宫保鸡丁里那几颗脆花生，记得趁早吃。",
        "鸡丁裹着亮亮的酱汁，酸甜里透着辣。",
        "一勺鸡丁一勺饭，再加两颗花生刚好。"
      ],
      "encourageCopy": "午饭这会儿，让自己开心一下。"
    },
    {
      "name": "红烧排骨",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "开心",
          "emo"
        ],
        "sleep": [
          "睡得好",
          "一般睡眠"
        ],
        "wallet": [
          "正常消费",
          "短暂富裕"
        ],
        "scene": [
          "周末",
          "社交"
        ],
        "diet": [
          "热量自由"
        ]
      },
      "flavorTags": [
        "浓油赤酱",
        "软烂",
        "家宴"
      ],
      "baseCopy": [
        "红烧排骨收了汁，每块都亮晶晶的。",
        "轻轻一咬，酱香的排骨就离了骨。",
        "留两勺红烧汁，给最后半碗白饭。"
      ],
      "encourageCopy": "今天有件小事值得庆祝，就加道硬菜吧。"
    },
    {
      "name": "清蒸鲈鱼",
      "taste": "清淡",
      "matchTags": {
        "emotion": [
          "平静"
        ],
        "sleep": [
          "睡得好"
        ],
        "wallet": [
          "短暂富裕"
        ],
        "scene": [
          "周末"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "葱姜",
        "鲜嫩",
        "清蒸"
      ],
      "baseCopy": [
        "葱丝一烫出香，清蒸鲈鱼就能上桌了。",
        "挑一块白嫩的鱼肉，蘸一点蒸鱼豉油。",
        "先尝鱼肉的鲜，再配一小口热饭。"
      ],
      "encourageCopy": "把节奏放慢一点，尝尝这一口鲜。"
    },
    {
      "name": "西兰花炒虾仁",
      "taste": "清爽",
      "matchTags": {
        "emotion": [
          "平静",
          "疲惫"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "正常消费"
        ],
        "scene": [
          "下班",
          "工作日"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "虾仁弹牙",
        "鲜绿",
        "清爽小炒"
      ],
      "baseCopy": [
        "一口脆嫩西兰花，一口弹牙的虾仁。",
        "虾仁炒得刚刚卷起，配上翠绿的西兰花。",
        "西兰花沾了点蒜香，正衬虾仁的清甜。"
      ],
      "encourageCopy": "选一盘自己爱吃的，慢慢照顾好自己。"
    },
    {
      "name": "水饺",
      "taste": "家常",
      "matchTags": {
        "emotion": [
          "emo",
          "疲惫"
        ],
        "sleep": [
          "低电量",
          "严重熬夜"
        ],
        "wallet": [
          "省钱",
          "正常消费"
        ],
        "scene": [
          "深夜",
          "宅家"
        ],
        "diet": [
          "轻控制",
          "明天开始"
        ]
      },
      "flavorTags": [
        "热气腾腾",
        "蘸醋",
        "家常馅"
      ],
      "baseCopy": [
        "热饺子刚出锅，给自己倒一小碟醋。",
        "咬开薄薄的饺子皮，里面是最喜欢的馅。",
        "一盘热饺子，蘸醋还是蘸辣油都随你。"
      ],
      "encourageCopy": "不必等过节，今天也可以吃点家里的味道。"
    },
    {
      "name": "葱油拌面",
      "taste": "咸口",
      "matchTags": {
        "emotion": [
          "疲惫",
          "摆烂"
        ],
        "sleep": [
          "一般睡眠",
          "低电量"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "摸鱼",
          "下班"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "葱香",
        "酱油色",
        "快手面"
      ],
      "baseCopy": [
        "葱段熬到焦脆，拌进面里特别香。",
        "筷子一挑，让每根细面都沾上葱油。",
        "碗底的酱油翻上来，这碗面就拌好了。"
      ],
      "encourageCopy": "今天少想一道选择题，吃完再忙。"
    },
    {
      "name": "皮蛋瘦肉粥",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "崩溃",
          "疲惫"
        ],
        "sleep": [
          "严重熬夜",
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "深夜",
          "工作日"
        ],
        "diet": [
          "轻控制",
          "减脂"
        ]
      },
      "flavorTags": [
        "绵滑",
        "米香",
        "热粥"
      ],
      "baseCopy": [
        "米粒熬开花，一勺里有皮蛋也有瘦肉。",
        "撒点葱花，给绵滑的粥添一口清香。",
        "皮蛋丁和细肉丝，藏在热腾腾的米粥里。"
      ],
      "encourageCopy": "昨晚没休息好，今天对自己宽松一点。"
    },
    {
      "name": "紫菜蛋花汤",
      "taste": "温热",
      "matchTags": {
        "emotion": [
          "emo",
          "平静"
        ],
        "sleep": [
          "恢复模式"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "宅家"
        ],
        "diet": [
          "轻控制",
          "减脂",
          "认真减脂"
        ]
      },
      "flavorTags": [
        "蛋花",
        "鲜汤",
        "清淡"
      ],
      "baseCopy": [
        "热汤里飘着细细的蛋花，紫菜也舒展开了。",
        "给饭桌添碗紫菜蛋花汤，点两滴香油。",
        "一勺紫菜一勺蛋花，配着正餐刚刚好。"
      ],
      "encourageCopy": "留碗热汤给自己，慢慢喝，不赶时间。"
    },
    {
      "name": "豆浆油条",
      "taste": "高快乐",
      "matchTags": {
        "emotion": [
          "开心",
          "摆烂"
        ],
        "sleep": [
          "一般睡眠",
          "小熬夜"
        ],
        "wallet": [
          "省钱"
        ],
        "scene": [
          "工作日",
          "周末"
        ],
        "diet": [
          "热量自由",
          "明天开始"
        ]
      },
      "flavorTags": [
        "早点摊",
        "酥脆",
        "豆香"
      ],
      "baseCopy": [
        "油条在热豆浆里蘸一下，外软里脆。",
        "先咬一口刚出锅的油条，再喝一口豆浆。",
        "趁油条还酥，听听第一口的咔嚓声。"
      ],
      "encourageCopy": "今天的第一件好事，可以是一顿早饭。"
    }
  ]
}
