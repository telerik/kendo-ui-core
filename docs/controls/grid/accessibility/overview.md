---
title: Wai-Aria Support
page_title: jQuery Grid Documentation | Grid Accessibility
description: "Get started with the jQuery Grid by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["grid"]
slug: jquery_grid_accessibility
position: 1
---

# Grid Accessibility

The Grid is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI Grid]({% slug keynav_kendoui_grid_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Grid provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Grid is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Grid

Root element: `.k-grid`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` | Descriptive label for the filter menu, e.g. "Column Title Filter Menu". |
| `aria-label` | Descriptive label for the column menu, e.g. "Column Title Column Menu". |
| `tabindex="0"` | Column menu items are focusable. |
| `aria-expanded` | Expandable column menu items announce their expanded state. |
| `aria-controls` | Expandable items point to the id of the content they control. |
| `aria-multiselectable="true"` | The column list supports multiple selections. |
| `aria-label` | Accessible name for the column list. |
| `aria-checked` | Column list items announce their checked state. |
| `aria-live="polite"` | Ensures that changes in the calculated selection aggregates are announced by assistive technologies. |
| `aria-colcount` | Total number of columns; required for virtual/hidden column scenarios. |
| `aria-rowcount` | Total number of rows; required for paging/virtual row scenarios. |
| `id` | ID for the .k-grid-aria-root element; referenced via aria-controls on toolbar and grouping header. |
| `role="grid"` or `role="treegrid"` | Defaults to "grid"; overridden to "treegrid" for TreeList. |

### Grid Container

Root element: `.k-grid-container`

| Attribute | Usage |
| --------- | ----- |
| `aria-selected="true"` | Set on the currently selected row(s) in row selection mode. All cells within the selected row also carry aria-selected=true (without k-selected class). Applies to both regular and pinned rows. |
| `aria-selected="true"` | Set on the currently selected cell(s) in cell selection mode. The k-selected class on cells is only applied in cell selection mode, but aria-selected=true is present on cells regardless of selection mode. |
| `aria-expanded` | For cells holding grouping criteria values and for Master row cells in Detail template scenario. |
| `role="presentation"` | Group offset cells (header and content) are non-interactive placeholders with no semantic role. |
| `aria-label` | Must be present in a Drag Row scenario on the cell containing the drag handle. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Row number. Needed for Paging, Virtual rows, or Master/Detail rows scenarios. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-colindex` | Col number. Needed for Virtual columns and Hidden columns scenarios. |
| `aria-hidden="true"` | Pin/unpin icon inside the dedicated column is decorative and must be hidden from assistive technologies. |

### Grid Content

Root element: `.k-grid-content`

| Attribute | Usage |
| --------- | ----- |
| `aria-owns` | Locked content rows own cells from the corresponding non-locked content table rows. Group header rows are excluded because the non-locked group header rows are presentational. |
| `role="none"` | Non-locked content rows have their semantic role removed when locked columns exist. |
| `role="gridcell"` | Non-locked data cells retain gridcell role so they are announced correctly when owned via aria-owns. Cells inside group header rows are excluded as those rows are presentational. |
| `aria-haspopup="menu"` | Regular data cells announce context menu when row pinning uses contextual mode. |
| `aria-controls` | Points to the ID of the context menu popup for row pinning. |
| `aria-expanded` | Indicates whether the context menu popup is open. |

### Grid Grouping Header

Root element: `.k-grouping-header`

| Attribute | Usage |
| --------- | ----- |
| `role="toolbar"` | The Grouping pane is a ToolBar (collection of buttons). |
| `aria-label` | Clarifies the purpose of the grouping pane. |
| `aria-controls=".k-grid-aria-root id"` | Pointing to the id of the element with role=grid. |
| `role="none"` | The ChipList default listbox role is removed to keep the toolbar --> button roles hierarchy. |
| `role="button"` | If the element used is not `<button>`, then the role must be specified. |

### Grid Header

Root element: `.k-grid-header`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` | Negates the default semantic role of the `<table>` element. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Row number. Needed for Paging, Virtual rows, or Master/Detail rows scenarios. |
| `role="columnheader"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-sort` | Present if sorting is enabled for that column. |
| `aria-colindex` | Col number. Needed for Virtual columns and Hidden columns scenarios. |
| `aria-haspopup="dialog"` | Present if the column has a ColumnMenu or FilterMenu. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-label` | Has a label indicating that the cell is part of a filter row. |
| `aria-owns` | Locked header rows own cells from the corresponding non-locked header table rows. |
| `role="none"` | Non-locked header rows have their semantic role removed when locked columns exist. |
| `role="columnheader"` | Non-locked header cells retain columnheader role so they are announced correctly when owned via aria-owns. |

### Grid Pinned Container

Root element: `.k-grid-pinned-container`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` | Negates the default semantic role of the `<table>` element. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Row number. Needed for Paging, Virtual rows, or Master/Detail rows scenarios. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-colindex` | Col number. Needed for Virtual columns and Hidden columns scenarios. |
| `role="none"` | Container for pinned rows has no semantic role. |
| `role="none"` | Inner wrapper for the pinned rows table has no semantic role. |
| `aria-label` | Describes the purpose of the pinned rows group, e.g. "Top pinned rows" or "Bottom pinned rows". |
| `aria-haspopup="menu"` | Pinned row cells announce the context menu for row pinning operations. |
| `aria-controls` | Points to the ID of the context menu popup for row pinning. |
| `aria-expanded` | Indicates whether the context menu popup is open. |

### Grid Stack Cell

Root element: `.k-grid-stack-cell`

| Attribute | Usage |
| --------- | ----- |
| `tabindex="0"` | Stacked cell elements receive tabindex 0 when focus is within their parent .k-grid-stack-row element. |

### Grid Sticky Container

Root element: `.k-grid-sticky-container`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` | Sticky group container has no semantic role. |
| `role="none"` | Negates the default semantic role of the sticky group `<table>` element. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Matches the aria-rowindex of the real group header/footer row it mirrors. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. Group offset cells are excluded as they retain role=presentation. |
| `aria-expanded` | Mirrors the expanded/collapsed state of the real group header row. |
| `tabindex` | Receives tabindex 0 when focused, -1 otherwise, for keyboard navigation. Group offset cells are excluded as they are presentational. |
| `aria-colindex` | Col number. Typically 1 for the group header cell spanning all columns. |

### Grid Toolbar

Root element: `.k-grid-toolbar`

| Attribute | Usage |
| --------- | ----- |
| `role="toolbar"` | The toolbar is a collection of command buttons and inputs. |
| `aria-label` | Clarifies the purpose of the toolbar. |
| `aria-controls=".k-grid-aria-root id"` | Pointing to the id of the element with role=grid. |

## Resources

* [WAI-ARIA specification for grid](https://www.w3.org/TR/wai-aria-1.2/#grid)
* [ARIA Authoring Practices: Grid Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/)
* [ARIA Authoring Practices: Data Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/examples/dataGrids/)

## Section 508

The Grid is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Grid has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Grid has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Grid has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Grid accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/grid).

## See Also

* [Keyboard Navigation by the Grid (Demo)](https://demos.telerik.com/kendo-ui/grid/keyboard-navigation)
* [Keyboard Navigation by the Grid]({% slug keynav_kendoui_grid_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
