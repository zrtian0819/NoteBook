// Shiki 沒有內建 gruvbox，這裡依官方 gruvbox 配色自行定義淺色／深色兩套程式碼高亮主題
// 配色來源：https://github.com/morhetz/gruvbox

interface Palette {
	bg: string
	fg: string
	gray: string
	red: string
	green: string
	yellow: string
	blue: string
	purple: string
	aqua: string
	orange: string
}

const dark: Palette = {
	bg: '#282828',
	fg: '#ebdbb2',
	gray: '#928374',
	red: '#fb4934',
	green: '#b8bb26',
	yellow: '#fabd2f',
	blue: '#83a598',
	purple: '#d3869b',
	aqua: '#8ec07c',
	orange: '#fe8019',
}

const light: Palette = {
	bg: '#fbf1c7',
	fg: '#3c3836',
	gray: '#928374',
	red: '#9d0006',
	green: '#79740e',
	yellow: '#b57614',
	blue: '#076678',
	purple: '#8f3f71',
	aqua: '#427b58',
	orange: '#af3a03',
}

function makeTheme(name: string, type: 'light' | 'dark', c: Palette) {
	return {
		name,
		type,
		fg: c.fg,
		bg: c.bg,
		colors: {
			'editor.background': c.bg,
			'editor.foreground': c.fg,
		},
		tokenColors: [
			{ scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.gray, fontStyle: 'italic' } },
			{ scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: c.green } },
			{ scope: ['string.regexp', 'constant.other.character-class.regexp'], settings: { foreground: c.aqua } },
			{ scope: ['constant.character.escape', 'punctuation.definition.template-expression', 'punctuation.section.embedded'], settings: { foreground: c.orange } },
			{ scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'support.constant'], settings: { foreground: c.purple } },
			{ scope: ['keyword', 'keyword.control', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: c.red } },
			{ scope: ['keyword.operator', 'storage.type.function.arrow', 'keyword.operator.new'], settings: { foreground: c.orange } },
			{ scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function', 'variable.function'], settings: { foreground: c.green } },
			{ scope: ['entity.name.type', 'entity.name.class', 'entity.other.inherited-class', 'support.class', 'support.type', 'support.type.primitive', 'entity.name.namespace'], settings: { foreground: c.yellow } },
			{ scope: ['variable', 'variable.other', 'variable.parameter', 'meta.definition.variable'], settings: { foreground: c.blue } },
			{ scope: ['variable.language', 'variable.other.constant'], settings: { foreground: c.orange } },
			{ scope: ['variable.other.property', 'variable.other.object.property', 'support.variable.property', 'meta.object-literal.key', 'support.type.property-name'], settings: { foreground: c.blue } },
			{ scope: ['entity.name.function.decorator', 'meta.decorator', 'punctuation.decorator'], settings: { foreground: c.aqua } },
			{ scope: ['punctuation', 'meta.brace', 'meta.delimiter'], settings: { foreground: c.fg } },

			// HTML / Vue / JSX
			{ scope: ['entity.name.tag', 'support.class.component'], settings: { foreground: c.aqua } },
			{ scope: ['punctuation.definition.tag'], settings: { foreground: c.gray } },
			{ scope: ['entity.other.attribute-name'], settings: { foreground: c.yellow } },
			{ scope: ['meta.tag string', 'meta.attribute string'], settings: { foreground: c.green } },

			// CSS
			{ scope: ['entity.name.tag.css', 'entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css', 'entity.other.attribute-name.pseudo-class.css', 'entity.other.attribute-name.pseudo-element.css'], settings: { foreground: c.aqua } },
			{ scope: ['support.type.property-name.css', 'meta.property-name.css'], settings: { foreground: c.blue } },
			{ scope: ['support.constant.property-value.css', 'meta.property-value.css', 'constant.other.color'], settings: { foreground: c.orange } },
			{ scope: ['keyword.other.unit', 'keyword.other.unit.css'], settings: { foreground: c.red } },
			{ scope: ['variable.css', 'variable.argument.css', 'support.function.misc.css'], settings: { foreground: c.blue } },
			{ scope: ['keyword.control.at-rule', 'keyword.control.at-rule.css'], settings: { foreground: c.red } },

			// JSON
			{ scope: ['support.type.property-name.json', 'meta.structure.dictionary.key.json string'], settings: { foreground: c.blue } },

			// Shell
			{ scope: ['support.function.builtin.shell', 'entity.name.command.shell'], settings: { foreground: c.green } },
			{ scope: ['variable.other.normal.shell', 'punctuation.definition.variable.shell'], settings: { foreground: c.blue } },

			// PHP
			{ scope: ['punctuation.definition.variable.php', 'variable.other.php'], settings: { foreground: c.blue } },
			{ scope: ['keyword.other.phpdoc', 'meta.tag.php'], settings: { foreground: c.red } },

			{ scope: ['invalid', 'invalid.illegal'], settings: { foreground: c.red } },
		],
	}
}

export const gruvboxDark = makeTheme('gruvbox-dark-medium', 'dark', dark)
export const gruvboxLight = makeTheme('gruvbox-light-medium', 'light', light)
