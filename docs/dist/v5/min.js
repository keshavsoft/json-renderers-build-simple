var e = {
	table: {
		headerOnly: {
			baseFromSpec: "tableHeaderOnly",
			instructions: ["buildColgroup", "buildHeader"],
			"instructions-type": [{
				type: "single",
				key: "buildColgroup"
			}, {
				type: "single",
				key: "buildHeader"
			}]
		},
		simple: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		withFooter: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildFooter",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		bodyOnly: {
			baseFromSpec: "tableBodyOnly",
			instructions: ["buildBody"],
			"instructions-type": [{
				type: "single",
				key: "buildBody"
			}]
		},
		simpleSortable: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeaderClickable",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeaderClickable"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		full: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody",
				"buildFooter",
				"set-search",
				"search-show-label",
				"search-show-helper",
				"search-show-input",
				"set-serial",
				"serial-show-serial",
				"options-show-button",
				"options-show-edit-button"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "search-show-label"
				},
				{
					type: "single",
					key: "search-show-helper"
				},
				{
					type: "single",
					key: "search-show-input"
				},
				{
					type: "multi",
					key: "set-serial"
				},
				{
					type: "single",
					key: "serial-show-serial"
				},
				{
					type: "multi",
					key: "options-show-button"
				},
				{
					type: "multi",
					key: "options-show-edit-button"
				}
			]
		},
		simpleWithSearch: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "options-search-showLabel"
				}
			]
		},
		bodyOnlyNoBase: { "instructions-type": [{
			type: "single",
			key: "buildBody"
		}] }
	},
	select: {
		simple: {
			baseFromSpec: "selectBase",
			instructions: ["buildSelectWithOptions"],
			"instructions-type": [{
				type: "single",
				key: "buildSelectWithOptions"
			}]
		},
		optionsOnly: {
			baseFromSpec: "selectOptionsOnlyBase",
			instructions: ["buildSelectOptionsOnly"],
			"instructions-type": [{
				type: "single",
				key: "buildOptionsArray"
			}]
		}
	},
	dataList: { simple: {
		baseFromSpec: "dataListSimple",
		instructions: ["buildDataListWithOptions"],
		"instructions-type": [{
			type: "single",
			key: "buildDataListWithOptions"
		}]
	} },
	searchInput: { simple: {
		baseFromSpec: "searchInputBase",
		instructions: [],
		"instructions-type": []
	} },
	form: {
		simple: {
			baseFromSpec: "formSimple",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		},
		simpleWithForm: {
			baseFromSpec: "formSimpleWithForm",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		}
	},
	accordion: {
		simple: {
			baseFromSpec: "accordionSimple",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		},
		flush: {
			baseFromSpec: "accordionFlush",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		}
	},
	card: {
		simple: {
			baseFromSpec: "cardSimple",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		},
		withHeader: {
			baseFromSpec: "cardWithHeader",
			instructions: ["buildCardHeader", "buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardHeader"
			}, {
				type: "single",
				key: "buildCardBody"
			}]
		},
		withFooter: {
			baseFromSpec: "cardWithFooter",
			instructions: [
				"buildCardHeader",
				"buildCardBody",
				"buildCardFooter"
			],
			"instructions-type": [{
				type: "multi",
				key: "card-with-footer"
			}]
		},
		imageTop: {
			baseFromSpec: "cardImageTop",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		}
	},
	list: {
		simple: {
			baseFromSpec: "listSimple",
			instructions: ["buildListItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListItems"
			}]
		},
		group: {
			baseFromSpec: "listGroup",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		},
		ordered: {
			baseFromSpec: "listOrdered",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		}
	},
	menu: {
		simple: {
			baseFromSpec: "menuSimple",
			instructions: ["buildMenuItems"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuItems"
			}]
		},
		cards: {
			baseFromSpec: "menuCardsBase",
			instructions: ["buildMenuCards"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuCards"
			}]
		},
		bs5: {
			baseFromSpec: "headerBase",
			instructions: ["buildHeaderNavItems"],
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItems"
			}]
		},
		bs5Responsive: {
			baseFromSpec: "headerBaseResponsive",
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItemsResponsive"
			}]
		}
	},
	htmlPage: { bs5: {
		baseFromSpec: "htmlBoilerplate",
		instructions: ["insertMenuById"],
		"instructions-type": [{
			type: "single",
			key: "insertMenuById"
		}]
	} }
}, 
// node_modules/declarative-definitions/src/v13/meta.js
i = {
	name: "declarative-definitions",
	version: "1.13.2"
}, 
// node_modules/declarative-definitions/src/v13/register.js
t = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.definitions = {
		meta: i,
		data: e
	});
}, 
// node_modules/declarative-definitions/src/v13/index.js
o = e;
t(e);
var n = {
	buildHeader: {
		tagName: "th",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: {}
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{ tagName: "span" }, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		attributes: {}
	},
	buildSelect: {
		tagName: "select",
		attributes: { class: "form-select shadow-sm mb-3" },
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold text-capitalize" }
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	formSimpleWithForm: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-with-form-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
				id: "form-simple-with-form-header-id"
			},
			children: [{
				tagName: "h2",
				textContent: "Data Entry Form",
				attributes: {
					class: "h5 fw-bold mb-0 text-dark",
					id: "form-simple-with-form-title-id"
				}
			}]
		}, {
			tagName: "form",
			attributes: { id: "form-simple-with-form-form-id" },
			children: [{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-with-form-body-id",
					"data-role": "form-body"
				},
				children: []
			}, {
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-with-form-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-with-form-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-with-form-submit-button-id"
					}
				}]
			}]
		}]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: { class: "accordion-header" },
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"aria-expanded": "false"
				}
			}]
		}, {
			tagName: "div",
			attributes: {
				class: "accordion-collapse collapse",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" }
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" }
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" }
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" }
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" }
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		}
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{ tagName: "span" }, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" }
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: { class: "nav-link text-dark fw-medium" }
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" }
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" }
					},
					{
						tagName: "a",
						attributes: { class: "btn btn-outline-primary btn-sm mt-3" }
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	headerBaseResponsive: {
		tagName: "header",
		children: [{
			tagName: "nav",
			attributes: { class: "navbar navbar-expand-lg navbar-dark bg-dark border-bottom px-3 py-2" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [
					{
						tagName: "a",
						attributes: {
							href: "/",
							class: "navbar-brand d-flex align-items-center text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					},
					{
						tagName: "button",
						attributes: {
							class: "navbar-toggler",
							type: "button",
							"data-bs-toggle": "collapse",
							"data-bs-target": "#headerNavbarNav",
							"aria-controls": "headerNavbarNav",
							"aria-expanded": "false",
							"aria-label": "Toggle navigation"
						},
						children: [{
							tagName: "span",
							attributes: { class: "navbar-toggler-icon" }
						}]
					},
					{
						tagName: "div",
						attributes: {
							class: "collapse navbar-collapse justify-content-lg-end",
							id: "headerNavbarNav"
						},
						children: [{
							tagName: "ul",
							attributes: {
								class: "navbar-nav ms-lg-auto my-2 my-lg-0 text-small",
								"data-role": "header-nav-list"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	htmlBoilerplate: {
		tagName: "html",
		attributes: { lang: "en" },
		children: [{
			tagName: "head",
			children: [
				{
					tagName: "meta",
					attributes: { charset: "utf-8" }
				},
				{
					tagName: "meta",
					attributes: {
						name: "viewport",
						content: "width=device-width, initial-scale=1"
					}
				},
				{
					tagName: "title",
					textContent: "KeshavSoft App"
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
						rel: "stylesheet"
					}
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
						rel: "stylesheet"
					}
				}
			]
		}, {
			tagName: "body",
			classList: ["bg-light", "p-4"],
			children: [
				{
					tagName: "header",
					attributes: { id: "menu-slot" },
					children: []
				},
				{
					tagName: "main",
					attributes: {
						id: "app",
						class: "container py-4"
					}
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" }
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" }
				}
			]
		}]
	}
}, 
// node_modules/declarative-spec-base/src/v5/meta.js
a = {
	name: "declarative-spec-base",
	version: "1.5.1"
}, 
// node_modules/declarative-spec-base/src/v5/register.js
r = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec ??= {}, globalThis.ks.declarative.spec.base = {
		meta: a,
		data: e
	});
}, 
// node_modules/declarative-spec-base/src/v5/index.js
s = n;
r(n);
// node_modules/declarative-instructions-single/src/v8/index.js
var c = {
	"options-search": {
		narration: "Insert the search toolbar frame before the table when a search feature is enabled.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "unshift",
			jsonPath: "$.base.children"
		},
		sourcePath: null,
		templateKey: "searchToolbar",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
	},
	"options-search-showLabel": {
		narration: "Insert the search label into its configured slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchLabel",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'table-title']"
	},
	"options-search-showHelper": {
		narration: "Insert the search helper text into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchHelper",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'search-feedback']"
	},
	"options-search-showInput": {
		narration: "Insert the search input into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchInput",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'tableSearch']"
	},
	buildHeaderClickable: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "tableHeaderClickable",
		func: "fromCollection"
	},
	buildColgroup: {
		narration: "Build column widths",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-colgroup'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildColGroup",
		func: "fromCollection"
	},
	buildHeader: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildHeader",
		func: "fromCollection"
	},
	buildFooter: {
		type: "single",
		narration: "Build table footer",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-footer-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFooter",
		func: "fromCollection"
	},
	buildBody: {
		type: "rowOnColumn",
		narration: "Build table body",
		sourcePath: {
			rows: "$.data.data",
			columns: "$.data.columns"
		},
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-body'].children" },
		templateKey: {
			rowKey: "buildBodyTr",
			columnKey: "buildBodyCell"
		},
		func: "rowOnColumn"
	},
	buildFormField: {
		type: "single",
		narration: "Build form fields from columns",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'form-body'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFormField",
		func: "fromCollection"
	},
	buildSelectWithOptions: {
		type: "columnOnRow",
		narration: "Build selects with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildSelect",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildSelectOptions: {
		type: "single",
		narration: "Build select options",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildOptionsArray: {
		type: "single",
		narration: "Build options array",
		destinationPath: { jsonPath: "$.base" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildDataListWithOptions: {
		type: "columnOnRow",
		narration: "Build datalists with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildDataList",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildAccordionItems: {
		type: "single",
		narration: "Build accordion items from array",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildAccordionItem",
		func: "fromCollection"
	},
	buildCardBody: {
		type: "single",
		narration: "Build card body content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardBodyTemplate",
		func: "applyTemplate"
	},
	buildCardHeader: {
		type: "single",
		narration: "Build card header content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardHeaderTemplate",
		func: "applyTemplate"
	},
	buildCardFooter: {
		type: "single",
		narration: "Build card footer content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardFooterTemplate",
		func: "applyTemplate"
	},
	buildListItems: {
		type: "single",
		narration: "Build simple list items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListItemTemplate",
		func: "fromCollection"
	},
	buildListGroupItems: {
		type: "single",
		narration: "Build list-group items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListGroupItemTemplate",
		func: "fromCollection"
	},
	buildMenuItems: {
		type: "single",
		narration: "Build navigation menu items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuItemTemplate",
		func: "fromCollection"
	},
	buildMenuCards: {
		type: "single",
		narration: "Build menu cards grid",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuCardItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItems: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItemsResponsive: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplateResponsive",
		func: "fromCollection"
	},
	insertMenuById: {
		narration: "Insert the existing headerBase menu into #menu-slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes.id == 'menu-slot'].children"
		},
		sourcePath: null,
		templateKey: "headerBase",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'header-nav-list']"
	}
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/error.js
l = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/func.js
u = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), d = (e, t, n) => {
	let r = (t) => l(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), u.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/destinationPath.js
f = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), p = (e, t, n) => {
	let r = (t) => l(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !f.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, m = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}"
			}
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				multiple: "${multiple}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alpha: "${alpha}",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				colorspace: "${colorspace}",
				list: "${list}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				switch: "${switch}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				accept: "${accept}",
				capture: "${capture}",
				multiple: "${multiple}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alt: "${alt}",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				height: "${height}",
				src: "${src}",
				width: "${width}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				popovertarget: "${popovertarget}",
				popovertargetaction: "${popovertargetaction}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	buildHeaderNavItemTemplate: {
		tagName: "li",
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white text-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class}",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	buildHeaderNavItemTemplateResponsive: {
		tagName: "li",
		attributes: { class: "nav-item" },
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white d-flex flex-row-reverse justify-content-between align-items-center gap-2 flex-lg-column text-lg-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class} me-0 me-lg-auto ms-auto mb-0 mb-lg-1",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	tableFooterInput: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "${type}",
				placeholder: "enter ${name}",
				name: "${name}",
				id: "${name}-ks-id",
				list: "${name}",
				class: "form-control"
			}
		}]
	}
}, 
// node_modules/declarative-spec/src/v12/meta.js
ee = {
	name: "declarative-spec",
	version: "1.12.1"
}, 
// node_modules/declarative-spec/src/v12/register.js
h = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: ee,
		data: e
	});
}, 
// node_modules/declarative-spec/src/v12/index.js
g = m;
h(m);
var te = (e, t, n) => {
	let r = (t) => l(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), g[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/sourcePath.js
_ = (e) => typeof e == "string" && e.trim().length > 0, ne = (e, t, n) => {
	let r = (t) => l(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		_(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), _(i.rows) && _(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/index.js
v = (e, t, n = { type: "single" }) => (d(e, t, n), p(e, t, n), te(e, t, n), ne(e, t, n), t), 
// node_modules/jsonpathly/dist/index.mjs
y = Object.defineProperty, re = Object.getOwnPropertySymbols, ie = Object.prototype.hasOwnProperty, ae = Object.prototype.propertyIsEnumerable, oe = Math.pow, se = (e, t, n) => t in e ? y(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ce = (e, t) => {
	for (var n in t ||= {}) ie.call(t, n) && se(e, n, t[n]);
	if (re) for (var n of re(t)) ae.call(t, n) && se(e, n, t[n]);
	return e;
}, le = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, b = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, x = () => void 0, S = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = T(e);
		return r === T(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = w(e), a = w(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, ue = (e, t, n = x) => {
	let r = [];
	if (!S(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!S(de(e.x, t), de(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !C(o, i) || !C(a, i)) return !1;
			let s = a[i];
			if (!C(o, i) || !S(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, C = (e, t) => Object.prototype.hasOwnProperty.call(e, t), de = (e, t) => C(e, t) ? e[t] : void 0, et = 16383, tt = 1e3, w = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > tt) throw new b(`Member name too long (maximum ${tt} characters)`);
	return t;
}, T = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) throw TypeError("Invalid array length");
	return t;
}, nt = (e) => e instanceof RangeError && /call stack/i.test(e.message), E = (e) => Array.isArray(e), rt = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), D = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, O = (e) => typeof e == "number", k = (e) => typeof e == "string", A = (e) => e !== void 0;
function it(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function at(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var ot = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		return "Expected " + function(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}(e) + " but " + (t ? "\"" + a(t) + "\"" : "end of input") + " found.";
	}
};
function st(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: sc }, a = sc, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", ee = "size", h = "empty", g = "true", te = "false", _ = "null", ne = /^[,\]]/, v = /^[+\-]/, y = /^[*\/]/, re = /^[a-zA-Z_]/, ie = /^[\x80-\uFFFF_]/, ae = /^[a-zA-Z0-9_]/, oe = /^[0-9@$\-]/, se = /^[^\/\\]/, ce = /^[gimsuy]/, le = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, b = /^[\uD800-\uDBFF]/, x = /^[\uDC00-\uDFFF]/, S = /^[0-9]/, ue = /^[1-9]/, C = /^[eE]/, de = /^["\\]/, et = /^['\\]/, tt = /^[ -\uD7FF\uE000-\uFFFF]/, w = /^[dD]/, T = /^[89abAB]/, nt = /^[c-fC-F]/, E = /^[0-9a-fA-F]/, rt = /^[ \t\n\r]/, D = U([",", "]"], !1, !1, !1), O = H("length", !1), k = H("count", !1), A = H("match", !1), st = H("search", !1), ct = H("value", !1), lt = U(["+", "-"], !1, !1, !1), j = U(["*", "/"], !1, !1, !1), ut = ic("string"), dt = U([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), en = U([["", "￿"], "_"], !1, !1, !1), tn = U([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), nn = H("-", !1), rn = U([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), an = H("$", !1), on = H("@", !1), sn = H("..", !1), cn = H(".", !1), ln = H("*", !1), un = H("&&", !1), dn = H("||", !1), er = H("!", !1), tr = H("==", !1), nr = H("!=", !1), rr = H(">=", !1), ir = H(">", !1), ar = H("<=", !1), M = H("<", !1), or = H("=~", !1), sr = H("in", !1), cr = H("nin", !1), lr = H("subsetof", !1), ur = H("anyof", !1), dr = H("noneof", !1), ei = H("sizeof", !1), ti = H("size", !1), ni = H("empty", !1), ri = H("true", !1), ii = H("false", !1), ai = H("null", !1), oi = H("{", !1), si = H("}", !1), ci = H("[", !1), li = H("]", !1), ui = H(":", !1), di = H(",", !1), ea = H("(", !1), ta = H(")", !1), na = H("?", !1), ra = ic("regex"), ia = H("/", !1), aa = U(["/", "\\"], !0, !1, !1), N = H("\\", !1), oa = { type: "any" }, sa = U([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), ca = U([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), la = U([["\ud800", "\udbff"]], !1, !1, !1), ua = U([["\udc00", "\udfff"]], !1, !1, !1), P = U([["0", "9"]], !1, !1, !1), da = ic("number"), eo = H("0", !1), to = U([["1", "9"]], !1, !1, !1), no = ic("integer"), ro = U(["e", "E"], !1, !1, !1), io = H("\"", !1), ao = H("'", !1), oo = U(["\"", "\\"], !1, !1, !1), so = U(["'", "\\"], !1, !1, !1), co = U([[" ", "퟿"], ["", "￿"]], !1, !1, !1), lo = H("b", !1), uo = H("f", !1), es = H("n", !1), ts = H("r", !1), ns = H("t", !1), rs = H("u", !1), is = U(["d", "D"], !1, !1, !1), as = U([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), os = H("\\u", !1), ss = U([["c", "f"], ["C", "F"]], !1, !1, !1), cs = U([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), F = U([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function ls(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function us(e) {
		return e.join("");
	}
	let I = t.peg$currPos | 0, L = I, R = [{
		line: 1,
		column: 1
	}], z = I, ds = t.peg$maxFailExpected || [], B = t.peg$silentFails | 0, ec = /* @__PURE__ */ new Map(), V;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function tc() {
		return e.substring(L, I);
	}
	function nc(e, t) {
		throw t = t === void 0 ? oc(L, I) : t, function(e, t) {
			return new ot(e, null, null, t);
		}(e, t);
	}
	function rc(t = I) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function H(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function U(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function ic(e) {
		return {
			type: "other",
			description: e
		};
	}
	function ac(t) {
		let n = R[t], r;
		if (n) return n;
		if (t >= R.length) r = R.length - 1;
		else for (r = t; !R[--r];);
		for (n = R[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return R[t] = n, n;
	}
	function oc(e, t, n) {
		let i = ac(e), a = ac(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function W(e) {
		I < z || (I > z && (z = I, ds = []), ds.push(e));
	}
	function sc() {
		let t, r;
		return t = I, nu() === n ? (I = t, t = n) : (r = cc(), function() {
			let t, r;
			return t = I, B++, e.length > I ? (r = e.charAt(I), I++) : (r = n, B === 0 && W(oa)), B--, r === n ? t = void 0 : (I = t, t = n), t;
		}() === n ? (I = t, t = n) : (L = t, t = function(e) {
			return {
				type: "root",
				next: it(e)
			};
		}(r))), t;
	}
	function cc() {
		let e, t, r, i, a;
		for (e = I, t = [], r = I, i = Q(), (a = lc()) === n ? (I = r, r = n) : r = i = [i, a]; r !== n;) t.push(r), r = I, i = Q(), (a = lc()) === n ? (I = r, r = n) : r = i = [i, a];
		return L = e, e = t = t.map((e) => e[1]);
	}
	function lc() {
		let t;
		return (t = function() {
			let t, r;
			return t = I, function() {
				let t;
				return e.substr(I, 2) === ".." ? (t = "..", I += 2) : (t = n, B === 0 && W(sn)), t;
			}() === n || (r = function() {
				let e, t;
				return e = I, (t = K()) !== n && (L = e, t = { type: "wildcard" }), (e = t) === n && (e = I, (t = tu()) !== n && (L = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), (e = t) === n && (e = I, (t = G()) !== n && (L = e, t = t), e = t)), e;
			}()) === n ? (I = t, t = n) : (L = t, t = function(e) {
				return {
					type: "dotdot",
					value: e
				};
			}(r)), t;
		}()) === n && (t = function() {
			let t, r, i;
			return t = I, (r = function() {
				let t;
				return e.charCodeAt(I) === 46 ? (t = ".", I++) : (t = n, B === 0 && W(cn)), t;
			}()) === n || (i = function() {
				let e, t;
				return e = I, (t = K()) !== n && (L = e, t = { type: "wildcard" }), (e = t) === n && (e = I, (t = tu()) !== n && (L = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), e = t), e;
			}()) === n ? (I = t, t = n) : (L = t, t = function(e) {
				return {
					type: "dot",
					value: e
				};
			}(i)), t === n && (t = I, (r = G()) !== n && (L = t, r = r), t = r), t;
		}()), t;
	}
	function G() {
		let e, t;
		return e = I, cu() === n ? (I = e, e = n) : (Q(), (t = function() {
			let e, t, r, i, a, o, s, c;
			if (e = I, (t = cl()) !== n) {
				for (r = [], i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = cl()) === n ? (I = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = cl()) === n ? (I = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				L = e, e = function(e, t) {
					return t.length > 0 ? {
						type: "bracketExpression",
						value: {
							type: "unions",
							values: [e, ...t.map((e) => e[3])]
						}
					} : {
						type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
						value: e
					};
				}(t, r);
			} else I = e, e = n;
			return e;
		}()) === n ? (I = e, e = n) : (Q(), lu() === n ? (I = e, e = n) : (L = e, e = t))), e;
	}
	function uc() {
		let e, t, r, i, a, o, s, c, l = I * 91 + 10, u = ec.get(l);
		if (u) return I = u.nextPos, u.result;
		if (e = I, (t = dc()) !== n) {
			for (r = [], i = I, a = Q(), (o = iu()) === n ? (I = i, i = n) : (s = Q(), (c = dc()) === n ? (I = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = I, a = Q(), (o = iu()) === n ? (I = i, i = n) : (s = Q(), (c = dc()) === n ? (I = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			L = e, e = function(e, t) {
				return at(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "or",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else I = e, e = n;
		return ec.set(l, {
			nextPos: I,
			result: e
		}), e;
	}
	function dc() {
		let e, t, r, i, a, o, s, c;
		if (e = I, (t = el()) !== n) {
			for (r = [], i = I, a = Q(), (o = ru()) === n ? (I = i, i = n) : (s = Q(), (c = el()) === n ? (I = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = I, a = Q(), (o = ru()) === n ? (I = i, i = n) : (s = Q(), (c = el()) === n ? (I = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			L = e, e = function(e, t) {
				return at(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "and",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else I = e, e = n;
		return e;
	}
	function el() {
		let t, r, i;
		return t = I, au() === n ? (I = t, t = n) : (Q(), (r = Y()) === n ? (I = t, t = n) : (Q(), (i = uc()) === n ? (I = t, t = n) : (Q(), du() === n ? (I = t, t = n) : (L = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(i))))), t === n && (t = I, au() === n ? (I = t, t = n) : (Q(), (r = tl()) === n ? (I = t, t = n) : (L = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(r))), t === n && (t = function() {
			let t, r, i, a, o;
			return t = I, (r = il()) === n ? (I = t, t = n) : (i = I, a = Q(), (o = function() {
				let t, r, i;
				return t = I, (r = function() {
					let t, r;
					return t = I, (r = function() {
						let t;
						return e.substr(I, 2) === "==" ? (t = "==", I += 2) : (t = n, B === 0 && W(tr)), t;
					}()) !== n && (L = t, r = "eq"), (t = r) === n && (t = I, (r = function() {
						let t;
						return e.substr(I, 2) === "!=" ? (t = "!=", I += 2) : (t = n, B === 0 && W(nr)), t;
					}()) !== n && (L = t, r = "ne"), (t = r) === n && (t = I, (r = function() {
						let t;
						return e.substr(I, 2) === "<=" ? (t = "<=", I += 2) : (t = n, B === 0 && W(ar)), t;
					}()) !== n && (L = t, r = "le"), (t = r) === n && (t = I, (r = function() {
						let t;
						return e.charCodeAt(I) === 60 ? (t = "<", I++) : (t = n, B === 0 && W(M)), t;
					}()) !== n && (L = t, r = "lt"), (t = r) === n && (t = I, (r = function() {
						let t;
						return e.substr(I, 2) === ">=" ? (t = ">=", I += 2) : (t = n, B === 0 && W(rr)), t;
					}()) !== n && (L = t, r = "ge"), (t = r) === n && (t = I, (r = function() {
						let t;
						return e.charCodeAt(I) === 62 ? (t = ">", I++) : (t = n, B === 0 && W(ir)), t;
					}()) !== n && (L = t, r = "gt"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 2) === "in" ? (r = "in", I += 2) : (r = n, B === 0 && W(sr)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "in"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 3) === "nin" ? (r = "nin", I += 3) : (r = n, B === 0 && W(cr)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "nin"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 8) === d ? (r = d, I += 8) : (r = n, B === 0 && W(lr)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "subsetof"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 5) === f ? (r = f, I += 5) : (r = n, B === 0 && W(ur)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "anyof"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 6) === p ? (r = p, I += 6) : (r = n, B === 0 && W(dr)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "noneof"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 6) === m ? (r = m, I += 6) : (r = n, B === 0 && W(ei)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "sizeof"), (t = r) === n && (t = I, (r = function() {
						let t, r, i, a;
						return t = I, e.substr(I, 4) === ee ? (r = ee, I += 4) : (r = n, B === 0 && W(ti)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (L = t, r = "size"), t = r)))))))))))), t;
				}()) === n ? (I = t, t = n) : (Q(), (i = il()) === n ? (I = t, t = n) : (L = t, t = function(e, t) {
					return {
						operator: e,
						right: t
					};
				}(r, i))), t === n && (t = I, (r = function() {
					let t;
					return e.substr(I, 2) === "=~" ? (t = "=~", I += 2) : (t = n, B === 0 && W(or)), t;
				}()) === n ? (I = t, t = n) : (Q(), (i = function() {
					let t, r, i;
					return t = I, (r = function() {
						let t, r, i, a, o, s;
						if (B++, t = I, e.charCodeAt(I) === 47 ? (r = "/", I++) : (r = n, B === 0 && W(ia)), r !== n) {
							for (i = [], a = e.charAt(I), se.test(a) ? I++ : (a = n, B === 0 && W(aa)), a === n && (a = I, e.charCodeAt(I) === 92 ? (o = "\\", I++) : (o = n, B === 0 && W(N)), o === n ? (I = a, a = n) : (e.length > I ? (s = e.charAt(I), I++) : (s = n, B === 0 && W(oa)), s === n ? (I = a, a = n) : a = o = [o, s])); a !== n;) i.push(a), a = e.charAt(I), se.test(a) ? I++ : (a = n, B === 0 && W(aa)), a === n && (a = I, e.charCodeAt(I) === 92 ? (o = "\\", I++) : (o = n, B === 0 && W(N)), o === n ? (I = a, a = n) : (e.length > I ? (s = e.charAt(I), I++) : (s = n, B === 0 && W(oa)), s === n ? (I = a, a = n) : a = o = [o, s]));
							e.charCodeAt(I) === 47 ? (a = "/", I++) : (a = n, B === 0 && W(ia)), a === n ? (I = t, t = n) : (L = t, t = ls(i));
						} else I = t, t = n;
						return B--, t === n && (r = n, B === 0 && W(ra)), t;
					}()) === n ? (I = t, t = n) : (i = function() {
						let t, r, i;
						for (t = I, r = [], i = e.charAt(I), ce.test(i) ? I++ : (i = n, B === 0 && W(sa)); i !== n;) r.push(i), i = e.charAt(I), ce.test(i) ? I++ : (i = n, B === 0 && W(sa));
						return L = t, t = r = us(r);
					}(), L = t, t = function(e, t) {
						return {
							type: "value",
							subtype: "regex",
							value: e,
							opts: t || ""
						};
					}(r, i)), t;
				}()) === n ? (I = t, t = n) : (L = t, t = function(e) {
					return {
						operator: "reg",
						right: e
					};
				}(i))), t === n && (t = I, (r = function() {
					let t, r, i, a;
					return t = I, e.substr(I, 5) === h ? (r = h, I += 5) : (r = n, B === 0 && W(ni)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
				}()) !== n && (L = t, r = { operator: "empty" }), t = r)), t;
			}()) === n ? (I = i, i = n) : i = a = [a, o], i === n && (i = null), L = I, a = function(e, t) {
				return t !== null || e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
			}(r, i), (a = a ? void 0 : n) === n ? (I = t, t = n) : (L = t, t = function(e, t) {
				if (t === null) return e;
				let n = t[1];
				return n.operator === "reg" ? {
					type: "comparator",
					operator: "reg",
					left: e,
					right: n.right
				} : n.operator === "empty" ? {
					type: "comparator",
					operator: "empty",
					left: e,
					right: null
				} : {
					type: "comparator",
					operator: n.operator,
					left: e,
					right: n.right
				};
			}(r, i))), t === n && (t = tl()), t;
		}())), t;
	}
	function tl() {
		let e, t, r;
		return e = I, (t = Y()) === n ? (I = e, e = n) : (Q(), (r = uc()) === n ? (I = e, e = n) : (Q(), du() === n ? (I = e, e = n) : (L = e, e = function(e) {
			return {
				type: "groupExpression",
				value: e
			};
		}(r)))), e === n && (e = nl()) === n && (e = sl()) === n && (e = I, (t = ou()) !== n && (L = e, t = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (e = t) === n && (e = I, (t = su()) !== n && (L = e, t = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (e = t) === n && (e = I, (t = q()) !== n && (L = e, t = {
			type: "value",
			value: null,
			subtype: "null"
		}), e = t))), e;
	}
	function nl() {
		let t, r, i;
		return t = I, (r = function() {
			let t, r;
			return t = I, e.substr(I, 6) === o ? (r = o, I += 6) : (r = n, B === 0 && W(O)), r !== n && (L = t, r = "length"), (t = r) === n && (t = I, e.substr(I, 5) === s ? (r = s, I += 5) : (r = n, B === 0 && W(k)), r !== n && (L = t, r = "count"), (t = r) === n && (t = I, e.substr(I, 5) === c ? (r = c, I += 5) : (r = n, B === 0 && W(A)), r !== n && (L = t, r = "match"), (t = r) === n && (t = I, e.substr(I, 6) === l ? (r = l, I += 6) : (r = n, B === 0 && W(st)), r !== n && (L = t, r = "search"), (t = r) === n && (t = I, e.substr(I, 5) === u ? (r = u, I += 5) : (r = n, B === 0 && W(ct)), r !== n && (L = t, r = "value"), t = r)))), t;
		}()) === n || Y() === n ? (I = t, t = n) : (Q(), (i = function() {
			let e, t, r, i, a, o, s, c;
			if (e = I, (t = rl()) !== n) {
				for (r = [], i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = rl()) === n ? (I = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = rl()) === n ? (I = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				L = e, e = function(e, t) {
					return [e, ...t.map((e) => e[3])];
				}(t, r);
			} else I = e, e = n;
			return e;
		}()) === n && (i = null), Q(), du() === n ? (I = t, t = n) : (L = t, t = function(e, t) {
			return {
				type: "functionCall",
				name: e,
				args: t || []
			};
		}(r, i))), t;
	}
	function rl() {
		let e;
		return (e = il()) === n && (e = ul()), e;
	}
	function il() {
		let t, r, i, a, o, s, c, l, u = I * 91 + 21, d = ec.get(u);
		if (d) return I = d.nextPos, d.result;
		if (t = I, (r = al()) !== n) {
			for (i = [], a = I, o = Q(), s = e.charAt(I), v.test(s) ? I++ : (s = n, B === 0 && W(lt)), s === n ? (I = a, a = n) : (c = Q(), (l = al()) === n ? (I = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = I, o = Q(), s = e.charAt(I), v.test(s) ? I++ : (s = n, B === 0 && W(lt)), s === n ? (I = a, a = n) : (c = Q(), (l = al()) === n ? (I = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			L = t, t = function(e, t) {
				return t.length === 0 ? e : at(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "+" ? "plus" : "minus",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else I = t, t = n;
		return ec.set(u, {
			nextPos: I,
			result: t
		}), t;
	}
	function al() {
		let t, r, i, a, o, s, c, l;
		if (t = I, (r = ol()) !== n) {
			for (i = [], a = I, o = Q(), s = e.charAt(I), y.test(s) ? I++ : (s = n, B === 0 && W(j)), s === n ? (I = a, a = n) : (c = Q(), (l = ol()) === n ? (I = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = I, o = Q(), s = e.charAt(I), y.test(s) ? I++ : (s = n, B === 0 && W(j)), s === n ? (I = a, a = n) : (c = Q(), (l = ol()) === n ? (I = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			L = t, t = function(e, t) {
				return t.length === 0 ? e : at(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "*" ? "multi" : "div",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else I = t, t = n;
		return t;
	}
	function ol() {
		let e, t;
		return e = I, Y() === n ? (I = e, e = n) : (Q(), (t = il()) === n ? (I = e, e = n) : (Q(), du() === n ? (I = e, e = n) : (L = e, e = function(e) {
			return {
				type: "groupOperation",
				value: e
			};
		}(t)))), e === n && (e = nl()) === n && (e = ll()) === n && (e = sl()), e;
	}
	function sl() {
		let t, r;
		return t = I, nu() === n || (r = cc()) === n ? (I = t, t = n) : (L = t, t = function(e) {
			return {
				type: "root",
				next: it(e)
			};
		}(r)), t === n && (t = I, function() {
			let t;
			return e.charCodeAt(I) === 64 ? (t = "@", I++) : (t = n, B === 0 && W(on)), t;
		}() === n || (r = cc()) === n ? (I = t, t = n) : (L = t, t = function(e) {
			return {
				type: "current",
				next: it(e)
			};
		}(r))), t;
	}
	function cl() {
		let t, r;
		return (t = function() {
			let t, r, i, a, o, s, c;
			return t = I, ed() === n ? (I = t, t = n) : (Q(), (r = Y()) === n ? (I = t, t = n) : (Q(), (i = uc()) === n ? (I = t, t = n) : (Q(), du() === n ? (I = t, t = n) : (a = I, B++, o = I, s = Q(), c = e.charAt(I), ne.test(c) ? I++ : (c = n, B === 0 && W(D)), c === n ? (I = o, o = n) : o = s = [s, c], B--, o === n ? a = n : (I = a, a = void 0), a === n ? (I = t, t = n) : (L = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(i)))))), t === n && (t = I, ed() === n ? (I = t, t = n) : (Q(), (r = uc()) === n ? (I = t, t = n) : (L = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(r)))), t;
		}()) === n && (t = function() {
			let e, t, r, i, a, o, s, c, l;
			return t = e = I, (r = rd()) === n ? (I = t, t = n) : (i = Q(), t = r = [r, i]), t === n && (t = null), (r = uu()) === n ? (I = e, e = n) : (i = Q(), a = I, (o = rd()) === n ? (I = a, a = n) : (s = Q(), a = o = [o, s]), a === n && (a = null), o = I, (s = uu()) === n ? (I = o, o = n) : (c = Q(), (l = rd()) === n && (l = null), o = s = [
				s,
				c,
				l
			]), o === n && (o = null), L = e, e = function(e, t, n) {
				return {
					type: "slices",
					start: e === null ? null : e[0],
					end: t === null ? null : t[0],
					step: n ? n[2] === null ? null : n[2] : null
				};
			}(t, a, o)), e;
		}()) === n && (t = I, (r = K()) !== n && (L = t, r = { type: "wildcard" }), (t = r) === n && (t = I, (r = rd()) !== n && (L = t, r = function(e) {
			return {
				type: "numericLiteral",
				value: e
			};
		}(r)), (t = r) === n && (t = I, (r = id()) !== n && (L = t, r = function(e) {
			return {
				type: "stringLiteral",
				value: $(e)
			};
		}(r)), (t = r) === n && (t = I, (r = function() {
			let t, r, i, a, o, s;
			if (i = r = t = I, a = e.charAt(I), re.test(a) ? I++ : (a = n, B === 0 && W(dt)), a !== n) {
				for (o = [], s = eu(); s !== n;) o.push(s), s = eu();
				i = a = [a, o];
			} else I = i, i = n;
			if ((r = i === n ? i : e.substring(r, I)) !== n && (L = t, r = function(e) {
				return $(e);
			}(r)), (t = r) === n) {
				if (r = t = I, i = [], a = e.charAt(I), ie.test(a) ? I++ : (a = n, B === 0 && W(en)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(I), ie.test(a) ? I++ : (a = n, B === 0 && W(en));
				else i = n;
				(r = i === n ? i : e.substring(r, I)) !== n && (L = t, r = function(e) {
					return $(e);
				}(r)), (t = r) === n && (t = I, (r = ou()) !== n && (L = t, r = "true"), (t = r) === n && (t = I, (r = su()) !== n && (L = t, r = "false"), (t = r) === n && (t = I, (r = q()) !== n && (L = t, r = "null"), t = r)));
			}
			return t;
		}()) !== n && (L = t, r = function(e) {
			return {
				type: "identifier",
				value: e
			};
		}(r)), t = r)))), t;
	}
	function ll() {
		let t, r;
		return t = I, (r = ul()) !== n && (L = t, r = function(e) {
			return {
				type: "value",
				subtype: "string",
				value: e
			};
		}(r)), (t = r) === n && (t = I, (r = function() {
			let t, r, i, a, o, s;
			if (B++, t = I, e.charCodeAt(I) === 45 ? (r = "-", I++) : (r = n, B === 0 && W(nn)), r === n && (r = null), function() {
				let t, r, i, a;
				if (e.charCodeAt(I) === 48 ? (t = "0", I++) : (t = n, B === 0 && W(eo)), t === n) {
					if (t = I, r = e.charAt(I), ue.test(r) ? I++ : (r = n, B === 0 && W(to)), r !== n) {
						for (i = [], a = e.charAt(I), S.test(a) ? I++ : (a = n, B === 0 && W(P)); a !== n;) i.push(a), a = e.charAt(I), S.test(a) ? I++ : (a = n, B === 0 && W(P));
						t = r = [r, i];
					} else I = t, t = n;
				}
				return t;
			}() !== n) {
				if (i = I, e.charCodeAt(I) === 46 ? (a = ".", I++) : (a = n, B === 0 && W(cn)), a !== n) {
					if (o = [], s = e.charAt(I), S.test(s) ? I++ : (s = n, B === 0 && W(P)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(I), S.test(s) ? I++ : (s = n, B === 0 && W(P));
					else o = n;
					o === n ? (I = i, i = n) : i = a = [a, o];
				} else I = i, i = n;
				i === n && (i = null), (a = function() {
					let t, r, i, a, o;
					if (t = I, r = e.charAt(I), C.test(r) ? I++ : (r = n, B === 0 && W(ro)), r !== n) {
						if (i = e.charAt(I), v.test(i) ? I++ : (i = n, B === 0 && W(lt)), i === n && (i = null), a = [], o = e.charAt(I), S.test(o) ? I++ : (o = n, B === 0 && W(P)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(I), S.test(o) ? I++ : (o = n, B === 0 && W(P));
						else a = n;
						a === n ? (I = t, t = n) : t = r = [
							r,
							i,
							a
						];
					} else I = t, t = n;
					return t;
				}()) === n && (a = null), L = t, t = function(e, t) {
					let n = parseFloat(tc());
					return !e && !t && (n < -0x1fffffffffffff || n > 0x1fffffffffffff) && nc("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
				}(i, a);
			} else I = t, t = n;
			return B--, t === n && (r = n, B === 0 && W(da)), t;
		}()) !== n && (L = t, r = function(e) {
			return {
				type: "value",
				subtype: "number",
				value: e
			};
		}(r)), (t = r) === n && (t = function() {
			let t, r;
			return t = I, function() {
				let t;
				return e.charCodeAt(I) === 123 ? (t = "{", I++) : (t = n, B === 0 && W(oi)), t;
			}() === n ? (I = t, t = n) : (Q(), (r = function() {
				let e, t, r, i, a, o, s, c;
				if (e = I, (t = dl()) !== n) {
					for (r = [], i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = dl()) === n ? (I = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = dl()) === n ? (I = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					L = e, e = function(e, t) {
						return [e, ...t.map((e) => e[3])];
					}(t, r);
				} else I = e, e = n;
				return e;
			}()) === n && (r = null), Q(), function() {
				let t;
				return e.charCodeAt(I) === 125 ? (t = "}", I++) : (t = n, B === 0 && W(si)), t;
			}() === n ? (I = t, t = n) : (L = t, t = function(e) {
				for (let [t] of e || []) $(t);
				return {
					type: "value",
					subtype: "object",
					value: Object.fromEntries(e || [])
				};
			}(r))), t;
		}()) === n && (t = function() {
			let e, t;
			return e = I, cu() === n ? (I = e, e = n) : (Q(), (t = function() {
				let e, t, r, i, a, o, s, c;
				if (e = I, (t = ll()) !== n) {
					for (r = [], i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = ll()) === n ? (I = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = I, a = Q(), (o = J()) === n ? (I = i, i = n) : (s = Q(), (c = ll()) === n ? (I = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					L = e, e = function(e, t) {
						return [e.value, ...t.map((e) => e[3].value)];
					}(t, r);
				} else I = e, e = n;
				return e;
			}()) === n && (t = null), Q(), lu() === n ? (I = e, e = n) : (L = e, e = function(e) {
				return {
					type: "value",
					subtype: "array",
					value: e || []
				};
			}(t))), e;
		}()) === n && (t = I, (r = ou()) !== n && (L = t, r = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (t = r) === n && (t = I, (r = su()) !== n && (L = t, r = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (t = r) === n && (t = I, (r = q()) !== n && (L = t, r = {
			type: "value",
			value: null,
			subtype: "null"
		}), t = r)))), t;
	}
	function ul() {
		let e, t;
		return B++, e = I, (t = id()) !== n && (L = e, t = t), e = t, B--, e === n && (t = n, B === 0 && W(ut)), e;
	}
	function dl() {
		let e, t, r;
		return e = I, (t = id()) === n ? (I = e, e = n) : (Q(), uu() === n ? (I = e, e = n) : (Q(), (r = ll()) === n ? (I = e, e = n) : (L = e, e = function(e, t) {
			return [e, t.value];
		}(t, r)))), e;
	}
	function eu() {
		let t, r, i, a;
		return t = e.charAt(I), ae.test(t) ? I++ : (t = n, B === 0 && W(tn)), t === n && (t = I, e.charCodeAt(I) === 45 ? (r = "-", I++) : (r = n, B === 0 && W(nn)), r === n ? (I = t, t = n) : (i = I, B++, a = e.charAt(I), oe.test(a) ? I++ : (a = n, B === 0 && W(rn)), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i])), t;
	}
	function tu() {
		let t, r;
		return t = I, (r = function() {
			let t, r, i, a, o;
			if (r = t = I, (i = td()) !== n) {
				for (a = [], o = nd(); o !== n;) a.push(o), o = nd();
				r = i = [i, a];
			} else I = r, r = n;
			return t = r === n ? r : e.substring(t, I);
		}()) !== n && (L = t, r = function(e) {
			return $(e);
		}(r)), (t = r) === n && (t = I, (r = ou()) !== n && (L = t, r = "true"), (t = r) === n && (t = I, (r = su()) !== n && (L = t, r = "false"), (t = r) === n && (t = I, (r = q()) !== n && (L = t, r = "null"), t = r))), t;
	}
	function nu() {
		let t;
		return e.charCodeAt(I) === 36 ? (t = "$", I++) : (t = n, B === 0 && W(an)), t;
	}
	function K() {
		let t;
		return e.charCodeAt(I) === 42 ? (t = "*", I++) : (t = n, B === 0 && W(ln)), t;
	}
	function ru() {
		let t;
		return e.substr(I, 2) === "&&" ? (t = "&&", I += 2) : (t = n, B === 0 && W(un)), t;
	}
	function iu() {
		let t;
		return e.substr(I, 2) === "||" ? (t = "||", I += 2) : (t = n, B === 0 && W(dn)), t;
	}
	function au() {
		let t;
		return e.charCodeAt(I) === 33 ? (t = "!", I++) : (t = n, B === 0 && W(er)), t;
	}
	function ou() {
		let t, r, i, a;
		return t = I, e.substr(I, 4) === g ? (r = g, I += 4) : (r = n, B === 0 && W(ri)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
	}
	function su() {
		let t, r, i, a;
		return t = I, e.substr(I, 5) === te ? (r = te, I += 5) : (r = n, B === 0 && W(ii)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
	}
	function q() {
		let t, r, i, a;
		return t = I, e.substr(I, 4) === _ ? (r = _, I += 4) : (r = n, B === 0 && W(ai)), r === n ? (I = t, t = n) : (i = I, B++, a = Z(), B--, a === n ? i = void 0 : (I = i, i = n), i === n ? (I = t, t = n) : t = r = [r, i]), t;
	}
	function cu() {
		let t;
		return e.charCodeAt(I) === 91 ? (t = "[", I++) : (t = n, B === 0 && W(ci)), t;
	}
	function lu() {
		let t;
		return e.charCodeAt(I) === 93 ? (t = "]", I++) : (t = n, B === 0 && W(li)), t;
	}
	function uu() {
		let t;
		return e.charCodeAt(I) === 58 ? (t = ":", I++) : (t = n, B === 0 && W(ui)), t;
	}
	function J() {
		let t;
		return e.charCodeAt(I) === 44 ? (t = ",", I++) : (t = n, B === 0 && W(di)), t;
	}
	function Y() {
		let t;
		return e.charCodeAt(I) === 40 ? (t = "(", I++) : (t = n, B === 0 && W(ea)), t;
	}
	function du() {
		let t;
		return e.charCodeAt(I) === 41 ? (t = ")", I++) : (t = n, B === 0 && W(ta)), t;
	}
	function ed() {
		let t;
		return e.charCodeAt(I) === 63 ? (t = "?", I++) : (t = n, B === 0 && W(na)), t;
	}
	function td() {
		let t, r, i;
		return t = e.charAt(I), le.test(t) ? I++ : (t = n, B === 0 && W(ca)), t === n && (t = I, r = e.charAt(I), b.test(r) ? I++ : (r = n, B === 0 && W(la)), r === n ? (I = t, t = n) : (i = e.charAt(I), x.test(i) ? I++ : (i = n, B === 0 && W(ua)), i === n ? (I = t, t = n) : t = r = [r, i])), t;
	}
	function nd() {
		let t;
		return (t = td()) === n && (t = e.charAt(I), S.test(t) ? I++ : (t = n, B === 0 && W(P))), t;
	}
	function rd() {
		let t, r, i, a, o, s;
		if (B++, t = I, e.charCodeAt(I) === 48 ? (r = "0", I++) : (r = n, B === 0 && W(eo)), r === n) {
			if (r = I, e.charCodeAt(I) === 45 ? (i = "-", I++) : (i = n, B === 0 && W(nn)), i === n && (i = null), a = e.charAt(I), ue.test(a) ? I++ : (a = n, B === 0 && W(to)), a !== n) {
				for (o = [], s = e.charAt(I), S.test(s) ? I++ : (s = n, B === 0 && W(P)); s !== n;) o.push(s), s = e.charAt(I), S.test(s) ? I++ : (s = n, B === 0 && W(P));
				r = i = [
					i,
					a,
					o
				];
			} else I = r, r = n;
		}
		return r !== n && (L = t, r = function() {
			let e = parseInt(tc(), 10);
			return (e < -0x1fffffffffffff || e > 0x1fffffffffffff) && nc("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
		}()), t = r, B--, t === n && (r = n, B === 0 && W(no)), t;
	}
	function id() {
		let t, r, i, a;
		if (B++, t = I, e.charCodeAt(I) === 34 ? (r = "\"", I++) : (r = n, B === 0 && W(io)), r !== n) {
			for (i = [], a = ad(); a !== n;) i.push(a), a = ad();
			e.charCodeAt(I) === 34 ? (a = "\"", I++) : (a = n, B === 0 && W(io)), a === n ? (I = t, t = n) : (L = t, t = i.join(""));
		} else I = t, t = n;
		if (t === n) {
			if (t = I, e.charCodeAt(I) === 39 ? (r = "'", I++) : (r = n, B === 0 && W(ao)), r !== n) {
				for (i = [], a = od(); a !== n;) i.push(a), a = od();
				e.charCodeAt(I) === 39 ? (a = "'", I++) : (a = n, B === 0 && W(ao)), a === n ? (I = t, t = n) : (L = t, t = i.join(""));
			} else I = t, t = n;
		}
		return B--, t === n && (r = n, B === 0 && W(ut)), t;
	}
	function ad() {
		let t, r, i;
		return r = t = I, B++, i = e.charAt(I), de.test(i) ? I++ : (i = n, B === 0 && W(oo)), B--, i === n ? r = void 0 : (I = r, r = n), r === n || (i = sd()) === n ? (I = t, t = n) : (L = t, t = i), t === n && (t = I, e.charCodeAt(I) === 92 ? (r = "\\", I++) : (r = n, B === 0 && W(N)), r === n ? (I = t, t = n) : (e.charCodeAt(I) === 34 ? (i = "\"", I++) : (i = n, B === 0 && W(io)), i === n ? (I = t, t = n) : (L = t, t = "\"")), t === n && (t = I, e.charCodeAt(I) === 92 ? (r = "\\", I++) : (r = n, B === 0 && W(N)), r === n || (i = cd()) === n ? (I = t, t = n) : (L = t, t = i))), t;
	}
	function od() {
		let t, r, i;
		return r = t = I, B++, i = e.charAt(I), et.test(i) ? I++ : (i = n, B === 0 && W(so)), B--, i === n ? r = void 0 : (I = r, r = n), r === n || (i = sd()) === n ? (I = t, t = n) : (L = t, t = i), t === n && (t = I, e.charCodeAt(I) === 92 ? (r = "\\", I++) : (r = n, B === 0 && W(N)), r === n ? (I = t, t = n) : (e.charCodeAt(I) === 39 ? (i = "'", I++) : (i = n, B === 0 && W(ao)), i === n ? (I = t, t = n) : (L = t, t = "'")), t === n && (t = I, e.charCodeAt(I) === 92 ? (r = "\\", I++) : (r = n, B === 0 && W(N)), r === n || (i = cd()) === n ? (I = t, t = n) : (L = t, t = i))), t;
	}
	function sd() {
		let t, r, i, a;
		return t = e.charAt(I), tt.test(t) ? I++ : (t = n, B === 0 && W(co)), t === n && (r = t = I, i = e.charAt(I), b.test(i) ? I++ : (i = n, B === 0 && W(la)), i === n ? (I = r, r = n) : (a = e.charAt(I), x.test(a) ? I++ : (a = n, B === 0 && W(ua)), a === n ? (I = r, r = n) : r = i = [i, a]), t = r === n ? r : e.substring(t, I)), t;
	}
	function cd() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = I, e.charCodeAt(I) === 92 ? (r = "\\", I++) : (r = n, B === 0 && W(N)), r !== n && (L = t, r = "\\"), (t = r) === n && (t = I, e.charCodeAt(I) === 47 ? (r = "/", I++) : (r = n, B === 0 && W(ia)), r !== n && (L = t, r = "/"), (t = r) === n && (t = I, e.charCodeAt(I) === 98 ? (r = "b", I++) : (r = n, B === 0 && W(lo)), r !== n && (L = t, r = "\b"), (t = r) === n && (t = I, e.charCodeAt(I) === 102 ? (r = "f", I++) : (r = n, B === 0 && W(uo)), r !== n && (L = t, r = "\f"), (t = r) === n && (t = I, e.charCodeAt(I) === 110 ? (r = "n", I++) : (r = n, B === 0 && W(es)), r !== n && (L = t, r = "\n"), (t = r) === n && (t = I, e.charCodeAt(I) === 114 ? (r = "r", I++) : (r = n, B === 0 && W(ts)), r !== n && (L = t, r = "\r"), (t = r) === n && (t = I, e.charCodeAt(I) === 116 ? (r = "t", I++) : (r = n, B === 0 && W(ns)), r !== n && (L = t, r = "	"), (t = r) === n && (t = I, e.charCodeAt(I) === 117 ? (r = "u", I++) : (r = n, B === 0 && W(rs)), r === n ? (I = t, t = n) : (a = i = I, o = e.charAt(I), w.test(o) ? I++ : (o = n, B === 0 && W(is)), o === n ? (I = a, a = n) : (s = e.charAt(I), T.test(s) ? I++ : (s = n, B === 0 && W(as)), s === n || (c = X()) === n || (l = X()) === n ? (I = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		]), (i = a === n ? a : e.substring(i, I)) === n ? (I = t, t = n) : (e.substr(I, 2) === "\\u" ? (a = "\\u", I += 2) : (a = n, B === 0 && W(os)), a === n ? (I = t, t = n) : (s = o = I, c = e.charAt(I), w.test(c) ? I++ : (c = n, B === 0 && W(is)), c === n ? (I = s, s = n) : (l = e.charAt(I), nt.test(l) ? I++ : (l = n, B === 0 && W(ss)), l === n || (u = X()) === n || (d = X()) === n ? (I = s, s = n) : s = c = [
			c,
			l,
			u,
			d
		]), (o = s === n ? s : e.substring(o, I)) === n ? (I = t, t = n) : (L = t, t = function(e, t) {
			return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
		}(i, o))))), t === n && (t = I, e.charCodeAt(I) === 117 ? (r = "u", I++) : (r = n, B === 0 && W(rs)), r === n ? (I = t, t = n) : (a = i = I, (o = X()) === n || (s = X()) === n || (c = X()) === n || (l = X()) === n ? (I = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		], (i = a === n ? a : e.substring(i, I)) === n ? (I = t, t = n) : (L = I, a = function(e) {
			let t = parseInt(e, 16);
			return t >= 55296 && t <= 57343;
		}(i), (a = a ? n : void 0) === n ? (I = t, t = n) : (L = t, t = function(e) {
			return String.fromCharCode(parseInt(e, 16));
		}(i)))))))))))), t;
	}
	function X() {
		let t;
		return t = e.charAt(I), E.test(t) ? I++ : (t = n, B === 0 && W(cs)), t;
	}
	function Z() {
		let t;
		return t = e.charAt(I), ae.test(t) ? I++ : (t = n, B === 0 && W(tn)), t;
	}
	function Q() {
		let t, r;
		for (B++, t = [], r = e.charAt(I), rt.test(r) ? I++ : (r = n, B === 0 && W(F)); r !== n;) t.push(r), r = e.charAt(I), rt.test(r) ? I++ : (r = n, B === 0 && W(F));
		return B--, t;
	}
	function $(e) {
		return e.length > 1e3 && nc("Member name too long (maximum 1000 characters)"), e;
	}
	V = a();
	let ld = V !== n && I === e.length;
	function ud() {
		throw V !== n && I < e.length && W({ type: "end" }), function(e, t, n) {
			return new ot(ot.buildMessage(e, t), e, t, n);
		}(ds, z < e.length ? rc(z) : null, z < e.length ? oc(z, z + 1) : oc(z, z));
	}
	if (t.peg$library) return {
		peg$result: V,
		peg$currPos: I,
		peg$FAILED: n,
		peg$maxFailExpected: ds,
		peg$maxFailPos: z,
		peg$success: ld,
		peg$throw: ld ? void 0 : ud
	};
	if (ld) return V;
	ud();
}
var ct = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), lt = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, j = (e) => {
	throw new le(1, 1, e);
}, ut = (e) => e.type === "root" || e.type === "current", dt = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
}, en = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), tn = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), nn = (e) => e >= 55296 && e <= 56319, rn = (e) => e >= 56320 && e <= 57343, an = (e) => e !== void 0 && e >= "0" && e <= "9", on = (e, t) => {
	let n = e.charCodeAt(t);
	return nn(n) && rn(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : nn(n) || rn(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, sn = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !en.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, cn = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return tn.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, ln = (e, t) => {
	let n = e[t];
	return n === "\\" ? sn(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : on(e, t);
}, un = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = cn(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = ln(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = ln(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, dn = (e, t) => {
	let n = t + 1, r = n;
	for (; an(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; an(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, er = (e) => {
	let t = "", n = 0, r = !1, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		switch (a) {
			case "|":
				t += "|", r = !1, i++;
				continue;
			case "(":
				n++, t += "(", r = !1, i++;
				continue;
			case ")":
				if (n === 0) return null;
				n--, t += ")", r = !0, i++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!r) return null;
				t += a, r = !1, i++;
				continue;
			case "{": {
				let n = r ? dn(e, i) : null;
				if (n === null) return null;
				t += n.text, r = !1, i += n.length;
				continue;
			}
			case ".":
				t += ".", i++;
				break;
			case "[": {
				let n = un(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
				break;
			}
			case "\\":
				if (e[i + 1] === "p" || e[i + 1] === "P") {
					let n = cn(e, i);
					if (n === null) return null;
					t += n.text, i += n.length;
				} else {
					let n = sn(e, i);
					if (n === null) return null;
					t += n.text === "\\-" ? "-" : n.text, i += n.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let n = on(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
			}
		}
		r = !0;
	}
	return n === 0 ? t : null;
}, tr = 1e3, nr = 1e3, rr = 16, ir = /^[dgimsuy]*$/, ar = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, M = class extends Error {}, or = 0, sr = 1, cr = 2, lr = 3, ur = 4, dr = 5, ei = oe(2, 31) - 1, ti = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > ei - t - 2 || r.step > ei - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, ni = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), ri = /^\{(\d+)(?:,(\d*))?\}/, ii = /^[0-9a-fA-F]{4}/, ai = /^\(\?([ims]*)(?:-([ims]*))?:/, oi = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, si = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new M("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = ai.exec(e.slice(t, t + 12));
				if (!r) throw new M("lookaround or named group");
				let i = ce({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new M("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new M("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new M("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(ni.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new M("trailing backslash");
		if (r === "b" || r === "B") throw new M("word boundary");
		if (r >= "1" && r <= "9") throw new M("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new M("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && ii.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (ii.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = 1e400, this.i++;
		else if (n === "+") r = 1, i = 1e400, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = ri.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? 1e400 : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > tr || i !== 1e400 && i > tr) throw new M("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, ci = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= tr) throw new M("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(dr);
	}
	compile(e) {
		if (++this.work > 4 * tr) throw new M("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(or, this.atomId(e));
				return;
			case "bol":
				this.emit(lr, +!!e.multiline);
				return;
			case "eol":
				this.emit(ur, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(sr);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(cr)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === 1e400) {
					let t = this.emit(sr);
					this.x[t] = t + 1, this.compile(e.node), this.emit(cr, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(sr);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
		}
	}
}, li = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new si(e, r, t, n).parse(), a = new ci(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, ui = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: ee, stack: h, atomGen: g, atomHit: te } = r, _ = r.gen, ne = r.step;
	r.gen = _ + t.length + 2, r.step = ne + t.length + 2;
	let v = 0, y = !1, re = (e, n, r) => {
		let s = 0;
		h[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = h[--s];
			if (ee[r] !== _) switch (ee[r] = _, ++c === 64 && (u(c), c = 0), i[r]) {
				case or:
					e[n++] = r;
					break;
				case dr: return u(c), y = !0, n;
				case cr:
					h[s++] = a[r];
					break;
				case sr:
					h[s++] = o[r], h[s++] = a[r];
					break;
				case lr:
					(v === 0 || a[r] === 1 && oi(t.charCodeAt(v - 1))) && (h[s++] = r + 1);
					break;
				case ur: (v === t.length || a[r] === 1 && oi(t.charCodeAt(v))) && (h[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (_++, p = re(d, 0, 0), y) return !0;
	for (; v < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(v) : t.charCodeAt(v)) > 65535 ? 2 : 1, n = t.slice(v, v + e), r = ne + v + 1;
		_++, m = 0, v += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (g[i] !== r) {
				g[i] = r;
				let e = s[i];
				te[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (te[i] === 1 && (m = re(f, m, t + 1), y)) return !0;
		}
		if (!l && (m = re(f, m, 0), y)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, di = (e, t, n) => {
	let r = ti(e, t.length);
	try {
		return ui(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, ea = 256, ta = /* @__PURE__ */ new Map(), na = 0, ra = (e, t, n, r, i = !1) => {
	if (e.length > nr || t.length > 7 || !ir.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = ta.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = ar(s) > rr ? null : li(n ? `^(?:${s})$` : s, t, i);
	na >= ea && (ta.clear(), na = 0);
	let l = ta.get(s);
	return l === void 0 && ta.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), na++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, ia = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), di(e, t, n);
}, aa = class {
	constructor(e) {
		this.nodes = e;
	}
}, N = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, oa = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !N(e);
}, sa = 256, ca = /* @__PURE__ */ new Map(), la = (e, t) => {
	let n = ca.get(e);
	return n === void 0 && (n = oa(e), ca.size >= sa && ca.clear(), ca.set(Array.from(e).join(""), n)), t(e.length), n;
}, ua = /* @__PURE__ */ new Map(), P = (e, t) => {
	let n = ua.get(e);
	return n === void 0 && ((n = er(e)) !== null && (n = Array.from(n).join("")), ua.size >= sa && ua.clear(), ua.set(Array.from(e).join(""), n)), t(e.length), n;
}, da = 256, eo = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > nr) c = null;
		else if (o) {
			let n = P(e, i);
			c = n === null ? null : ra(n, t, r, i, !0);
		} else c = la(e, i) ? ra(e, t, r, i) : null;
		s !== void 0 && (s.size >= da && s.clear(), s.set(a, c));
	}
	return c !== null && ia(c, n, i);
}, to = {
	length: (e, t) => {
		let n = e[0];
		if (k(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (E(n)) return T(n);
		if (D(n)) {
			let e = w(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !k(r) || !k(i) ? !1 : eo(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !k(r) || !k(i) ? !1 : eo(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, no = (e, t, n = x) => e === void 0 && t === void 0 || ue(e, t, n), ro = (e, t, n = x) => !ue(e, t, n), io = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, ao = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return io(n) - io(i);
	}
	return e.length - t.length;
}, oo = (e, t, n = x) => O(e) && O(t) ? e < t : k(e) && k(t) ? (n(Math.min(e.length, t.length)), ao(e, t) < 0) : !1, so = (e, t, n = x) => oo(e, t, n) || no(e, t, n), co = (e, t, n = x) => O(e) && O(t) ? e > t : k(e) && k(t) ? (n(Math.min(e.length, t.length)), ao(e, t) > 0) : !1, lo = (e, t, n = x) => co(e, t, n) || no(e, t, n), uo = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, es = (e, t, n) => {
	let r = T(e);
	for (let i = 0; i < r; i++) {
		let r = de(e, i);
		if (n(1 + uo(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, ts = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, ns = (e) => typeof e == "string" && e.length + 1 > et, rs = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = T(e);
	for (let n = 0; n < a; n++) {
		let r = de(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), ns(r) ? i.long.push(r) : i.set.add(ts(r));
	}
	return n?.set(e, i), i;
}, is = ({ set: e, long: t }, n, r) => {
	if (ns(n)) {
		for (let e of t) if (r(1 + uo(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(ts(n)));
}, as = (e, t, n) => {
	let r = T(e);
	for (let i = 0; i < r; i++) if (n(), C(e, i) && t(e[i])) return !0;
	return !1;
}, os = {
	eq: no,
	ne: ro,
	lt: oo,
	le: so,
	gt: co,
	ge: lo,
	in: (e, t, n = x) => E(t) ? es(t, e, n) !== -1 : !1,
	nin: (e, t, n = x) => E(t) ? es(t, e, n) === -1 : !1,
	subsetof: (e, t, n = x, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = rs(t, n, r);
		return !as(e, (e) => !is(i, e, n), n);
	},
	anyof: (e, t, n = x, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = rs(t, n, r);
		return as(e, (e) => is(i, e, n), n);
	},
	noneof: (e, t, n = x, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = rs(t, n, r);
		return !as(e, (e) => is(i, e, n), n);
	},
	sizeof: (e, t) => !E(e) && !k(e) || !E(t) && !k(t) ? !1 : (E(e) ? T(e) : e.length) === (E(t) ? T(t) : t.length),
	size: (e, t) => !E(e) && !k(e) || !O(t) ? !1 : (E(e) ? T(e) : e.length) === t
}, ss = (e, t, n, r = x, i) => !k(e) || !k(t) ? !1 : eo(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), cs = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), F = (e, t) => e.concat(`[${t}]`), ls = (e, t) => e < 0 ? t + e : e, us = (e, t) => {
	let n = T(e), r = ls(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: C(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, I = (e, t) => {
	for (let n of t) e.push(n);
}, L = 1e6, R = 100, z = 1e6, ds = 20, B = 1e4, ec = 1e4, V = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					C(n, r) && this.visit(n[r]);
				} else if (C(n, t)) this.visit(n[t]);
				else if (++e.holes > ec) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!C(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), E(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: T(e),
				i: 0,
				holes: 0
			});
			else if (D(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, tc = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, cs(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = cs(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = T(e);
			for (let r = 0; r < n; r++) this.tick(), C(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new V(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(B, Math.ceil((this.retained - this.retainedLimit) / ds))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new b(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(L, R * e.weight) + t, this.retainedLimit = Math.max(z, ds * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new V(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(B, Math.ceil((this.steps - this.stepLimit) / R))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new b(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!D(e)) return;
			let r = this.canonicalName(n, n.value);
			if (C(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (E(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: F(t, r)
					});
				}), n;
			}
			if (D(e)) {
				let n = w(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) C(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!E(e)) return;
			let r = us(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: F(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (E(e)) {
				let r = us(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: F(t, r.index)
				} : void 0;
			}
			if (D(e)) {
				let r = String(n.value);
				return C(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!E(e)) return [];
			let r = T(e), i = n.step ?? 1, a, o, s, c;
			if (i === 0) return [];
			i > 0 ? (a = n.start === null ? 0 : ls(n.start, r), o = n.end === null ? r : ls(n.end, r)) : (a = n.start === null ? r - 1 : ls(n.start, r), o = n.end === null ? -r - 1 : ls(n.end, r)), i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: C(e, u) ? e[u] : void 0,
				paths: F(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (D(e.value)) {
						let t = this.handleIdentifier(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (D(e.value)) {
						let t = this.handleStringLiteral(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (E(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					I(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": I(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						A(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						I(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						I(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						A(e) && (this.retain(), n.push(e));
					}
				}
				if (D(e)) {
					let t = w(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else E(e) && i.push({
					parent: a,
					keys: null,
					length: T(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!C(n, t)) continue;
						a = {
							value: n[t],
							paths: F(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!C(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!O(i) || !O(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return O(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return !E(n) && !k(n) ? !1 : (E(n) ? T(n) : n.length) === 0;
			if (t.operator === "reg") return ss(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = os[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new aa(r.value) : new aa(A(r?.value) ? [r?.value] : []);
			}), i = to[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : A(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : A(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (E(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: F(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (D(n)) {
						let i = w(n);
						this.tick(i.length);
						for (let a of i) {
							if (!C(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!A(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) I(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw nt(e) ? new b("Query is nested too deeply") : rt(e) ? new b("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? L, this.retainedLimit = this.adaptiveLimit ? z : 1e400;
	}
}, nc = (e, t, n) => {
	let r = function(e) {
		let t;
		try {
			t = st(e);
		} catch (e) {
			if (nt(e)) throw new le(1, 1, "Expression is nested too deeply");
			if (e instanceof RangeError) throw new le(1, 1, "Expression is too large to parse");
			if (e && typeof e == "object" && "location" in e && "message" in e) {
				let t = e;
				throw new le(t.location.start.line, t.location.start.column, t.message);
			}
			throw e;
		}
		return function(e) {
			let t = [{
				node: e,
				context: "nodes"
			}], n = (e) => {
				for (let n = e.next; n; n = n.next) {
					let e = n.value;
					if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
					let r = e.value, i = r.type === "unions" ? r.values : [r];
					for (let e of i) e.type === "filterExpression" && t.push({
						node: e.value,
						context: "test"
					});
				}
			};
			for (; t.length > 0;) {
				let { node: e, context: r } = t.pop();
				if (typeof e != "object" || !e) continue;
				let i = e;
				if (ut(i)) r === "value" && !dt(i) && j("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
				else switch (r === "nodes" && j(`Expected a query, found ${String(i.type)}`), i.type) {
					case "logicalExpression":
					case "notExpression":
					case "groupExpression":
						i.type === "logicalExpression" ? t.push({
							node: i.left,
							context: "test"
						}, {
							node: i.right,
							context: "test"
						}) : t.push({
							node: i.value,
							context: "test"
						});
						break;
					case "comparator": {
						let e = ct.has(i.operator) ? "value" : "any";
						t.push({
							node: i.left,
							context: e
						}), i.operator !== "reg" && t.push({
							node: i.right,
							context: e
						});
						break;
					}
					case "functionCall": {
						let e = i.name, n = lt[e], a = i.args;
						a.length !== n.args.length && j(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && j(`The result of ${e}() must be compared`), r === "value" && n.logical && j(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
							node: e,
							context: n.args[r]
						}));
						break;
					}
					case "operation":
						t.push({
							node: i.left,
							context: "value"
						}, {
							node: i.right,
							context: "value"
						});
						break;
					case "groupOperation":
						t.push({
							node: i.value,
							context: r === "any" ? "any" : "value"
						});
						break;
					case "value": r === "test" && j("A literal must be compared");
				}
			}
		}(t), t;
	}(t), i = new tc(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? i === void 0 ? [] : [i.value] : i?.value;
}, rc = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = nc(e, i, n);
		A(t) && r.push(t);
	}
	return r;
}, H = (e, t, n = {}) => {
	try {
		return E(t) ? rc(e, t, n) : nc(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/applyStaticInstruction.js
U = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, ic = (e, t, n = !1) => {
	let r = g[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = H(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, U[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, ac = (e, t) => {
	if (!((e) => typeof e == "object" && !!e && !Array.isArray(e))(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = G(t, i);
	return n;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/forChildren/index.js
oc = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => G(t, e));
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/commonReplace.js
W = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/guard/index.js
sc = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/meta.js
cc = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/index.js
lc = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: cc,
		applyTemplate: e
	});
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/index.js
G = (e, t, n) => {
	n && console.log("localElement, localTemplate : ", e, t), sc(e, t, n);
	let r = structuredClone(t);
	return typeof r == "string" ? W(r, e) : (typeof r != "object" || !r || ("textContent" in r && (r.textContent = ((e, t, n) => W(e, t, n))(r?.textContent, e, n)), "attributes" in r && (r.attributes = ac(r?.attributes, e)), "children" in r && (r.children = oc(r?.children, e))), r);
};
lc(G);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var uc = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/meta.js
dc = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/index.js
el = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: dc,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/index.js
tl = (e, t, n) => {
	let r = t;
	return uc(e, r, n), e.map((e) => G(e, r, n));
}, nl = (e, t) => (uc(e, t), e.map((e) => G(e, e[t])));
el(nl, tl);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var rl = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = G(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? tl(a, r) : [], i;
}), il = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => rl({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), al = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return rl({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/buildResult.js
ol = {
	applyTemplate: (e, t) => G(t, g[e.templateKey]),
	fromCollection: (e, t) => tl(t, g[e.templateKey]),
	rowOnColumn: (e, t) => il({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => al({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	})
}, sl = (e, t) => {
	let n = ol[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/readSource.js
cl = {
	applyTemplate: (e, t) => H(t, e.sourcePath),
	fromCollection: (e, t) => H(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	})
}, ll = (e, t) => {
	let n = cl[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/writeResult.js
ul = (e, t, n) => {
	let r = H(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0] ?? (Array.isArray(t.base) ? t.base : null);
	r && (e.func === "applyTemplate" ? r.push(n) : r.push(...n));
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/registerGlobal/meta.js
dl = {
	name: "json-renderers-run-instructions-steps-single",
	version: "1.5.1"
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/registerGlobal/index.js
eu = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps.single = {
		meta: dl,
		runInstructions: e
	});
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/index.js
tu = (e, t, n = !1) => {
	if (n && console.log("start : ", e, t), e.skipIf && H(t.base, e.skipIf, { returnArray: !0 }).length > 0) return t;
	if (e.func === null) return ic(e, t, n);
	let r = ll(e, t);
	n && console.log("source : ", r);
	let i = sl(e, r);
	return n && console.log("result : ", i), ul(e, t, i), n && console.log("state : ", t), t;
};
eu(tu);
// node_modules/json-renderers-run-instructions-steps/src/v20/single/index.js
var nu = (e, t, n = !1) => {
	let r = c[e];
	if (!r) throw Error(`Single instruction not found: ${e}`);
	return tu(v(e, r), t, n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/error.js
K = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/func.js
ru = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), iu = (e, t, n) => {
	let r = (t) => K(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), ru.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/destinationPath.js
au = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), ou = (e, t, n) => {
	let r = (t) => K(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !au.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, su = (e, t, n) => {
	let r = (t) => K(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), g[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/sourcePath.js
q = (e) => typeof e == "string" && e.trim().length > 0, cu = (e, t, n) => {
	let r = (t) => K(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		q(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), q(i.rows) && q(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/index.js
lu = (e, t, n = { type: "single" }) => (iu(e, t, n), ou(e, t, n), su(e, t, n), cu(e, t, n), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guardMultiSteps.js
uu = (e, t) => {
	if (!Array.isArray(t)) throw Error(`Multi instruction not found: ${e}`);
	return t.forEach((t, n) => {
		lu(e, t, {
			type: "multi",
			stepIndex: n
		});
	}), t;
}, 
// node_modules/declarative-instructions-multi/src/v4/index.js
J = {
	"options-serial": [
		{
			narration: "Prepend the serial column width to the table colgroup.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForSerial",
			func: null
		},
		{
			narration: "Prepend the serial header cell to the table header row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		},
		{
			narration: "Prepend the serial number cell into each table body row.",
			destinationPath: {
				action: "unshiftSerialToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "buildBodyCell",
			func: null
		},
		{
			narration: "Prepend the serial footer cell to the table footer row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		}
	],
	"options-options-showButton": [
		{
			narration: "Append the options column width to the table colgroup.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForOption",
			func: null
		},
		{
			narration: "Append the options header cell to the table header row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForOption",
			func: null
		},
		{
			narration: "Append the options button cell into each table body row.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsButtonCell",
			func: null
		},
		{
			narration: "Append the options footer cell to the table footer row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "tdWithButtonSaveWarning",
			func: null
		}
	],
	"options-options-showEditButton": [
		{
			narration: "Append edit column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForEditOption",
			func: null
		},
		{
			narration: "Append edit header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForEditOption",
			func: null
		},
		{
			narration: "Append edit button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsEditButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the edit action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"options-options-showDeleteButton": [
		{
			narration: "Append delete column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForDeleteOption",
			func: null
		},
		{
			narration: "Append delete header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForDeleteOption",
			func: null
		},
		{
			narration: "Append delete button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsDeleteButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the delete action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"card-with-footer": [
		{
			narration: "Build card header content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardHeaderTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card body content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardBodyTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card footer content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardFooterTemplate",
			func: "applyTemplate"
		}
	],
	"table-search-toolbar": [
		{
			narration: "Insert the search toolbar frame before the table.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base.children"
			},
			sourcePath: null,
			templateKey: "searchToolbar",
			func: null,
			skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
		},
		{
			narration: "Insert the search label into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchLabel",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'table-title']"
		},
		{
			narration: "Insert the search helper text into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchHelper",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'search-feedback']"
		},
		{
			narration: "Insert the search input into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchInput",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'tableSearch']"
		}
	]
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/applyStaticInstruction.js
Y = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, du = (e, t, n = !1) => {
	let r = g[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = H(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, Y[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/buildResult.js
ed = {
	applyTemplate: (e, t) => G(t, g[e.templateKey]),
	fromCollection: (e, t) => tl(t, g[e.templateKey]),
	rowOnColumn: (e, t) => il({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => al({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	}),
	loopWithIndividualTemplate: (e, t) => nl(t, g[e.templateKey])
}, td = (e, t) => {
	let n = ed[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/readSource.js
nd = {
	applyTemplate: (e, t) => H(t, e.sourcePath),
	fromCollection: (e, t) => H(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	})
}, rd = (e, t) => {
	let n = nd[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/writeResult.js
id = (e, t, n) => {
	let r = H(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	e.func === "applyTemplate" ? r[0]?.push(n) : r[0]?.push(...n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/index.js
ad = (e, t, n = !1) => e.skipIf && H(t.base, e.skipIf, { returnArray: !0 }).length > 0 ? t : e.func === null ? du(e, t, n) : (id(e, t, td(e, rd(e, t))), n && console.log("state : ", t), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStepsInOrder.js
od = (e, t, n = !1) => {
	for (let r of e) ad(r, t, n);
	return t;
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/executeStep.js
sd = {
	single: nu,
	multi: (e, t, n = !1) => od(uu(e, ((e) => J[e])(e)), t, n)
}, cd = (e, t, n = !1) => {
	if (!e || typeof e != "object") throw Error(`Invalid instruction descriptor: expected { type, key }, got ${String(e)}`);
	let { type: r, key: i } = e, a = sd[r];
	if (!a) throw Error(`Unsupported instruction type "${r}" for key "${i}". Expected "single" or "multi".`);
	return a(i, t, n);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/registerGlobal/meta.js
X = {
	name: "json-renderers-run-instructions-steps",
	version: "1.20.1"
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/registerGlobal/index.js
Z = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps = {
		meta: X,
		runInstructions: e
	});
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/index.js
Q = ({ instructions: e = [], base: t, data: n, showLog: r = !1 } = {}) => (e.forEach((e) => {
	cd(e, {
		base: t,
		data: n
	}, r);
}), t);
Z(Q);
// node_modules/json-renderers-run-instructions/src/v25/runOptions/index.js
var $ = (e) => typeof e == "object" && !!e && !Array.isArray(e), ld = Array.from(/* @__PURE__ */ new Set([...Object.keys(c), ...Object.keys(J)])), ud = (e) => c[e] === void 0 ? J[e] === void 0 ? null : {
	type: "multi",
	key: e
} : {
	type: "single",
	key: e
}, dd = ({ node: e, prefix: t, sequence: n, seen: r }) => {
	let i = (e) => {
		if (!e) return;
		let t = `${e.type}:${e.key}`;
		r.has(t) || (r.add(t), n.push(e));
	};
	for (let [a, o] of Object.entries(e)) {
		if (o === !1 || o == null) continue;
		let e = `${t}-${a}`;
		if (i(ud(e)), $(o)) dd({
			node: o,
			prefix: e,
			sequence: n,
			seen: r
		});
		else if (o === !0) {
			let t = `${e}-`;
			for (let e of ld) e.startsWith(t) && i(ud(e));
		}
	}
}, ef = ({ options: e = {} } = {}) => {
	if (!$(e)) return [];
	let t = [];
	return dd({
		node: e,
		prefix: "options",
		sequence: t,
		seen: /* @__PURE__ */ new Set()
	}), t;
}, 
// node_modules/json-renderers-run-instructions/src/v25/registerGlobal/meta.js
tf = {
	name: "json-renderers-run-instructions",
	version: "1.25.1"
}, 
// node_modules/json-renderers-run-instructions/src/v25/registerGlobal/index.js
nf = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.render = {
		meta: tf,
		renderFunc: e
	});
}, 
// node_modules/json-renderers-run-instructions/src/v25/index.js
rf = (e) => {
	if (!e.baseFromSpec) return [];
	let t = s[e.baseFromSpec];
	if (t === void 0) throw Error(`Base spec not found: ${e.baseFromSpec}`);
	return structuredClone(t);
}, af = ({ instructionMainKey: e, instructionSubKey: t, data: n, options: r, showLog: i = !1 } = {}) => {
	let a = o[e]?.[t];
	if (!a) throw Error(`Definition not found: ${e}.${t}`);
	i && console.log("[v25] json-renderers-run-instructions : ", e, t);
	let s = rf(a), c = a["instructions-type"] ?? [], l = r ? ef({ options: r }) : [], u = [...c, ...l];
	return i && console.log("[v25] instructions : ", u), Q({
		instructions: u,
		base: s,
		data: n,
		showLog: i
	});
};
nf(af);
// node_modules/@keshavsoft/json-to-dom/src/v43/register/meta.js
var of = {
	version: "42.1.4",
	name: "json-to-dom"
}, 
// node_modules/@keshavsoft/json-to-dom/src/v43/register/index.js
sf = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.jsonToDom ??= {}, globalThis.ks.jsonToDom.meta = of, globalThis.ks.jsonToDom.appendToDom = e);
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/meta.js
cf = {
	version: "1.13.1",
	description: "JSON-to-DOM engine powered by decoupled external-action traversal engine"
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/registerGlobal.js
lf = (e) => {
	if (typeof globalThis > "u" || typeof e != "function") return;
	globalThis.ks ??= {};
	let t = {
		meta: cf,
		buildSpecElement: e
	};
	globalThis.ks["json-to-tag"] = t, globalThis.ks.jsonToTag = t;
}, 
// node_modules/json-traversal/src/v20/traverse/traverseArray.js
uf = ({ inItems: e, inFunc: t }) => {
	let n = t;
	return Array.isArray(e) ? e.map((e) => ep({
		inSpec: e,
		inFunc: n
	})).flat(1e400).filter(Boolean) : [];
}, 
// node_modules/json-traversal/src/v20/traverse/traverseObject.js
df = ({ inSpec: e, inFunc: t }) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let n = typeof t == "function" ? t(e) : null;
	if (Array.isArray(e.children)) {
		let r = uf({
			inItems: e.children,
			inFunc: t
		});
		if (n && typeof n.append == "function" && Array.isArray(r)) {
			let e = r.filter(Boolean);
			e.length && n.append(...e);
		}
	}
	return n;
}, 
// node_modules/json-traversal/src/v20/traverse/index.js
ep = ({ inSpec: e, inFunc: t }) => e == null ? null : typeof Node < "u" && e instanceof Node ? e : Array.isArray(e) ? uf({
	inItems: e,
	inFunc: t
}) : typeof e == "object" ? df({
	inSpec: e,
	inFunc: t
}) : typeof e == "string" || typeof e == "number" ? typeof document < "u" ? document.createTextNode(String(e)) : String(e) : null, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/createElement.js
tp = "http://www.w3.org/2000/svg", np = /* @__PURE__ */ new Set(/* @__PURE__ */ "svg.path.symbol.use.g.circle.ellipse.rect.line.polyline.polygon.text.tspan.defs.clippath.mask.pattern.marker.lineargradient.radialgradient.stop.image.filter.fegaussianblur.femerge.femergenode".split(".")), rp = ({ inTagName: e }) => {
	let t = e?.toLowerCase();
	if (!t) return null;
	if (t === "checkbox") {
		let e = document.createElement("input");
		return e.type = "checkbox", e;
	}
	return np.has(t) ? document.createElementNS(tp, t) : document.createElement(t);
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyTextContent.js
ip = ({ inElement: e, inTextContent: t }) => (!e || t == null || (e.textContent = t), e), 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyProperties.js
ap = ({ inElement: e, inProperties: t }) => (e && t && typeof t == "object" && Object.assign(e, t), e), 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyAttributes.js
op = "http://www.w3.org/1999/xlink", sp = ({ inElement: e, inAttributes: t }) => {
	let n = e;
	if (!n || !t || typeof t != "object") return n;
	let r = typeof SVGElement < "u" ? n instanceof SVGElement : n.namespaceURI === "http://www.w3.org/2000/svg";
	return Object.entries(t).forEach(([e, t]) => {
		if (e === "class") r ? n.setAttribute("class", String(t)) : n.className = t;
		else if (e === "xlink:href" || e === "href") {
			if (t != null) {
				let e = String(t);
				if (r) try {
					n.setAttributeNS(op, "href", e);
				} catch {}
				n.setAttribute("href", e), n.setAttribute("xlink:href", e);
			}
		} else typeof t == "boolean" ? t ? n.setAttribute(e, "") : n.removeAttribute(e) : t != null && n.setAttribute(e, String(t));
	}), n;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyClassList.js
cp = ({ inElement: e, inClassList: t }) => {
	if (!e || !t) return e;
	let n = typeof t == "string" ? t.split(/\s+/).filter(Boolean) : Array.isArray(t) ? t.filter((e) => typeof e == "string" && e.trim()) : [];
	return n.length && e.classList.add(...n), e;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/buildElement.js
lp = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e) || !e.tagName) return null;
	let t = rp({ inTagName: e.tagName });
	return t ? (ip({
		inElement: t,
		inTextContent: e.textContent,
		inTagName: e.tagName
	}), ap({
		inElement: t,
		inProperties: e.properties
	}), sp({
		inElement: t,
		inAttributes: e.attributes
	}), cp({
		inElement: t,
		inClassList: e.classList
	}), t) : null;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/index.js
up = (e = {}) => ep({
	inSpec: e?.spec ?? e?.inSpec ?? e,
	inFunc: lp
});
lf(up);
// node_modules/spec-to-dom/src/v3/register/meta.js
var dp = {
	version: "3.1.1",
	name: "spec-to-dom"
}, 
// node_modules/spec-to-dom/src/v3/register/index.js
em = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.specToDom = {
		meta: dp,
		appendToDom: e
	});
}, 
// node_modules/spec-to-dom/src/v3/index.js
tm = ({ buildSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => {
	r && console.log("renderToDom 1 (content):", e);
	let i = document.getElementById(t);
	return i ? (Array.isArray(e) || e instanceof NodeList || e instanceof HTMLCollection ? n === "prepend" ? i.prepend(...e) : (n === "replace" && (i.innerHTML = ""), i.append(...e)) : n === "prepend" ? i.prepend(e) : (i.innerHTML = "", i.append(e)), r && console.log("renderToDom 2 (mounted):", i), i) : null;
};
em(tm);
// node_modules/@keshavsoft/json-to-dom/src/v43/index.js
var nm = ({ jsonSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => tm({
	buildSpec: up(e),
	targetHtmlId: t,
	appendPosition: n,
	showLog: r
});
sf(nm);
// src/v5/register/meta.js
var rm = {
	version: "1.5.1",
	name: "json-renderers-build-simple"
}, 
// src/v5/register/index.js
im = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.build ??= {}, globalThis.ks.jsonRenderers.build.simple = {
		meta: rm,
		render: e
	});
}, 
// src/v5/index.js
am = ({ mainKey: e, subKey: t, raka: n, targetHtmlId: r, appendPosition: i, showLog: a }) => {
	nm({
		jsonSpec: af({
			instructionMainKey: e,
			instructionSubKey: t,
			data: n
		}),
		targetHtmlId: r,
		appendPosition: i,
		showLog: a
	});
};
im(am);
export { am as default };
