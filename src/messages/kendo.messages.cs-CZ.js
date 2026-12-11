(function($, undefined) {

/* ColorGradient messages */

if (kendo.ui.ColorGradient) {
kendo.ui.ColorGradient.prototype.options.messages =
$.extend(true, kendo.ui.ColorGradient.prototype.options.messages,{
    "contrastRatio": "Kontrastní poměr:",
    "fail": "Nevyhovující",
    "pass": "Vyhovující",
    "hex": "HEX",
    "toggleFormat": "Přepnout formát",
    "red": "Červená",
    "green": "Zelená",
    "blue": "Modrá",
    "alpha": "Alpha"
});
}

/* FlatColorPicker messages */

if (kendo.ui.FlatColorPicker) {
kendo.ui.FlatColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.FlatColorPicker.prototype.options.messages,{
  "apply": "Potvrdit",
  "cancel": "Zrušit",
  "noColor": "bez barvy",
  "clearColor": "Smazat barvu"
});
}

/* ColorPicker messages */

if (kendo.ui.ColorPicker) {
kendo.ui.ColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.ColorPicker.prototype.options.messages,{
  "apply": "Potvrdit",
  "cancel": "Zrušit",
  "noColor": "bez barvy",
  "clearColor": "Smazat barvu"
});
}

/* ColumnMenu messages */

if (kendo.ui.ColumnMenu) {
kendo.ui.ColumnMenu.prototype.options.messages =
$.extend(true, kendo.ui.ColumnMenu.prototype.options.messages,{
  "sortAscending": "Třídit vzestupně",
  "sortDescending": "Třídit sestupně",
  "filter": "Filtr",
  "column": "Sloupec",
  "columns": "Sloupce",
  "columnVisibility": "Viditelnost sloupce",
  "clear": "Smazat",
  "cancel": "Zrušit",
  "done": "Hotovo",
  "settings": "Nastavení sloupců",
  "lock": "Zamknout",
  "unlock": "Odemknout",
  "stick": "Připnout sloupec",
  "unstick": "Odepnout sloupec",
  "setColumnPosition": "Nastavit pozici sloupce",
  "apply": "Použít",
  "reset": "Obnovit",
  "buttonTitle": "Změnit nastavení sloupce {0}"
});
}

/* DateRangePicker messages */

if (kendo.ui.DateRangePicker) {
kendo.ui.DateRangePicker.prototype.options.messages =
$.extend(true, kendo.ui.DateRangePicker.prototype.options.messages,{
  "startLabel": "Začátek",
  "endLabel": "Konec"
});
}

/* Editor messages */

if (kendo.ui.Editor) {
kendo.ui.Editor.prototype.options.messages =
$.extend(true, kendo.ui.Editor.prototype.options.messages,{
  "bold": "Tučně",
  "italic": "Kurzíva",
  "search": "Hledat",
  "dropFilesHere": "Přetáhněte soubory sem",
  "underline": "Podtržené",
  "strikethrough": "Přeškrtnuté",
  "superscript": "Horní index",
  "subscript": "Dolní index",
  "justifyCenter": "Zarovnat na střed",
  "justifyLeft": "Zarovnat vlevo",
  "justifyRight": "Zarovnat vpravo",
  "justifyFull": "Zarovnat do bloku",
  "insertUnorderedList": "Vložit odrážkový seznam",
  "insertOrderedList": "Vložit číslovaný seznam",
  "indent": "Zvětšit odsazení",
  "outdent": "Zmenšit odsazení",
  "createLink": "Vložit odkaz",
  "unlink": "Zrušit odkaz",
  "insertImage": "Vložit obrázek",
  "insertFile": "Vložit soubor",
  "insertHtml": "Vložit HTML",
  "viewHtml": "Zobrazit HTML",
  "fontName": "Vyberte písmo",
  "fontNameInherit": "(výchozí písmo)",
  "fontSize": "Vyberte velikost písma",
  "fontSizeInherit": "(výchozí velikost)",
  "formatBlock": "Formát",
  "formatting": "Formátování",
  "foreColor": "Barva",
  "backColor": "Barva pozadí",
  "style": "Styly",
  "emptyFolder": "Prázdný adresář",
  "uploadFile": "Nahrát",
  "overflowAnchor": "Další nástroje",
  "orderBy": "Seřadit dle:",
  "orderBySize": "Velikosti",
  "orderByName": "Jména",
  "invalidFileType": "Vybraný soubor s příponou \"{0}\" není podporovaný. Podporované soubory jsou {1}.",
  "deleteFile": "Opravdu chcete smazat \"{0}\"?",
  "overwriteFile": "'Soubor s názvem \"{0}\" již ve vybraném adresáři existuje. Přejete si jej přepsat?",
  "directoryNotFound": "Adresář zadaného názvu nebyl nalezen.",
  "imageWebAddress": "Odkaz",
  "imageAltText": "Alternativní text",
  "imageWidth": "Šířka (px)",
  "imageHeight": "Výška (px)",
  "fileWebAddress": "Web adresa",
  "fileTitle": "Název",
  "linkWebAddress": "Odkaz",
  "linkText": "Text",
  "linkToolTip": "Text po najetí",
  "linkOpenInNewWindow": "Otevřít odkaz v novém okně",
  "dialogUpdate": "Aktualizovat",
  "dialogInsert": "Vložit",
  "dialogButtonSeparator": "nebo",
  "dialogCancel": "Zrušit",
  "cleanFormatting": "Vymazat formátování",
  "createTable": "Vložit tabulku",
  "addColumnLeft": "Přidat sloupec vlevo",
  "addColumnRight": "Přidat sloupec vpravo",
  "addRowAbove": "Přidat řádek nad",
  "addRowBelow": "Přidat řádek pod",
  "deleteRow": "Smazat řádek",
  "deleteColumn": "Smazat sloupec",
  "dialogOk": "Ok",
  "tableWizard": "Průvodce tabulkou",
  "tableTab": "Tabulka",
  "cellTab": "Buňka",
  "accessibilityTab": "Usnadnění",
  "caption": "Titulek",
  "summary": "Souhrn",
  "width": "Šířka",
  "height": "Výška",
  "units": "Jednotky",
  "cellSpacing": "Mezery mezi buňkami",
  "cellPadding": "Odsazení obsahu buněk",
  "cellMargin": "Okraje buňky",
  "alignment": "Zarovnání",
  "background": "Pozadí",
  "cssClass": "CSS třída",
  "id": "ID",
  "border": "Ohraničení",
  "borderStyle": "Styl ohraničení",
  "collapseBorders": "Sbalit ohraničení",
  "wrapText": "Zalamovat text",
  "associateCellsWithHeaders": "Přidružit buňky k záhlaví",
  "alignLeft": "Zarovnat doleva",
  "alignCenter": "Zarovnat na střed",
  "alignRight": "Zarovnat doprava",
  "alignLeftTop": "Zarovnat doleva nahoru",
  "alignCenterTop": "Zarovnat nahoru na střed",
  "alignRightTop": "Zarovnat nahoru doprava",
  "alignLeftMiddle": "Zarovnat doleva na střed",
  "alignCenterMiddle": "Zarovnat na střed",
  "alignRightMiddle": "Zarovnat doprava na střed",
  "alignLeftBottom": "Zarovnat doleva dolů",
  "alignCenterBottom": "Zarovnat dolů na střed",
  "alignRightBottom": "Zarovnat dolů doprava",
  "alignRemove": "Odstranit zarovnání",
  "columns": "Sloupce",
  "rows": "Řádky",
  "selectAllCells": "Vybrat všechny buňky",
  "print": "Tisk",
  "headerRows": "Řádky záhlaví",
  "headerColumns": "Záhlaví sloupce",
  "tableSummaryPlaceholder": "Souhrn není kompatibilní se standardem HTML5.",
  "associateNone": "Žádné",
  "associateScope": "Přidružit pomocí atributu 'scope'",
  "associateIds": "Přidružit pomocí Id",
  "copyFormat": "Zkopírovat formát",
  "applyFormat": "Použít formát",
  "borderNone": "Žádné",
  "undo": "Zpět",
  "redo": "Znovu"
});
}

/* FileBrowser messages */

if (kendo.ui.FileBrowser) {
kendo.ui.FileBrowser.prototype.options.messages =
$.extend(true, kendo.ui.FileBrowser.prototype.options.messages,{
  "uploadFile": "Nahrát",
  "orderBy": "Seřadit podle",
  "orderByName": "Název",
  "orderBySize": "Velikost",
  "directoryNotFound": "Adresář s tímto názvem nebyl nalezen.",
  "emptyFolder": "Prázdná složka",
  "deleteFile": 'Jste si jistí, že chcete smazat "{0}"?',
  "invalidFileType": "Soubor \"{0}\" není platný. Použitelné typy souborů {1}.",
  "overwriteFile": "Soubor \"{0}\" již v aktuálním adresáři existuje. Přejete si jej přepsat?",
  "dropFilesHere": "přetáhněte soubory pro nahrání",
  "search": "Hledat"
});
}

