# Second Chair · one room, less waiting

Open index.html in a modern browser. No installation, key or network required. Keep solve.js alongside the HTML. The page does not persist data. Use **Save call sheet** before closing. Fictional names only in the example and screenshots.

1. The seed has five performers and seven scenes across eight 20-minute slots. Green checks mean available; amber dots mean required. Edit cast and scene labels in place.
2. Try a cancellation. June is unavailable. Four scenes fit; the others need June. The list suggests a time to ask about, never an automatic override.
3. Reset and remove June's 18:00 availability. Compare call times. Print or download the plain-text sheet.
4. Optional contributor checks: Node 20+ → node test.cjs. A separate browser smoke check in the parent directory confirms the 7 → 4 → 7 flow and exported text. The default example yields 7 scenes, 40 minutes for the longest individual wait, 140 total person-minutes waiting. This is a synthetic fixture, not a study of real performers.

## How it works

Generate the intersection of each scene's cast availability, then consider the most constrained scenes first. Explore legal placements plus an unscheduled branch, pruning only if even placing all remaining scenes cannot match current coverage. Compare number scheduled, longest total gaps for any individual, all gaps added together, then last occupied slot. Within the stated bounds the integer weights preserve this priority order. No actor is double-booked because the room hosts only one scene per slot. A missed scene's suggestion is provisional and may conflict with another suggestion. Recompute after every change.

Limits: one evening, one room, fixed seven equal-duration scenes and five performers. No travel, mandatory breaks, availability outside the call, competing venues or scene precedence. A cast member is not forced to stay in the room during gaps.

## 投稿核对

- [赛事与交付要求](https://creators-ai-winter-challenge.devpost.com/) · [规则](https://creators-ai-winter-challenge.devpost.com/rules) · [官方日程](https://creators-ai-winter-challenge.devpost.com/details/dates)。页面为美国东部 2026-11-19 02:30 至 12-17 17:00 EST；北京时间 2026-11-19 15:30 至 **12-18 06:00**。
- 线上开放题，采用报名页更严格的成年在读学生要求，可个人；全球标准例外及非公司、真实信息要求。中国大陆未见单列限制；Devpost 普通报名免费。奖项标为非现金。
- 规则第 4 节允许 AI 辅助并要求理解说明；重大 AI 和既有内容须披露，不能拿外部成品冒充个人劳动。建议本人增加一个有约束的场景，如“换装后至少留一格”并补真实测试，不妨先请伙伴试用、修订名词。不得编造使用反馈。组委会保留展示许可。
- 已有离线作品、源码、preview.png、35 秒无声带字幕 walkthrough.mp4 和英文短稿。剩余：本人复测和实质修改，填写原创贡献与成员信息，给评审可访问的演示和项目文件或仓库；若界面限长再裁剪。不要把原型介绍当作已报名。
