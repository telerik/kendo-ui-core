---
title: State Persistence
page_title: jQuery Grid Documentation - State Persistence
description: "Get started with the jQuery Grid by Kendo UI and persist the state of the component."
components: ["grid"]
slug: persiststate_kendoui_grid_widget
position: 11
---

# State Persistence

The Grid enables you to save the custom settings of the user and restore them after the user logs back at some future moment.

To persist the settings that were previously applied to its structure, use the [`getOptions`](/api/ui/grid/methods/getoptions#getoptions) and [`setOptions`](/api/ui/grid/methods/setoptions#setoptions) methods of the Grid. These methods allow you to serialize the current state of the Grid if needed and recover that state later. For a runnable example, refer to the [demo on persisting the state of the Grid](https://demos.telerik.com/kendo-ui/grid/persist-state).

> The state that you pass to [`setOptions`](/api/ui/grid/methods/setoptions#setoptions) is applied as Grid configuration, including options such as column templates and DataSource settings. Load the state only from a trusted source, for example, from storage that your application controls, and do not apply state that users can share or import without validating it first.

## See Also

* [State Persistence by the Grid (Demo)](https://demos.telerik.com/kendo-ui/grid/persist-state)
* [JavaScript API Reference of the Grid](/api/ui/grid)
* [Knowledge Base Section](/knowledge-base)