/* FileManager messages */

if (kendo.ui.FileManager) {
kendo.ui.FileManager.prototype.options.messages =
$.extend(true, kendo.ui.FileManager.prototype.options.messages,{
    toolbar: {
        createFolder: "Nová složka",
        upload: "Nahrát",
        sortDirection: "Způsob řazení",
        sortDirectionAsc: "Seřadit vzestupně",
        sortDirectionDesc: "Seřadit sestupně",
        sortField: "Seřadit podle",
        nameField: "Jméno",
        sizeField: "Velikost",
        typeField: "Typ",
        dateModifiedField: "Datum úpravy",
        dateCreatedField: "Datum vytvoření",
        listView: "Seznam",
        gridView: "Mřížka",
        search: "Hledání",
        details: "Zobrazit detaily",
        detailsChecked: "Zap",
        detailsUnchecked: "Vyp",
        "delete": "Smazat",
        rename: "Přejmenovat"
    },
    views: {
        nameField: "Jméno",
        sizeField: "Velikost",
        typeField: "Typ",
        dateModifiedField: "Datum úpravy",
        dateCreatedField: "Datum vytvoření",
        items: "položek",
        listLabel: "FileManager ListView",
        gridLabel: "FileManager Grid",
        treeLabel: "FileManager TreeView"
    },
    dialogs: {
        upload: {
            title: "Nahrát soubory",
            clear: "Smazat seznam",
            done: "Hotovo"
        },
        moveConfirm: {
            title: "Potvrzení",
            content: "<p style='text-align: center;'>Chcete soubor přesunout nebo zkopírovat?</p>",
            okText: "Kopírovat",
            cancel: "Přesunout",
            close: "zavřít"
        },
        deleteConfirm: {
            title: "Potvrzení",
            content: "<p style='text-align: center;'>Opravdu chcete smazat zvolený(é) soubor(y)?<br/>Tuto akci nelze vrátit.</p>",
            okText: "Smazat",
            cancel: "Zrušit",
            close: "zavřít"
        },
        renamePrompt: {
            title: "Výzva",
            content: "<p style='text-align: center;'>Vložte nové jméno souboru.</p>",
            okText: "Přejmenovat",
            cancel: "Zrušit",
            close: "zavřít"
        }
    },
    previewPane: {
        noFileSelected: "Není zvolen žádný soubor",
        extension: "Typ",
        size: "Velikost",
        created: "Datum vytvoření",
        createdUtc: "UTC datum vytvoření",
        modified: "Datum úpravy",
        modifiedUtc: "UTC datum úpravy",
        items: "položek"
    }
});
}

/* FilterCell messages */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.messages =
$.extend(true, kendo.ui.FilterCell.prototype.options.messages,{
  "isTrue": "je pravda",
  "isFalse": "není pravda",
  "filter": "Filtrovat",
  "clear": "Zrušit",
  "operator": "Operátor"
});
}

/* FilterCell operators */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.operators =
$.extend(true, kendo.ui.FilterCell.prototype.options.operators,{
  "string": {
    "eq": "Je shodná s",
    "neq": "Je různá od",
    "startswith": "Začíná na",
    "contains": "Obsahuje",
    "doesnotcontain": "Neobsahuje",
    "endswith": "Končí na",
    "isnull": "Je null",
    "isnotnull": "Není null",
    "isempty": "Je prázdná",
    "isnotempty": "Není prázdná",
    "isnullorempty": "Nemá hodnotu",
    "isnotnullorempty": "Má hodnotu"
  },
  "number": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "gte": "Je větší nebo rovno",
    "gt": "Je větší než",
    "lte": "Je menší nebo rovno",
    "lt": "Je menší než",
    "isnull": "Je null",
    "isnotnull": "Není null"
  },
  "date": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "gte": "Začíná od",
    "gt": "Začíná po",
    "lte": "Končí do",
    "lt": "Končí po",
    "isnull": "Je null",
    "isnotnull": "Není null"
  },
  "enums": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "isnull": "Je null",
    "isnotnull": "Není null"
  }
});
}

/* FilterMenu messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.messages =
$.extend(true, kendo.ui.FilterMenu.prototype.options.messages,{
  "info": "Zobrazit položky s hodnotou, která:",
  "title": "Zobrazit položky s hodnotou, která",
  "isTrue": "je pravda",
  "isFalse": "není pravda",
  "filter": "Filtrovat",
  "clear": "Zrušit",
  "and": "A zároveň",
  "or": "Nebo",
  "selectValue": "-Vyberte hodnotu-",
  "operator": "Operátor",
  "value": "Hodnota",
  "cancel": "Zrušit",
  "done": "Hotovo",
  "into": "do",
  "buttonTitle": "Změnit nastavení sloupce {0}"
});
}

/* FilterMenu operator messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.operators =
$.extend(true, kendo.ui.FilterMenu.prototype.options.operators,{
  "string": {
    "eq": "Je shodná s",
    "neq": "Je různá od",
    "startswith": "Začíná na",
    "contains": "Obsahuje",
    "doesnotcontain": "Neobsahuje",
    "endswith": "Končí na",
    "isnull": "Je null",
    "isnotnull": "Není null",
    "isempty": "Je prázdná",
    "isnotempty": "Není prázdná",
    "isnullorempty": "Nemá hodnotu",
    "isnotnullorempty": "Má hodnotu"
  },
  "number": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "gte": "Je větší nebo rovno",
    "gt": "Je větší než",
    "lte": "Je menší nebo rovno",
    "lt": "Je menší než",
    "isnull": "Je null",
    "isnotnull": "Není null"
  },
  "date": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "gte": "Začíná od",
    "gt": "Začíná po",
    "lte": "Končí do",
    "lt": "Končí po",
    "isnull": "Je null",
    "isnotnull": "Není null"
  },
  "enums": {
    "eq": "Je rovno",
    "neq": "Je různá od",
    "isnull": "Je null",
    "isnotnull": "Není null"
  }
});
}

/* FilterMultiCheck messages */

if (kendo.ui.FilterMultiCheck) {
kendo.ui.FilterMultiCheck.prototype.options.messages =
$.extend(true, kendo.ui.FilterMultiCheck.prototype.options.messages,{
  "checkAll": "Zvolit vše",
  "clearAll": "Vymazat vše",
  "clear": "Vymazat",
  "filter": "Filtr",
  "search": "Hledat",
  "cancel": "Zrušit",
  "selectedItemsFormat": "Položek zvoleno: {0}",
  "done": "Hotovo",
  "into": "do"
});
}

/* Gantt messages */

if (kendo.ui.Gantt) {
kendo.ui.Gantt.prototype.options.messages =
$.extend(true, kendo.ui.Gantt.prototype.options.messages,{
  "actions": {
    "addChild": "Přidat potomka",
    "append": "Přidat úkol",
    "insertAfter": "Přidat pod",
    "insertBefore": "Přidat nad",
    "pdf": "Export do PDF"
  },
  "cancel": "Zrušit",
  "deleteDependencyWindowTitle": "Smazat závislost",
  "deleteTaskWindowTitle": "Smazat úkol",
  "destroy": "Smazat",
  "editor": {
    "assingButton": "Přiřadit",
    "editorTitle": "Úkol",
    "end": "Konec",
    "percentComplete": "Hotovo",
    "plannedStart": "Plánovaný začátek",
    "plannedEnd": "Plánovaný konec",
    "resources": "Zdroje",
    "resourcesEditorTitle": "Zdroje",
    "resourcesHeader": "Zdroje",
    "start": "Začátek",
    "title": "Název",
    "unitsHeader": "Jednotky",
    "parent": "Nadřazený",
    "addNew": "Přidat",
    "name": "Jméno",
    "percentCompleteHint": "hodnota od 0 do 1",
    "remove": "Odstranit",
    "actualStart": "Aktuální začátek",
    "actualEnd": "Aktuální konec",
    "parentOptionLabel": "-Žádný-",
    "general": "Hlavní",
    "predecessors": "Předchůdci",
    "successors": "Následníci",
    "other": "Další",
    "dependencyType": "Typ"
  },
  "plannedTasks": {
    "switchText": "Plánované úkoly",
    "offsetTooltipAdvanced": "Cíle dosaženo dříve",
    "offsetTooltipDelay": "Zpoždění",
    "seconds": "sekund",
    "minutes": "minut",
    "hours": "hodin",
    "days": "dnů"
  },
  "save": "Uložit",
  "selectView": "Zvolit zobrazení",
  "views": {
    "day": "Den",
    "end": "Konec",
    "month": "Měsíc",
    "start": "Začátek",
    "week": "Týden",
    "year": "Rok"
  }
});
}

