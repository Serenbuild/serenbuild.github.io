// 六个应用的全部文案与资料，按首页展示顺序排列。
// card 是首页卡片，只写意象，不点明产品；what 和 story 用在详情页，说清它是什么、怎么用。

const github = (name) => `https://github.com/Serenbuild/${name}`;

export const apps = [
  {
    slug: 'transtoany',
    name: 'TransToAny',
    repo: github('TransToAny'),
    accent: '#ac2847',
    requires: 'macOS 15+ · Apple Silicon',
    preview: true,
    what: {
      zh: '用一根 USB 数据线，在 Mac 和安卓手机之间互传文件。',
      en: 'Moves files between your Mac and an Android phone over a USB cable.',
    },
    guide: { zh: '传第一份文件', en: 'Your first file' },
    caption: { zh: '模拟设备示意', en: 'UI illustration' },
    card: {
      zh: {
        title: ['两端之间，', '只隔一眼。'],
        text: '一边看列表，一边认画面。<br>两栏各选视图，来处和去处，都在眼前。',
      },
      en: {
        title: ['From there to here,', 'at a glance.'],
        text: 'Names on one side, pictures on the other. Each pane keeps its own view, so where things come from and where they’re going both stay in sight.',
      },
    },
    story: {
      zh: {
        title: ['把晚霞存好，', '给日出腾个地方。'],
        intro:
          '手机快满了。翻遍相册，哪段都舍不得删。趁睡前，把一路上拍的视频拷到 Mac 上，明早就能放心拍了。',
        heading: '一根线，连起两块屏幕',
        steps: [
          [
            '连上安卓手机',
            '用数据线把手机连到 Mac。解锁手机，在 USB 通知里选「文件传输」，按提示允许访问。手机上不用另装应用。',
          ],
          [
            '左边选文件夹，右边挑视频',
            '切到极客版，在左边打开 Mac 上的「旅行」文件夹。再从右边的 DCIM 里选中那段晚霞，点一下向左的箭头，视频就拷过去了。',
          ],
          [
            '删之前，先看一遍',
            '在 Mac 上播放视频，拖到结尾，看看画面，听听声音。从手机上删除的文件不会进废纸篓，确认备份没问题再删。',
          ],
        ],
      },
      en: {
        title: ['Keep the sunset.', 'Save room for dawn.'],
        intro:
          'Your phone is nearly full, and there isn’t a clip you’d part with. Before bed, copy the day’s videos to your Mac. In the morning, just film.',
        heading: 'One cable, two screens',
        steps: [
          [
            'Connect your Android phone',
            'Plug the phone into your Mac and unlock it. In the USB notification, choose File transfer and allow access. There’s nothing to install on the phone.',
          ],
          [
            'Folder on the left, video on the right',
            'In Geek mode, open the Trip folder on your Mac on the left. Find the sunset under DCIM on the right and click the arrow pointing left. The video copies across.',
          ],
          [
            'Watch it before you delete it',
            'Play the copy on your Mac. Skip to the end, check the picture, listen to the sound. Files deleted from the phone don’t go to the Trash, so be sure of the backup first.',
          ],
        ],
      },
    },
  },
  {
    slug: 'pasteanything',
    name: 'PasteAnything',
    repo: github('PasteAnything'),
    accent: '#6546a6',
    requires: 'macOS 14+ · Apple Silicon',
    preview: true,
    what: {
      zh: '菜单栏里的剪贴板历史。复制过的文字都能搜到，再取回来。',
      en: 'Clipboard history in your menu bar. Search the text you’ve copied and get it back.',
    },
    guide: { zh: '找回上一句', en: 'Find that line' },
    caption: { zh: '默认快捷键', en: 'Default shortcut' },
    card: {
      zh: {
        title: ['只言片语，', '找回整句。'],
        text: '把速度留给查找，把最后一键留给你。<br>默认只取回，不自动粘贴。',
      },
      en: {
        title: ['A word or two', 'brings it all back.'],
        text: 'The finding is quick. The last keystroke is yours. By default, it hands the line back and leaves the pasting to you.',
      },
    },
    story: {
      zh: {
        title: ['复制了时间，', '地址也还在。'],
        intro: '朋友问餐厅在哪儿。明明复制过地址，往聊天框里一粘，出来的却是「七点半」。',
        heading: '用两个字，找回整行地址',
        steps: [
          [
            '翻翻刚才复制了什么',
            '按 ⌃⌥V，地址就在「七点半」下面。只要 PasteAnything 开着，复制过的文字就会记在这台 Mac 上。',
          ],
          [
            '要是隔了好几十条呢？',
            '还记得路名，就搜「梧桐」。用方向键选中「梧桐路 36 号，南门」，按回车，整行地址就回到了剪贴板。',
          ],
          ['回到聊天框，再粘贴', '默认只取回，不自动粘贴。切回和朋友的对话，按 ⌘V。这回，时间和地点都有了。'],
        ],
      },
      en: {
        title: ['Copied the time.', 'Kept the address.'],
        intro:
          'A friend asks where dinner is. You know you copied the address, but what lands in the chat is “7:30 pm”.',
        heading: 'One word finds the whole address',
        steps: [
          [
            'Look back at what you copied',
            'Press ⌃⌥V and there’s the address, right below “7:30 pm”. While PasteAnything is running, the text you copy is kept on this Mac.',
          ],
          [
            'What if it was dozens of copies ago?',
            'If you remember the street, search for “Willow”. Select “36 Willow Lane, south gate” with the arrow keys and press Return. The full address is back on your clipboard.',
          ],
          [
            'Go back to the chat, then paste',
            'By default, it only fetches the text and won’t paste for you. Switch back to your friend and press ⌘V. Now they have the time and the place.',
          ],
        ],
      },
    },
  },
  {
    slug: 'captureanything',
    name: 'CaptureAnything',
    repo: github('CaptureAnything'),
    accent: '#d1244f',
    requires: 'macOS 14+ · Apple Silicon / Intel',
    preview: true,
    untestedOnIntel: true,
    what: {
      zh: 'Mac 截图工具，也能取字、截长图和录屏。',
      en: 'A screenshot tool for the Mac that also copies text, captures long pages and records your screen.',
    },
    guide: { zh: '框选之后', en: 'Once it’s framed' },
    card: {
      zh: {
        title: ['截下整张图，', '也能只取一句。'],
        text: '按回车，复制选区。<br>只想要图里的字？划过那一行，松手就复制。',
      },
      en: {
        title: ['Take the whole picture.', 'Or just one line.'],
        text: 'Press Return to copy what you framed. Only want the words? Drag across the line and let go.',
      },
    },
    story: {
      zh: {
        title: ['先框住，', '再决定。'],
        intro:
          '按 Option + Command + A，点一下选中窗口，或拖出一块区域。取一行字、截下整页，还是录一段操作，都从这里开始。',
        heading: '截完以后，去哪儿找？',
        steps: [
          [
            '记得在哪个应用里截的？',
            '按 Option + Command + E 打开截图库。输入应用名、日期或文件名，也可以只看截图、长图或录屏。',
          ],
          [
            '把一段操作发成动图',
            '在「录屏」里找到那段演示，右键选「导出 GIF」。支持时长不超过 60 秒的录像。',
          ],
          [
            '换个地方，接着存',
            '默认按月保存在「图片」下的 CaptureAnything 文件夹。到「设置」里更改「存放位置」，旧文件留在原处。',
          ],
        ],
      },
      en: {
        title: ['Frame it first.', 'Then decide.'],
        intro:
          'Press Option + Command + A, then click a window or drag out an area. Copy a line, capture the whole page or record what you’re doing. It all starts here.',
        heading: 'So where did that capture go?',
        steps: [
          [
            'Remember which app it came from?',
            'Press Option + Command + E to open the library. Type an app, a date or a file name, or show only screenshots, scrolling captures or recordings.',
          ],
          [
            'Send a recording as a GIF',
            'Find the clip under Recordings, right-click it and choose Export GIF. It works for recordings of up to 60 seconds.',
          ],
          [
            'New place, same habit',
            'Captures are filed by month in the CaptureAnything folder in Pictures. To move on, change “Save to” in Settings. Older files stay where they are.',
          ],
        ],
      },
    },
  },
  {
    slug: 'todoanything',
    name: 'ToDoAnything',
    repo: github('ToDoAnything'),
    accent: '#26634e',
    requires: 'macOS 13+ · Apple Silicon',
    preview: true,
    what: {
      zh: 'Mac 待办清单。任务存在本机，也能通过 iCloud 云盘在几台 Mac 间同步。',
      en: 'A to-do list for the Mac. Tasks live on your machine, or sync between Macs through iCloud Drive.',
    },
    guide: { zh: '一口气记完', en: 'All in one go' },
    caption: { zh: '示例任务 · 界面示意', en: 'Sample tasks · UI preview' },
    card: {
      zh: {
        title: ['清单再长，', '落笔还在老地方。'],
        text: '<span class="verse">输入框固定在底部。</span><span class="verse"><span>回车记下这一件，</span><span>光标等着下一件。</span></span><span class="verse"><span>清单往上走，</span><span>思路往前走。</span></span>',
      },
      en: {
        title: ['The list grows.', 'The cursor stays.'],
        text: 'You always type in the same spot.<br>Return keeps this one. The cursor waits for the next.<br>The list moves up. Your mind moves on.',
      },
    },
    story: {
      zh: {
        title: ['三件事，', '三次回车。'],
        intro: '「周三前把纪要发了，预算再改一版。对了，周五的会议室也订一下。」',
        heading: '散会前，记下这三件事',
        steps: [
          ['清单选一次就够了', '在底部输入框右侧选「工作」。接着记下的几件事，都会放进这张清单。'],
          [
            '按下回车，接着记',
            '输入「发会议纪要」，按回车。光标还在原处，接着记「改预算」和「订会议室」。一件一行。',
          ],
          ['给最急的那件事加星', '纪要得赶在周三前发，点亮它旁边的星星。散会后打开「重要」，一眼就能找到。'],
        ],
      },
      en: {
        title: ['Three things.', 'Three Returns.'],
        intro:
          '“Get the minutes out before Wednesday, and take another pass at the budget. Oh, and book the room for Friday.”',
        heading: 'Down before the meeting’s over',
        steps: [
          [
            'Pick the list once',
            'Choose Work to the right of the input at the bottom. Everything you add next goes on that list.',
          ],
          [
            'Press Return and keep going',
            'Type “Send minutes” and press Return. The cursor hasn’t moved, so carry on with “Revise the budget” and “Book a room”. One line each.',
          ],
          [
            'Star the one that can’t wait',
            'The minutes have to go out before Wednesday, so light up the star beside them. After the meeting, open Important and there they are.',
          ],
        ],
      },
    },
  },
  {
    slug: 'viaanything',
    name: 'ViaAnything',
    repo: github('ViaAnything'),
    accent: '#2a6281',
    requires: 'macOS 14+ · Apple Silicon / Intel',
    preview: true,
    untestedOnIntel: true,
    what: {
      zh: '代理启动器。让单个应用走指定的 HTTP 或 SOCKS5 代理，不改动系统代理。',
      en: 'A launcher that starts one app through the HTTP or SOCKS5 proxy you choose, without touching the system proxy.',
    },
    guide: { zh: '为应用选路', en: 'Pick a route' },
    caption: { zh: '本地代理协议示意', en: 'Local proxy protocols' },
    card: {
      zh: {
        title: ['各行其道，', '互不打扰。'],
        text: '一个应用改道，整台电脑不必绕路。<br>代理跟着应用走，系统设置照旧。',
      },
      en: {
        title: ['One takes a turn.', 'The rest go straight.'],
        text: 'Send one app another way without a detour for the whole Mac. The proxy goes with the app. System settings stay as they were.',
      },
    },
    story: {
      zh: {
        title: ['网页走代理，', '会议照常开。'],
        intro:
          '视频会开到一半，同事发来一个链接，让你试试走代理能不能打开。给浏览器单独设个代理就行，会议软件和系统设置都不用动。',
        heading: '只让一个应用走代理',
        steps: [
          [
            '填好地址和端口',
            '启动本地代理服务，把地址和端口填进 ViaAnything。再按本地代理的设置，选 HTTP 或 SOCKS5。',
          ],
          [
            '单独启动浏览器',
            '如果测试用的浏览器已经打开，先彻底退出。把它加到启动列表，选好刚才的代理配置，再从 ViaAnything 启动。',
          ],
          [
            '看看请求走了哪条路',
            '有些浏览器会忽略启动参数。即使端口能连通，也要打开测试页，在代理日志里找找这次请求。',
          ],
        ],
      },
      en: {
        title: ['Proxy the page.', 'Stay on the call.'],
        intro:
          'Halfway through a video call, a colleague sends a link and asks if it opens through a proxy. Give the browser a proxy of its own. The call and your system settings carry on untouched.',
        heading: 'Just one app on the proxy',
        steps: [
          [
            'Fill in the address and port',
            'Start your local proxy and enter its address and port in ViaAnything. Then choose HTTP or SOCKS5 to match.',
          ],
          [
            'Launch the browser by itself',
            'If the test browser is already open, quit it completely. Add it to the launch list, choose the proxy profile you just set up and start it from ViaAnything.',
          ],
          [
            'See which way the request went',
            'Some browsers ignore launch options. Even if the port responds, open a test page and look for the request in the proxy log.',
          ],
        ],
      },
    },
  },
  {
    slug: 'excalidraw-mac',
    name: 'Excalidraw for Mac',
    repo: github('excalidraw-mac'),
    accent: '#b45824',
    requires: 'macOS 12+ · Apple Silicon / Intel',
    what: {
      zh: '手绘风白板 Excalidraw 的非官方 Mac 版。离线可用，图存成本地文件。',
      en: 'An unofficial Mac edition of Excalidraw, the hand-drawn whiteboard. It works offline and saves drawings as local files.',
    },
    guide: { zh: '从第一笔开始', en: 'The first stroke' },
    caption: { zh: '离线白板示意 · 非官方版本', en: 'Offline whiteboard illustration · Unofficial edition' },
    card: {
      zh: {
        title: ['这一笔的终点，', '下一笔的起点。'],
        text: '落笔无需联网，收笔存成文件。<br>双击昨天的草图，接着画今天。',
      },
      en: {
        title: ['Where one line ends,', 'the next begins.'],
        text: 'Draw without a connection. Finish with a file. Double-click yesterday’s sketch and carry on with today.',
      },
    },
    story: {
      zh: {
        title: ['信号断了，', '这一笔没断。'],
        intro: '高铁开进隧道，预约流程图还差最后一笔。没等信号回来，图已经画好了。',
        heading: '把图发出去，把原稿留下',
        steps: [
          [
            '没网也能画',
            '打开白板，画三个框，依次写上「选时段」「确认」「预约成功」。用箭头连起来，再存成 .excalidraw 文件。',
          ],
          [
            '到站后，补一笔',
            '「时间选错了，怎么改？」同事这么一问，才发现少画了条线。双击原稿，从「确认」画个箭头指回「选时段」，标上「改期」。',
          ],
          [
            '发张图，留份原稿',
            '发到群里，导出 PNG 就够了。要放进演示文稿，选 SVG，放大也清楚。下次改流程，双击原稿就能接着画。',
          ],
        ],
      },
      en: {
        title: ['The signal dropped.', 'The line didn’t.'],
        intro:
          'The train enters a tunnel with one stroke left to draw in the booking flow. Before the signal comes back, it’s finished.',
        heading: 'Send the picture, keep the original',
        steps: [
          [
            'Draw with no network',
            'Open the whiteboard and draw three boxes: “Pick time”, “Confirm” and “Booked”. Join them with arrows and save the drawing as an .excalidraw file.',
          ],
          [
            'Add a line when you arrive',
            '“What if I picked the wrong time?” a colleague asks, and you spot the missing arrow. Double-click the original, draw a line from “Confirm” back to “Pick time” and label it “Reschedule”.',
          ],
          [
            'One to send, one to keep',
            'For a group chat, a PNG will do. For slides, choose SVG and it stays sharp at any size. When the flow changes again, double-click the original and carry on.',
          ],
        ],
      },
    },
  },
];
