---
title: 2026 Releases
page_title: 2026 Releases
description: "Learn about the breaking changes and backwards compatibility released by {{ site.product }} in 2026."
components: ["general"]
slug: breakingchanges_2026
position: 3
---

# 2026 Releases

This article lists the breaking or important changes in the 2026 releases of {{ site.product }}.

## {{ site.product }} 2026 December

### Grid Column Header Title

The Grid no longer adds a `title` attribute with the grouping keyboard shortcut to column header cells. Custom header titles are not affected.

You can still group or ungroup a column by pressing `Ctrl`+`Space` when grouping and keyboard navigation are enabled. To add your own header tooltip, use the column `HeaderHtmlAttributes` setting.

### PDFViewer PDF.js Update

The PDFViewer has been updated to use `@progress/kendo-pdfviewer-common` 2.0.0 and PDF.js 6.5.438. If your application loads PDF.js separately, update the library and its worker to matching versions. For an example, see [PDF.js Processing]({% slug htmlhelpers_pdfviewer_pdfjs_processing_aspnetcore %}).

{% if site.core %}
### Grouped DataSourceResult JSON Responses

When using `Newtonsoft.Json`, JSON responses for grouped typed data no longer include `AggregateFunctionsProjection`. If your code reads this property, use the group's `Aggregates` instead. For example, replace `AggregateFunctionsProjection.Max_Age` with `Aggregates.Age.Max`. The property names in your JSON may differ depending on your serializer settings.

Grouped `DataTable` results still include `AggregateFunctionsProjection`. Responses using `System.Text.Json`, standard Grid grouping, and aggregate templates are unchanged.
{% endif %}

### Scheduler Multi-Day Timed Events

Starting with the **2026 December** release, timed events that cross midnight are rendered in the all-day row instead of the time grid in the Day, Week, and WorkWeek views, when the all-day row is visible. An event ending exactly at midnight does not occupy the next day.

These events use the all-day event template and the all-day move and resize behavior. The built-in template shows short start and end times, with a continuation arrow in place of a time when the event continues beyond that side of the visible range. The event element now has the `k-event-all-day` class, and its built-in time labels use `k-event-all-day-time`. Update custom CSS, DOM queries, and tests that depend on the previous markup or event placement.