/* Grid messages */

if (kendo.ui.Grid) {
kendo.ui.Grid.prototype.options.messages =
$.extend(true, kendo.ui.Grid.prototype.options.messages,{
  "commands": {
    "cancel": "Zrušit",
    "canceledit": "Zrušit",
    "create": "Přidat nový záznam",
    "add": "Přidat nový záznam",
    "destroy": "Smazat",
    "edit": "Upravit",
    "excel": "Export do Excelu",
    "pdf": "Exportovat do PDF",
    "save": "Uložit změny",
    "select": "Vybrat",
    "update": "Uložit",
    "search": "Hledat..."
  },
  "editable": {
    "cancelDelete": "Zrušit",
    "confirmation": "Opravdu chcete smazat tento záznam?",
    "confirmDelete": "Smazat"
  },
  "noRecords": "Žádný záznam nenalezen.",
  "search": "Hledat...",
  "expandCollapseColumnHeader": "",
  "toolbarLabel": "grid toolbar",
  "groupingHeaderLabel": "grid grouping header",
  "filterCellTitle": "filter cell"
});
}

/* TaskBoard messages */

if (kendo.ui.TaskBoard) {
kendo.ui.TaskBoard.prototype.options.messages =
$.extend(true, kendo.ui.TaskBoard.prototype.options.messages,{
    "edit": "Upravit",
    "createNewCard": "Vytvořit novou kartu",
    "create": "Vytvořit",
    "search": "Hledat",
    "previewCard": "Zobrazit kartu",
    "addCard": "Přidat kartu",
    "editCard": "Upravit kartu",
    "deleteCard": "Smazat kartu",
    "addColumn": "Přidat sloupec",
    "editColumn": "Upravit sloupec",
    "deleteColumn": "Smazat sloupec",
    "close": "Zavřít",
    "cancel": "Zrušit",
    "delete": "Smazat",
    "saveChanges": "Uložit změny",
    "title": "Nadpis:",
    "description": "Popis:",
    "newColumn": "Nový sloupec",
    "deleteColumnConfirm": "Opravdu chcete smazat tento sloupec?",
    "deleteCardConfirm": "Opravdu chcete smazat tuto kartu?"
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
    "noRows": "Žádné záznamy k zobrazení",
    "loading": "Načítám...",
    "requestFailed": "Požadavek selhal.",
    "retry": "Zkusit znovu",
    "commands": {
        "edit": "Upravit",
        "update": "Aktualizovat",
        "canceledit": "Zrušit",
        "create": "Přidat nový záznam",
        "createchild": "Přidat nový záznam",
        "destroy": "Smazat",
        "excel": "Export do Excelu",
        "pdf": "Export do PDF"
    }
});
}

/* Groupable messages */

if (kendo.ui.Groupable) {
kendo.ui.Groupable.prototype.options.messages =
$.extend(true, kendo.ui.Groupable.prototype.options.messages,{
  "empty": "Přetáhněte sem záhlaví sloupce pro seskupení dle vybraného sloupce."
});
}

/* ImageEditor messages */

if (kendo.ui.ImageEditor) {
kendo.ui.ImageEditor.prototype.options.messages =
$.extend(true, kendo.ui.ImageEditor.prototype.options.messages,{
  "sidebarTools": "Nástroje",
  "toolbar": {
    "open": "Otevřít obrázek",
    "save": "Uložit obrázek",
    "undo": "Zpět",
    "redo": "Znovu",
    "crop": "Oříznout",
    "resize": "Změnit velikost",
    "zoomIn": "Přiblížit",
    "zoomOut": "Oddálit",
    "zoomDropdown": "Možnosti přiblížení",
    "zoomFit": "Přizpůsobit",
    "zoomFill": "Vyplnit"
  },
  "panes": {
    "crop": {
      "title": "Oříznutí",
      "aspectRatio": "Poměr stran",
      "aspectRatioItems": {
        "originalRatio": "Původní",
        "1:1": "1:1",
        "3:2": "3:2",
        "4:3": "4:3",
        "5:4": "5:4",
        "7:5": "7:5",
        "16:9": "16:9",
        "custom": "Vlastní"
      },
      "orientation": "Orientace",
      "portrait": "Na výšku",
      "landscape": "Na šířku"
    },
    "resize": {
      "title": "Změna velikosti",
      "scaleUnit": "Jednotka měřítka",
      "pixels": "Pixely",
      "percents": "Procenta",
      "widthShort": "Š",
      "heightShort": "V"
    },
    "rotate": {
      "title": "Otočení",
      "rotation": "Otočení",
      "rotateRight": "Otočit doprava",
      "rotateLeft": "Otočit doleva",
      "flipHorizontal": "Překlopit vodorovně",
      "flipVertical": "Překlopit svisle",
      "rotateOptions": "Možnosti otočení",
      "flipOptions": "Možnosti překlopení"
    },
    "adjustments": {
      "title": "Úpravy",
      "brightness": "Jas",
      "contrast": "Kontrast",
      "saturation": "Sytost",
      "hue": "Odstín",
      "exposure": "Expozice",
      "blur": "Rozostření",
      "opacity": "Krytí"
    },
    "filters": {
      "title": "Filtry",
      "none": "Žádný",
      "blackAndWhite": "Černobílý",
      "greyscale": "Odstíny šedi",
      "sepia": "Sépie",
      "warm": "Teplý",
      "cold": "Studený",
      "chrome": "Chrom",
      "invert": "Negativ",
      "monochrome": "Monochromatické",
      "colorTemperature": "Teplota barev a nálada",
      "colorReversal": "Inverze barev"
    },
    "redaction": {
      "titleBlur": "Rozostření",
      "titlePixelate": "Pixelizace",
      "blur": "Rozostření",
      "pixelate": "Pixelizace",
      "shape": "Tvar výběru",
      "rectangular": "Obdélníkový",
      "elliptical": "Eliptický",
      "intensity": "Intenzita",
      "blurIntensity": "Intenzita rozostření",
      "pixelateIntensity": "Intenzita pixelizace",
      "rotation": "Otočení",
      "mode": "Nástroj pro zakrytí"
    },
    "text": {
      "title": "Text",
      "fontFamily": "Písmo",
      "fontSize": "Velikost písma",
      "alignment": "Zarovnání",
      "format": "Formát",
      "fillColor": "Barva výplně",
      "textOpacity": "Krytí textu",
      "alignHorizontal": "Vodorovné zarovnání",
      "alignVertical": "Svislé zarovnání",
      "rotation": "Otočení",
      "rotateOptions": "Možnosti otočení",
      "flipOptions": "Možnosti překlopení",
      "alignLeft": "Zarovnat doleva",
      "alignCenter": "Zarovnat na střed",
      "alignRight": "Zarovnat doprava",
      "alignTop": "Zarovnat nahoru",
      "alignMiddle": "Zarovnat doprostřed",
      "alignBottom": "Zarovnat dolů",
      "bold": "Tučně",
      "italic": "Kurzíva",
      "underline": "Podtržené",
      "strikethrough": "Přeškrtnuté",
      "uppercase": "Velká písmena",
      "lowercase": "Malá písmena",
      "rotateRight": "Otočit doprava",
      "rotateLeft": "Otočit doleva",
      "flipHorizontal": "Překlopit vodorovně",
      "flipVertical": "Překlopit svisle",
      "placeholder": "Přidejte text"
    },
    "shapes": {
      "title": "Tvary a čáry",
      "mode": "Tvar nebo čára",
      "shape": "Tvar",
      "line": "Čára",
      "type": "Typ",
      "square": "Čtverec",
      "rectangle": "Obdélník",
      "circle": "Kruh",
      "oval": "Ovál",
      "triangle": "Trojúhelník",
      "star": "Hvězda",
      "heart": "Srdce",
      "diamond": "Kosočtverec",
      "hexagon": "Šestiúhelník",
      "pentagon": "Pětiúhelník",
      "arrow": "Šipka",
      "strokeColor": "Barva obrysu",
      "strokeWidth": "Šířka obrysu",
      "fillColor": "Barva výplně",
      "textColor": "Barva textu",
      "strokeType": "Typ obrysu",
      "solid": "Plná",
      "dashed": "Přerušovaná",
      "dotted": "Tečkovaná",
      "startPoint": "Počáteční bod",
      "endPoint": "Koncový bod",
      "none": "Žádné",
      "opacity": "Krytí",
      "fontFamily": "Písmo",
      "fontSize": "Velikost písma",
      "alignment": "Zarovnání",
      "format": "Formát",
      "alignHorizontal": "Vodorovné zarovnání",
      "alignVertical": "Svislé zarovnání",
      "rotation": "Otočení",
      "rotateOptions": "Možnosti otočení",
      "flipOptions": "Možnosti překlopení",
      "alignLeft": "Zarovnat doleva",
      "alignCenter": "Zarovnat na střed",
      "alignRight": "Zarovnat doprava",
      "alignTop": "Zarovnat nahoru",
      "alignMiddle": "Zarovnat doprostřed",
      "alignBottom": "Zarovnat dolů",
      "bold": "Tučně",
      "italic": "Kurzíva",
      "underline": "Podtržené",
      "strikethrough": "Přeškrtnuté",
      "uppercase": "Velká písmena",
      "lowercase": "Malá písmena",
      "rotateRight": "Otočit doprava",
      "rotateLeft": "Otočit doleva",
      "flipHorizontal": "Překlopit vodorovně",
      "flipVertical": "Překlopit svisle"
    },
    "frames": {
      "title": "Rámeček",
      "frameStyle": "Styl rámečku",
      "none": "Žádný",
      "single": "Jednoduchý",
      "multiple": "Vícenásobný",
      "imageRoundness": "Zaoblení obrázku",
      "frameThickness": "Tloušťka rámečku",
      "frameRoundness": "Zaoblení rámečku",
      "strokeType": "Typ obrysu",
      "strokeColor": "Barva obrysu",
      "offset": "Odsazení",
      "framesAmount": "Počet rámečků",
      "solid": "Plná",
      "dashed": "Přerušovaná"
    },
    "shadow": {
      "title": "Stín",
      "position": "Pozice",
      "positionX": "Pozice X",
      "positionY": "Pozice Y",
      "blur": "Rozostření",
      "spread": "Roztažení",
      "color": "Barva",
      "opacity": "Krytí"
    }
  },
  "common": {
    "width": "Šířka",
    "height": "Výška",
    "cancel": "Zrušit",
    "close": "Zavřít",
    "confirm": "Potvrdit",
    "apply": "Použít",
    "reset": "Obnovit",
    "insert": "Vložit",
    "remove": "Odstranit",
    "lockAspectRatio": "Zamknout poměr stran"
  },
  "unsupportedFormat": {
    "title": "Nepodporovan? form?t souboru",
    "text": "Vybran? form?t souboru nen? podporov?n. Zkuste to znovu se souborem {0}.",
    "browseFiles": "Proch?zet soubory"
  },
  "failedUpload": {
    "title": "Obr?zek se nepoda?ilo na??st",
    "text": "Zkuste to znovu s jin?m obr?zkem."
  },
  "unsavedChanges": {
    "title": "Neuložené změny",
    "text": "Máte neuložené změny. Kliknutím na Potvrdit je uložíte.",
    "discard": "Zahodit",
    "confirm": "Potvrdit"
  },
  "deleteAnnotation": {
    "title": "Smazat anotaci",
    "text": "Chystáte se smazat tuto anotaci.",
    "cancel": "Zrušit",
    "confirm": "Smazat"
  },
  "deleteImage": {
    "title": "Smazat obrázek",
    "text": "Chystáte se smazat tento obrázek.",
    "cancel": "Zrušit",
    "confirm": "Smazat"
  },
  "floatingToolbar": {
    "label": "Akce výběru",
    "duplicate": "Duplikovat",
    "edit": "Upravit",
    "flipHorizontal": "Překlopit vodorovně",
    "flipVertical": "Překlopit svisle",
    "delete": "Smazat",
    "download": "Stáhnout",
    "deleteImage": "Smazat obrázek"
  },
  "export": {
    "title": "Exportovat obrázek",
    "fileName": "Název souboru",
    "fileFormat": "Formát souboru",
    "fileSize": "Velikost souboru:",
    "exportButton": "Exportovat"
  },
  "placeholder": {
    "title": "Připraveni tvořit?",
    "text": "Nahrajte soubor JPEG, PNG nebo WebP a využijte všechny možnosti editoru ImageEditor.",
    "buttonText": "Nahrát obrázek"
  }
});
}

