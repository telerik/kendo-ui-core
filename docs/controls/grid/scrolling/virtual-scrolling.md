---
title: Virtual Scrolling
page_title: jQuery Grid Documentation - Virtual Scrolling
description: "Get started with the jQuery Grid by Kendo UI and learn how to enable virtual scrolling as an alternative to paging."
components: ["grid"]
slug: virtual_scrolling_kendoui_grid_widget
position: 2
---

# Virtual Scrolling

Virtual scrolling is an alternative to paging.

For runnable examples, refer to:
* [Demo on virtualization of local data by the Grid](https://demos.telerik.com/kendo-ui/grid/virtualization-local-data)
* [Demo on virtualization of remote data by the Grid](https://demos.telerik.com/kendo-ui/grid/virtualization-remote-data)

**Table of contents:**

 - [Getting Started](#getting-started)
 - [Requirements](#requirements)
 - [Setting the Scrollbar](#setting-the-scrollbar)
 - [Using on Mobile](#using-on-mobile)
 - [Known Limitations](#known-limitations)

## Getting Started

When virtual scrolling is enabled, the Grid loads data from its remote data source while the user scrolls vertically.

    $("#grid").kendoGrid({
        scrollable: {
            virtual: true
        },
        // Other configuration.
    });

In virtual scrolling, the HTML output is different from the standard scrolling functionality&mdash;the data table of the Grid is not placed inside a scrollable container. The scrollbar belongs to a separate `div.k-scrollbar` which affects scenarios when the data rows have to be manually scrolled to a particular position.

```html
<div class="k-widget k-grid">
    <div class="k-grid-header">
        <div class="k-grid-header-wrap">
            <table>...</table>
        </div>
    </div>
    <div class="k-grid-content">
        <div class="k-virtual-scrollable-wrap">
            <table>...</table>
        </div>
        <div class="k-scrollbar k-scrollbar-vertical">
            ...<!-- div elements which generate a scrollbar -->...
        </div>
    </div>
</div>
```

When the user scrolls a Grid in its virtual-scrolling mode, the Grid renders the table rows for the reached scroll position on the fly. If the Gris uses local data or if its remote data has already been loaded and cached, the rendering rate and performance of the component depend on:

* The page size.
* The Grid height.
* The scrolling speed.
* The total number of data items.

If the total number of items is large and the scrolling is fast, the table of the Grid can be re-rendered frequently. If, additionally, the page size is huge, the user might observe issues with the smoothness of the scrolling. In such cases, reduce the page size and increase the Grid height to improve the scrolling performance.

## Requirements

There are several requirements that are needed for the Virtual Scrolling to function correctly:

 * The Grid must have a defined [`height`](/api/ui/grid/configuration/height).
 * The Grid must be visible when it is initialized.
 * The DataSource must have a defined [`pageSize`](/api/data/datasource/configuration/pagesize).
 * The DataSource must have a defined [`total`](/api/data/datasource/configuration/schema#schematotal) when [Remote Binding](https://demos.telerik.com/kendo-ui/grid/virtualization-remote-data) is used.

Additional information about the limitations of virtual scrolling can be found in the [Known Limitations](#known-limitations) section of the article.

## Setting the Scrollbar

Virtual scrolling relies on a fake scrollbar. Its size is not determined by the browser but is calculated based on the average row height of the data that is already loaded. As a result, variable row heights may cause unexpected behavior such as an inability to scroll to the last rows on the last page. To ensure that all table rows have the same heights, use either of the following options:
* Disable text wrapping, or
* Set an explicit, large-enough row height as demonstrated in the following example.

```css Adding explicit row height for virtual scrolling
        .k-virtual-scrollable-wrap tr
        {
            height: 3em;
        }
```
```css Adding nowrap for virtual scrolling
        .k-virtual-scrollable-wrap td
        {
            white-space: nowrap;
        }
```

## Using on Mobile

On mobile devices where a scrollbar that can be grabbed and dragged is not visible, virtual scrolling of a large number of data items (for example thousands) might hinder the easy access to all table rows because the large number of data items will require a great deal of touch scrolling. On the other hand, using virtual scrolling with a very small number of items (for example, less than 200) does not make much sense. Virtual scrolling on touch devices relies on drag-and-drop events, which are slower than native scrolling. This might lead to performance issues.

## Known Limitations

> When virtual scrolling is not supported or recommended and depending on the number of data items, either revert to standard paging or to non-virtual scrolling without paging.

* Either enable virtual scrolling or paging. Do not apply both features at the same time.
* Virtual scrolling is not compatible with hierarchy. Editing is supported as of R3 2017. [Group paging]({% slug grouppaging_kendoui_grid_widget %}) is supported as of R2 2020.
* Virtual scrolling is not compatible with drag selection.
* Virtual scrolling relies on calculating the average row height based on already loaded data. Having a large variance of row heights or an unknown number of rows that are not bound to data (such as group headers) might cause unexpected behavior.
* Provide for a page size of the Grid that is large enough, so that the table rows do not fit in the scrollable data area. Otherwise the vertical virtual scrollbar will not be created. The page size of the Grid must be over three times larger than the number of visible table rows in the data area.
* A scrollable Grid with a set height needs to be visible when initialized. In this way the Grid adjusts the height of its scrollable data area in accordance with the total height of the component. In certain scenarios the Grid might be invisible when initialized - for example, when placed inside an initially inactive TabStrip tab or in another component. In such cases use either of the following options:
    * Initialize the Grid while its element is still visible.
    * Initialize the Grid in a suitable event of the parent component - for example, in the `activate` event of the TabStrip.
* Because of height-related browser limitations (which cannot be avoided), virtual scrolling works with up to one or two million records. The exact number of records depends on the browser and the row height. If you use a row count that is larger than the browser can handle, unexpected component behavior or JavaScript errors might occur. In such cases, revert to standard paging.
* Refreshing or replacing the Grid data in the virtual mode has to be accompanied by resetting the position of the virtual scrollbar to zero&mdash;for example, by using `$('#GridID .k-scrollbar').scrollTop(0);`. In some scenarios, you might also need to call the [`refresh()` method](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/grid/methods/refresh).
* Programmatic scrolling to a particular Grid row is not supported when virtual scrolling is enabled, because it is not possible to reliably predict the exact scroll offset of the row.
* When the Grid is `navigatable`, keyboard navigation supports only the `Up Arrow` and `Down Arrow` keys. The `Page Up` and `Page Down` key scrolling is not supported.
* The new [`persistSelection`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/grid/configuration/persistselection) can work with the single selection functionality by using the following [example]({% slug grid-virtual-scrolling-with-persist-single-selection %}). The multiple selection functionality is not recommended as the old page is removed from the DOM when scrolling occurs. This can break the selection as the DOM elements do not exist after the scrolling reaches the new page.

## KB Articles on Scrolling

* [Adjusting the Row Height in Grids with Virtual Scrolling]({% slug howto_adjust_row_height_withvirtual_scrolling_grid %})
* [Find Out More in the Knowledge Base](/knowledge-base)

## See Also

* [Virtualization of Local Data by the Grid (Demo)](https://demos.telerik.com/kendo-ui/grid/virtualization-local-data)
* [Virtualization of Remote Data by the Grid (Demo)](https://demos.telerik.com/kendo-ui/grid/virtualization-remote-data)
* [JavaScript API Reference of the Grid](/api/ui/grid)
