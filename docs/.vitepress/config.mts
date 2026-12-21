import { defineConfig } from 'vitepress'
import mark from 'markdown-it-mark'

// 章節順序即側邊欄順序；🚧 代表施工中
const chapters = [
	['HTML🦴', 'html'],
	['CSS🎨', 'css'],
	['JavaScript🧩', 'javascript'],
	['TypeScript🥑', 'typescript'],
	['Jquery🚧', 'jquery'],
	['Version Control🚧', 'version-control'],
	['Vue.js🚧', 'vue'],
	['React.js🚧', 'react'],
	['PHP🚧', 'php'],
	['Node.js🚧', 'nodejs'],
	['Restful API🚧', 'restful-api'],
]

export default defineConfig({
	lang: 'zh-TW',
	title: 'Ren-Tian Note',
	description: '網頁程式語言筆記',
	// GitHub Pages 的專案網址是 /<repo>/，網站掛在子路徑下
	base: '/NoteBook/',
	cleanUrls: true,

	markdown: {
		// 避免 index.html、README.md 之類的文字被自動誤判成連結
		linkify: false,
		container: { tipLabel: '提示' },
		// ==文字== 會轉成 <mark>
		config: (md) => md.use(mark),
	},

	themeConfig: {
		// 外部連結後面加上 ↗ 小圖示，一眼看得出會跳到別的網站
		externalLinkIcon: true,
		sidebar: [
			{
				text: '目錄',
				items: chapters.map(([text, slug]) => ({ text, link: `/${slug}` })),
			},
		],
		outline: { level: [2, 3], label: '本頁目錄' },
		docFooter: { prev: '上一篇', next: '下一篇' },
		sidebarMenuLabel: '目錄',
		returnToTopLabel: '回到頂端',
		darkModeSwitchLabel: '外觀',
		lightModeSwitchTitle: '切換到淺色模式',
		darkModeSwitchTitle: '切換到深色模式',

		search: {
			provider: 'local',
			options: {
				translations: {
					button: { buttonText: '搜尋', buttonAriaLabel: '搜尋' },
					modal: {
						noResultsText: '找不到相關結果',
						resetButtonTitle: '清除搜尋條件',
						footer: { selectText: '選擇', navigateText: '切換', closeText: '關閉' },
					},
				},
			},
		},
	},
})