/* NumericTextBox messages */

if (kendo.ui.NumericTextBox) {
kendo.ui.NumericTextBox.prototype.options =
$.extend(true, kendo.ui.NumericTextBox.prototype.options,{
  "upArrowText": "Zvětšit",
  "downArrowText": "Zmenšit"
});
}

/* MediaPlayer messages */

if (kendo.ui.MediaPlayer) {
kendo.ui.MediaPlayer.prototype.options.messages =
$.extend(true, kendo.ui.MediaPlayer.prototype.options.messages,{
  "pause": "Pauza",
  "play": "Přehrát",
  "mute": "Ztlumit",
  "unmute": "Zrušit ztlumení",
  "quality": "Kvalita",
  "fullscreen": "Na celou obrazovku",
  "volume": "hlasitost",
  "time": "čas"
});
}

/* Pager messages */

if (kendo.ui.Pager) {
kendo.ui.Pager.prototype.options.messages =
$.extend(true, kendo.ui.Pager.prototype.options.messages,{
  "allPages": "Všechny",
  "display": "{0} - {1} z {2} celkem",
  "empty": "Žádný záznam nenalezen",
  "page": "Strana",
  "pageButtonLabel": "Strana {0}",
  "pageSizeDropDownLabel": "Volba velikosti stránek",
  "of": "z {0}",
  "itemsPerPage": "záznamů na stránku",
  "first": "Na první stránku",
  "previous": "Na předchozí stránku",
  "next": "Na další stránku",
  "last": "Na poslední stránku",
  "refresh": "Obnovit",
  "morePages": "Další stránky"
});
}

/* TreeListPager messages */

if (kendo.ui.TreeListPager) {
    kendo.ui.TreeListPager.prototype.options.messages =
    $.extend(true, kendo.ui.TreeListPager.prototype.options.messages,{
      "allPages": "Všechny",
      "display": "{0} - {1} z {2} celkem",
      "empty": "Žádný záznam nenalezen",
      "page": "Strana",
      "of": "z {0}",
      "itemsPerPage": "záznamů na stránku",
      "first": "Na první stránku",
      "previous": "Na předchozí stránku",
      "next": "Na další stránku",
      "last": "Na poslední stránku",
      "refresh": "Obnovit",
      "morePages": "Další stránky"
    });
}

/* PivotGrid messages */

if (kendo.ui.PivotGrid) {
kendo.ui.PivotGrid.prototype.options.messages =
$.extend(true, kendo.ui.PivotGrid.prototype.options.messages,{
  "measureFields": "Sem přetáhněte pole",
  "columnFields": "Sem přetáhněte sloupce",
  "rowFields": "Sem přetáhněte řádky"
});
}

/* PivotFieldMenu messages */

if (kendo.ui.PivotFieldMenu) {
kendo.ui.PivotFieldMenu.prototype.options.messages =
$.extend(true, kendo.ui.PivotFieldMenu.prototype.options.messages,{
  "info": "Zobrazit položky s hodnotou:",
  "filterFields": "Filtr",
  "filter": "Filtr",
  "include": "Zahrnout pole...",
  "title": "Pole k zahrnutí",
  "clear": "Vyčistit",
  "ok": "Ok",
  "cancel": "Zrušit",
  "operators": {
    "contains": "Obsahuje",
    "doesnotcontain": "Neobsahuje",
    "startswith": "Začíná na",
    "endswith": "Končí na",
    "eq": "Je rovno",
    "neq": "Není rovno"
  }
});
}

/* RecurrenceEditor messages */

