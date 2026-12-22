---
title: Overview
page_title: Telerik ASP.NET Core MCP Server Overview
description: Learn about the Telerik ASP.NET Core MCP Server, its modes of operation, and how it enhances AI-powered development with Telerik UI for ASP.NET Core components.
slug: ai-overview-core
tags: ai, mcp, assistant, agentic, generator
published: True
previous_url: /ai/overview, /ai/ai-coding-assistant/overview
position: 1
---

# Telerik UI for ASP.NET Core AI Tools Overview

The Agentic UI Generator provides AI assistance for building and updating Telerik UI for ASP.NET Core applications. It is delivered through a single [Model Context Protocol (MCP) server](https://modelcontextprotocol.io/docs/getting-started/intro) that connects your AI client to UI-generation capabilities and knowledge specific to Telerik UI for ASP.NET Core.

Use the Agentic UI Generator to generate complete pages, configure components correctly, align with the Progress Design System, and reduce repetitive setup work.

Set up the Agentic UI Generator with the Telerik CLI or a manual MCP server configuration. The [Agentic UI Generator Getting Started](slug:agentic-ui-generator-getting-started-core#quick-start) article explains both options.

## What the Agentic UI Generator Does

The Telerik ASP.NET Core MCP Server is a local MCP server that is distributed through the [Telerik.AspNetCore.MCP](https://www.nuget.org/packages/Telerik.AspNetCore.MCP) NuGet package.

The Agentic UI Generator uses an orchestration-first model. Use the full generator for a complete page or select a specialized assistant when you need focused help. The following cards describe the available assistants:

<Component className="agentic-request-banner" href="#use-the-right-assistant-for-your-task">
    <img className="agentic-request-banner-art" src="./images/agentic-ui-banner-background.png" alt="" />
    <svg className="agentic-request-banner-icon agentic-assistant-card-icon k-svg-icon k-svg-i-sparkles" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 1.5V6m4.5.75v3m-6.75-6h4.5m.75 4.5h3M7.9 16.0994l-5.1646-1.9031a.7422.7422 0 0 1-.352-1.121.742.742 0 0 1 .352-.2721L7.9 10.9001l1.9031-5.1647a.7423.7423 0 0 1 1.1211-.352.742.742 0 0 1 .272.352L13.0994 10.9l5.1647 1.9031a.7426.7426 0 0 1 0 1.3931l-5.1647 1.9031-1.9031 5.1647a.7424.7424 0 0 1-1.3931 0z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"></path></svg>
    <div className="agentic-request-banner-content">
        <div className="agentic-request-banner-label">Orchestrator</div>
        <div className="agentic-request-banner-title">UI Generator</div>
        <div>Coordinates the assistants that are relevant to your request. It can build pages and components, apply styling and theming, and follow the design system in one request.</div>
    </div>
</Component>

<div className="agentic-assistant-card-grid">
<Row>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#getting-started-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-rocket-launch" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m7.5005 12 5.9166-5.9166c2.2518-2.2519 4.9265-2.3906 6.12-2.3203a.75.75 0 0 1 .7003.7003c.0703 1.1934-.0703 3.87-2.3203 6.12L12.0005 16.5m-4.5-4.5 4.5 4.5m-4.5-4.5-3.8548-.5381a.75.75 0 0 1-.6052-.505.75.75 0 0 1 .1805-.7672l3.2204-3.2203A.75.75 0 0 1 6.971 6.75h5.7797m-.7502 9.75.5381 3.855a.7499.7499 0 0 0 1.2722.4247l3.2203-3.2203a.75.75 0 0 0 .2194-.5297V11.25m-8.385 6.3579c-.3628.7959-1.5853 2.6419-5.115 2.6419 0-3.5297 1.846-4.7522 2.6419-5.115" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Getting Started Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Scaffolds projects and guides setup and license activation.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#use-the-right-assistant-for-your-task">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-sparkles" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 1.5V6m4.5.75v3m-6.75-6h4.5m.75 4.5h3M7.9 16.0994l-5.1646-1.9031a.7422.7422 0 0 1-.352-1.121.742.742 0 0 1 .352-.2721L7.9 10.9001l1.9031-5.1647a.7423.7423 0 0 1 1.1211-.352.742.742 0 0 1 .272.352L13.0994 10.9l5.1647 1.9031a.7426.7426 0 0 1 0 1.3931l-5.1647 1.9031-1.9031 5.1647a.7424.7424 0 0 1-1.3931 0z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>UI Generator</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Coordinates assistants for complete UI requests.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#component-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-puzzle-piece" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.0006 20.2506a.75.75 0 0 1-.75-.75v-4.0022a2.625 2.625 0 1 1 0-4.7456V6.7506a.75.75 0 0 1 .75-.75h4.3772a2.6246 2.6246 0 0 1 1.1063-3.4232 2.6247 2.6247 0 0 1 3.4842.8958 2.6258 2.6258 0 0 1 .1542 2.5274h4.3781a.75.75 0 0 1 .75.75v4.0022a2.625 2.625 0 0 0-3.7477 2.3728 2.6253 2.6253 0 0 0 2.4643 2.6201 2.625 2.625 0 0 0 1.2834-.2473v4.0022a.7497.7497 0 0 1-.75.75z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Component Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Configures components, forms, and export.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#icon-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-shapes" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6 2.25 17.25h7.5zM14.625 11.25c2.2782 0 4.125-1.8468 4.125-4.125S16.9032 3 14.625 3 10.5 4.8468 10.5 7.125s1.8468 4.125 4.125 4.125M21 14.25h-8.25v5.25H21z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Icon Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Selects icons for actions and navigation.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#layout-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-layout" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M19.5 3c.8284 0 1.5.6716 1.5 1.5V9c0 .8284-.6716 1.5-1.5 1.5h-15C3.6716 10.5 3 9.8284 3 9V4.5C3 3.6716 3.6716 3 4.5 3zM20.25 13.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75H12.7a.75.75 0 0 1-.75-.75v-6a.75.75 0 0 1 .75-.75zM8.25 13.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-6a.75.75 0 0 1 .75-.75z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Layout Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Refines page layout and responsive behavior.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#styling-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-palette" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 9.3733a.375.375 0 1 0-.75 0 .375.375 0 0 0 .75 0M12.375 7.128a.375.375 0 1 0-.75 0 .375.375 0 0 0 .75 0M8.2517 9.3733a.375.375 0 1 0-.75 0 .375.375 0 0 0 .75 0M8.2517 14.6224a.375.375 0 1 0-.75 0 .375.375 0 0 0 .75 0" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/><path stroke-linecap="round" stroke-linejoin="round" d="M12.659 16.4095a2.25 2.25 0 0 0-.659 1.591 2.2498 2.2498 0 0 1-3 2.1196c-3.494-1.2346-6-4.2-6-8.1196a9 9 0 0 1 8.9062-9C16.86 2.9508 20.9578 6.9708 21 11.9226a9.04 9.04 0 0 1-.2241 2.0794 2.2504 2.2504 0 0 1-2.1937 1.7485H14.25a2.25 2.25 0 0 0-1.591.659" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Styling Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Defines tokens and CSS variables for styling.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#accessibility-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-accessibility" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.9995 6c1.2427 0 2.25-1.0074 2.25-2.25s-1.0073-2.25-2.25-2.25-2.25 1.0074-2.25 2.25S10.757 6 11.9995 6M3.656 9.6469C2.56 9.1406 2.92 7.5 4.1246 7.5h15.75c1.2065 0 1.5665 1.6406.4687 2.1469L14.9997 12l2.144 8.1497a1.1247 1.1247 0 0 1-.5509 1.4803 1.125 1.125 0 0 1-1.4881-.5297l-3.105-5.3503-3.105 5.3503a1.1251 1.1251 0 0 1-2.039-.9506L8.9996 12z" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Accessibility Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Guides accessibility, keyboard use, and contrast.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#validator-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-check-circle" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 12.75 10.5 15l5.25-5.25M21 12c0 4.9706-4.0294 9-9 9s-9-4.0294-9-9 4.0294-9 9-9 9 4.0294 9 9" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Validator Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Checks code against Telerik UI for ASP.NET Core standards.</div>
        </Component>
    </Column>
    <Column count={[24,12,8]}>
        <Component className="tile card-icon" href="#upgrade-assistant">
            <svg className="agentic-assistant-card-icon k-svg-icon k-svg-i-upgrade" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m15 11.25-3-3-3 3m3-3v7.5M21 12c0 4.9706-4.0294 9-9 9s-9-4.0294-9-9 4.0294-9 9-9 9 4.0294 9 9" fill="none" stroke-width="var(--kendo-icon-stroke-width, 1.5)"/></svg>
            <ComponentTitle>Upgrade Assistant</ComponentTitle>
            <div className="agentic-assistant-card-subtitle">Updates the NuGet package and resolves breaking changes.</div>
        </Component>
    </Column>
</Row>
</div>

The Agentic UI Generator coordinates the assistants that are relevant to your request. It can build pages and components, apply styling and theming, and follow the design system in one request.

![MCP Server Assistants Diagram](./images/agentic-ui-diagram-workflow.svg)

> The previously available `Telerik.ASPNETCoreHtml.MCP` and `Telerik.ASPNETCoreTag.MCP` packages will be deprecated in favor of the Agentic UI Generator.

## Use the Right Assistant for Your Task

Use the Agentic UI Generator for a complete task, such as creating a dashboard or adding a page with several components. It interprets the request, selects the relevant assistants, and combines their output into one response.

Use a specialized assistant when you need focused help with an area, such as:

* Component configuration
* Responsive layout
* Custom themes
* Icon selection
* Accessibility requirements
* License key issues
* Version upgrades

Start a complete request with `#telerik_ui_generator`, or call a specialized assistant by its dedicated handle. See the [Prompt Library](slug:agentic-ui-generator-prompt-library-core#choose-how-to-invoke-the-agentic-ui-generator) for examples of both approaches.

![Sample application dashboard](./images/agentic-ui-sample-app.png)

### Getting Started Assistant

Use the Getting Started Assistant for a guided first-time setup. It helps you set up a new environment, validate your initial MCP integration, or prepare a proof of concept.

<div className="agentic-assistant-tasks">

The assistant guides you through these steps with minimal manual work:

1. Scaffold an ASP.NET Core project.
2. Configure the Telerik MCP server.
3. Set up Telerik UI for ASP.NET Core in the project.
4. Complete license activation.

</div>

### Layout Assistant

Use the Layout Assistant to set up or refine the page structure. It helps with section order, spacing, and responsive behavior so the UI stays clear across desktop, tablet, and mobile.

<div className="agentic-assistant-tasks">

Typical tasks include:

* Add a dashboard section.
* Refine the visual hierarchy.
* Convert desktop-first screens into responsive layouts.

</div>

<div className="agentic-device-figure">

<p className="agentic-theme-image">
    <img className="agentic-light-image" src="./images/layout-assistant-colorpicker.png" alt="Color picker layouts on different screen sizes" />
    <img className="agentic-dark-image" src="./images/layout-assistant-colorpicker-dark.png" alt="" aria-hidden="true" />
</p>

<div className="agentic-device-labels">
    <span>Desktop</span>
    <span>Tablet</span>
    <span>Mobile</span>
</div>

</div>

### Component Assistant

Use the Component Assistant when you need help configuring Telerik UI for ASP.NET Core components. It helps you choose the right component with the desired syntax flavor and configure it correctly using real API patterns.

<div className="agentic-assistant-tasks">

Typical tasks include:

* Enable Grid sorting, paging, filtering, or grouping.
* Build validated forms.
* Set up virtual scrolling or export.
* Use sample data for prototyping.

</div>

<p className="agentic-theme-image">
    <img className="agentic-light-image" src="./images/component-assistant-grid-spaced.png" alt="Grid grouping and filtering examples" />
    <img className="agentic-dark-image" src="./images/component-assistant-grid-spaced-dark.png" alt="" aria-hidden="true" />
</p>

<div className="agentic-grid-labels">
    <span>Grouping</span>
    <span>Filtering</span>
</div>

### Styling Assistant

Use the Styling Assistant when you want consistent visuals across the app. It helps define reusable tokens and CSS variables for scalable theming.

<div className="agentic-assistant-tasks">

Typical tasks include:

* Apply brand colors.
* Add dark mode or high-contrast variants.
* Keep styling consistent as new pages are added.

</div>

<p className="agentic-theme-image">
    <img className="agentic-light-image" src="./images/styling-assistant-form-fields.png" alt="Styling Assistant" />
    <img className="agentic-dark-image" src="./images/styling-assistant-form-fields-dark.png" alt="" aria-hidden="true" />
</p>

<div className="agentic-theme-labels">
    <span>Light Theme</span>
    <span>Dark Theme</span>
</div>

### Icon Assistant

Use the Icon Assistant to choose icons that match user actions and UI context. This assistant helps you achieve visually consistent navigation, status indicators, and action buttons.

<div className="agentic-assistant-tasks">

Use it to select consistent icons for:

* Toolbars and navigation menus.
* Cards and other page sections.

</div>

<p className="agentic-theme-image">
    <img className="agentic-light-image" src="./images/icon-assistant-editor-new.png" alt="Icon Assistant" />
    <img className="agentic-dark-image" src="./images/icon-assistant-editor-new-dark.png" alt="" aria-hidden="true" />
</p>

<div className="agentic-image-label">Toolbar icons example</div>

### Accessibility Assistant

Use the Accessibility Assistant to apply WCAG 2.2 Level AA guidance during implementation. It is useful for interactive templates, complex component flows, and final semantic checks before release.

<div className="agentic-assistant-tasks">

The assistant provides guidance for:

* ARIA usage.
* Keyboard navigation.
* Semantic markup.
* Color contrast validation for text and UI controls.

</div>

<p className="agentic-theme-image">
    <img className="agentic-light-image" src="./images/accessibility-assistant-keyboard.png" alt="Accessibility Assistant" />
    <img className="agentic-dark-image" src="./images/accessibility-assistant-keyboard-dark.png" alt="" aria-hidden="true" />
</p>

<div className="agentic-image-label">Component keyboard support example</div>

### Validator Assistant

The UI Generator Orchestrator calls the Validator Assistant automatically. It checks generated code against Telerik UI for ASP.NET Core best practices and standards and is not designed for manual invocation.

### Upgrade Assistant

Use the Upgrade Assistant to update the `Telerik UI for ASP.NET Core` NuGet package to the latest version and resolve breaking changes.

<div className="agentic-assistant-tasks">

The assistant automates:

* NuGet version updates.
* Resolution of breaking changes, or guidance on how to resolve them.

</div>

## Start Building in Minutes

Go from zero setup to your first generated UI quickly with the smart Getting Started assistant. Start with [Agentic UI Generator Getting Started](slug:agentic-ui-generator-getting-started-core) for a simple, guided flow through Telerik CLI installation, MCP setup, license activation, and your first prompt.

Explore the [Agentic UI Generator Prompt Library](slug:agentic-ui-generator-prompt-library-core) for ready-to-use prompts covering common UI scenarios.

## License Requirements

The Telerik UI for ASP.NET Core MCP server and its tools are offered as a single experience through the **Agentic UI Generator** (`#telerik_ui_generator`) in [all active Telerik subscription licenses](https://www.telerik.com/purchase.aspx?filter=web).

<table className="agentic-license-table">
<colgroup>
<col style="width: 40%">
<col style="width: 30%">
</colgroup>
<thead>
<tr>
<th>License Type</th>
<th>Agentic UI Generator</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Subscription License</strong>
</td>
<td><span className="agentic-license-badge agentic-license-badge-yes"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Yes"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z" stroke="white" stroke-width="2"/></svg></span></td>
</tr><tr>
<td><strong>Trial License</strong></td>
<td><span className="agentic-license-badge agentic-license-badge-yes"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Yes"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z" stroke="white" stroke-width="2"/></svg></span></td>
</tr>
<tr>
<td><strong>Perpetual License</strong></td>
<td><span className="agentic-license-badge agentic-license-badge-no">No*</span></td>
</tr>

</tbody>
</table>

<p className="agentic-license-note">
<em>
*  All AI tools are available with a <a href="https://www.telerik.com/mcp-servers-aspnet-core/thank-you">30-day AI Tools trial</a> or <a href="https://www.telerik.com/try/aspnet-core-ui">a Telerik UI for ASP.NET Core trial</a>.
</em> <br/>

</p>

## Privacy

The Telerik MCP server operates under the following conditions:

* The MCP server does not have access to your workspace or application code. Note that when using the Telerik MCP server (or any other MCP server), the LLM generates parameters for the MCP server request, which may include parts of your application code.
* The MCP server does not use your prompts to train Telerik AI models.
* The MCP server does not generate the actual responses and has no access to them. The MCP server only provides context that helps your selected model (for example, GPT, Gemini, or Claude) produce better responses.
* The MCP server does not associate your prompts with your Telerik user account. Your prompts and generated context are anonymized and stored for statistical and troubleshooting purposes.

## Next Steps

* [Agentic UI Generator Getting Started](slug:agentic-ui-generator-getting-started-core)
* [Agentic UI Generator Prompt Library](slug:agentic-ui-generator-prompt-library-core)

## See Also

* [MCP Clients](https://modelcontextprotocol.io/clients)
* [Changelog](slug:ai_coding_assistant_release_notes_aspnet-core)

<style>
:is(div:has(> .table-wrap > table.agentic-license-table),
    div:has(> table.agentic-license-table)) > p:not(:has(img)) {
    margin-bottom: 24px;
}

:is(div:has(> .table-wrap > table.agentic-license-table),
    div:has(> table.agentic-license-table)) > p:not(:has(img)) + * {
    margin-top: 0;
}

table.agentic-license-table {
    box-sizing: border-box;
    width: 100%;
    padding: 12px 12px 0;
    border: 1px solid #e0e3e6;
    border-collapse: separate;
    border-spacing: 0;
    border-radius: 16px;
    overflow: hidden;
    background: #fff;
}

table.agentic-license-table th,
table.agentic-license-table td {
    padding: 16px;
    border: 0;
    text-align: left;
    vertical-align: middle;
}

table.agentic-license-table thead tr th {
    box-sizing: border-box;
    height: 48px;
    padding: 12px 16px;
    border: 0;
    background: #f7f7f8;
    color: #3d3d3d;
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
}

table.agentic-license-table thead tr th:first-child {
    border-radius: 10px 0 0 10px;
}

table.agentic-license-table thead tr th:last-child {
    border-radius: 0 10px 10px 0;
}

table.agentic-license-table tbody td {
    border-bottom: 1px solid #ececee;
    background: #fff;
    color: #555;
    font-size: 16px;
    line-height: 24px;
}

table.agentic-license-table tbody tr:last-child td {
    border-bottom: 0;
}

table.agentic-license-table td:first-child {
    color: #111;
}

table.agentic-license-table strong {
    font-weight: 500;
}

.agentic-license-badge {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    height: 26px;
    padding: 0 8px;
    border: 0;
    border-radius: 6px;
    background: #fff;
    color: #3d3d3d;
    font-size: inherit;
    font-weight: 500;
    line-height: 20px;
}

.agentic-license-badge svg {
    width: 16px;
    height: 16px;
    fill: #2e9e5b;
}

.agentic-license-badge svg path {
    stroke: none;
}

body.t-dark table.agentic-license-table {
    border-color: #dee1e4;
    background: transparent;
}

body.t-dark table.agentic-license-table thead tr th {
    background: rgb(255 255 255 / 8%);
    color: #fff;
}

body.t-dark table.agentic-license-table tbody tr:nth-child(odd) {
    background: transparent;
}

body.t-dark table.agentic-license-table tbody td {
    border-bottom-color: rgb(255 255 255 / 12%);
    background: transparent;
    color: #fff;
}

body.t-dark table.agentic-license-table tbody tr:last-child td {
    border-bottom: 0;
}

body.t-dark .agentic-license-badge {
    background: transparent;
    color: #fff;
}

body.t-dark .agentic-license-badge svg {
    fill: #5fd08c;
}

p.agentic-license-note {
    margin-top: 12px;
    color: #666;
    font-size: 18px;
    font-style: italic;
    line-height: 1.5;
}

body.t-dark p.agentic-license-note {
    color: #fff;
}

.agentic-grid-labels,
.agentic-theme-labels,
.agentic-image-label {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 8px;
    color: #666;
    font-size: 16px;
    line-height: 1.5;
    text-align: center;
}

.agentic-image-label {
    display: block;
}

body.t-dark .agentic-grid-labels,
body.t-dark .agentic-theme-labels,
body.t-dark .agentic-image-label,
body.t-dark .agentic-device-labels {
    color: #fff !important;
}

.agentic-device-figure {
    position: relative;
}

.agentic-device-figure > p {
    margin: 0;
}

.agentic-device-figure img {
    display: block;
    width: 100%;
}

.agentic-theme-image > img {
    box-sizing: border-box;
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid #e0e3e6;
    border-radius: 12px;
}

.agentic-theme-image > .agentic-dark-image {
    display: none;
}

body.t-dark .agentic-theme-image > img {
    border-color: #dee1e4;
}

body.t-dark .agentic-theme-image > .agentic-light-image {
    display: none;
}

body.t-dark .agentic-theme-image > .agentic-dark-image {
    display: block;
}

.agentic-device-labels {
    display: grid;
    grid-template-columns: 32.4% 35.2% 32.4%;
    margin-top: 8px;
    color: #666;
    font-size: 16px;
    line-height: 1.5;
    text-align: center;
}

.agentic-assistant-tasks {
    margin: 16px 0 24px;
    padding: 16px 20px;
    border: 1px solid #e3e1eb;
    border-radius: 12px;
    background: #f8f6fc;
}

.agentic-assistant-tasks > p:first-child {
    margin-top: 0;
    font-weight: 600;
}

.agentic-assistant-tasks > ul,
.agentic-assistant-tasks > ol {
    margin-bottom: 0;
}

body.t-dark .agentic-assistant-tasks {
    border-color: #b6a2ce;
    background: #25203b;
    color: #e5ddef;
}

body.t-dark .agentic-assistant-tasks > p:first-child {
    color: #fff;
}

body.t-dark .agentic-assistant-tasks li {
    color: #e5ddef;
}

img[alt="Sample application dashboard"] {
    width: 760px;
    max-width: 100%;
    height: auto;
    border-radius: 16px;
}

body.t-dark img[alt="Sample application dashboard"] {
    border-radius: 2.75% / 5.2%;
}

p:has(> img[alt="Sample application dashboard"]) {
    margin-top: 24px;
}

p:has(> img[alt="MCP Server Assistants Diagram"]) {
    margin-top: 24px;
}

.agentic-request-banner {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    width: 100%;
    height: auto;
    min-height: 0;
    max-height: none;
    margin-top: 24px;
    margin-bottom: 32px;
    padding: 12px;
    border: 1px solid transparent;
    border-radius: 12px;
    background:
        linear-gradient(#f5f5f5, #f5f5f5) padding-box,
        linear-gradient(90deg, #4b5ffa, #a25ae9) border-box;
    color: #3d3d3d;
    text-align: left;
    text-decoration: none;
    transition: transform 180ms ease, box-shadow 180ms ease;
}

.agentic-request-banner:hover,
.agentic-request-banner:focus {
    color: #3d3d3d;
    text-decoration: none;
}

.agentic-request-banner:hover {
    box-shadow: 0 6px 16px rgb(34 42 57 / 18%);
    transform: translateY(-2px);
}

.agentic-request-banner:focus-visible {
    outline: 2px solid #5147c8;
    outline-offset: 3px;
}

body.t-dark .agentic-request-banner:hover,
body.t-dark .agentic-request-banner:focus {
    color: #fff;
}

body.t-dark .agentic-request-banner:focus-visible {
    outline-color: #c8b3ff;
}

.agentic-request-banner img.agentic-request-banner-art {
    display: block;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    position: absolute;
    z-index: 0;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: fill;
    pointer-events: none;
}

.agentic-request-banner svg.agentic-request-banner-icon {
    position: relative;
    z-index: 1;
    margin: 0;
    color: #7434e8;
    fill: none;
    stroke: currentColor;
}

.agentic-request-banner svg.agentic-request-banner-icon path {
    fill: none;
}

.agentic-request-banner-content {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--kendo-font-family, inherit);
    font-size: 16px;
    font-weight: var(--kendo-font-weight-normal, 400);
    line-height: 1.5;
}

.agentic-request-banner svg.agentic-request-banner-icon,
.agentic-assistant-card-grid .card-icon svg.agentic-assistant-card-icon {
    box-sizing: border-box;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 8px;
    border-radius: 10px;
    background: #f0e9ff;
}

.agentic-assistant-card-grid .card-icon svg.agentic-assistant-card-icon {
    grid-column: 1;
    grid-row: 1 / 3;
    align-self: start;
    color: #7434e8;
    fill: currentColor;
    stroke: currentColor;
}

.agentic-request-banner-label {
    font-size: 12px;
    font-weight: var(--kendo-font-weight-medium, 500);
    line-height: 1.4286;
    text-transform: uppercase;
}

.agentic-request-banner-title {
    margin-bottom: 4px;
    font-size: 20px;
    font-weight: var(--kendo-font-weight-semibold, 600);
    line-height: 1.5;
}

.agentic-assistant-card-grid {
    position: relative;
    margin-bottom: 24px;
}

.agentic-assistant-card-grid::before {
    content: "";
    position: absolute;
    top: -16px;
    right: 0;
    left: 0;
    border-top: 1px solid #dfe3e6;
}

.agentic-assistant-card-grid .row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(112px, auto);
    align-items: stretch;
    gap: 12px;
    margin: 0;
}

.agentic-assistant-card-grid .row > div {
    width: auto;
    height: 100%;
    max-width: none;
    padding: 0;
    flex: none;
}

.agentic-assistant-card-grid .card-icon {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr);
    grid-template-rows: auto auto;
    align-content: start;
    align-items: start;
    height: 100%;
    width: 100%;
    min-width: 0;
    min-height: 112px;
    column-gap: 12px;
    row-gap: 4px;
    margin: 0;
    padding: 12px;
    border: 1px solid #e0e3e6;
    border-radius: 12px;
    background: #fff;
    color: #282d3c;
    text-align: left;
    text-decoration: none;
    box-shadow: none;
    transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background 180ms ease;
}

.agentic-assistant-card-grid .card-icon > div:not(.agentic-assistant-card-subtitle) {
    grid-column: 2;
    grid-row: 1;
    color: #282d3c;
    font-size: 18px;
    font-weight: 500;
    line-height: 1.2;
    margin: 0;
    overflow-wrap: anywhere;
}

.agentic-assistant-card-subtitle {
    grid-column: 2;
    grid-row: 2;
    color: #50596b;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
    overflow-wrap: anywhere;
}

.agentic-assistant-card-grid .card-icon:hover {
    border-color: transparent;
    background:
        linear-gradient(#fff, #fff) padding-box,
        linear-gradient(120deg, #6865e8, #d47bc4) border-box;
    box-shadow: 0 6px 16px rgb(34 42 57 / 18%);
    transform: translateY(-2px);
}

body.t-dark .agentic-request-banner,
body.t-dark .agentic-assistant-card-grid .card-icon {
    border-color: #dee1e4;
    background: #1a294d;
    color: #fff;
}

body.t-dark .agentic-assistant-card-grid .card-icon:hover {
    border-color: transparent;
    background:
        linear-gradient(#1a294d, #1a294d) padding-box,
        linear-gradient(120deg, #a9a7ff, #efb6e3) border-box;
}

body.t-dark .agentic-assistant-card-grid .card-icon > div:not(.agentic-assistant-card-subtitle) {
    color: #fff;
}

body.t-dark .agentic-assistant-card-subtitle {
    color: #fff;
}

.agentic-assistant-card-grid .card-icon:focus-visible {
    outline: 2px solid #5147c8;
    outline-offset: 3px;
}

body.t-dark .agentic-assistant-card-grid .card-icon:focus-visible {
    outline-color: #c8b3ff;
}

@media (max-width: 520px) {
    .agentic-assistant-card-grid .row {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .agentic-assistant-card-grid .card-icon {
        grid-template-columns: 32px minmax(0, 1fr);
        column-gap: 8px;
    }

    .agentic-request-banner svg.agentic-request-banner-icon,
    .agentic-assistant-card-grid .card-icon svg.agentic-assistant-card-icon {
        width: 32px;
        height: 32px;
        padding: 6px;
    }

    .agentic-request-banner {
        gap: 8px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .agentic-request-banner,
    .agentic-assistant-card-grid .card-icon {
        transition: none;
    }
}

.d-print-none button:nth-child(2) {
  display: none !important;
}
</style>
