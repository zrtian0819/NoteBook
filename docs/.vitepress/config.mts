import { defineConfig } from 'vitepress'
import mark from 'markdown-it-mark'
import { gruvboxDark, gruvboxLight } from './theme/gruvbox'

// 側邊欄群組：群組與章節的順序即側邊欄順序；🚧 代表施工中
// 章節格式為 [顯示名稱, 檔名（docs 底下，不含 .md）]
const groups: { text: string; chapters: [string, string][] }[] = [
	{
		text: '前端基礎語言',
		chapters: [
			['HTML', 'html'],
			['CSS', 'css'],
			['JavaScript', 'javascript'],
		],
	},
	{
		text: '進階概念',
		chapters: [
			['Restful API', 'restful-api'],
			['TypeScript', 'typescript'],
		],
	},
	{
		text: '版本控制',
		chapters: [['Git', 'git']],
	},
	{
		text: '前端框架',
		chapters: [
			['Vue.js🚧', 'vue'],
			['React.js🚧', 'react'],
		],
	},
	{
		text: '前端工具庫',
		chapters: [['Jquery🚧', 'jquery']],
	},
	{
		text: '後端語言',
		chapters: [
			['Node.js🚧', 'nodejs'],
			['PHP🚧', 'php'],
		],
	},
	{
		text: '資料庫',
		chapters: [['SQL', 'sql']],
	},
]

export default defineConfig({
	lang: 'zh-TW',
	title: 'Ren-Tian Note',
	description: '網頁程式語言筆記',
	// GitHub Pages 的專案網址是 /<repo>/，網站掛在子路徑下
	base: '/NoteBook/',
	cleanUrls: true,

	head: [
		['link', { rel: 'icon', href: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📙</text></svg>' }],
		['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
		['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
		[
			'link',
			{
				rel: 'stylesheet',
				href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;600;700;800&display=swap',
			},
		],
	],

	markdown: {
		// 程式碼高亮：gruvbox（淺色／深色各一套，定義在 theme/gruvbox.ts）
		theme: { light: gruvboxLight as any, dark: gruvboxDark as any },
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
			// 觀念類的文章放在最前面；之後新增的頁面（CORS、快取、Cookie 與 Session...）加進 items 即可
			{
				text: 'Web 基礎',
				items: [{ text: '網路、HTTP 與瀏覽器', link: '/web-basics/internet-http-browser' }],
			},
			...groups.map((group) => ({
				text: group.text,
				items: group.chapters.map(([text, slug]) => ({ text, link: `/${slug}` })),
			})),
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