if (kendo.ui.RecurrenceEditor) {
kendo.ui.RecurrenceEditor.prototype.options.messages =
$.extend(true, kendo.ui.RecurrenceEditor.prototype.options.messages,{
  "repeat": "Opakování",
  "recurrenceEditorTitle": "Editor opakování",
  "removeRecurrence": "Odebrat opakování",
  "cancel": "Zrušit",
  "update": "Uložit",
  "frequencies": {
    "never": "Nikdy",
    "hourly": "Každou hodinu",
    "daily": "Denně",
    "weekly": "Týdně",
    "monthly": "Měsíčně",
    "yearly": "Ročně"
  },
  "hourly": {
    "repeatEvery": "Opakovat každých",
    "interval": " hodin"
  },
  "daily": {
    "repeatEvery": "Opakovat každý",
    "interval": " dní"
  },
  "weekly": {
    "interval": "týden(ny)",
    "repeatEvery": "Opakovat každý",
    "repeatOn": "Opakovat v"
  },
  "monthly": {
    "repeatEvery": "Opakovat každý",
    "repeatOn": "Opakovat v",
    "interval": " měsíc(e)",
    "day": "den",
    "date": "Datum"
  },
  "yearly": {
    "repeatEvery": "Opakovat každý",
    "repeatOn": "Opakovat v",
    "interval": " rok(y)",
    "of": " v ",
    "month": "měsíc",
    "day": "den",
    "date": "Datum"
  },
  "end": {
    "label": "Konec",
    "mobileLabel": "Končí",
    "never": "Nikdy",
    "after": "Konec po",
    "occurrence": "opakování(ch)",
    "on": "Dne"
  },
  "offsetPositions": {
    "first": "první",
    "second": "druhý",
    "third": "třetí",
    "fourth": "čtvrtý",
    "last": "poslední"
  },
  "weekdays": {
    "day": "den",
    "weekday": "pracovní den",
    "weekend": "víkend"
  },
  "makeRecurring": "Nastavit opakování",
  "editRecurring": "Upravit opakování",
  "summary": {
    "on": "v",
    "onThe": "v",
    "onDay": "v den",
    "until": "do"
  }
});
}

/* MobileRecurrenceEditor messages */

if (kendo.ui.MobileRecurrenceEditor) {
    kendo.ui.MobileRecurrenceEditor.prototype.options.messages =
    $.extend(true, kendo.ui.MobileRecurrenceEditor.prototype.options.messages, kendo.ui.RecurrenceEditor.prototype.options.messages, {
      "cancel": "Zrušit",
      "update": "Uložit",
      "endTitle": "Konec opakování",
      "repeatTitle": "Vzorec opakování",
      "headerTitle": "Opakovaná událost",
      "end": {
        "patterns": {
            "never": "Nikdy",
            "after": "Za...",
            "on": "Dne..."
        },
        "never": "Nikdy",
        "after": "Přestat opakovat po",
        "on": "Ukončit opakování dne"
      },
      "daily": {
        "interval": ""
      },
      "hourly": {
        "interval": ""
      },
      "weekly": {
        "interval": ""
      },
      "monthly": {
        "interval": "",
        "repeatBy": "Opakovat za: ",
        "dayOfMonth": "Den v měsíci",
        "dayOfWeek": "Den v týdnu",
        "repeatEvery": "Opakovat každý",
        "every": "Každý",
        "day": "Den "
      },
      "yearly": {
        "interval": "",
        "repeatBy": "Opakovat za: ",
        "dayOfMonth": "Den v měsíci",
        "dayOfWeek": "Den v týdnu",
        "repeatEvery": "Opakovat každý: ",
        "every": "Každý",
        "month": "Měsíc",
        "day": "Den"
      }
    });
}

/* Scheduler messages */

if (kendo.ui.Scheduler) {
kendo.ui.Scheduler.prototype.options.messages =
$.extend(true, kendo.ui.Scheduler.prototype.options.messages,{
  "allDay": "celý den",
  "date": "Datum",
  "event": "Událost",
  "time": "Čas",
  "showFullDay": "Zobrazit celý den",
  "showWorkDay": "Zobrazit pracovní dobu",
  "today": "Dnes",
  "create": "Nová událost",
  "save": "Uložit",
  "cancel": "Zrušit",
  "destroy": "Smazat",
  "quickCreate": {
    "save": "Uložit",
    "moreOptions": "Další možnosti",
    "cancel": "Zrušit"
  },
  "eventOverview": {
    "edit": "Upravit",
    "destroy": "Smazat",
    "editRecurring": "Upravit tuto událost nebo celou řadu",
    "destroyRecurring": "Smazat tuto událost nebo celou řadu"
  },
  "resetSeries": "Obnovit řady",
  "deleteWindowTitle": "Smazat událost",
  "ariaSlotLabel": "Zvoleno od {0:t} do {1:t}",
  "ariaEventLabel": "{0} dne {1:D} v {2:t}",
  "refresh": "Obnovit",
  "selectView": "Zvolit zobrazení",
  "editable": {
    "confirmation": "Opravdu chcete smazat tuto událost?"
  },
  "views": {
    "day": "Den",
    "week": "Týden",
    "workWeek": "Pracovní týden",
    "agenda": "Agenda",
    "month": "Měsíc"
  },
  "recurrenceMessages": {
    "deleteWindowTitle": "Smazat opakovanou událost",
    "resetSeriesWindowTitle": "Obnovit řady",
    "deleteWindowOccurrence": "Smazat tuto událost",
    "deleteWindowSeries": "Smazat vše",
    "deleteRecurringConfirmation": "Opravdu chcete smazat tento výskyt události?",
    "deleteSeriesConfirmation": "Opravdu chcete smazat celou řadu?",
    "resetSeriesConfirmation": "Opravdu chcete obnovit celou řadu?",
    "editWindowTitle": "Upravit opakující se událost",
    "editWindowOccurrence": "Upravit tuto událost",
    "editWindowSeries": "Upravit vše",
    "deleteRecurring": "Chcete smazat jen vybranou událost, nebo i všechna opakování?",
    "editRecurring": "Chcete upravit jen vybranou událost, nebo i všechna opakování?"
  },
  "editor": {
    "title": "Nadpis",
    "start": "Začátek",
    "end": "Konec",
    "allDayEvent": "Celodenní",
    "description": "Popis",
    "descriptionPlaceholder": "Přidat popis",
    "from": "od",
    "to": "do",
    "cancelTimezoneReset": "Ne",
    "resetTimezone": "Ano",
    "resetTimezoneConfirmation": "Opravdu chcete obnovit časové pásmo?",
    "resetTimezoneWindowTitle": "Obnovit časové pásmo",
    "repeat": "Opakování",
    "timezone": "Časové pásmo",
    "startTimezone": "Časové pásmo začátku",
    "endTimezone": "Časové pásmo konce",
    "separateTimezones": "Různá časové pásma pro začátek a konec",
    "timezoneEditorTitle": "Časová pásma",
    "timezoneEditorButton": "Časové pásmo",
    "timezoneTitle": "Časová pásma",
    "noTimezone": "Žádné časová pásmo",
    "editorTitle": "Událost",
    "newEvent": "Nová událost",
    "editEvent": "Upravit událost"
  },
  "search": "Hledat..."
});
}

/* Spreadsheet messages */

