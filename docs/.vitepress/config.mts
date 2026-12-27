import { defineConfig, type DefaultTheme } from 'vitepress'
import mark from 'markdown-it-mark'

// 側邊欄群組：群組與章節的順序即側邊欄順序；🚧 代表施工中
// 每個群組都可收合，collapsed: true 表示預設收合（目前閱讀中的群組會自動展開）
// 章節格式為 [顯示名稱, 檔名（docs 底下，不含 .md）]；章節內也可以再放一個群組當子主題
type Group = { text: string; chapters: ([string, string] | Group)[] }

const groups: Group[] = [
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
			{
				text: '設計模式',
				chapters: [
					['概覽與 SOLID', 'design-patterns/overview'],
					['創建型模式', 'design-patterns/creational'],
					['結構型模式', 'design-patterns/structural'],
					['行為型模式', 'design-patterns/behavioral'],
				],
			},
			['AI 時代思維', 'concepts/ai-thinking'],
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
			['Node.js', 'nodejs'],
			['PHP🚧', 'php'],
			{
				text: 'C#',
				chapters: [
					['基礎概念', 'csharp/basics'],
					['語法基礎', 'csharp/syntax'],
					['物件導向', 'csharp/oop'],
					['集合、委派與 LINQ', 'csharp/linq'],
					['非同步與進階語法', 'csharp/advanced'],
					['依賴注入與即時通訊', 'csharp/di-realtime'],
					['ABP Framework', 'csharp/abp'],
					['開發設定與工具', 'csharp/tools'],
				],
			},
		],
	},
	{
		text: '資料庫',
		chapters: [['SQL', 'sql']],
	},
]

function toSidebarItem(entry: [string, string] | Group): DefaultTheme.SidebarItem {
	if (Array.isArray(entry)) {
		const [text, slug] = entry
		return { text, link: `/${slug}` }
	}
	return { text: entry.text, collapsed: true, items: entry.chapters.map(toSidebarItem) }
}

export default defineConfig({
	lang: 'zh-TW',
	title: 'Ren-Tian Note',
	description: '網頁程式語言筆記',
	// GitHub Pages 的專案網址是 /<repo>/，網站掛在子路徑下
	base: '/NoteBook/',
	cleanUrls: true,

	head: [
		['link', { rel: 'icon', href: '/NoteBook/favicon.ico', sizes: '48x48' }],
		['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/NoteBook/favicon-32x32.png' }],
		['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/NoteBook/favicon-16x16.png' }],
		['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/NoteBook/apple-touch-icon.png' }],
		['link', { rel: 'manifest', href: '/NoteBook/site.webmanifest' }],
		['meta', { name: 'theme-color', content: '#1d5fbf' }],
		['meta', { name: 'apple-mobile-web-app-title', content: 'Ren-Tian Note' }],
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
		// 程式碼高亮：淺色／深色模式都用同一套黑底主題
		theme: { light: 'github-dark', dark: 'github-dark' },
		// 避免 index.html、README.md 之類的文字被自動誤判成連結
		linkify: false,
		container: { tipLabel: '提示' },
		// ==文字== 會轉成 <mark>
		config: (md) => md.use(mark),
	},

	themeConfig: {
		logo: '/logo.png',
		// 外部連結後面加上 ↗ 小圖示，一眼看得出會跳到別的網站
		externalLinkIcon: true,
		sidebar: [
			// 觀念類的文章放在最前面；之後新增的頁面（CORS、快取、Cookie 與 Session...）加進 items 即可
			{
				text: 'Web 基礎',
				collapsed: true,
				items: [
					{ text: '網路、HTTP 與瀏覽器', link: '/web-basics/internet-http-browser' },
					{ text: 'DNS', link: '/web-basics/dns' },
					{ text: 'SSL / TLS', link: '/web-basics/ssl-tls' },
					{ text: 'MFA 多因子驗證', link: '/web-basics/mfa' },
				],
			},
			...groups.map(toSidebarItem),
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