A custom `AllDayEventTemplate` replaces the built-in times, while continuation arrows remain. For an example that uses a custom time format, see [Scheduler Templates]({% slug scheduler_templates %}#alldayeventtemplate).

To show events that cross midnight in the time grid instead, set `AllDaySlot` to `false`. This also hides the all-day row.

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .AllDaySlot(false)
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler" all-day-slot="false">
</kendo-scheduler>
```
{% endif %}

### ImageEditor Rendering and Tool Changes

Starting with the **2026 December** release, the ImageEditor uses the shared image-editing engine and an updated layout. The HtmlHelper{% if site.core %} and TagHelper{% endif %} render the underlying Kendo UI for jQuery widget, so update custom CSS, DOM selectors, and tests that target its toolbar, sidebar, canvas, or tool panes. The root element now has `role="application"` instead of `role="region"`.

The default header toolbar no longer includes Crop and Resize; those tools remain available in the sidebar. Add them explicitly to custom [`Toolbar().Items()`](/api/kendo.mvc.ui.fluent/imageeditortoolbarsettingsbuilder#kendo_mvc_ui_fluent_imageeditortoolbarsettingsbuilder_items_system_action_) configurations if you need the old toolbar placement. The zoom control is now an AutoComplete with Fit, Fill, and percentage choices instead of a DropDownList with Actual size and Fit to screen choices. Update code that accesses the old DropDownList. The Save tool now opens an export dialog with file name and format selection; configure [`SaveAs().Quality()`](/api/kendo.mvc.ui.fluent/imageeditorsaveassettingsbuilder#kendo_mvc_ui_fluent_imageeditorsaveassettingsbuilder_quality_system_double_) for JPEG and WebP exports.

The ImageEditor `Messages().Toolbar().ZoomActualSize()` text is no longer displayed in the zoom control. Use [`Messages().Toolbar().ZoomFit()`](/api/kendo.mvc.ui.fluent/imageeditormessagestoolbarsettingsbuilder#kendo_mvc_ui_fluent_imageeditormessagestoolbarsettingsbuilder_zoomfit_system_string_) and [`Messages().Toolbar().ZoomFill()`](/api/kendo.mvc.ui.fluent/imageeditormessagestoolbarsettingsbuilder#kendo_mvc_ui_fluent_imageeditormessagestoolbarsettingsbuilder_zoomfill_system_string_) to localize the new choices. If you customize the client-side [`messages.panes.crop.aspectRatioItems`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/imageeditor/configuration/messages/panes/crop/aspectratioitems) labels, the `4:5`, `5:7`, and `2:3` keys are no longer used.

The ImageEditor HtmlHelper's [`Width()`](/api/kendo.mvc.ui.fluent/imageeditorbuilder#kendo_mvc_ui_fluent_imageeditorbuilder_width_system_string_) and [`Height()`](/api/kendo.mvc.ui.fluent/imageeditorbuilder#kendo_mvc_ui_fluent_imageeditorbuilder_height_system_string_) settings{% if site.core %} and the TagHelper's [`width` and `height` attributes](/api/kendo.mvc.taghelpers/imageeditortaghelper#properties){% endif %} now accept CSS dimension strings instead of numeric values. Update numeric calls to include the unit:

```HtmlHelper
@(Html.Kendo().ImageEditor()
    .Name("imageEditor")
    .Width("500px")
    .Height("500px")
)
```

{% if site.core %}
```TagHelper
<kendo-imageeditor name="imageEditor" width="500px" height="500px">
</kendo-imageeditor>
```
{% endif %}

### Scheduler Quick Create and Event Overview Popovers

Starting with the **2026 December** release, the Scheduler uses quick-create and event-overview popovers by default in desktop rendering mode. These changes do not affect adaptive phone or tablet rendering.

Clicking or double-clicking an empty slot now opens the quick-create popover instead of opening the full editor on double-click. When `Selectable` is enabled, pressing `Enter` on a focused slot also opens the popover. The popover is available when event creation is enabled for the current view. The Scheduler fires the `Add` event before opening it.

To open the full editor, select **More options**. The editor keeps the selected date and time, but not the title entered in the popover. To restore the previous desktop slot interactions, set `QuickCreate` to `false`.

Clicking or tapping an event now opens an overview of its details and the available Edit and Delete actions. When `Selectable` is enabled, pressing `Enter` on a focused event opens the overview instead of the editor. Double-clicking an editable event still opens the editor. To restore the previous desktop event interactions, set `EventOverview` to `false`.

For recurring events, the overview actions offer a choice between the occurrence and the series, regardless of `Editable.EditRecurringMode`. Deleting a recurring event from the overview does not show a confirmation dialog. Deleting a non-recurring event still honors `Editable.Confirmation`.

To disable both popovers:

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .QuickCreate(false)
    .EventOverview(false)
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler" quick-create="false" event-overview="false">
</kendo-scheduler>
```
{% endif %}

### Scheduler Recurrence Button and Summary

Starting with the **2026 December** release, the Scheduler Create/Edit Event dialog displays a dedicated recurrence button and summary. Custom CSS or DOM queries that depend on the previous recurrence control markup may need to be updated.

The recurrence editor labels `Repeats every`, `On`, and `Ends` no longer include a trailing colon. The built-in translations use the updated text in both client-side and server-side rendered Scheduler instances. If you override these messages in a custom translation, remove the trailing colon from the corresponding values.

The `RecurrenceRuleLabelTemplate` setting is removed and replaced with `RecurrenceSummaryTemplate`. Update Scheduler configurations that use the old setting. The new setting customizes the recurrence summary and retains the existing template context:

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .RecurrenceSummaryTemplate("Schedule: #= recurrenceRule #")
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler"
                 recurrence-summary-template="Schedule: #= recurrenceRule #">
</kendo-scheduler>
```
{% endif %}

Similarly, replace `RecurrenceRuleLabelTemplateId`, `RecurrenceRuleLabelTemplateView`, and `RecurrenceRuleLabelTemplateHandler` with their `RecurrenceSummaryTemplate` equivalents.

{% if site.core %}
For the TagHelper, replace the `recurrence-rule-label-template` attributes with the corresponding `recurrence-summary-template` attributes.
{% endif %}

The recurrence button now has a label for each state. It uses the recurrence editor `MakeRecurring` message (`"Make recurring"`) when the event does not repeat. When the event already repeats, it uses the new `EditRecurring` message (`"Edit recurrence"`). Set either message to customize the corresponding label.

{% if site.core %}
### MultiSelect TagHelper `tag-mode` Is Now Enum-Typed

Starting with the **2026 December** release, the MultiSelect TagHelper `tag-mode` attribute accepts a `MultiSelectTagMode` enum value instead of a plain string. Replace string values such as `single` and `multiple` with the corresponding enum members.

**Before:**

```TagHelper
<kendo-multiselect name="products" tag-mode="single"></kendo-multiselect>
```

**After:**

```TagHelper
<kendo-multiselect name="products" tag-mode="MultiSelectTagMode.Single"></kendo-multiselect>
```

The HtmlHelper `TagMode()` configuration is unchanged. This TagHelper change applies to ASP.NET Core.
{% endif %}

## {{ site.product }} 2026 Q4

### Kendo CDN Services Are Deprecated

Starting with the 2026 Q4 release, the legacy Kendo CDN services (`kendo.cdn.telerik.com` and `cdn.kendostatic.com`) are deprecated. Use an npm-compatible CDN provider, such as `jsDelivr` or `unpkg`, to load client-side resources. For more details, see [Using CDN]({% slug cdnservices_core %}).

### Declarative `data-*` Configuration Requires Valid JSON

Starting with the **2026 Q4** release, Kendo UI no longer evaluates invalid JSON in declarative `data-*` configuration attributes as JavaScript. Previously, object and array values that failed `JSON.parse` could be evaluated as JavaScript expressions.

Object and array options in `data-*` attributes must now use valid JSON. Quote property names and string values with double quotes. Invalid JSON produces a console error and is not evaluated.

Do not declare functions inside JSON. For function-valued options, expose the option through a Kendo observable ViewModel and use a `bind:data-*` attribute. This change applies to client-side declarative initialization, including MVC HtmlHelpers that use `UseMvvmInitialization()`. Standard HtmlHelper and TagHelper initialization scripts are not affected.

Kendo template options continue to be compiled as Kendo templates. For examples and migration guidance, see the [Kendo UI for jQuery 2026 Breaking Changes](https://www.telerik.com/kendo-jquery-ui/documentation/backwards-compatibility/2026-backward-compatibility#declarative-data-configuration-requires-valid-json).


### Kendo UI Icons v5 Set as Default

Starting with the **2026 November** release, {{ site.product }} uses Kendo UI Icons v5 as the default icon set. This update can change the appearance of icons and affects applications that reference icon names directly.

In v5, some icon names have changed, and some icons are no longer available. For the complete list of renamed, removed, and otherwise changed icons, see the [Kendo UI Icons v5.0.0 changelog](https://www.telerik.com/design-system/docs/foundation/iconography/changelog/#v5.0.0), and update any custom icon references to use the v5 names.

All icons in v5 support the `outline`, `solid`, and `duotone` variants. The default variant is `outline`. This default applies when you pass an icon name as a string or omit the `variant` property.

For any component that supports the `icon` option, you can pass the icon name as a string or use an object with `name` and `variant` properties.

{% if site.mvc %}
For ASP.NET MVC, use the Menu HtmlHelper to set the variant on an icon:

```HtmlHelper
@(Html.Kendo().Menu()
    .Name("menu")
    .Items(items =>
    {
        items.Add().Text("Favorite")
            .Icon(icon => icon.Name("heart").Variant("solid"));
    })
)
```
{% endif %}

{% if site.core %}
For ASP.NET Core, the Button HtmlHelper and TagHelper support configuring the icon name and variant:

```HtmlHelper
@(Html.Kendo().Button()
    .Name("button")
    .Icon(icon => icon.Name("heart").Variant(IconVariant.Solid))
    .Content("Favorite")
)
```

```TagHelper
<kendo-button name="button">
    <icon name="heart" variant="@IconVariant.Solid" />
    Favorite
</kendo-button>
```
{% endif %}

To retain the older filled v4 artwork without downgrading the required `Telerik.SvgIcons` package, see [Using an Older Telerik.SvgIcons Version with the Icon Overrides Service]({% slug use-older-svgicons-version %}).

For applications on earlier releases that need the client-side v5 collection, see [Configuring Telerik Design System v5 Outline SVG Icons Globally]({% slug configure-design-system-v5-outline-svg-icons %}).

### Obsolete `Button.Badge.Shape` option removed

The `Button.Badge.Shape` setting and `ButtonGroup.Items.Badge.Shape` is removed. The shape of the badge can be controlled with the `Rounded` configuration option.

```HtmlHelper
    @(Html.Kendo().Button().Name("btn").Content("5+").Badge(b => b.Rounded(Rounded.Full).ThemeColor(BadgeColor.Success)))
```
{% if site.core %}
```TagHelper
    <kendo-button name="btn">
        <badge
            rounded="@Rounded.Full"
            theme-color="@BadgeColor.Success"/>
    </kendo-button>
```
{% endif %}

### Menu and ContextMenu Redesign

Starting with the **2026 November** release, the Menu and ContextMenu rendering has been updated. The `.k-first` and `.k-last` classes are no longer rendered. Use `:first-child` or `:last-child` selectors, stable attributes, item IDs, or element indices instead.

Menu separators no longer render the `.k-menu-item` class and now use `.k-separator` and `.k-separator-horizontal` with `role="separator"`. Update custom CSS, DOM queries, and automated tests that target the previous separator markup.

Item `Content`, `Actions`, and `Description` values are HTML-encoded by default. To render trusted HTML, set `Encoded(false)` for wrapper items.

Icons now include the `.k-menu-link-icon` class, and the order of elements inside a menu link is standardized. In particular, when an item has a description, `.k-menu-link-description` follows the expand arrow and is the last child.

## {{ site.product }} 2026 October

### Badge Text Is HTML-Encoded by Default

Starting with the **2026 October** release, the Badge `Text` setting is HTML-encoded by default.
The first example displays the markup as text. Set `Encoded(false)` or `encoded="false"` only when the text contains trusted HTML that should be rendered.

```HtmlHelper
@(Html.Kendo().Badge()
    .Name("badgeEncoded")
    .Text("<strong>New</strong>")
)

@(Html.Kendo().Badge()
    .Name("badgeHtml")
    .Text("<strong>New</strong>")
    .Encoded(false)
)
```

{% if site.core %}
```TagHelper
<kendo-badge name="badgeEncoded" text="@("<strong>New</strong>")"></kendo-badge>
<kendo-badge name="badgeHtml" text="@("<strong>New</strong>")" encoded="false"></kendo-badge>
```
{% endif %}

### ChainOfThought - Children Setting Renamed to Content

Starting with the **2026 October** release, the `Children` setting of the ChainOfThought `Thought` item is renamed to `Content`. The new `Encoded` setting controls whether `Content` is HTML-encoded before it is rendered and defaults to `true` on the client when left unset.

**Before (2026 Q3):**

```HtmlHelper
@(Html.Kendo().ChainOfThought()
    .Name("chain")
    .Thoughts(thoughts => thoughts.Add().Label("Result").Children("<pre>{ ok: true }</pre>").Encoded(false))
)
```

{% if site.core %}
```TagHelper
<kendo-chainofthought name="chain">
    <thoughts>
        <thought label="Result" children="<pre>{ ok: true }</pre>" encoded="false"></thought>
    </thoughts>
</kendo-chainofthought>
```
{% endif %}

**After (2026 October and later):**

```HtmlHelper
@(Html.Kendo().ChainOfThought()
    .Name("chain")
    .Thoughts(thoughts => thoughts.Add().Label("Result").Content("<pre>{ ok: true }</pre>").Encoded(false))
)
```

{% if site.core %}
```TagHelper
<kendo-chainofthought name="chain">
    <thoughts>
        <thought label="Result" content="<pre>{ ok: true }</pre>" encoded="false"></thought>
    </thoughts>
</kendo-chainofthought>
```
{% endif %}

If your application relies on the `Children` setting, rename it to `Content`. Content is HTML-encoded by default; set `Encoded` to `false` only for trusted markup that must render as raw HTML. This rename mirrors the equivalent `thoughts.children`-to-`thoughts.content` rename in Kendo UI for jQuery.


## {{ site.product }} 2026 Q3

### New SummarizeAfter behavior for MultiSelect

Starting with the **2026 Q3** release, the default value of the MultiSelect `SummarizeAfter` configuration is `10`. When users select more than 10 items, the first 10 tags are displayed and the remaining selections are summarized in an overflow tag.

To retain the previous behavior and render every selected item as an individual tag, set `SummarizeAfter` to `null`.

```HtmlHelper
@(Html.Kendo().MultiSelect()
    .Name("multiselect")
    .SummarizeAfter(null)
)
```

{% if site.core %}
```TagHelper
<kendo-multiselect name="multiselect" summarize-after="@((double?)null)"></kendo-multiselect>
```
{% endif %}

### Document Processing and Spreadsheet Package Changes

The following package versions apply:

| Package | Version | Notes |
|---------|---------|-------|
| [Telerik.Spreadsheet.Web](https://www.nuget.org/packages/Telerik.Spreadsheet.Web) | `1.2.0` | Spreadsheet server-side processing package |
| [Telerik.Pdf.Web](https://www.nuget.org/packages/Telerik.Pdf.Web) | `1.2.0` | Required for Telerik UI for ASP.NET Core PDFViewer and Telerik UI for ASP.NET MVC PDFViewer when using Document Processing-based PDF support |
| [Telerik.Export.Core](https://www.nuget.org/packages/Telerik.Export.Core) | `1.2.0` | Enables exporting `IEnumerable` data sources to Excel, CSV, PDF, DOCX, RTF, and TXT |

#### Spreadsheet Assembly Renamed

The Spreadsheet dependency assembly has been renamed from `Telerik.Web.Spreadsheet` to `Telerik.Spreadsheet.Web`.

#### PDF Processing Package Renamed

The PDF processing dependency package has been renamed from `Telerik.Web.PDF` to `Telerik.Pdf.Web`.

#### Server-Side Export Package Renamed

The server-side export dependency package has been renamed from `Telerik.Core.Export` to `Telerik.Export.Core`.

#### Migration

- Update project references from `Telerik.Web.Spreadsheet` to `Telerik.Spreadsheet.Web`.
- Add the [Telerik.Spreadsheet.Web](https://www.nuget.org/packages/Telerik.Spreadsheet.Web) package explicitly to projects that use Spreadsheet server-side import, export, or processing features.
- Replace `Telerik.Web.PDF` with [Telerik.Pdf.Web](https://www.nuget.org/packages/Telerik.Pdf.Web) in applications that use PDFViewer Document Processing integration.
- Replace `Telerik.Core.Export` with [Telerik.Export.Core](https://www.nuget.org/packages/Telerik.Export.Core) in applications that use server-side export helpers.

Applications that still reference the old assembly or package names must update their project references to restore Spreadsheet, PDF processing, or export functionality.

### Accessibility Package Adoption Rendering Changes

Starting with the **2026 Q3** release, several components adopt the new accessibility package. As a result, their rendered HTML structure and CSS class hooks change to align with the updated accessibility implementation.

If your application uses custom CSS, DOM queries, snapshot tests, or automation that target the previous markup, review the following changes and update those integrations accordingly. The {{ site.product }} wrappers render the underlying Kendo UI for jQuery components, so these markup changes apply to wrapper scenarios as well.

#### Removed CSS Classes

The following CSS classes are removed as part of the accessibility package adoption:

| Component | Removed classes | Notes |
|---------|---------|---------|
| Avatar | `k-widget` | Removed from the Avatar wrapper. |
| ActionSheet | `k-popup`, `k-text-center`, `k-hbox` | `k-popup` is removed from the ActionSheet root element. `k-text-center` and `k-hbox` are removed from the titlebar markup. |
| FileManager | `k-widget` | Removed from the FileManager wrapper. |
| MediaPlayer | `k-widget` | Removed from the MediaPlayer wrapper. |
| TabStrip | `k-rounded-none` | Removed from the TabStrip scroll buttons. |
| TreeMap | `k-widget` | Removed from the TreeMap wrapper. |

#### Shared Adaptive ActionSheet Titlebar Changes

The ActionSheet titlebar changes propagate to all components that use the shared adaptive ActionSheet implementation. In adaptive mode, the `k-text-center` and `k-hbox` classes are removed for the following components:

- AutoComplete
- ColorPicker
- ComboBox
- DatePicker
- DateRangePicker
- DateTimePicker
- DropDownList
- DropDownTree
- MultiColumnComboBox
- MultiSelect
- TimePicker

#### Other Structural Changes

The following breaking changes also alter the rendered structure:

| Component | Structural change |
|---------|---------|
| DockManager | A new `<span class="k-item-actions">` wrapper is added around the tab action buttons. |
| Splitter | Collapse handles and resize handles now render `<div>` elements instead of `<span>` elements. |
| TabStrip | The close button now adds the `k-remove-tab` class. |
| ToolBar | A new `k-toolbar-section` class is introduced for grouped sections. The overflow anchor button now adds the `k-rounded-none` class. Separator markup is also updated and overflow separators no longer render `role="separator"`. |

These changes are structural and may affect styling overrides or selectors that depend on removed classes, added wrappers, or previous element nesting.

### Scheduler `ISchedulerEvent` Interface

Starting with the **2026 Q3** release, the `ISchedulerEvent` interface includes an `IsReadonly` property to support read-only Scheduler events. Custom classes that implement the interface must now implement this property with a getter and a setter. Otherwise, they fail to compile after upgrading.

Add the property to each custom implementation:

```csharp
public bool IsReadonly { get; set; }
```

If your class has a `[DataContract]` attribute and uses [DataContractSerializer](https://learn.microsoft.com/en-us/dotnet/framework/wcf/feature-details/using-data-contracts), mark the property with `[DataMember]` to include it in the serialized output.

If you do not need read-only events, leave the property at its default value of `false`.

### Scheduler - Enhanced Rendering (HTML and CSS)

Starting with the **2026 Q3** release, the Scheduler adopts enhanced rendering that updates the generated HTML and the CSS hooks used for styling. Custom CSS or DOM queries that target the previous markup must be updated.

#### Toolbar Markup Changed

The toolbar now uses `fillMode="flat"`, has a new element order, and adds a "New Event" primary button. The navigation buttons are restructured&mdash;"Today" is a standalone flat button and Prev/Next are a separate `ButtonGroup` with `fillMode="flat"`.

The view switcher remains a `SegmentedControl` at full width but collapses to a `MenuButton` at narrower widths. The toolbar progressively hides elements as available width decreases (responsive levels 0 through 3).

If you have custom CSS targeting the toolbar navigation `ButtonGroup` with solid fill, update it to target flat-styled buttons.

#### Event Element Structure Changed

The internal event structure now uses a flex layout with CSS Container Queries (`container-type: size`). The `k-event-actions` class has been removed.

Before:

```html
<div class="k-event">
  <span class="k-event-actions"><!-- recurrence icon --></span>
  <div>
    <div class="k-event-template k-event-time">8:00 AM</div>
    <div class="k-event-template">Event Title</div>
  </div>
  <span class="k-event-actions"><!-- delete link --></span>
  <span class="k-resize-handle k-resize-n"></span>
  <span class="k-resize-handle k-resize-s"></span>
</div>
```

After:

```html
<div class="k-event" style="container-type: size">
  <div>
    <div class="k-event-template k-event-title">Event Title</div>
    <div class="k-event-template k-event-time">
      <span class="k-event-recurrence-icon"><!-- icon --></span>
      10:00 AM - 10:30 AM
    </div>
  </div>
  <span class="k-event-recurrence-icon"><!-- icon --></span>
  <span class="k-resize-handle k-resize-n"></span>
  <span class="k-resize-handle k-resize-s"></span>
</div>
```

Key differences:

- Title renders before time (order reversed).
- `k-event-actions` replaced by `k-event-recurrence-icon` and `k-event-continuation` spans.
- Delete action removed from static rendering.
- Multi-day events use `k-event-continuation` spans with directional chevron icons.
- Layout uses `display: flex; overflow: visible` instead of `overflow: hidden`.

If you have custom CSS or jQuery selectors targeting `.k-event-actions`, replace them with `.k-event-recurrence-icon` or `.k-event-continuation`.

#### Header Cell Markup Changed

Day and Week view header cells now render two separate elements instead of a single combined text span.

Before:

```html
<th class="k-scheduler-cell k-heading-cell">
  <span class="k-link k-nav-day">Mon 6/13</span>
</th>
```

After:

```html
<th class="k-scheduler-cell k-heading-cell">
  <span class="k-scheduler-date-day">Mon</span>
  <span class="k-link k-nav-day">13</span>
</th>
```

If you have custom CSS targeting `.k-nav-day` content format, update it to account for the separate `.k-scheduler-date-day` element.

#### Edit Dialog Markup Changed

The quick create and quick edit flows now use a **Popover** (no overlay) instead of a full `Dialog`. Form labels use icons instead of text. Actions use the `k-popover-actions` class.

The full edit dialog date/time section has the following changes:

- Date and time pickers are now wrapped in `.k-scheduler-edit-form-row` containers instead of being direct grid children.
- The `from`/`to` separator text uses a `.k-scheduler-datetime-label` class.
- The grid changes from a 5-column layout to 3 columns (`2.5fr 1fr min-content`).
- All-day toggle uses a `Switch` component instead of a checkbox.

If you have custom CSS targeting date/time picker layout inside `.k-scheduler-datetime-grid`, update selectors to account for the new `.k-scheduler-edit-form-row` wrapper.

#### Edit Dialog Uses Dialog Instead of Window

The Scheduler edit dialog now uses a `Dialog` component instead of a `Window`. The `Window` configuration method on the Scheduler's `Editable` settings now accepts `Action<DialogBuilder>` instead of `Action<WindowBuilder>`.

**Before (2026 Q2 and earlier):**

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .Editable(e => e.Window(w => w
        .Title("Edit Event")
        .Width(600)
        .Height(400)
        .Draggable()
        .Resizable()
    ))
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler">
    <editable>
        <editable-window title="Edit Event" width="600" height="400" draggable="true" resizable="true" />
    </editable>
</kendo-scheduler>
```
{% endif %}

**After (2026 Q3 and later):**

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .Editable(e => e.Window(w => w
        .Title("Edit Event")
        .Width("600px")
        .Modal(m => m.Enabled(true))
    ))
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler">
    <editable>
        <editable-window title="Edit Event" width="600px">
            <modal enabled="true" />
        </editable-window>
    </editable>
</kendo-scheduler>
```
{% endif %}

The `Window` method name and `<editable-window>` tag name are preserved for backward compatibility, but the configurator now exposes `DialogBuilder` options instead of `WindowBuilder` options.

**New `DialogBuilder` options available:**

- `Actions` &ndash; configures the dialog action buttons
- `ButtonLayout` &ndash; sets the layout of the action buttons (`Normal`, `Stretched`)
- `Closable` &ndash; whether the dialog shows a close button
- `Modal` &ndash; configures the modal overlay settings
- `Size` &ndash; sets the dialog size (`Small`, `Medium`, `Large`)
- `Content` &ndash; sets the dialog content
- `Visible` &ndash; controls initial visibility
- `Messages` &ndash; configures the dialog messages

**Previous `WindowBuilder` options no longer available:**

- `Draggable` &ndash; the dialog is not draggable
- `Resizable` &ndash; the dialog is not resizable
- `Pinned` &ndash; no pinned mode
- `AppendTo` &ndash; no custom append target
- `LoadContentFrom` &ndash; no remote content loading
- `Position` &ndash; no custom positioning
- `Actions` (window-style) &ndash; the title bar action buttons (`Minimize`, `Maximize`, `Close`) are replaced by dialog action buttons

#### Month View "More Events" Tooltip Replaced with Popover

The month-view overflow indicator now renders a `Popover` instead of the legacy tooltip. All tooltip-specific class names have been renamed:

| Before | After |
|--------|-------|
| `.k-tooltip.k-scheduler-tooltip` | `.k-popover.k-scheduler-popover` |
| `.k-tooltip-title` | `.k-popover-header` |
| `.k-tooltip-events-container` / `.k-tooltip-events` | `.k-popover-events` |
| `.k-tooltip-event` | `.k-popover-event` |

If you have custom CSS targeting `.k-scheduler-tooltip` or its child classes, update them to the corresponding `.k-scheduler-popover` equivalents.

## {{ site.product }} 2026 Q2

### New Meridian Theme - Default Theme Moved to Maintenance

Starting with the **2026 Q2** release, a new theme called **Meridian** is introduced as the recommended default theme for all {{ site.product }} products. The previous Default theme is moved to **maintenance mode**.

- The Meridian theme is now the default theme used across all demos, documentation, and templates.
- The Default theme will continue to be available but will receive only critical bug fixes. No new features or visual updates will be added.
- Customers can migrate to the Meridian theme on their own schedule.
- This constitutes a major version bump for Kendo Themes due to visual breaking changes.

### Kendo UI Icons Package Version

The **2026 Q2** release ships with Kendo UI Icons version **4.9.2** in the source package and wrappers. However, there is also Icons version **5.0.0** available, which includes new icons and updates aligned with the Meridian theme. Icons v5.0.0 is currently in preview mode in the demos and will be officially included in the source packages in an upcoming release.

> If you are referencing icons from jsDelivr or npm and want to stay aligned with the demos, you can use version 5.0.0. If you prefer to stay aligned with the distributed source, continue using version 4.9.2 until the next official update.

### Dialog and Window - ThemeColor Option Removed

The `ThemeColor` configuration option has been **entirely removed** from the Dialog and Window components. The `ThemeColor` property and its associated `DialogThemeColor` / `WindowThemeColor` types are no longer available.

**Before (2026 Q1 and earlier):**

```HtmlHelper
@(Html.Kendo().Dialog()
    .Name("dialog")
    .ThemeColor("primary")
)

@(Html.Kendo().Window()
    .Name("window")
    .ThemeColor("dark")
)
```

{% if site.core %}
```TagHelper
<kendo-dialog name="dialog" theme-color="primary"></kendo-dialog>
<kendo-window name="window" theme-color="dark"></kendo-window>
```
{% endif %}

**After (2026 Q2 and later):**

```HtmlHelper
@(Html.Kendo().Dialog()
    .Name("dialog")
)

@(Html.Kendo().Window()
    .Name("window")
)
```

{% if site.core %}
```TagHelper
<kendo-dialog name="dialog"></kendo-dialog>
<kendo-window name="window"></kendo-window>
```
{% endif %}

### Light and Dark Theme Colors Removed Globally

The `Light` and `Dark` values have been **removed** from the `ThemeColor` option across all components that previously supported them. This is a breaking change for consumers explicitly setting `ThemeColor` to `Light` or `Dark`.

#### Updated ThemeColor Value Sets Per Component

| Component | New Allowed ThemeColor Values |
|-----------|------------------------------|
| Button | `Base`, `Primary`, `Secondary`, `Tertiary`, `Info`, `Success`, `Warning`, `Error`, `Inverse` |
| FloatingActionButton | `Base`, `Primary`, `Secondary`, `Tertiary` |
| Icon / SVGIcon | `Inherit`, `Primary`, `Secondary`, `Tertiary`, `Info`, `Success`, `Warning`, `Error`, `Inverse` |
| Badge | `Base`, `Primary`, `Secondary`, `Tertiary`, `Info`, `Success`, `Warning`, `Error` |
| Loader | `Base`, `Primary`, `Secondary`, `Tertiary` |
| Avatar | `Base`, `Primary`, `Secondary`, `Tertiary` |
| AppBar | `Base`, `Primary`, `Secondary`, `Tertiary`, `Inverse` |
| BottomNavigation | `Base`, `Primary`, `Secondary`, `Tertiary`, `Inverse` |

**Migration:** Replace any usage of `ThemeColor.Light` or `ThemeColor.Dark` with the closest available value (for example, `ThemeColor.Base` or `ThemeColor.Inverse`).

### Enum Type Changes

The following enum type changes have been made in the {{ site.product }} wrappers. Components that previously used the generic `ThemeColor` enum now use component-specific enums with restricted value sets (removing `Light` and `Dark`). Similarly, the Button `Size` property now uses a dedicated `ButtonSize` enum.

| Component | Property | Previous Enum Type | New Enum Type | New Allowed Values |
|-----------|----------|--------------------|---------------|--------------------|
| Avatar | ThemeColor | `ThemeColor` | `AvatarThemeColor` | `Base`, `Primary`, `Secondary`, `Tertiary` |
| Button | Size | `ComponentSize` | `ButtonSize` | `XSmall`, `Small`, `Medium`, `Large` |
| FloatingActionButton | ThemeColor | `ThemeColor` | `FloatingActionButtonThemeColor` | `Base`, `Primary`, `Secondary`, `Tertiary` |
| AppBar | ThemeColor | `ThemeColor` | `AppBarThemeColor` | `Base`, `Primary`, `Secondary`, `Tertiary`, `Inverse` |
| BottomNavigation | ThemeColor | `ThemeColor` | `BottomNavigationThemeColor` | `Base`, `Primary`, `Secondary`, `Tertiary`, `Inverse` |

#### Migration

**Before (2026 Q1 and earlier):**

```csharp
@(Html.Kendo().Avatar()
    .Name("avatar")
    .ThemeColor(ThemeColor.Primary)
)

@(Html.Kendo().Button()
    .Name("btn")
    .Size(ComponentSize.Small)
)
```

**After (2026 Q2 and later):**

```csharp
@(Html.Kendo().Avatar()
    .Name("avatar")
    .ThemeColor(AvatarThemeColor.Primary)
)

@(Html.Kendo().Button()
    .Name("btn")
    .Size(ButtonSize.Small)
)
```

### New XS (Extra Small) Button Size

The Button component now supports an extra small size (`XSmall`). This size is intended for use in complex, multi-layered components such as close buttons in component headers.

```HtmlHelper
@(Html.Kendo().Button()
    .Name("btn")
    .Content("Close")
    .Size(ButtonSize.XSmall)
)
```

{% if site.core %}
```TagHelper
<kendo-button name="btn" size="ButtonSize.XSmall">Close</kendo-button>
```
{% endif %}

### Caret Icons Replaced with Chevron Icons

The `caret-alt-down`, `caret-alt-up`, `caret-alt-left`, and `caret-alt-right` icons have been replaced with `chevron-down`, `chevron-up`, `chevron-left`, and `chevron-right` respectively across all components. This includes the SplitButton default arrow icon.

If you have custom CSS or JavaScript targeting the old `caret-alt-*` icon class names, update them to the corresponding `chevron-*` names.

### Scheduler and Gantt - View Selector Markup Changed

The toolbar view selector in the Scheduler and Gantt components is now rendered with a **SegmentedControl** instead of a ButtonGroup. Custom CSS or DOM queries that targeted the previous ButtonGroup markup must be updated.

To use individual view buttons instead, configure a [custom Scheduler toolbar]({% slug scheduler_toolbar_aspnetcore %}) and add custom buttons that call the Scheduler `view()` method.

The DateTimePicker also now uses a SegmentedControl for its date/time toggle.

### LoaderContainer - Overlay Class Changed

The LoaderContainer now uses the standard `k-overlay` CSS class instead of the deprecated `k-overlay-light` variant. The `k-overlay-{overlayColor}` classes have been removed.

If you have custom CSS targeting `k-overlay-light` on the LoaderContainer, update it to target `k-overlay`.

### PDFViewer - Loader Overlay Class Changed

The PDFViewer loader overlay now uses the standard `k-overlay` CSS class instead of `k-overlay-light`. Custom CSS targeting `k-overlay-light` on the PDFViewer loader will no longer apply.

### Icon Component - New FillMode Property

The Icon and SVGIcon components now support a `FillMode` property with the following values: `Solid`, `Outline`, `Duotone`.

## {{ site.product }} 2026 Q1

### Chat Suggestions Configuration Changes

Starting with the **2026 Q1** release, the Chat component has renamed the scrollable configuration options for suggested actions and suggestions to use a more descriptive layout mode approach.

#### Renamed Options

| Previous Option              | New Option                   |
| ---------------------------- | ---------------------------- |
| `SuggestedActionsScrollable` | `SuggestedActionsLayoutMode` |
| `SuggestionsScrollable`      | `SuggestionsLayoutMode`      |

#### Value Changes

The boolean values have been replaced with the `SuggestionsLayoutMode` enum:

| Previous Value | New Value                     |
| -------------- | ----------------------------- |
| `False/True`   | `"Wrap/Scroll/ScrollButtons"` |

#### Migration Examples

**Before (2025 and earlier):**

```HtmlHelper
    @(Html.Kendo().Chat()
        .Name("chat")
        .SuggestedActionsScrollable(false)
        .SuggestionsScrollable(true)
    )
```

{% if site.core %}

```TagHelper
    @addTagHelper *, Kendo.Mvc

    <kendo-chat name="chat"
        suggested-actions-scrollable="false"
        suggestions-scrollable="true">
    </kendo-chat>
```

{% endif %}

**After (2026 Q1 and later):**

```HtmlHelper
    @(Html.Kendo().Chat()
        .Name("chat")
        .SuggestedActionsLayoutMode(SuggestionsLayoutMode.Wrap)
        .SuggestionsLayoutMode(SuggestionsLayoutMode.Scroll)
    )
```

{% if site.core %}

```TagHelper
    @addTagHelper *, Kendo.Mvc

    <kendo-chat name="chat"
        suggested-actions-layout-mode="SuggestionsLayoutMode.Wrap"
        suggestions-layout-mode="SuggestionsLayoutMode.Scroll">
    </kendo-chat>
```

{% endif %}

#### Available Layout Modes

| Value             | Description                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `"Wrap"`          | Suggestions wrap to multiple lines within the available space                                     |
| `"Scroll"`        | Suggestions are displayed in a horizontally scrollable container                                  |
| `"ScrollButtons"` | Suggestions are displayed in a horizontally scrollable container with scroll buttons on each side |

### TreeView Enhanced Rendering (HTML and CSS)

Starting with the **2026 Q1** release, the TreeView adopts enhanced rendering that updates the generated HTML and the CSS hooks used for styling.

#### Key HTML Structure Changes

**Wrapper class renamed**

Before: Position-based wrapper classes were used:

- `k-treeview-top`
- `k-treeview-mid`
- `k-treeview-bot`

After: A single unified wrapper class is used:

- `k-treeview-item-content`

If you have custom CSS or jQuery selectors, replace selectors that target the positional classes with `.k-treeview-item-content`.

**CSS variable for indentation level**

Each `.k-treeview-item` now renders a `--kendo-treeview-level` CSS custom property that the theme uses to calculate indentation via `padding-inline-start`.

Example:

```html
<li class="k-treeview-item" style="--kendo-treeview-level: 1;">...</li>
<li class="k-treeview-item" style="--kendo-treeview-level: 2;">...</li>
```

**State classes moved**

Before: State classes (`k-hover`, `k-focus`, `k-selected`, `k-disabled`) were applied to the `.k-treeview-leaf` element.

After: State classes are applied to the `.k-treeview-item-content` wrapper.

Update any custom selectors accordingly, for example:

```css
/* Before */
.k-treeview .k-treeview-leaf.k-selected {
    /* ... */
}

/* After */
.k-treeview .k-treeview-item-content.k-selected {
    /* ... */
}
```

### TabStrip Rendering Changes (HTML and CSS)

Starting with the **2026 Q1** release, the TabStrip no longer renders the `k-item` class on tab items. Tab elements now use `k-tabstrip-item` as the primary class.

#### Key HTML Structure Changes

**Tab item class removed**

Before: Tab items rendered both classes:

- `k-item`
- `k-tabstrip-item`

After: Tab items render only:

- `k-tabstrip-item`

If you have custom CSS or jQuery selectors targeting `.k-item` inside TabStrip, replace them with `.k-tabstrip-item`.

Example:

```html
<!-- Before -->
<li class="k-item k-tabstrip-item k-active">Tab 1</li>

<!-- After -->
<li class="k-tabstrip-item k-active">Tab 1</li>
```

**State selectors update**

Before: State selectors often targeted `.k-item`.

After: State selectors should target `.k-tabstrip-item`.

Update any custom selectors accordingly, for example:

```css
/* Before */
.k-tabstrip .k-item.k-active {
    /* ... */
}

/* After */
.k-tabstrip .k-tabstrip-item.k-active {
    /* ... */
}
```

**Sortable integration selectors**

If you use Sortable to reorder TabStrip tabs, update the Sortable `filter` selector from `li.k-item` to `li.k-tabstrip-item`.

```js
// Before
filter: "li.k-item"

// After
filter: "li.k-tabstrip-item"
```

### Appearance Defaults Removed

> Starting with the 2026 Q1 release, {{ site.product }} components no longer render default appearance CSS classes. Previously, components automatically added `size`, `rounded`, `fillMode`, and `themeColor` classes to their HTML output. Instead, these properties now default to `null`, allowing the theme's CSS to control the component styling.

#### What Changed

Previously, components had hardcoded defaults like:

- `Size = ComponentSize.Medium`
- `Rounded = Rounded.Medium`
- `FillMode = ButtonFillMode.Solid`
- `ThemeColor = ThemeColor.Base`

Now, these properties default to `null`. When `null`, no CSS modifier classes (like `k-button-md`, `k-rounded-md`, `k-button-solid`) are added to the component markup. The theme's base CSS selectors control the default appearance.

Components previously rendered with explicit styling classes like:

```html
<!-- Before -->
<button class="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base">Click Me</button>
```

Now render with minimal base classes:

```html
<!-- After -->
<button class="k-button">Click Me</button>
```

The visual appearance remains the same because Kendo Themes v13+ apply default styles to base classes.

### API Changes

1. **`None` enum value removed** from appearance enums
2. **Builder methods now accept nullable types** for appearance properties

#### Removed Enum Values

The following `None` values have been **removed** from appearance enums:

| Enum             | Removed Value |
| ---------------- | ------------- |
| `ComponentSize`  | `None`        |
| `FillMode`       | `None`        |
| `ButtonFillMode` | `None`        |
| `ChipFillMode`   | `None`        |

**Migration for `None` Value Usage**

```csharp
// Before - using None to disable styling (NO LONGER VALID)
@(Html.Kendo().Button()
    .Name("btn")
    .Size(ComponentSize.None)  // Compile error!
)

// After - omit the call entirely
@(Html.Kendo().Button()
    .Name("btn")
)
```

### Removed CSS Classes by Category

#### Size Classes (No Longer Rendered by Default)

| Class           | Component Types    |
| --------------- | ------------------ |
| `k-button-sm`   | Buttons            |
| `k-button-md`   | Buttons            |
| `k-button-lg`   | Buttons            |
| `k-input-sm`    | Input components   |
| `k-input-md`    | Input components   |
| `k-input-lg`    | Input components   |
| `k-picker-sm`   | Picker components  |
| `k-picker-md`   | Picker components  |
| `k-picker-lg`   | Picker components  |
| `k-checkbox-sm` | CheckBox, TreeView |
| `k-checkbox-md` | CheckBox, TreeView |
| `k-checkbox-lg` | CheckBox           |
| `k-chip-sm`     | Chip, ChipList     |
| `k-chip-md`     | Chip, ChipList     |
| `k-chip-lg`     | Chip               |
| `k-badge-sm`    | Badge              |
| `k-badge-md`    | Badge              |
| `k-badge-lg`    | Badge              |
| `k-avatar-sm`   | Avatar             |
| `k-avatar-md`   | Avatar             |
| `k-avatar-lg`   | Avatar             |
| `k-loader-sm`   | Loader             |
| `k-loader-md`   | Loader             |
| `k-loader-lg`   | Loader             |

#### Rounded Classes (No Longer Rendered by Default)

| Class            | Description             |
| ---------------- | ----------------------- |
| `k-rounded-sm`   | Small border radius     |
| `k-rounded-md`   | Medium border radius    |
| `k-rounded-lg`   | Large border radius     |
| `k-rounded-full` | Full/pill border radius |

#### FillMode Classes (No Longer Rendered by Default)

| Class                    | Component Types                       |
| ------------------------ | ------------------------------------- |
| `k-button-solid`         | Buttons                               |
| `k-button-solid-base`    | Buttons with base theme color         |
| `k-button-solid-primary` | Buttons with primary theme color      |
| `k-button-flat`          | Flat buttons                          |
| `k-button-flat-base`     | Flat buttons with base theme color    |
| `k-button-flat-primary`  | Flat buttons with primary theme color |
| `k-button-outline`       | Outline buttons                       |
| `k-input-solid`          | Input components                      |
| `k-input-flat`           | Input components                      |
| `k-input-outline`        | Input components                      |
| `k-picker-solid`         | Picker components                     |
| `k-picker-flat`          | Picker components                     |
| `k-picker-outline`       | Picker components                     |
| `k-chip-solid`           | Chip                                  |
| `k-chip-solid-base`      | Chip with base theme color            |
| `k-chip-outline`         | Chip                                  |
| `k-badge-solid`          | Badge                                 |
| `k-badge-outline`        | Badge                                 |
| `k-avatar-solid`         | Avatar                                |
| `k-avatar-outline`       | Avatar                                |

#### ThemeColor Classes (No Longer Rendered by Default)

| Class Pattern            | Examples                                                                    |
| ------------------------ | --------------------------------------------------------------------------- |
| `k-button-solid-{color}` | `k-button-solid-base`, `k-button-solid-primary`, `k-button-solid-secondary` |
| `k-button-flat-{color}`  | `k-button-flat-base`, `k-button-flat-primary`                               |
| `k-chip-solid-{color}`   | `k-chip-solid-base`, `k-chip-solid-primary`                                 |
| `k-badge-solid-{color}`  | `k-badge-solid-primary`, `k-badge-solid-secondary`                          |

### Default Appearance Changes - Affected Components

The following components no longer render default appearance classes:

#### Input Components

| Component          | fillMode | size    | rounded | themeColor |
| ------------------ | -------- | ------- | ------- | ---------- |
| AutoComplete       | Removed  | Removed | Removed | -          |
| ComboBox           | Removed  | Removed | Removed | -          |
| DateInput          | Removed  | Removed | Removed | -          |
| DatePicker         | Removed  | Removed | Removed | -          |
| DateRangePicker    | Removed  | Removed | Removed | -          |
| DateTimePicker     | Removed  | Removed | Removed | -          |
| DropDownList       | Removed  | Removed | Removed | -          |
| DropDownTree       | Removed  | Removed | Removed | -          |
| MaskedTextBox      | Removed  | Removed | Removed | -          |
| MultiSelect        | Removed  | Removed | Removed | -          |
| NumericTextBox     | Removed  | Removed | Removed | -          |
| OTPInput           | Removed  | Removed | Removed | -          |
| TextArea           | Removed  | Removed | Removed | -          |
| TextBox            | Removed  | Removed | Removed | -          |
| TimeDurationPicker | Removed  | Removed | Removed | -          |
| TimePicker         | Removed  | Removed | Removed | -          |
| ColorPicker        | Removed  | Removed | Removed | -          |
| ColorGradient      | -        | Removed | -       | -          |
| ColorPalette       | -        | Removed | -       | -          |
| Signature          | Removed  | Removed | Removed | -          |

#### Button Components

| Component            | fillMode | size    | rounded | themeColor |
| -------------------- | -------- | ------- | ------- | ---------- |
| Button               | Removed  | Removed | Removed | Removed    |
| ButtonGroup          | Removed  | -       | -       | -          |
| SplitButton          | Removed  | Removed | Removed | Removed    |
| DropDownButton       | Removed  | Removed | Removed | Removed    |
| FloatingActionButton | Removed  | Removed | Removed | Removed    |

>tip The ButtonGroup's `Items.Badge.ThemeColor` no longer render default appearance classes as well. It defaults to `undefined` which enforces the theme to control the default color

#### Chip Components

| Component | fillMode | size    | rounded | themeColor |
| --------- | -------- | ------- | ------- | ---------- |
| Chip      | Removed  | Removed | Removed | Removed    |
| ChipList  | -        | Removed | -       | -          |

#### Indicator Components

| Component | fillMode | size    | rounded | themeColor |
| --------- | -------- | ------- | ------- | ---------- |
| Avatar    | Removed  | Removed | Removed | Removed    |
| Badge     | Removed  | Removed | Removed | Removed    |
| Loader    | -        | Removed | -       | Removed    |

> tip The default `themeColor` of the `Badge` component is now `primary`.

#### Navigation Components

| Component        | fillMode | size    | rounded | themeColor |
| ---------------- | -------- | ------- | ------- | ---------- |
| BottomNavigation | Removed  | -       | -       | Removed    |
| Breadcrumb       | -        | Removed | -       | -          |
| TabStrip         | -        | Removed | -       | -          |

#### Selection Components

| Component   | fillMode | size    | rounded | themeColor |
| ----------- | -------- | ------- | ------- | ---------- |
| CheckBox    | -        | Removed | Removed | -          |
| RadioButton | -        | Removed | -       | -          |
| Switch      | -        | Removed | Removed | -          |

#### Data Components

| Component | fillMode | size    | rounded | themeColor |
| --------- | -------- | ------- | ------- | ---------- |
| Grid      | -        | Removed | -       | -          |
| ListBox   | -        | Removed | -       | -          |
| Pager     | -        | Removed | -       | -          |
| TreeView  | -        | Removed | -       | -          |

#### Layout & Containers

| Component | fillMode | size    | rounded | themeColor |
| --------- | -------- | ------- | ------- | ---------- |
| AppBar    | -        | -       | -       | Removed    |
| Dialog    | -        | -       | -       | Removed    |
| Window    | -        | -       | -       | Removed    |
| ToolBar   | Removed  | Removed | -       | -          |
| Form      | -        | Removed | -       | -          |

#### Notification

> tip Starting with **2026 Q1** version when no `type` parameter is passed the the [`show()`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/notification/methods/show) method, the Notification will be displayed with default colors. Previously, the default value of the `type` property was `info`. If you need to acheive the previous behavior you can use the approaches demonstrated below:

```
var notification = $("#notification").data("kendoNotification");

notification.show("Some text", "info");

//or

notification.info("Some text");

```

#### Icons

| Component | fillMode | size    | rounded | themeColor |
| --------- | -------- | ------- | ------- | ---------- |
| Icon      | -        | Removed | -       | Removed    |
| SVGIcon   | -        | Removed | -       | Removed    |

### Migration Guide

#### For HTML Helper (MVC)

If you need explicit styling, set the options:

```csharp
// Before (implicit defaults)
@(Html.Kendo().Button()
    .Name("myButton")
    .Content("Click Me")
)
// Rendered: <button class="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base">

// After (explicit sizing)
@(Html.Kendo().Button()
    .Name("myButton")
    .Content("Click Me")
    .Size(ComponentSize.Medium)
    .Rounded(Rounded.Medium)
    .FillMode(ButtonFillMode.Solid)
    .ThemeColor(ThemeColor.Base)
)
// Rendered: <button class="k-button k-button-md k-rounded-md k-button-solid k-button-solid-base">
```

{% if site.core %}

#### For Tag Helpers (Core)

```html
<!-- Before (implicit defaults) -->
<kendo-button name="myButton">Click Me</kendo-button>

<!-- After (explicit sizing) -->
<kendo-button name="myButton" size="ComponentSize.Medium" rounded="Rounded.Medium" fill-mode="ButtonFillMode.Solid" theme-color="ThemeColor.Base"> Click Me </kendo-button>
```

{% endif %}

#### Grid Component Changes

The Grid's internal elements (toolbar, pager, buttons) also no longer render default classes:

```csharp
// Before
@(Html.Kendo().Grid<Product>()
    .Name("grid")
    // Size defaulted to Medium
)

// After - Grid Size is null by default
// Set explicitly if needed:
@(Html.Kendo().Grid<Product>()
    .Name("grid")
    .Size(ComponentSize.Medium)
)
```

#### Dialog Actions

```csharp
// Before
.Actions(actions =>
{
    actions.Add().Text("OK").FillMode(ButtonFillMode.None); // No longer valid
})

// After
.Actions(actions =>
{
    actions.Add().Text("OK"); // Omit FillMode for default styling
})
```

#### Custom CSS Updates

If you have custom CSS targeting size classes:

```css
/* Before - targeting medium buttons */
.k-button.k-button-md {
    /* custom styles */
}

/* After - target base class (theme provides defaults) */
.k-button {
    /* custom styles */
}

/* Or explicitly set size in code and target that class */
```

### Theme Version Requirement

This change requires **Kendo Themes v13.0.0 or later**. Update your theme package references:

```xml
<!-- NuGet packages -->
<PackageReference Include="Telerik.UI.for.AspNet.Core" Version="2026.1.xxx" />
```

Or CDN references:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@progress/kendo-theme-default@13.0.0/dist/default-main.css" />
```

### Benefits

1. **Cleaner DOM** - Components render fewer CSS classes
2. **Flexible Theming** - Easier to customize default appearance via CSS
3. **Smaller Markup** - Reduced HTML output size
4. **Centralized Defaults** - Styling defaults managed in CSS, not server-side code


### Virtual List Rendering Changes

Starting with the **2026 Q1** release, the Virtual List introduces changes to its HTML rendering.

| Aspect | Before (2025 and earlier) | After (2026 Q1 and later) |
|--------|--------------------------|---------------------------|
| List element class | `k-virtual-content k-list-ul` | `k-list-ul` |
| Grouped data | All group labels and items in a single `<ul>` | Separate `<ul>` per group, each with its own group label |

**Before:**

```html
<ul class="k-virtual-content k-list-ul">
    <li class="k-list-item-group-label">Group A</li>
    <li class="k-list-item">Item 1</li>
    <li class="k-list-item">Item 2</li>
    <li class="k-list-item-group-label">Group B</li>
    <li class="k-list-item">Item 3</li>
</ul>
```

**After:**

```html
<ul class="k-list-ul">
    <li class="k-list-item-group-label">Group A</li>
    <li class="k-list-item">Item 1</li>
    <li class="k-list-item">Item 2</li>
</ul>
<ul class="k-list-ul">
    <li class="k-list-item-group-label">Group B</li>
    <li class="k-list-item">Item 3</li>
</ul>
```

If you have custom CSS or jQuery selectors targeting `k-virtual-content`, update them to use `.k-list-ul`.

### MultiColumnComboBox Sticky Group Header Rendering Changes

Starting with the **2026 Q1** release, the MultiColumnComboBox component introduces a change to how the sticky group header is rendered when the data is grouped.

| Aspect | Before (2025 and earlier) | After (2026 Q1 and later) |
|--------|--------------------------|---------------------------|
| CSS class | `.k-list-group-sticky-header` | `.k-table-group-sticky-header` |
| Element | `<tr>` inside `<table>` | `<div>` outside `<table>` |

**Before:**

```html
<table class="k-table">
    <tr class="k-list-group-sticky-header">
        <td colspan="...">Group Name</td>
    </tr>
    <!-- table rows -->
</table>
```

**After:**

```html
<div class="k-table-group-sticky-header">Group Name</div>
<table class="k-table">
    <!-- table rows -->
</table>
```

If you have custom CSS or jQuery selectors targeting `.k-list-group-sticky-header` for the MultiColumnComboBox, update them to use `.k-table-group-sticky-header`:

```css
/* Before */
.k-multicolumncombobox .k-list-group-sticky-header { /* ... */ }

/* After */
.k-multicolumncombobox .k-table-group-sticky-header { /* ... */ }
```


### Diagram

For the fluent wrappers `DashTypes` were a **string** and are now **enums**.

{% if site.core %}
**HtmlHelpers**

- `DiagramConnectionContentBorderSettingsBuilder`
- `DiagramConnectionDefaultsContentBorderSettingsBuilder`
- `DiagramConnectionDefaultsEndCapStrokeSettingsBuilder`
- `DiagramConnectionDefaultsStartCapStrokeSettingsBuilder`
- `DiagramConnectionEndCapStrokeSettingsBuilder`
- `DiagramConnectionStartCapStrokeSettingsBuilder`
- `DiagramEditableResizeHandlesHoverStrokeSettingsBuilder`
- `DiagramEditableResizeHandlesStrokeSettingsBuilder`
- `DiagramSelectableStrokeSettingsBuilder`
- `DiagramShapeConnectorDefaultsHoverStrokeSettingsBuilder`
- `DiagramShapeConnectorDefaultsStrokeSettingsBuilder`
- `DiagramShapeConnectorHoverStrokeSettingsBuilder`
- `DiagramShapeConnectorStrokeSettingsBuilder`
- `DiagramShapeDefaultsConnectorDefaultsHoverStrokeSettingsBuilder`
- `DiagramShapeDefaultsConnectorDefaultsStrokeSettingsBuilder`
- `DiagramShapeDefaultsConnectorHoverStrokeSettingsBuilder`
- `DiagramShapeDefaultsConnectorStrokeSettingsBuilder`
- `DiagramShapeDefaultsStrokeSettingsBuilder`
- `DiagramShapeStrokeSettingsBuilder`

**TagHelpers**

- `DiagramConnectionContentBorderSettingsTagHelper`
- `DiagramConnectionDefaultsContentBorderSettingsTagHelper`
- `DiagramConnectionDefaultsEndCapStrokeSettingsTagHelper`
- `DiagramConnectionDefaultsStartCapStrokeSettingsTagHelper`
- `DiagramConnectionEndCapStrokeSettingsTagHelper`
- `DiagramConnectionStartCapStrokeSettingsTagHelper`
- `DiagramEditableResizeHandlesHoverStrokeSettingsTagHelper`
- `DiagramEditableResizeHandlesStrokeSettingsTagHelper`
- `DiagramSelectableStrokeSettingsTagHelper`
- `DiagramShapeConnectorDefaultsHoverStrokeSettingsTagHelper`
- `DiagramShapeConnectorDefaultsStrokeSettingsTagHelper`
- `DiagramShapeConnectorHoverStrokeSettingsTagHelper`
- `DiagramShapeConnectorStrokeSettingsTagHelper`
- `DiagramShapeDefaultsConnectorDefaultsHoverStrokeSettingsTagHelper`
- `DiagramShapeDefaultsConnectorDefaultsStrokeSettingsTagHelper`
- `DiagramShapeDefaultsConnectorHoverStrokeSettingsTagHelper`
- `DiagramShapeDefaultsConnectorStrokeSettingsTagHelper`
- `DiagramShapeDefaultsStrokeSettingsTagHelper`
- `DiagramShapeStrokeSettingsTagHelper`

{% endif %}

{% if site.mvc %}

- `DiagramConnectionContentBorderSettingsBuilder`
- `DiagramConnectionDefaultsContentBorderSettingsBuilder`
- `DiagramConnectionDefaultsEndCapStrokeSettingsBuilder`
- `DiagramConnectionDefaultsStartCapStrokeSettingsBuilder`
- `DiagramConnectionEndCapStrokeSettingsBuilder`
- `DiagramConnectionStartCapStrokeSettingsBuilder`
- `DiagramEditableResizeHandlesHoverStrokeSettingsBuilder`
- `DiagramEditableResizeHandlesStrokeSettingsBuilder`
- `DiagramEditableSelectStrokeSettingsBuilder`
- `DiagramSelectableStrokeSettingsBuilder`
- `DiagramShapeDefaultsStrokeSettingsBuilder`
- `DiagramShapeStrokeSettingsBuilder`
- `DiagramStrokeSettingsBuilder`
  {% endif %}