if (kendo.spreadsheet && kendo.spreadsheet.messages.borderPalette) {
kendo.spreadsheet.messages.borderPalette =
$.extend(true, kendo.spreadsheet.messages.borderPalette,{
  "allBorders": "Všechno ohraničení",
  "insideBorders": "Vnitřní ohraničení",
  "insideHorizontalBorders": "Vnitřní vodorovné ohraničení",
  "insideVerticalBorders": "Vnitřní svislé ohraničení",
  "outsideBorders": "Vnější ohraničení",
  "leftBorder": "Levé ohraničení",
  "topBorder": "Horní ohraničení",
  "rightBorder": "Pravé ohraničení",
  "bottomBorder": "Dolní ohraničení",
  "noBorders": "Bez ohraničení",
  "reset": "Obnovit barvu",
  "customColor": "Vlastní barva...",
  "apply": "Potvrdit",
  "cancel": "Zrušit"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.dialogs) {
kendo.spreadsheet.messages.dialogs =
$.extend(true, kendo.spreadsheet.messages.dialogs,{
  "apply": "Potvrdit",
  "save": "Uložit",
  "cancel": "Zrušit",
  "remove": "Odstranit",
  "retry": "Opakovat",
  "revert": "Původní",
  "okText": "OK",
  "formatCellsDialog": {
    "title": "Formát",
    "categories": {
      "number": "Číslo",
      "currency": "Měna",
      "date": "Datum"
      }
  },
  "fontFamilyDialog": {
    "title": "Písmo"
  },
  "fontSizeDialog": {
    "title": "Velikost písma"
  },
  "bordersDialog": {
    "title": "Ohraničení"
  },
  "alignmentDialog": {
    "title": "Zarovnání",
    "buttons": {
     "justifyLeft": "Zarovnat doleva",
     "justifyCenter": "Zarovnat na střed",
     "justifyRight": "Zarovnat doprava",
     "justifyFull": "Do bloku",
     "alignTop": "Zarovnat nahoru",
     "alignMiddle": "Zarovnat doprostřed",
     "alignBottom": "Zarovnat dolů"
    }
  },
  "mergeDialog": {
    "title": "Sloučit buňky",
    "buttons": {
      "mergeCells": "Sloučit vše",
      "mergeHorizontally": "Sloučit vodorovně",
      "mergeVertically": "Sloučit svisle",
      "unmerge": "Oddělit"
    }
  },
  "freezeDialog": {
    "title": "Ukotvit příčky",
    "buttons": {
      "freezePanes": "Ukotvit příčky",
      "freezeRows": "Ukotvit řádky",
      "freezeColumns": "Ukotvit sloupce",
      "unfreeze": "Uvolnit příčky"
    }
  },
  "confirmationDialog": {
    "text": "Opravdu chcete odstranit tento list?",
    "title": "Odstranit list"
  },
  "validationDialog": {
    "title": "Validace dat",
    "hintMessage": "Prosím vložte platnou {0} hodnotu {1}.",
    "hintTitle": "Validace {0}",
    "criteria": {
      "any": "Jakákoliv hodnota",
      "number": "Číslo",
      "text": "Text",
      "date": "Datum",
      "custom": "Vlastní podmínka",
      "list": "List"
    },
    "comparers": {
      "greaterThan": "větší než",
      "lessThan": "menší než",
      "between": "mezi",
      "notBetween": "není mezi",
      "equalTo": "je shodná s",
      "notEqualTo": "není shodná s",
      "greaterThanOrEqualTo": "větší než nebo rovno",
      "lessThanOrEqualTo": "menší než nebo rovno"
    },
    "comparerMessages": {
      "greaterThan": "větší než {0}",
      "lessThan": "menší než {0}",
      "between": "mezi {0} a {1}",
      "notBetween": "není mezi {0} a {1}",
      "equalTo": "rovno {0}",
      "notEqualTo": "není rovno {0}",
      "greaterThanOrEqualTo": "vetší než nebo rovno {0}",
      "lessThanOrEqualTo": "menší než nebo rovno {0}",
      "custom": "vyhovuje podmínce: {0}"
    },
    "labels": {
      "criteria": "Podmínky",
      "comparer": "Typ porovnání",
      "min": "Min",
      "max": "Max",
      "value": "Hodnota",
      "start": "Začátek",
      "end": "Konec",
      "onInvalidData": "Neplatná data",
      "rejectInput": "Zamítnout vstup",
      "showWarning": "Zobrazit varování",
      "showHint": "Zobrazit nápovědu",
      "hintTitle": "Titulek nápovědy",
      "hintMessage": "Zpráva nápovědy",
      "ignoreBlank": "Ignorovat prázdné hodnoty"
    },
    "placeholders": {
      "typeTitle": "Vložte titulek",
      "typeMessage": "Vložte zprávu"
    }
  },
  "exportAsDialog": {
    "title": "Export...",
    "labels": {
      "fileName": "Jméno souboru",
      "saveAsType": "Uložit jako typ",
      "exportArea": "Export",
      "paperSize": "Velikost papíru",
      "margins": "Okraje",
      "orientation": "Orientace",
      "print": "Tisk",
      "guidelines": "Vodítka",
      "center": "Na střed",
      "horizontally": "Vodorovně",
      "vertically": "Svisle"
    }
  },
  "modifyMergedDialog": {
    "errorMessage": "Nelze změnit část sloučené buňky."
  },
  "useKeyboardDialog": {
    "title": "Kopírování a vkládání",
    "errorMessage": "Tyto akce nelze vyvolat z menu. Prosím, použijte klávesovou zkratku:",
    "labels": {
      "forCopy": "pro zkopírování",
      "forCut": "pro vyjmutí",
      "forPaste": "pro vložení"
    }
  },
  "unsupportedSelectionDialog": {
    "errorMessage": "Tuto akci nelze použít na vícenásobný výběr."
  },
  "insertCommentDialog": {
    "title": "Vložit komentář",
    "labels": {
      "comment": "Komentář",
      "removeComment": "Odstranit komentář"
    }
  },
  "insertImageDialog": {
    "title": "Vložit obrázek",
    "info": "Přetáhněte sem obrázek, nebo kliknutím vyberte",
    "typeError": "Zvolte obrázek typu JPEG, PNG nebo GIF"
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.filterMenu) {
kendo.spreadsheet.messages.filterMenu =
$.extend(true, kendo.spreadsheet.messages.filterMenu,{
  "sortAscending": "Seřadit rozsah od A k Z",
  "sortDescending": "Seřadit rozsah od Z k A",
  "filterByValue": "Filtrovat dle hodnoty",
  "filterByCondition": "Filtrovat dle podmínky",
  "apply": "Použít",
  "search": "Hledat",
  "addToCurrent": "Přidat k současnému výběru",
  "clear": "Smazat",
  "blanks": "(Prázdné)",
  "operatorNone": "Není",
  "and": "AND",
  "or": "OR",
  "operators": {
    "string": {
      "contains": "Text obsahuje",
      "doesnotcontain": "Text neobsahuje",
      "startswith": "Text začíná na",
      "endswith": "Text končí na"
    },
    "date": {
      "eq": "Datum je",
      "neq": "Datum není",
      "lt": "Datum je před",
      "gt": "Datum je po"
    },
    "number": {
      "eq": "Je rovno",
      "neq": "Není rovno",
      "gte": "Je větší než nebo rovno",
      "gt": "Je větší než",
      "lte": "Je menší než nebo rovno",
      "lt": "Je menší než"
    }
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.colorPicker) {
kendo.spreadsheet.messages.colorPicker =
$.extend(true, kendo.spreadsheet.messages.colorPicker,{
  "reset": "Obnovit barvu",
  "customColor": "Vlastní barva...",
  "apply": "Použít",
  "cancel": "Zrušit"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.toolbar) {
kendo.spreadsheet.messages.toolbar =
$.extend(true, kendo.spreadsheet.messages.toolbar,{
  "addColumnLeft": "Vložit sloupec vlevo",
  "addColumnRight": "Vložit sloupec vpravo",
  "addRowAbove": "Vložit řádek nad",
  "addRowBelow": "Vložit řádek pod",
  "alignment": "Zarovnání",
  "alignmentButtons": {
    "justifyLeft": "Zarovnat doleva",
    "justifyCenter": "Zarovnat na střed",
    "justifyRight": "Zarovnat doprava",
    "justifyFull": "Zarovnat do bloku",
    "alignTop": "Zarovnat nahoru",
    "alignMiddle": "Zarovnat doprostřed",
    "alignBottom": "Zarovnat dolů"
  },
  "backgroundColor": "Pozadí",
  "bold": "Tučně",
  "borders": "Ohraničení",
  "colorPicker": {
    "reset": "Obnovit barvu",
    "customColor": "Vlastní barva..."
  },
  "copy": "Kopírovat",
  "cut": "Vyjmout",
  "deleteColumn": "Smazat sloupec",
  "deleteRow": "Smazat řádek",
  "excelImport": "Načíst z Excelu...",
  "filter": "Filtrovat",
  "fontFamily": "Písmo",
  "fontSize": "Velikost písma",
  "format": "Vlastní formát...",
  "formatTypes": {
    "automatic": "Automaticky",
    "number": "Číslo",
    "percent": "procenta",
    "financial": "Účetnický",
    "currency": "Měna",
    "date": "Datum",
    "time": "Čas",
    "dateTime": "Datum a čas",
    "duration": "Doba trvání",
    "moreFormats": "Další formáty..."
  },
  "formatDecreaseDecimal": "Odebrat desetinné místo",
  "formatIncreaseDecimal": "Přidat desetinné místo",
  "freeze": "Ukotvit příčky",
  "freezeButtons": {
    "freezePanes": "Ukotvit příčky",
    "freezeRows": "Ukotvit řádky",
    "freezeColumns": "Ukotvit sloupce",
    "unfreeze": "Uvolnit příčky"
  },
  "insertComment": "Vložit komentář",
  "insertImage": "Vložit obrázek",
  "italic": "Kurzíva",
  "merge": "Sloučit buňky",
  "mergeButtons": {
    "mergeCells": "Sloučit vše",
    "mergeHorizontally": "Sloučit vodorovně",
    "mergeVertically": "Sloučit svisle",
    "unmerge": "Oddělit"
  },
  "open": "Otevřít...",
  "paste": "Vložit",
  "quickAccess": {
    "redo": "Znovu",
    "undo": "Zpět"
  },
  "saveAs": "Uložit jako...",
  "sortAsc": "Seřadit vzestupně",
  "sortDesc": "Seřadit sestupně",
  "sortButtons": {
    "sortSheetAsc": "Seřadit list od A k Z",
    "sortSheetDesc": "Seřadit list od Z k A",
    "sortRangeAsc": "Seřadit rozsah od A k Z",
    "sortRangeDesc": "Seřadit rozsah od Z k A"
  },
  "textColor": "Barva textu",
  "textWrap": "Zalomit text",
  "underline": "Podtržení",
  "validation": "Validace dat..."
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.view) {
kendo.spreadsheet.messages.view =
$.extend(true, kendo.spreadsheet.messages.view,{
  "errors": {
    "shiftingNonblankCells": "Nelze vložit buňky z důvodu možné ztráty dat. Zvolte jiné místo pro vložení nebo odstraňte data z konce listu.",
    "filterRangeContainingMerges": "Nelze vytvořit filtr v rozsahu sloučených buněk",
    "validationError": "Vložená hodnota nevyhovuje validačním pravidlům nastaveným pro tuto buňku."
  },
  "tabs": {
    "home": "Domů",
    "insert": "Vložit",
    "data": "Data"
  }
});
}

/* Slider messages */

if (kendo.ui.Slider) {
kendo.ui.Slider.prototype.options =
$.extend(true, kendo.ui.Slider.prototype.options,{
  "increaseButtonTitle": "Zvýšit",
  "decreaseButtonTitle": "Snížit"
});
}

/* ListBox messaages */

if (kendo.ui.ListBox) {
kendo.ui.ListBox.prototype.options.messages =
$.extend(true, kendo.ui.ListBox.prototype.options.messages,{
  "tools": {
    "remove": "Smazat",
    "moveUp": "Posunout nahoru",
    "moveDown": "Posunout dolů",
    "transferTo": "Přesunout do",
    "transferFrom": "Přesunout z",
    "transferAllTo": "Přesunout vše do",
    "transferAllFrom": "Přesunout vše z"
  }
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
  "noRows": "Žádné záznamy k zobrazení",
  "loading": "Načítám...",
  "requestFailed": "Požadavek selhal.",
  "retry": "Zkusit znovu",
  "commands": {
      "edit": "Upravit",
      "update": "Aktualizovat",
      "canceledit": "Zrušit",
      "create": "Přidat nový záznam",
      "createchild": "Přidat nový záznam",
      "destroy": "Smazat",
      "excel": "Exportovat do Excelu",
      "pdf": "Exportovat do PDF"
  }
});
}

/* TreeView messages */

if (kendo.ui.TreeView) {
kendo.ui.TreeView.prototype.options.messages =
$.extend(true, kendo.ui.TreeView.prototype.options.messages,{
  "loading": "Načítám...",
  "requestFailed": "Požadavek selhal.",
  "retry": "Zkusit znovu"
});
}

/* Upload messages */

if (kendo.ui.Upload) {
kendo.ui.Upload.prototype.options.localization =
$.extend(true, kendo.ui.Upload.prototype.options.localization,{
  "select": "Vyberte...",
  "cancel": "Zrušit",
  "retry": "Zkusit znova",
  "remove": "Smazat",
  "clearSelectedFiles": "Smazat",
  "uploadSelectedFiles": "Nahrát soubory",
  "dropFilesHere": "Pro nahrání přetáhněte soubory sem",
  "invalidFiles": "Neplatné soubory. Zkontrolujte požadavky na nahrání souborů.",
  "statusUploading": "nahrávám",
  "statusUploaded": "nahráno",
  "statusWarning": "varování",
  "statusFailed": "chyba",
  "headerStatusPaused": "Pozastaveno",
  "headerStatusUploading": "Nahrávám...",
  "headerStatusUploaded": "Hotovo",
  "uploadSuccess": "Nahrávání souboru(ů) bylo úspěšně dokončeno.",
  "uploadFail": "Nahrávání souboru(ů) se nezdařilo.",
  "invalidMaxFileSize": "Soubor je příliš velký.",
  "invalidMinFileSize": "Soubor je příliš malý.",
  "invalidFileExtension": "Tento typ souboru není povolen."
});
}

/* Validator messages */

if (kendo.ui.Validator) {
kendo.ui.Validator.prototype.options.messages =
$.extend(true, kendo.ui.Validator.prototype.options.messages,{
  "required": "{0} je povinné",
  "pattern": "{0} není platné",
  "min": "{0} musí být větší než rovno {1}",
  "max": "{0} musí být menší nebo rovno {1}",
  "step": "{0} není platné",
  "email": "{0} není platná e-mailová adresa",
  "url": "{0} není platná webová adresa",
  "date": "{0} není platné datum",
  "dateCompare": "Datum konce musí být vyšší než nebo rovno datumu začátku"
});
}

/* kendo.ui.progress method */
if (kendo.ui.progress) {
kendo.ui.progress.messages =
$.extend(true, kendo.ui.progress.messages, {
    loading: "Načítá se..."
});
}

/* Dialog */

if (kendo.ui.Dialog) {
kendo.ui.Dialog.prototype.options.messages =
$.extend(true, kendo.ui.Dialog.prototype.options.localization,{
  "close": "Zavřít"
});
}

/* Calendar */
if (kendo.ui.Calendar) {
kendo.ui.Calendar.prototype.options.messages =
$.extend(true, kendo.ui.Calendar.prototype.options.messages, {
  "weekColumnHeader": "",
  "today": "Dnes",
  "navigateTo": "Přejít na ",
  "parentViews": {
    "month": "zobrazení roků",
    "year": "zobrazení desetiletí",
    "decade": "zobrazení staletí"
  }
});
}

/* Alert */

if (kendo.ui.Alert) {
kendo.ui.Alert.prototype.options.messages =
$.extend(true, kendo.ui.Alert.prototype.options.localization,{
  "okText": "OK"
});
}

/* Confirm */

if (kendo.ui.Confirm) {
kendo.ui.Confirm.prototype.options.messages =
$.extend(true, kendo.ui.Confirm.prototype.options.localization,{
  "okText": "OK",
  "cancel": "Zrušit"
});
}

/* Prompt */
if (kendo.ui.Prompt) {
kendo.ui.Prompt.prototype.options.messages =
$.extend(true, kendo.ui.Prompt.prototype.options.localization,{
  "okText": "OK",
  "cancel": "Zrušit"
});
}

/* DateInput */
if (kendo.ui.DateInput) {
  kendo.ui.DateInput.prototype.options.messages =
    $.extend(true, kendo.ui.DateInput.prototype.options.messages, {
      "year": "rok",
      "month": "měsíc",
      "day": "den",
      "weekday": "den v týdnu",
      "hour": "hodiny",
      "minute": "minuty",
      "second": "sekundy",
      "dayperiod": "dop./odp."
    });
}

/* List messages */

if (kendo.ui.List) {
    kendo.ui.List.prototype.options.messages =
    $.extend(true, kendo.ui.List.prototype.options.messages,{
      "clear": "smazat",
      "noData": "Žádná data nenalezena."
    });
}

/* DropDownList messages */

if (kendo.ui.DropDownList) {
    kendo.ui.DropDownList.prototype.options.messages =
    $.extend(true, kendo.ui.DropDownList.prototype.options.messages, kendo.ui.List.prototype.options.messages);
}

/* ComboBox messages */

if (kendo.ui.ComboBox) {
    kendo.ui.ComboBox.prototype.options.messages =
    $.extend(true, kendo.ui.ComboBox.prototype.options.messages, kendo.ui.List.prototype.options.messages);
}

/* AutoComplete messages */

if (kendo.ui.AutoComplete) {
    kendo.ui.AutoComplete.prototype.options.messages =
    $.extend(true, kendo.ui.AutoComplete.prototype.options.messages, kendo.ui.List.prototype.options.messages);
}

/* MultiColumnComboBox messages */

if (kendo.ui.MultiColumnComboBox) {
    kendo.ui.MultiColumnComboBox.prototype.options.messages =
    $.extend(true, kendo.ui.MultiColumnComboBox.prototype.options.messages, kendo.ui.List.prototype.options.messages);
}

/* DropDownTree messages */

if (kendo.ui.DropDownTree) {
    kendo.ui.DropDownTree.prototype.options.messages =
    $.extend(true, kendo.ui.DropDownTree.prototype.options.messages,{
        "singleTag": "položek zvoleno",
        "clear": "smazat",
        "deleteTag": "smazat",
        "noData": "Žádná data nenalezena."
    });
}

/* MultiSelect messages */

if (kendo.ui.MultiSelect) {
    kendo.ui.MultiSelect.prototype.options.messages =
    $.extend(true, kendo.ui.MultiSelect.prototype.options.messages,{
        "singleTag": "položek zvoleno",
        "clear": "smazat",
        "deleteTag": "smazat",
        "noData": "Žádná data nenalezena.",
        "downArrow": "Zvolit"
    });
}

/* Chat messages */

if (kendo.ui.Chat) {
    kendo.ui.Chat.prototype.options.messages =
    $.extend(true, kendo.ui.Chat.prototype.options.messages,{
        "messageListLabel": "Seznam zpráv",
        "placeholder": "Napište zprávu...",
        "toggleButton": "Přepnout panel nástrojů",
        "sendButton": "Odeslat zprávu"
    });
}

/* Wizard messages */

if (kendo.ui.Wizard) {
    kendo.ui.Wizard.prototype.options.messages =
    $.extend(true, kendo.ui.Wizard.prototype.options.messages,{
        "reset": "Obnovit",
        "previous": "Předchozí",
        "next": "Další",
        "done": "Hotovo",
        "step": "Krok",
        "of": "z"
    });
}

/* PDFViewer messages */

if (kendo.ui.PDFViewer) {
    kendo.ui.PDFViewer.prototype.options.messages =
    $.extend(true, kendo.ui.PDFViewer.prototype.options.messages, {
        defaultFileName: "Document",
        toolbar: {
            zoom: {
                zoomLevel: "Úroveň přiblížení",
                zoomOut: "Oddálit",
                zoomIn: "Přiblížit",
                actualWidth: "Skutečná šířka",
                autoWidth: "Automatická šířka",
                fitToWidth: "Přizpůsobit šířce",
                fitToPage: "Přizpůsobit stránce"
            },
            open: "Otevřít",
            exportAs: "Exportovat",
            download: "Stáhnout",
            pager: {
                first: "Jít na první stránku",
                previous: "Jít na předchozí stránku",
                next: "Jít na další stránku",
                last: "Jít na poslední stránku",
                of: "z",
                page: "stránka",
                pages: "stránek"
            },
            print: "Tisk",
            toggleSelection: "Umožnit výběr",
            togglePan: "Umožnit posouvání",
            search: "Hledat"
        },
        errorMessages: {
            notSupported: "Povoleny jsou pouze pdf soubory.",
            parseError: "PDF soubor se nepodařilo zpracovat.",
            notFound: "Soubor nebyl nalezen.",
            popupBlocked: "Popup je zablokován."
        },
        dialogs: {
            exportAsDialog: {
                title: "Export...",
                defaultFileName: "Document",
                pdf: "Portable Document Format (.pdf)",
                png: "Portable Network Graphics (.png)",
                svg: "Scalable Vector Graphics (.svg)",
                labels: {
                    fileName: "Jméno souboru",
                    saveAsType: "Uložit jako",
                    page: "Stránka"
                }
            },
            okText: "OK",
            save: "Uložit",
            cancel: "Zrušit",
            search: {
                inputLabel: "Hledat text",
                matchCase: "Rozlišovat malá a velká písmena",
                next: "Další shoda",
                previous: "Předchozí shoda",
                close: "Zavřít",
                of: "z",
                dragHandle: "Drag search"
            }
        }
    });
}

/* Captcha messages */

if (kendo.ui.Captcha) {
  kendo.ui.Captcha.prototype.options.messages =
  $.extend(true, kendo.ui.Captcha.prototype.options.messages,{
      "reset": "Resetovat captcha",
      "audio": "Přehrát captcha",
      "imageAlt": "Opište z obrázku kód captcha",
      "success": "Úspěšně ověřeno"
  });
}

/* OrgChart messages */

if (kendo.ui.OrgChart) {
  kendo.ui.OrgChart.prototype.options.messages =
  $.extend(true, kendo.ui.OrgChart.prototype.options.messages,{
      label: "Org Chart",
      edit: "Upravit",
      create: "Vytvořit",
      destroy: "Smazat",
      destroyContent: "Opravdu chcete smazat tuto položku a všechny její podřízené?",
      destroyTitle: "Smazat položku",
      cancel: "Zrušit",
      save: "Uložit",
      menuLabel: "Editační menu",
      uploadAvatar: "Nahrajte svůj avatar",
      parent: "Nadřazený",
      name: "Jméno",
      title: "Nadpis",
      none: "--Není--",
      expand: "rozbalit",
      collapse: "sbalit"
  });
}

/* Map messages */

if (kendo.dataviz.ui.Map) {
  kendo.dataviz.ui.Map.prototype.options.messages =
  $.extend(true, kendo.dataviz.ui.Map.prototype.options.messages, {
      "tileTitle": "Nadpis mapy"
  });
}

/* PivotConfiguratorV2 messages */

if (kendo.ui.PivotConfiguratorV2) {

    kendo.ui.PivotConfiguratorV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotConfiguratorV2.prototype.options.messages, {
            "title": "Nastavení",
            "cancelButtonText": "Zrušit",
            "applyButtonText": "Použít",
            "measures": "Vyberte pole pro zahájení",
            "columns": "Vyberte pole pro zahájení",
            "rows": "Vyberte pole pro zahájení"
        });

}

/* PivotFieldMenuV2 messages */

if (kendo.ui.PivotFieldMenuV2) {

    kendo.ui.PivotFieldMenuV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotFieldMenuV2.prototype.options.messages, {
            "apply": "Použít",
            "sortAscending": "Vzestupné řazení",
            "sortDescending": "Sestupné řazení",
            "filterFields": "Filtr polí",
            "filter": "Filtr",
            "include": "Zahrnout pole...",
            "clear": "Vymazat",
            "reset": "Obnovit",
            "moveToColumns": "Přesunout do sloupců",
            "moveToRows": "Přesunout do řádků",
            "movePrevious": "Přesunout zpět",
            "moveNext": "Přesunout vpřed",
            "filterOperatorsDropDownLabel": "Operátory filtru",
            "filterValueTextBoxLabel": "Hodnota filtru",
            "operators": {
                "contains": "Obsahuje",
                "doesnotcontain": "Neobsahuje",
                "startswith": "Začíná na",
                "endswith": "Končí na",
                "eq": "Je rovno",
                "neq": "Není rovno"
            }
        });

}

/* TimePicker */

/* TimePicker */

if (kendo.ui.TimePicker) {

    kendo.ui.TimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.TimePicker.prototype.options.messages, {
            "set": "Nastavit",
            "cancel": "Zrušit",
            "hour": "hodina",
            "minute": "minuta",
            "second": "sekunda",
            "millisecond": "milisekunda",
            "now": "Nyní"
        });

}

/* DateTimePicker */

/* DateTimePicker */

if (kendo.ui.DateTimePicker) {

    kendo.ui.DateTimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateTimePicker.prototype.options.messages, {
            "set": "Nastavit",
            "cancel": "Zrušit",
            "hour": "hodina",
            "minute": "minuta",
            "second": "sekunda",
            "millisecond": "milisekunda",
            "now": "Nyní",
            "date": "Datum",
            "time": "Čas",
            "today": "Dnes",
            "weekColumnHeader": ""
        });

}

/* Sankey messages */

if (kendo.dataviz.ui.Sankey) {

    kendo.dataviz.ui.Sankey.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Sankey.prototype.options.messages, {
            "tooltipUnits": "{0} Jednotek"
        });

}

/* Chart messages */

if (kendo.dataviz.ui.Chart) {

    kendo.dataviz.ui.Chart.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Chart.prototype.options.messages, {
            "noData": "Žádná dostupná data"
        });

}


/* ToolCall messages */

if (kendo.ui.ToolCall) {
    kendo.ui.ToolCall.prototype.options.messages =
    $.extend(true, kendo.ui.ToolCall.prototype.options.messages,{
        "states": {
            "active": "Aktivní",
            "completed": "Dokončeno",
            "awaitingApproval": "Čeká na schválení",
            "error": "Chyba"
        },
        "approve": "Schválit",
        "reject": "Odmítnout",
        "parametersLabel": "Parametry",
        "resultLabel": "Výsledek"
    });
}

/* Citation messages */

if (kendo.ui.Citation) {
    kendo.ui.Citation.prototype.options.messages =
    $.extend(true, kendo.ui.Citation.prototype.options.messages,{
        "previousSourceAction": "Předchozí zdroj",
        "nextSourceAction": "Další zdroj"
    });
}

/* Checkpoint messages */

if (kendo.ui.Checkpoint) {
    kendo.ui.Checkpoint.prototype.options.messages =
    $.extend(true, kendo.ui.Checkpoint.prototype.options.messages,{
        "startOver": "Začít znovu",
        "restore": "Obnovit kontrolní bod",
        "redo": "Znovu",
        "checkpointRestoredText": "Kontrolní bod obnoven"
    });
}

/* FloatingToolBar messages */

if (kendo.ui.FloatingToolBar) {
    kendo.ui.FloatingToolBar.prototype.options.messages =
    $.extend(true, kendo.ui.FloatingToolBar.prototype.options.messages,{
        "dragHandle": "Přetažením přemístíte",
        "movedUp": "Přesunuto nahoru",
        "movedDown": "Přesunuto dolů",
        "movedLeft": "Přesunuto doleva",
        "movedRight": "Přesunuto doprava"
    });
}

})(window.kendo.jQuery);