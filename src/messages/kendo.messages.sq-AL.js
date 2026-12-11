/**
 * Kendo UI v2017.3.1026 (http://www.telerik.com/kendo-ui)
 * Copyright 2017 Progress Software Corporation and/or one of its subsidiaries or affiliates. All rights reserved.
 *
 * Kendo UI commercial licenses may be obtained at
 * http://www.telerik.com/purchase/license-agreement/kendo-ui-complete
 * If you do not own a commercial license, this file shall be governed by the trial license terms.

*/

(function($, undefined) {

/* FlatColorPicker messages */

if (kendo.ui.FlatColorPicker) {
kendo.ui.FlatColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.FlatColorPicker.prototype.options.messages,{
  "apply": "Apliko",
  "cancel": "Anulo",
  "noColor": "pa ngjyrë",
  "clearColor": "Pastro ngjyrën"
});
}

/* ColorPicker messages */

if (kendo.ui.ColorPicker) {
kendo.ui.ColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.ColorPicker.prototype.options.messages,{
  "apply": "Apliko",
  "cancel": "Anulo",
  "noColor": "pa ngjyrë",
  "clearColor": "Pastro ngjyrën"
});
}

/* ColumnMenu messages */

if (kendo.ui.ColumnMenu) {
kendo.ui.ColumnMenu.prototype.options.messages =
$.extend(true, kendo.ui.ColumnMenu.prototype.options.messages,{
  "sortAscending": "Rendit duke rritur vlerën",
  "sortDescending": "Rendit duke e zvogëluar vlerën",
  "filter": "Filtro",
  "columns": "Kolona",
  "done": "Përfundo",
  "settings": "Cilësimet e kolonës",
  "lock": "Mbylle",
  "unlock": "Hape"
});
}

/* Editor messages */

if (kendo.ui.Editor) {
kendo.ui.Editor.prototype.options.messages =
$.extend(true, kendo.ui.Editor.prototype.options.messages,{
  "bold": "Bold",
  "italic": "Italic",
  "underline": "Nënvizë",
  "strikethrough": "I mesvijëzuar",
  "superscript": "Superscript",
  "subscript": "Nënscript",
  "justifyCenter": "Teksti në qendër",
  "justifyLeft": "Radhit tekstin majtas",
  "justifyRight": "Radhit tekstin djathtas",
  "justifyFull": "Justifiko",
  "insertUnorderedList": "Vendosni listë të pa renditur",
  "insertOrderedList": "Vendosni listë të renditur",
  "indent": "Porosit",
  "outdent": "Nxjerrje",
  "createLink": "Vendosi hyperlink",
  "unlink": "Fshini hyperlink",
  "insertImage": "Vendosni fotografi",
  "insertFile": "Vendosni fajl",
  "insertHtml": "Vendosni HTML",
  "viewHtml": "Shiko HTML",
  "fontName": "Zgjedh llojin e shkronjave",
  "fontNameInherit": "(font i trashëguar)",
  "fontSize": "Zgjedh madhësinë e fontit",
  "fontSizeInherit": "(madhësi e trashëguar)",
  "formatBlock": "Formati",
  "formatting": "Formati",
  "foreColor": "Ngjyra",
  "backColor": "Ngjyra e prapavisë",
  "style": "Stilet",
  "emptyFolder": "Folder i zbrazët",
  "uploadFile": "Ngarko",
  "overflowAnchor": "Më shumë vegla",
  "orderBy": "Organizoni nga:",
  "orderBySize": "Madhësia",
  "orderByName": "Emri",
  "invalidFileType": "Fajli i zgjedhur \"{0}\" nuk është i vlefshëm. Llojet e fajleve të mbështetur janë {1}.",
  "deleteFile": 'Jeni të sigurtë që doni të fshini "{0}"?',
  "overwriteFile": 'Fajli me emrin "{0}" tashmë ekziston në dosjen aktuale. Dëshironi ta mbishkruani?',
  "directoryNotFound": "Dosje me këtë emër nuk është gjetur.",
  "imageWebAddress": "Web adresa",
  "imageAltText": "Tekst tjetër",
  "imageWidth": "Gjërësia (px)",
  "imageHeight": "Lartësia (px)",
  "fileWebAddress": "Web adresa",
  "fileTitle": "Titulli",
  "linkWebAddress": "Web adresa",
  "linkText": "Teksti",
  "linkToolTip": "Ndihmesë",
  "linkOpenInNewWindow": "Hape linkun në dritare të re",
  "dialogUpdate": "Përditëso",
  "dialogInsert": "Vendos",
  "dialogButtonSeparator": "ose",
  "dialogCancel": "Anulo",
  "cleanFormatting": "Pastro formatin",
  "createTable": "Krijo tabelë",
  "addColumnLeft": "Shto kolonë në të majtë",
  "addColumnRight": "Shto kolonë në të djathtë",
  "addRowAbove": "Shto rresht lartë",
  "addRowBelow": "Shto rresht poshtë",
  "deleteRow": "Fshij reshtin",
  "deleteColumn": "Fshij kolonën",
  "dialogOk": "Ok",
  "tableWizard": "Tabela Wizard",
  "tableTab": "Tabela",
  "cellTab": "Qelizë",
  "accessibilityTab": "Qasja",
  "caption": "Titulli",
  "summary": "Përmledhja",
  "width": "Gjërësia",
  "height": "Lartësia",
  "units": "Njësitë",
  "cellSpacing": "Ndarja e qelizës",
  "cellPadding": "Mbushja e qelizave",
  "cellMargin": "Margjina e qelizës",
  "alignment": "Radhitja",
  "background": "Prapavia",
  "cssClass": "CSS Klasa",
  "id": "ID",
  "border": "Kufiri",
  "borderStyle": "Stili i Kufirit",
  "collapseBorders": "Mbylli kufijtë",
  "wrapText": "Përfundo tekstin",
  "associateCellsWithHeaders": "Ndërlidhni qelizat me titujt",
  "alignLeft": "Radhit majtas",
  "alignCenter": "Radhit në mes",
  "alignRight": "Radhit djathtas",
  "alignLeftTop": "Radhit majtas lartë",
  "alignCenterTop": "Radhit në mes lartë",
  "alignRightTop": "Radhit djathtas lartë",
  "alignLeftMiddle": "Radhit majtas në mes",
  "alignCenterMiddle": "Radhit në mes në mes",
  "alignRightMiddle": "Radhit djathtas në mes",
  "alignLeftBottom": "Radhit majtas poshtë",
  "alignCenterBottom": "Radhit në mes poshtë",
  "alignRightBottom": "Radhit djathtas poshtë",
  "alignRemove": "Fshij Radhitjen",
  "columns": "Kolonat",
  "rows": "Rreshtat",
  "selectAllCells": "Zgjedh të gjitha qelizat"
});
}

/* FileBrowser messages */

if (kendo.ui.FileBrowser) {
kendo.ui.FileBrowser.prototype.options.messages =
$.extend(true, kendo.ui.FileBrowser.prototype.options.messages,{
  "uploadFile": "Ngarko",
  "orderBy": "Organizoni nga",
  "orderByName": "Emri",
  "orderBySize": "Madhësia",
  "directoryNotFound": "Një dosje me këtë emër nuk u gjet.",
  "emptyFolder": "Folder i zbrazët",
  "deleteFile": 'Jeni të sigurt se doni të fshini "{0}"?',
  "invalidFileType": "Fajli i selektuar \"{0}\" nuk është i vlefshëm. Llojet e fajleve të mbështetur janë {1}.",
  "overwriteFile": "Fajli me emrin \"{0}\" tashmë ekziston në dosjen aktuale. Dëshironi t'a mbishkruani?",
  "dropFilesHere": "lëshoni fajlet këtu për t'i ngarkuar",
  "search": "Kërko"
});
}

/* FilterCell messages */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.messages =
$.extend(true, kendo.ui.FilterCell.prototype.options.messages,{
  "isTrue": "është e vërtetë",
  "isFalse": "është e pavërtetë",
  "filter": "Filtro",
  "clear": "Pastro",
  "operator": "Operator"
});
}

/* FilterCell operators */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.operators =
$.extend(true, kendo.ui.FilterCell.prototype.options.operators,{
  "string": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "startswith": "Fillon me",
    "contains": "Përmban",
    "doesnotcontain": "Nuk përmban",
    "endswith": "Përfundon me",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero",
    "isempty": "Është e zbrazët",
    "isnotempty": "Nuk është e zbrazët"
  },
  "number": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "gte": "Është më e madhe ose e barabartë me",
    "gt": "Është më e madhe se",
    "lte": "Është më e vogël ose e barabartë me",
    "lt": "Është me e vogël se",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  },
  "date": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "gte": "Është pas ose e barabartë me",
    "gt": "Është pas",
    "lte": "Është para ose e barabartë me",
    "lt": "Është para",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  },
  "enums": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  }
});
}

/* FilterMenu messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.messages =
$.extend(true, kendo.ui.FilterMenu.prototype.options.messages,{
  "info": "Trego artikujt me vlerë që:",
  "title": "Trego artikujt me vlerë që",
  "isTrue": "është e vërtetë",
  "isFalse": "është e pavërtetë",
  "filter": "Filtro",
  "clear": "Pastro",
  "and": "Dhe",
  "or": "Ose",
  "selectValue": "-Zgjidhni vlerën-",
  "operator": "Operatori",
  "value": "Vlera",
  "cancel": "Anulo"
});
}

/* FilterMenu operator messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.operators =
$.extend(true, kendo.ui.FilterMenu.prototype.options.operators,{
  "string": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "startswith": "Fillon me",
    "contains": "Përmban",
    "doesnotcontain": "Nuk përmban",
    "endswith": "Përfundon me",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero",
    "isempty": "Është e zbrazët",
    "isnotempty": "Nuk është e zbrazët"
  },
  "number": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "gte": "Është më e madhe ose e barabartë me",
    "gt": "Është më e madhe se",
    "lte": "Është më e vogël ose e barabartë me",
    "lt": "Është më e vogël se",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  },
  "date": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "gte": "Is after or equal to",
    "gt": "Is after",
    "lte": "Is before or equal to",
    "lt": "Is before",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  },
  "enums": {
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me",
    "isnull": "Është zero",
    "isnotnull": "Nuk është zero"
  }
});
}

/* FilterMultiCheck messages */

if (kendo.ui.FilterMultiCheck) {
kendo.ui.FilterMultiCheck.prototype.options.messages =
$.extend(true, kendo.ui.FilterMultiCheck.prototype.options.messages,{
  "checkAll": "Selekto të gjitha",
  "clear": "Pastro",
  "filter": "Filtro",
  "search": "Kërko"
});
}

/* Gantt messages */

if (kendo.ui.Gantt) {
kendo.ui.Gantt.prototype.options.messages =
$.extend(true, kendo.ui.Gantt.prototype.options.messages,{
  "actions": {
    "addChild": "Shto fëmijë",
    "append": "Shto detyrë",
    "insertAfter": "Shto poshtë",
    "insertBefore": "Shto lartë",
    "pdf": "Eksporto në PDF"
  },
  "cancel": "Anulo",
  "deleteDependencyWindowTitle": "Fshij varësinë",
  "deleteTaskWindowTitle": "Fshij detyrën",
  "destroy": "Fshij",
  "editor": {
    "assingButton": "Cakto",
    "editorTitle": "Detyrë",
    "end": "Përfundo",
    "percentComplete": "Kompleto",
    "resources": "Burimet",
    "resourcesEditorTitle": "Burimet",
    "resourcesHeader": "Burimet",
    "start": "Filo",
    "title": "Titulli",
    "unitsHeader": "Njësitë"
  },
  "save": "Ruaj",
  "views": {
    "day": "Dita",
    "end": "Përfundo",
    "month": "Muaji",
    "start": "Fillo",
    "week": "Java",
    "year": "Viti"
  }
});
}

/* Grid messages */

if (kendo.ui.Grid) {
kendo.ui.Grid.prototype.options.messages =
$.extend(true, kendo.ui.Grid.prototype.options.messages,{
  "commands": {
    "cancel": "Anulo ndryshimet",
    "canceledit": "Anulo",
    "create": "Shto të dhënë të re",
    "add": "Shto të dhënë të re",
    "destroy": "Fshij",
    "edit": "Redakto",
    "excel": "Eksporto në Excel",
    "pdf": "Eksporto në PDF",
    "save": "Ruaj ndryshimet",
    "select": "Zgjedh",
    "update": "Përditëso"
  },
  "editable": {
    "cancelDelete": "Anulo",
    "confirmation": "Je i sigurt që dëshiron ta fshish këtë të dhënë?",
    "confirmDelete": "Fshij"
  },
  "noRecords": "Nuk ka të dhëna në dispozicion.",
  "expandCollapseColumnHeader": ""
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
    "noRows": "Nuk ka të dhëna për të shfaqur",
    "loading": "Duke ngarkuar...",
    "requestFailed": "Kërkesa dështoi.",
    "retry": "Provo sërish",
    "commands": {
        "edit": "Redakto",
        "update": "Përditëso",
        "canceledit": "Anulo",
        "create": "Shto të dhënë të re",
        "createchild": "Shto të dhënë fëmijë",
        "destroy": "Fshij",
        "excel": "Eksporto në Excel",
        "pdf": "Eksporto në PDF"
    }
});
}

/* Groupable messages */

if (kendo.ui.Groupable) {
kendo.ui.Groupable.prototype.options.messages =
$.extend(true, kendo.ui.Groupable.prototype.options.messages,{
  "empty": "Tërheq titullin e kolonës dhe lësho atë këtu për të grupuar nga ajo kolonë"
});
}

/* ImageEditor messages */

if (kendo.ui.ImageEditor) {
kendo.ui.ImageEditor.prototype.options.messages =
$.extend(true, kendo.ui.ImageEditor.prototype.options.messages,{
  "sidebarTools": "Mjetet",
  "toolbar": {
    "open": "Hap imazhin",
    "save": "Ruaj imazhin",
    "undo": "Kthe",
    "redo": "Ribëj",
    "crop": "Prit",
    "resize": "Ndrysho madhësinë",
    "zoomIn": "Zmadhim",
    "zoomOut": "Zvogëlim",
    "zoomDropdown": "Opsionet e zmadhimit",
    "zoomFit": "Përshtat",
    "zoomFill": "Mbush"
  },
  "panes": {
    "crop": {
      "title": "Prerja",
      "aspectRatio": "Raporti i pamjes",
      "aspectRatioItems": {
        "originalRatio": "Origjinal",
        "1:1": "1:1",
        "3:2": "3:2",
        "4:3": "4:3",
        "5:4": "5:4",
        "7:5": "7:5",
        "16:9": "16:9",
        "custom": "I personalizuar"
      },
      "orientation": "Orientimi",
      "portrait": "Portret",
      "landscape": "Peizazh"
    },
    "resize": {
      "title": "Ndryshimi i madhësisë",
      "scaleUnit": "Njësia e shkallëzimit",
      "pixels": "Piksel",
      "percents": "Përqindje",
      "widthShort": "Gj",
      "heightShort": "L"
    },
    "rotate": {
      "title": "Rrotullimi",
      "rotation": "Këndi i rrotullimit",
      "rotateRight": "Rrotullo djathtas",
      "rotateLeft": "Rrotullo majtas",
      "flipHorizontal": "Përmbys horizontalisht",
      "flipVertical": "Përmbys vertikalisht",
      "rotateOptions": "Opsionet e rrotullimit",
      "flipOptions": "Opsionet e përmbysjes"
    },
    "adjustments": {
      "title": "Rregullimet",
      "brightness": "Ndriçimi",
      "contrast": "Kontrasti",
      "saturation": "Ngopja",
      "hue": "Nuanca",
      "exposure": "Ekspozimi",
      "blur": "Turbullimi",
      "opacity": "Opaciteti"
    },
    "filters": {
      "title": "Filtrat",
      "none": "Asnjë",
      "blackAndWhite": "Bardh e zi",
      "greyscale": "Shkallë gri",
      "sepia": "Sepia",
      "warm": "I ngrohtë",
      "cold": "I ftohtë",
      "chrome": "Krom",
      "invert": "Invertim",
      "monochrome": "Njëngjyrësh",
      "colorTemperature": "Temperatura e ngjyrës dhe atmosfera",
      "colorReversal": "Invertimi i ngjyrave"
    },
    "redaction": {
      "titleBlur": "Turbullimi",
      "titlePixelate": "Pikselizimi",
      "blur": "Turbullimi",
      "pixelate": "Pikselizimi",
      "shape": "Forma e mjetit të përzgjedhjes",
      "rectangular": "Drejtkëndëshe",
      "elliptical": "Eliptike",
      "intensity": "Intensiteti",
      "blurIntensity": "Intensiteti i turbullimit",
      "pixelateIntensity": "Intensiteti i pikselizimit",
      "rotation": "Këndi i rrotullimit",
      "mode": "Mjeti i fshehjes"
    },
    "text": {
      "title": "Teksti",
      "fontFamily": "Fonti",
      "fontSize": "Madhësia e fontit",
      "alignment": "Radhitja",
      "format": "Formatimi",
      "fillColor": "Ngjyra e mbushjes",
      "textOpacity": "Opaciteti i tekstit",
      "alignHorizontal": "Radhitja horizontale",
      "alignVertical": "Radhitja vertikale",
      "rotation": "Këndi i rrotullimit",
      "rotateOptions": "Opsionet e rrotullimit",
      "flipOptions": "Opsionet e përmbysjes",
      "alignLeft": "Radhit majtas",
      "alignCenter": "Radhit në qendër",
      "alignRight": "Radhit djathtas",
      "alignTop": "Radhit lartë",
      "alignMiddle": "Radhit në mes",
      "alignBottom": "Radhit poshtë",
      "bold": "I trashë",
      "italic": "I pjerrët",
      "underline": "I nënvizuar",
      "strikethrough": "I mesvijëzuar",
      "uppercase": "Shkronja të mëdha",
      "lowercase": "Shkronja të vogla",
      "rotateRight": "Rrotullo djathtas",
      "rotateLeft": "Rrotullo majtas",
      "flipHorizontal": "Përmbys horizontalisht",
      "flipVertical": "Përmbys vertikalisht",
      "placeholder": "Shtoni tekstin tuaj"
    },
    "shapes": {
      "title": "Format dhe vijat",
      "mode": "Formë ose vijë",
      "shape": "Formë",
      "line": "Vijë",
      "type": "Lloji",
      "square": "Katror",
      "rectangle": "Drejtkëndësh",
      "circle": "Rreth",
      "oval": "Oval",
      "triangle": "Trekëndësh",
      "star": "Yll",
      "heart": "Zemër",
      "diamond": "Romb",
      "hexagon": "Gjashtëkëndësh",
      "pentagon": "Pesëkëndësh",
      "arrow": "Shigjetë",
      "strokeColor": "Ngjyra e konturit",
      "strokeWidth": "Trashësia e konturit",
      "fillColor": "Ngjyra e mbushjes",
      "textColor": "Ngjyra e tekstit",
      "strokeType": "Lloji i konturit",
      "solid": "E plotë",
      "dashed": "Me viza",
      "dotted": "Me pika",
      "startPoint": "Pika fillestare",
      "endPoint": "Pika përfundimtare",
      "none": "Asnjë",
      "opacity": "Opaciteti",
      "fontFamily": "Fonti",
      "fontSize": "Madhësia e fontit",
      "alignment": "Radhitja",
      "format": "Formatimi",
      "alignHorizontal": "Radhitja horizontale",
      "alignVertical": "Radhitja vertikale",
      "rotation": "Këndi i rrotullimit",
      "rotateOptions": "Opsionet e rrotullimit",
      "flipOptions": "Opsionet e përmbysjes",
      "alignLeft": "Radhit majtas",
      "alignCenter": "Radhit në qendër",
      "alignRight": "Radhit djathtas",
      "alignTop": "Radhit lartë",
      "alignMiddle": "Radhit në mes",
      "alignBottom": "Radhit poshtë",
      "bold": "I trashë",
      "italic": "I pjerrët",
      "underline": "I nënvizuar",
      "strikethrough": "I mesvijëzuar",
      "uppercase": "Shkronja të mëdha",
      "lowercase": "Shkronja të vogla",
      "rotateRight": "Rrotullo djathtas",
      "rotateLeft": "Rrotullo majtas",
      "flipHorizontal": "Përmbys horizontalisht",
      "flipVertical": "Përmbys vertikalisht"
    },
    "frames": {
      "title": "Korniza",
      "frameStyle": "Stili i kornizës",
      "none": "Asnjë",
      "single": "E vetme",
      "multiple": "E shumëfishtë",
      "imageRoundness": "Rrumbullakimi i imazhit",
      "frameThickness": "Trashësia e kornizës",
      "frameRoundness": "Rrumbullakimi i kornizës",
      "strokeType": "Lloji i konturit",
      "strokeColor": "Ngjyra e konturit",
      "offset": "Largësia",
      "framesAmount": "Numri i kornizave",
      "solid": "E plotë",
      "dashed": "Me viza"
    },
    "shadow": {
      "title": "Hija",
      "position": "Pozicioni",
      "positionX": "Pozicioni X",
      "positionY": "Pozicioni Y",
      "blur": "Turbullimi",
      "spread": "Përhapja",
      "color": "Ngjyra",
      "opacity": "Opaciteti"
    }
  },
  "common": {
    "width": "Gjerësia",
    "height": "Lartësia",
    "cancel": "Anulo",
    "close": "Mbyll",
    "confirm": "Konfirmo",
    "apply": "Apliko",
    "reset": "Rivendos",
    "insert": "Vendos",
    "remove": "Hiq",
    "lockAspectRatio": "Kyç raportin e pamjes"
  },
  "unsupportedFormat": {
    "title": "Format skedari i pamb?shtetur",
    "text": "Formati i skedarit q? zgjodh?t nuk mb?shtetet. Provoni p?rs?ri me nj? skedar {0}.",
    "browseFiles": "Shfleto skedar?t"
  },
  "failedUpload": {
    "title": "Imazhi nuk mund t? ngarkohej",
    "text": "Provoni p?rs?ri me nj? imazh tjet?r."
  },
  "unsavedChanges": {
    "title": "Ndryshime të paruajtura",
    "text": "Keni ndryshime të paruajtura. Klikoni Konfirmo për t'i ruajtur.",
    "discard": "Hidh poshtë",
    "confirm": "Konfirmo"
  },
  "deleteAnnotation": {
    "title": "Fshirja e shënimit",
    "text": "Jeni gati të fshini këtë shënim.",
    "cancel": "Anulo",
    "confirm": "Fshi"
  },
  "deleteImage": {
    "title": "Fshirja e imazhit",
    "text": "Jeni gati të fshini këtë imazh.",
    "cancel": "Anulo",
    "confirm": "Fshi"
  },
  "floatingToolbar": {
    "label": "Veprimet e përzgjedhjes",
    "duplicate": "Dyfisho",
    "edit": "Redakto",
    "flipHorizontal": "Përmbys horizontalisht",
    "flipVertical": "Përmbys vertikalisht",
    "delete": "Fshi",
    "download": "Shkarko",
    "deleteImage": "Fshi imazhin"
  },
  "export": {
    "title": "Eksportimi i imazhit",
    "fileName": "Emri i skedarit",
    "fileFormat": "Formati i skedarit",
    "fileSize": "Madhësia e skedarit:",
    "exportButton": "Eksporto"
  },
  "placeholder": {
    "title": "Gati për të krijuar?",
    "text": "Ngarkoni një skedar JPEG, PNG ose WebP për të shfrytëzuar të gjitha aftësitë e ImageEditor.",
    "buttonText": "Ngarko imazhin"
  }
});
}

/* NumericTextBox messages */

if (kendo.ui.NumericTextBox) {
kendo.ui.NumericTextBox.prototype.options =
$.extend(true, kendo.ui.NumericTextBox.prototype.options,{
  "upArrowText": "Rrit vlerën",
  "downArrowText": "Zvogëlo vlerën"
});
}

/* MediaPlayer messages */

if (kendo.ui.MediaPlayer) {
kendo.ui.MediaPlayer.prototype.options.messages =
$.extend(true, kendo.ui.MediaPlayer.prototype.options.messages,{
  "pause": "Pauzo",
  "play": "Luaj",
  "mute": "Pa zë",
  "unmute": "Aktivizo zërin",
  "quality": "Kualiteti",
  "fullscreen": "Ekran i plotë"
});
}

/* Pager messages */

if (kendo.ui.Pager) {
kendo.ui.Pager.prototype.options.messages =
$.extend(true, kendo.ui.Pager.prototype.options.messages,{
  "allPages": "Të gjitha",
  "display": "{0} - {1} prej {2} artikujve",
  "empty": "Nuk ka artikuj për të shfaqur",
  "page": "Faqe",
  "of": "of {0}",
  "itemsPerPage": "artikuj për faqe",
  "first": "Shkoni në faqen e parë",
  "previous": "Shkoni në faqen e mëparshme",
  "next": "Shkoni në faqen e ardhshme",
  "last": "Shkoni në faqen e fundit",
  "refresh": "Rifresko",
  "morePages": "Më shumë faqe"
});
}

/* TreeListPager messages */

if (kendo.ui.TreeListPager) {
kendo.ui.TreeListPager.prototype.options.messages =
$.extend(true, kendo.ui.TreeListPager.prototype.options.messages,{
  "allPages": "Të gjitha",
  "display": "{0} - {1} prej {2} artikujve",
  "empty": "Nuk ka artikuj për të shfaqur",
  "page": "Faqe",
  "of": "of {0}",
  "itemsPerPage": "artikuj për faqe",
  "first": "Shkoni në faqen e parë",
  "previous": "Shkoni në faqen e mëparshme",
  "next": "Shkoni në faqen e ardhshme",
  "last": "Shkoni në faqen e fundit",
  "refresh": "Rifresko",
  "morePages": "Më shumë faqe"
});
}

/* PivotGrid messages */

if (kendo.ui.PivotGrid) {
kendo.ui.PivotGrid.prototype.options.messages =
$.extend(true, kendo.ui.PivotGrid.prototype.options.messages,{
  "measureFields": "Lësho fushat me të dhëna këtu",
  "columnFields": "Lësho fushat e kolonave këtu",
  "rowFields": "Lësho fushat e reshtave këtu"
});
}

/* PivotFieldMenu messages */

if (kendo.ui.PivotFieldMenu) {
kendo.ui.PivotFieldMenu.prototype.options.messages =
$.extend(true, kendo.ui.PivotFieldMenu.prototype.options.messages,{
  "info": "Trego artikujt me vlerat të cilat:",
  "filterFields": "Filtri i fushave",
  "filter": "Filtro",
  "include": "Përfshij Fushat...",
  "title": "Fushat për t'i përfshirë",
  "clear": "Pastro",
  "ok": "Ok",
  "cancel": "Anulo",
  "operators": {
    "contains": "Përmbanë",
    "doesnotcontain": "Nuk përmbanë",
    "startswith": "Fillon me",
    "endswith": "Përfundon me",
    "eq": "Është e barabartë me",
    "neq": "Nuk është e barabartë me"
  }
});
}

/* RecurrenceEditor messages */

if (kendo.ui.RecurrenceEditor) {
kendo.ui.RecurrenceEditor.prototype.options.messages =
$.extend(true, kendo.ui.RecurrenceEditor.prototype.options.messages,{
  "recurrenceEditorTitle": "Redaktori i përsëritjes",
  "removeRecurrence": "Hiq përsëritjen",
  "cancel": "Anulo",
  "update": "Ruaj",
  "frequencies": {
    "never": "Asnjëherë",
    "hourly": "Çdo orë",
    "daily": "Çdo ditë",
    "weekly": "Çdo javë",
    "monthly": "Çdo muaj",
    "yearly": "Çdo vit"
  },
  "hourly": {
    "repeatEvery": "Përsëriteni çdo",
    "interval": " orë"
  },
  "daily": {
    "repeatEvery": "Përsëriteni çdo",
    "interval": " ditë"
  },
  "weekly": {
    "interval": " javë",
    "repeatEvery": "Përsëriteni çdo",
    "repeatOn": "Përsëriteni në"
  },
  "monthly": {
    "repeatEvery": "Përsëriteni çdo",
    "repeatOn": "Përsëriteni në",
    "interval": " muaj",
    "day": "Ditë "
  },
  "yearly": {
    "repeatEvery": "Përsëriteni çdo",
    "repeatOn": "Përsëriteni në",
    "interval": " vit",
    "of": " të "
  },
  "end": {
    "label": "Përfundoj",
    "mobileLabel": "Pëfundon",
    "never": "Asnjëherë",
    "after": "Pas ",
    "occurrence": " dukuri(të)",
    "on": "Në "
  },
  "offsetPositions": {
    "first": "e para",
    "second": "e dyta",
    "third": "e treta",
    "fourth": "e katërta",
    "last": "e fundit"
  },
  "weekdays": {
    "day": "ditë",
    "weekday": "ditë jave",
    "weekend": "ditë e fundjavës"
  },
  "makeRecurring": "Bëje të përsëritur",
  "editRecurring": "Redakto përsëritjen",
  "summary": {
    "on": "në",
    "onThe": "në",
    "onDay": "ditën",
    "until": "deri"
  }
});
}

/* Scheduler messages */

if (kendo.ui.Scheduler) {
kendo.ui.Scheduler.prototype.options.messages =
$.extend(true, kendo.ui.Scheduler.prototype.options.messages,{
  "allDay": "tërë ditën",
  "date": "Data",
  "event": "Ngjarje",
  "time": "Koha",
  "showFullDay": "Trego ditën e plotë",
  "showWorkDay": "Trego orët e biznesit",
  "today": "Sot",
  "create": "Ngjarje e re",
  "save": "Ruaj",
  "cancel": "Anulo",
  "destroy": "Fshij",
  "quickCreate": {
    "save": "Ruaj",
    "moreOptions": "Më shumë opsione",
    "cancel": "Anulo"
  },
  "eventOverview": {
    "edit": "Redakto",
    "destroy": "Fshij",
    "editRecurring": "Redakto këtë ngjarje ose serinë",
    "destroyRecurring": "Fshi këtë ngjarje ose serinë"
  },
  "resetSeries": "Rivendos serinë",
  "deleteWindowTitle": "Fshij ngjarjen",
  "ariaSlotLabel": "Zgjedhur prej {0:t} deri {1:t}",
  "ariaEventLabel": "{0} në {1:D} me {2:t}",
  "editable": {
    "confirmation": "Je i sigurt që dëshiron ta fshish këtë ngjarje?"
  },
  "views": {
    "day": "Ditë",
    "week": "Javë",
    "workWeek": "Javë punuese",
    "agenda": "Rendi ditës",
    "month": "Muaj"
  },
  "recurrenceMessages": {
    "deleteWindowTitle": "Fshije artikullin e përsëritur",
    "deleteWindowOccurrence": "Fshije këtë ngjarje",
    "deleteWindowSeries": "Fshini serinë",
    "editWindowTitle": "Redakto artikullin e përsëritur",
    "editWindowOccurrence": "Redakto këtë ngjarje",
    "editWindowSeries": "Redakto serinë",
    "deleteRecurring": "Doni të fshini vetëm këtë dukuri apo të gjithë serinë?",
    "deleteRecurringConfirmation": "Jeni i sigurt që dëshironi të fshini këtë përsëritje të ngjarjes?",
    "deleteSeriesConfirmation": "Jeni i sigurt që dëshironi të fshini të gjithë serinë?",
    "resetSeriesConfirmation": "Jeni i sigurt që dëshironi të rivendosni të gjithë serinë?",
    "editRecurring": "Doni të redaktoni vetëm këtë dukuri apo të gjithë serinë?"
  },
  "editor": {
    "title": "Titulli",
    "start": "Fillimi",
    "end": "Përfundimi",
    "allDayEvent": "Ngjarja gjithë ditës",
    "description": "Përshkrimi",
    "descriptionPlaceholder": "Shto përshkrim",
    "from": "nga",
    "to": "deri",
    "cancelTimezoneReset": "Jo",
    "resetTimezone": "Po",
    "resetTimezoneConfirmation": "Jeni i sigurt që dëshironi të rivendosni zonën kohore?",
    "resetTimezoneWindowTitle": "Rivendos zonën kohore",
    "repeat": "Përsërit",
    "timezone": " ",
    "startTimezone": "Fillo zonën kohore",
    "endTimezone": "Përfundo zonën kohore",
    "separateTimezones": "Përdorni zona të ndara kohore të fillimit dhe përfundimit",
    "timezoneEditorTitle": "Zonat kohore",
    "timezoneEditorButton": "Zona kohore",
    "timezoneTitle": "Zonat kohore",
    "noTimezone": "Nuk ka zonë kohore",
    "editorTitle": "Ngjarje",
    "newEvent": "Ngjarje e re",
    "editEvent": "Redakto ngjarjen"
  }
});
}

/* Spreadsheet messages */

if (kendo.spreadsheet && kendo.spreadsheet.messages.borderPalette) {
kendo.spreadsheet.messages.borderPalette =
$.extend(true, kendo.spreadsheet.messages.borderPalette,{
  "allBorders": "Të gjitha kufijtë",
  "insideBorders": "Kufijtë e brendshëm",
  "insideHorizontalBorders": "Kufijtë e brendshëm horizontal",
  "insideVerticalBorders": "Kufijtë e brendshëm vertikal",
  "outsideBorders": "Kufijtë e jashtme",
  "leftBorder": "Kufiri i majtë",
  "topBorder": "Kufiri lartë",
  "rightBorder": "Kufiri i djathtë",
  "bottomBorder": "Kufiri poshtë",
  "noBorders": "Pa kufi",
  "reset": "Rivendosni ngjyrën",
  "customColor": "Ngjyra e personalizuar...",
  "apply": "Apliko",
  "cancel": "Anulo"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.dialogs) {
kendo.spreadsheet.messages.dialogs =
$.extend(true, kendo.spreadsheet.messages.dialogs,{
  "apply": "Apliko",
  "save": "Ruaj",
  "cancel": "Anulo",
  "remove": "Fshije",
  "retry": "Provo sërish",
  "revert": "Ktheni",
  "okText": "OK",
  "formatCellsDialog": {
    "title": "Formato",
    "categories": {
      "number": "Numri",
      "currency": "Valuta",
      "date": "Data"
      }
  },
  "fontFamilyDialog": {
    "title": "Fonti"
  },
  "fontSizeDialog": {
    "title": "Madhësia e fontit"
  },
  "bordersDialog": {
    "title": "Kufijtë"
  },
  "alignmentDialog": {
    "title": "Radhitja",
    "buttons": {
     "justifyLeft": "Radhit majtas",
     "justifyCenter": "Qendër",
     "justifyRight": "Radhit djathtas",
     "justifyFull": "Justifiko",
     "alignTop": "Radhit lartë",
     "alignMiddle": "Radhit në mes",
     "alignBottom": "Radhit poshtë"
    }
  },
  "mergeDialog": {
    "title": "Bashko qelizat",
    "buttons": {
      "mergeCells": "Bashko të gjitha",
      "mergeHorizontally": "Bashko horizontalisht",
      "mergeVertically": "Bashko vertikalisht",
      "unmerge": "Mos bashko"
    }
  },
  "freezeDialog": {
    "title": "Ngrirje e panelëve",
    "buttons": {
      "freezePanes": "Ngrirje e panelëve",
      "freezeRows": "Ngrirje e rreshtave",
      "freezeColumns": "Ngrirje e kolonave",
      "unfreeze": "Zbllokim i panelëve"
    }
  },
  "confirmationDialog": {
    "text": "Je i sigurt që dëshiron ta heqësh këtë fletë?",
    "title": "Heq fletën"
  },
  "validationDialog": {
    "title": "Vlefshmëria e të dhënave",
    "hintMessage": "Ju lutemi vendosni të vlefshme {0} vlerën {1}.",
    "hintTitle": "Vlefshmëria {0}",
    "criteria": {
      "any": "Çdo vlerë",
      "number": "Numri",
      "text": "Teksti",
      "date": "Data",
      "custom": "Formula e personalizuar",
      "list": "Lista"
    },
    "comparers": {
      "greaterThan": "më e madhe se",
      "lessThan": "më e vogël se",
      "between": "ndërmjet",
      "notBetween": "jo ndërmjet",
      "equalTo": "e barabartë me",
      "notEqualTo": "jo e barabartë me",
      "greaterThanOrEqualTo": "më e madhe ose e barabartë me",
      "lessThanOrEqualTo": "më e vogël ose e barabartë me"
    },
    "comparerMessages": {
      "greaterThan": "më e madhe se {0}",
      "lessThan": "më e vogël se {0}",
      "between": "ndërmjet {0} dhe {1}",
      "notBetween": "jo ndërmjet {0} dhe {1}",
      "equalTo": "e barabartë me {0}",
      "notEqualTo": "jo e barabartë me {0}",
      "greaterThanOrEqualTo": "më e madhe ose e barabartë me {0}",
      "lessThanOrEqualTo": "më e vogël ose e barabartë me {0}",
      "custom": "kjo plotëson formulën: {0}"
    },
    "labels": {
      "criteria": "Kriteri",
      "comparer": "Krahasimi",
      "min": "Min",
      "max": "Max",
      "value": "Vlera",
      "start": "Fillo",
      "end": "Përfundo",
      "onInvalidData": "Për të dhënat e pavlefshme",
      "rejectInput": "Refuzo hyrjen",
      "showWarning": "Trego paralajmërim",
      "showHint": "Trego ndihmë",
      "hintTitle": "Titulli ndihmës",
      "hintMessage": "Porosia ndihmëse",
      "ignoreBlank": "Refuzo bosh"
    },
    "placeholders": {
      "typeTitle": "Shëno titullin",
      "typeMessage": "Shëno porosinë"
    }
  },
  "exportAsDialog": {
    "title": "Eksporto...",
    "labels": {
      "fileName": "Emri i fajlit",
      "saveAsType": "Ruaj si tip",
      "exportArea": "Eksporto",
      "paperSize": "Madhësia e letrës",
      "margins": "Mbulesat",
      "orientation": "Orientimi",
      "print": "Printo",
      "guidelines": "udhëzime",
      "center": "Qendër",
      "horizontally": "Horizontalisht",
      "vertically": "Vertikalisht"
    }
  },
  "modifyMergedDialog": {
    "errorMessage": "Nuk mund të ndryshojë pjesë të një qelize të bashkuar."
  },
  "useKeyboardDialog": {
    "title": "Kopjimi dhe ngjitja",
    "errorMessage": "Këto veprime nuk mund të thirren përmes menusë. Ju lutemi përdorni shkurtesat e tastierës në vend:",
    "labels": {
      "forCopy": "për kopjim",
      "forCut": "për prerje",
      "forPaste": "për ngjitje"
    }
  },
  "unsupportedSelectionDialog": {
    "errorMessage": "Ky veprim nuk mund të kryhet në përzgjedhje të shumëfishtë."
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.filterMenu) {
kendo.spreadsheet.messages.filterMenu =
$.extend(true, kendo.spreadsheet.messages.filterMenu,{
  "sortAscending": "Rendit vargjet prej A te Z",
  "sortDescending": "Rendit vargjet prej Z te A",
  "filterByValue": "Filtro sipas vlerës",
  "filterByCondition": "Filtro sipas kushteve",
  "apply": "Apliko",
  "search": "Kërko",
  "addToCurrent": "Shtoni në përzgjedhjen aktuale",
  "clear": "Pastro",
  "blanks": "(Boshllëqe)",
  "operatorNone": "Asnjë",
  "and": "DHE",
  "or": "OSE",
  "operators": {
    "string": {
      "contains": "Teksti përmban",
      "doesnotcontain": "Teksti nuk përmban",
      "startswith": "Teksti fillon me",
      "endswith": "Teksti përfundon me"
    },
    "date": {
      "eq": "Data është",
      "neq": "Data nuk është",
      "lt": "Data është para",
      "gt": "Data është pas"
    },
    "number": {
      "eq": "Është e barabartë me",
      "neq": "Nuk është e barabartë me",
      "gte": "Është më e madhe ose e barabartë me",
      "gt": "Është më e madhe se",
      "lte": "Është më e vogël ose e barabartë me",
      "lt": "Është më e vogël se"
    }
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.colorPicker) {
kendo.spreadsheet.messages.colorPicker =
$.extend(true, kendo.spreadsheet.messages.colorPicker,{
  "reset": "Rivendosni ngjyrën",
  "customColor": "Ngjyra e personalizuar...",
  "apply": "Apliko",
  "cancel": "Anulo"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.toolbar) {
kendo.spreadsheet.messages.toolbar =
$.extend(true, kendo.spreadsheet.messages.toolbar,{
  "addColumnLeft": "Shto kolonë majtas",
  "addColumnRight": "Shto kolonë djathtas",
  "addRowAbove": "Shto rresht lartë",
  "addRowBelow": "Shto rresht poshtë",
  "alignment": "Radhitja",
  "alignmentButtons": {
    "justifyLeft": "Radhit majtas",
    "justifyCenter": "Qendër",
    "justifyRight": "Radhit djathtas",
    "justifyFull": "Justifiko",
    "alignTop": "Radhit lartë",
    "alignMiddle": "Radhit në mes",
    "alignBottom": "Radhit poshtë"
  },
  "backgroundColor": "Prapavia",
  "bold": "Bold",
  "borders": "Kufijtë",
  "colorPicker": {
    "reset": "Rivendosni ngjyrë",
    "customColor": "Ngjyra e personalizuar..."
  },
  "copy": "Kopjo",
  "cut": "Prej",
  "deleteColumn": "Fshij kolonën",
  "deleteRow": "Fshij rreshtin",
  "excelImport": "Import prej Excel...",
  "filter": "Filtro",
  "fontFamily": "Fonti",
  "fontSize": "Madhësia e fontit",
  "format": "Formati i personalizuar...",
  "formatTypes": {
    "automatic": "Automatik",
    "number": "Numri",
    "percent": "Perqindja",
    "financial": "Financiar",
    "currency": "Valuta",
    "date": "Data",
    "time": "Koha",
    "dateTime": "Data koha",
    "duration": "Kohëzgjatja",
    "moreFormats": "Më shumë formate..."
  },
  "formatDecreaseDecimal": "Zbrit decimalin",
  "formatIncreaseDecimal": "Ngrit decimalin",
  "freeze": "Ngrirje e panelëve",
  "freezeButtons": {
    "freezePanes": "Ngrirje e panelëve",
    "freezeRows": "Ngrirje e rreshtave",
    "freezeColumns": "Ngrirje e kolonave",
    "unfreeze": "Zbllokim i panelëve"
  },
  "italic": "Italic",
  "merge": "Bashko qelizat",
  "mergeButtons": {
    "mergeCells": "Bashko të gjitha",
    "mergeHorizontally": "Bashko horizontalisht",
    "mergeVertically": "Bashko vertikalisht",
    "unmerge": "Mos bashko"
  },
  "open": "Hape...",
  "paste": "Ngjite",
  "quickAccess": {
    "redo": "Ribëj",
    "undo": "Kthe"
  },
  "saveAs": "Ruaj si...",
  "sortAsc": "Sorto (rritëse)",
  "sortDesc": "Sorto (rrënëse)",
  "sortButtons": {
    "sortSheetAsc": "Sorto faqen prej A te Z",
    "sortSheetDesc": "Sorto faqen prej Z te A",
    "sortRangeAsc": "Sorto vargun prej A te Z",
    "sortRangeDesc": "Sorto vargun prej Z te A"
  },
  "textColor": "Ngjyra e tekstit",
  "textWrap": "Përfundo tekstin",
  "underline": "Nënvizë",
  "validation": "Vlefshmëria e të dhënave..."
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.view) {
kendo.spreadsheet.messages.view =
$.extend(true, kendo.spreadsheet.messages.view,{
  "errors": {
    "shiftingNonblankCells": "Nuk mund të futen qeliza për shkak të humbjes së të dhënave. Përzgjidhni një lokacion tjetër ose fshini të dhënat nga fundi i fletës.",
    "filterRangeContainingMerges": "Nuk mund të krijojë një filtër brenda një vargu që përmban shkrirje",
    "validationError": "Vlera që keni futur shkel rregullat e validimit të vendosura në qelizë."
  },
  "tabs": {
    "home": "Ballina",
    "insert": "Vendos",
    "data": "Të dhëna"
  }
});
}

/* Slider messages */

if (kendo.ui.Slider) {
kendo.ui.Slider.prototype.options =
$.extend(true, kendo.ui.Slider.prototype.options,{
  "increaseButtonTitle": "Ngrit",
  "decreaseButtonTitle": "Zbrit"
});
}

/* ListBox messaages */

if (kendo.ui.ListBox) {
kendo.ui.ListBox.prototype.options.messages =
$.extend(true, kendo.ui.ListBox.prototype.options.messages,{
  "tools": {
    "remove": "Fshij",
    "moveUp": "Zhvendos lartë",
    "moveDown": "Zhvendos poshtë",
    "transferTo": "Transfero Në",
    "transferFrom": "Transfero Prej",
    "transferAllTo": "Transfero Të Gjitha Në",
    "transferAllFrom": "Transfero Të Gjitha Prej"
  }
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
  "noRows": "Nuk ka të dhëna për tu shfaqur",
  "loading": "Duke ngarkuar...",
  "requestFailed": "Kërkesa dështoi.",
  "retry": "Provo sërish",
  "commands": {
      "edit": "redaktoni",
      "update": "Përditëso",
      "canceledit": "Anulo",
      "create": "Shto të dhënë të re",
      "createchild": "Shto të dhënë fëmijë",
      "destroy": "Fshij",
      "excel": "Eksporto në Excel",
      "pdf": "Exporto në PDF"
  }
});
}

/* TreeView messages */

if (kendo.ui.TreeView) {
kendo.ui.TreeView.prototype.options.messages =
$.extend(true, kendo.ui.TreeView.prototype.options.messages,{
  "loading": "Duke ngarkuar...",
  "requestFailed": "Kërkesa dështoi.",
  "retry": "Provo sërish"
});
}

/* Upload messages */

if (kendo.ui.Upload) {
kendo.ui.Upload.prototype.options.localization =
$.extend(true, kendo.ui.Upload.prototype.options.localization,{
  "select": "Zgjedh fajlet...",
  "cancel": "Anulo",
  "retry": "Provo sërish",
  "remove": "Fshij",
  "clearSelectedFiles": "Pastro",
  "uploadSelectedFiles": "Ngarko fajlet",
  "dropFilesHere": "lëshoni fajlet këtu për t'i ngarkuar",
  "statusUploading": "duke ngarkuar",
  "statusUploaded": "e ngarkuar",
  "statusWarning": "paralajmërim",
  "statusFailed": "dështoi",
  "headerStatusUploading": "Duke ngarkuar...",
  "headerStatusUploaded": "Përfundo",
  "invalidMaxFileSize": "Madhësia e fajlit është shumë e madhe.",
  "invalidMinFileSize": "Madhësia e fajlit është shumë e vogël.",
  "invalidFileExtension": "Lloji i fajlit nuk lejohet."
});
}

/* Validator messages */

if (kendo.ui.Validator) {
kendo.ui.Validator.prototype.options.messages =
$.extend(true, kendo.ui.Validator.prototype.options.messages,{
  "required": "{0} nevojitet",
  "pattern": "{0} nuk është e vlefshme",
  "min": "{0} duhet të jetë më e madhe ose e barabartë me {1}",
  "max": "{0} duhet të jetë më e vogël ose e barabartë me {1}",
  "step": "{0} nuk është e vlefshme",
  "email": "{0} emaili nuk është i vlefshëm",
  "url": "{0} URL-ja nuk është e vlefshme",
  "date": "{0} data nuk është e vlefshme",
  "dateCompare": "Data e përfundimit duhet të jetë më e madhe ose e barabartë me datën e fillimit"
});
}

/* kendo.ui.progress method */
if (kendo.ui.progress) {
kendo.ui.progress.messages =
$.extend(true, kendo.ui.progress.messages, {
    loading: "Duke ngarkuar..."
});
}

/* Dialog */

if (kendo.ui.Dialog) {
kendo.ui.Dialog.prototype.options.messages =
$.extend(true, kendo.ui.Dialog.prototype.options.localization, {
  "close": "Mbylle"
});
}

/* Calendar */
if (kendo.ui.Calendar) {
kendo.ui.Calendar.prototype.options.messages =
$.extend(true, kendo.ui.Calendar.prototype.options.messages, {
  "weekColumnHeader": ""
});
}

/* Alert */

if (kendo.ui.Alert) {
kendo.ui.Alert.prototype.options.messages =
$.extend(true, kendo.ui.Alert.prototype.options.localization, {
  "okText": "OK"
});
}

/* Confirm */

if (kendo.ui.Confirm) {
kendo.ui.Confirm.prototype.options.messages =
$.extend(true, kendo.ui.Confirm.prototype.options.localization, {
  "okText": "OK",
  "cancel": "Anulo"
});
}

/* Prompt */
if (kendo.ui.Prompt) {
kendo.ui.Prompt.prototype.options.messages =
$.extend(true, kendo.ui.Prompt.prototype.options.localization, {
  "okText": "OK",
  "cancel": "Anulo"
});
}

/* DateInput */
if (kendo.ui.DateInput) {
  kendo.ui.DateInput.prototype.options.messages =
    $.extend(true, kendo.ui.DateInput.prototype.options.messages, {
      "year": "viti",
      "month": "muaji",
      "day": "dita",
      "weekday": "dita e javës",
      "hour": "orët",
      "minute": "minutat",
      "second": "sekondat",
      "dayperiod": "AM/PM"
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

/* ColorGradient messages */

if (kendo.ui.ColorGradient) {

    kendo.ui.ColorGradient.prototype.options.messages =
        $.extend(true, kendo.ui.ColorGradient.prototype.options.messages, {
            "contrastRatio": "Raporti i kontrastit:",
            "fail": "Deshtim",
            "pass": "Kalim",
            "hex": "HEX",
            "toggleFormat": "Ndrysho formatin",
            "red": "E kuqe",
            "green": "E gjelber",
            "blue": "Blu",
            "alpha": "Alfa"
        });

}

/* DateRangePicker messages */

if (kendo.ui.DateRangePicker) {

    kendo.ui.DateRangePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateRangePicker.prototype.options.messages, {
            "startLabel": "Fillimi",
            "endLabel": "Fundi"
        });

}

/* FileManager messages */

if (kendo.ui.FileManager) {

    kendo.ui.FileManager.prototype.options.messages =
        $.extend(true, kendo.ui.FileManager.prototype.options.messages, {
            "toolbar": {
                "createFolder": "Dosje e re",
                "upload": "Ngarko",
                "sortDirection": "Drejtimi i renditjes",
                "sortDirectionAsc": "Rrites",
                "sortDirectionDesc": "Zbrites",
                "sortField": "Rendit sipas",
                "nameField": "Emri",
                "sizeField": "Madhesia",
                "typeField": "Lloji",
                "dateModifiedField": "Data e ndryshimit",
                "dateCreatedField": "Data e krijimit",
                "listView": "Pamja e listes",
                "gridView": "Pamja e rrjetes",
                "search": "Kerko",
                "details": "Detajet",
                "detailsChecked": "Po",
                "detailsUnchecked": "Jo",
                "Delete": "Fshi",
                "Rename": "Riemerto"
            },
            "views": {
                "nameField": "Emri",
                "sizeField": "Madhesia",
                "typeField": "Lloji",
                "dateModifiedField": "Data e ndryshimit",
                "dateCreatedField": "Data e krijimit",
                "items": "artikuj"
            },
            "dialogs": {
                "upload": {
                    "title": "Ngarko skedare",
                    "clear": "Pastro",
                    "done": "Perfunduar"
                },
                "moveConfirm": {
                    "title": " ",
                    "content": "<p class='k-text-center'>Deshironi te zhvendosni apo kopjoni skedaret e zgjedhur?</p>",
                    "okText": "Kopjo",
                    "cancel": "Zhvendos",
                    "close": "Mbyll"
                },
                "deleteConfirm": {
                    "title": "Konfirmo fshirjen",
                    "content": "<p class='k-text-center'>Jeni te sigurt qe deshironi te fshini skedaret e zgjedhur?<br/>Ky veprim nuk mund te zhbehet.</p>",
                    "okText": "Fshi",
                    "cancel": "Anulo",
                    "close": "Mbyll"
                },
                "renamePrompt": {
                    "title": "Riemerto",
                    "content": "<p class='k-text-center'>Vendosni emrin e ri te skedarit</p>",
                    "okText": "Riemerto",
                    "cancel": "Anulo",
                    "close": "Mbyll"
                }
            },
            "previewPane": {
                "noFileSelected": "Asnje skedar nuk eshte zgjedhur",
                "extension": "Lloji",
                "size": "Madhesia",
                "created": "Data e krijimit",
                "createdUtc": "Data e krijimit (UTC)",
                "modified": "Data e ndryshimit",
                "modifiedUtc": "Data e ndryshimit (UTC)",
                "items": "artikuj"
            }
        });

}

/* TaskBoard messages */

if (kendo.ui.TaskBoard) {

    kendo.ui.TaskBoard.prototype.options.messages =
        $.extend(true, kendo.ui.TaskBoard.prototype.options.messages, {
            "edit": "Ndrysho",
            "createNewCard": "Karte e re",
            "create": "Krijo",
            "search": "Kerko",
            "previewCard": "Parashiko karten",
            "addCard": "Shto karte",
            "editCard": "Ndrysho karten",
            "deleteCard": "Fshi karten",
            "addColumn": "Shto kolone",
            "editColumn": "Ndrysho kolonen",
            "deleteColumn": "Fshi kolonen",
            "close": "Mbyll",
            "cancel": "Anulo",
            "delete": "Fshi",
            "saveChanges": "Ruaj ndryshimet",
            "title": "Titulli:",
            "description": "Pershkrimi:",
            "newColumn": "Kolone e re",
            "deleteColumnConfirm": "Jeni te sigurt qe deshironi te fshini kete kolone?",
            "deleteCardConfirm": "Jeni te sigurt qe deshironi te fshini kete karte?"
        });

}

/* PivotConfiguratorV2 messages */

if (kendo.ui.PivotConfiguratorV2) {

    kendo.ui.PivotConfiguratorV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotConfiguratorV2.prototype.options.messages, {
            "title": "Cilesimet",
            "cancelButtonText": "Anulo",
            "applyButtonText": "Apliko",
            "measures": "Zgjidhni fushat per te filluar",
            "columns": "Zgjidhni fushat per te filluar",
            "rows": "Zgjidhni fushat per te filluar"
        });

}

/* PivotFieldMenuV2 messages */

if (kendo.ui.PivotFieldMenuV2) {

    kendo.ui.PivotFieldMenuV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotFieldMenuV2.prototype.options.messages, {
            "apply": "Apliko",
            "sortAscending": "Rrites",
            "sortDescending": "Zbrites",
            "filterFields": "Filtri i fushave",
            "filter": "Filtro",
            "include": "Perfshi fushat...",
            "clear": "Pastro",
            "reset": "Rivendos",
            "moveToColumns": "Zhvendos ne kolona",
            "moveToRows": "Zhvendos ne rreshta",
            "movePrevious": "Prapa",
            "moveNext": "Para",
            "filterOperatorsDropDownLabel": "Operatoret e filtrit",
            "filterValueTextBoxLabel": "Vlera e filtrit",
            "operators": {
                "contains": "Permban",
                "doesnotcontain": "Nuk permban",
                "startswith": "Fillon me",
                "endswith": "Mbaron me",
                "eq": "Eshte e barabarte",
                "neq": "Nuk eshte e barabarte"
            }
        });

}

/* MobileRecurrenceEditor messages */

if (kendo.ui.MobileRecurrenceEditor) {

    kendo.ui.MobileRecurrenceEditor.prototype.options.messages =
        $.extend(true, kendo.ui.MobileRecurrenceEditor.prototype.options.messages, {
            "cancel": "Anulo",
            "update": "Ruaj",
            "endTitle": "Fundi i perseritjes",
            "repeatTitle": "Modeli i perseritjes",
            "headerTitle": "Perserit ngjarjen",
            "end": {
                "never": "Asnjehere",
                "after": "Pas",
                "on": "Ne date"
            },
            "daily": {
                "interval": "dite"
            },
            "weekly": {
                "interval": "jave"
            },
            "monthly": {
                "interval": "muaj",
                "repeatBy": "Perserit sipas: ",
                "dayOfMonth": "Dita e muajit",
                "dayOfWeek": "Dita e javes"
            },
            "yearly": {
                "interval": "vit",
                "repeatBy": "Perserit sipas: ",
                "dayOfMonth": "Dita e muajit",
                "dayOfWeek": "Dita e javes",
                "of": " e "
            },
            "endRule": {
                "after": " here",
                "on": "Ne date "
            }
        });

}

/* TimePicker */

if (kendo.ui.TimePicker) {

    kendo.ui.TimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.TimePicker.prototype.options.messages, {
            "set": "Vendos",
            "cancel": "Anulo",
            "hour": "ore",
            "minute": "minute",
            "second": "sekonde",
            "millisecond": "milisekonde",
            "now": "Tani"
        });

}

/* DateTimePicker */

if (kendo.ui.DateTimePicker) {

    kendo.ui.DateTimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateTimePicker.prototype.options.messages, {
            "set": "Vendos",
            "cancel": "Anulo",
            "hour": "ore",
            "minute": "minute",
            "second": "sekonde",
            "millisecond": "milisekonde",
            "now": "Tani",
            "date": "Data",
            "time": "Ora",
            "today": "Sot",
            "weekColumnHeader": ""
        });

}

/* List messages */

if (kendo.ui.List) {

    kendo.ui.List.prototype.options.messages =
        $.extend(true, kendo.ui.List.prototype.options.messages, {
            "clear": "pastro",
            "noData": "Nuk ka te dhena."
        });

}

/* DropDownTree messages */

if (kendo.ui.DropDownTree) {

    kendo.ui.DropDownTree.prototype.options.messages =
        $.extend(true, kendo.ui.DropDownTree.prototype.options.messages, {
            "clear": "pastro",
            "noData": "Nuk ka te dhena.",
            "singleTag": "artikuj te zgjedhur"
        });

}

/* MultiSelect messages */

if (kendo.ui.MultiSelect) {

    kendo.ui.MultiSelect.prototype.options.messages =
        $.extend(true, kendo.ui.MultiSelect.prototype.options.messages, {
            "clear": "pastro",
            "noData": "Nuk ka te dhena.",
            "singleTag": "artikuj te zgjedhur"
        });

}

/* Chat messages */

if (kendo.ui.Chat) {

    kendo.ui.Chat.prototype.options.messages =
        $.extend(true, kendo.ui.Chat.prototype.options.messages, {
            "placeholder": "Shkruani nje mesazh...",
            "toggleButton": "Shiriti i veglave",
            "sendButton": "Dergo"
        });

}

/* Wizard messages */

if (kendo.ui.Wizard) {

    kendo.ui.Wizard.prototype.options.messages =
        $.extend(true, kendo.ui.Wizard.prototype.options.messages, {
            "reset": "Rivendos",
            "previous": "Para",
            "next": "Pas",
            "done": "Perfundo",
            "step": "Hapi",
            "of": "nga"
        });

}

/* PDFViewer messages */

if (kendo.ui.PDFViewer) {

    kendo.ui.PDFViewer.prototype.options.messages =
        $.extend(true, kendo.ui.PDFViewer.prototype.options.messages, {
            "defaultFileName": "Dokument",
            "toolbar": {
                "zoom": {
                    "zoomLevel": "Niveli i zmadhimit",
                    "zoomOut": "Zvogelim",
                    "zoomIn": "Zmadhim",
                    "actualWidth": "Gjeresia reale",
                    "autoWidth": "Gjeresia automatike",
                    "fitToWidth": "Perputh me gjeresine",
                    "fitToPage": "Perputh me faqen"
                },
                "open": "Hap",
                "exportAs": "Eksporto",
                "download": "Shkarko",
                "pager": {
                    "first": "Shko ne faqen e pare",
                    "previous": "Shko ne faqen e meparshme",
                    "next": "Shko ne faqen tjeter",
                    "last": "Shko ne faqen e fundit",
                    "of": "nga",
                    "page": "faqe",
                    "pages": "faqe"
                },
                "print": "Shtyp",
                "toggleSelection": "Zgjedhja",
                "togglePan": "Levizja",
                "search": "Kerko"
            },
            "errorMessages": {
                "notSupported": "Vetem skedaret PDF mbeshteten.",
                "parseError": "Skedari PDF nuk mund te perpunohej.",
                "notFound": "Skedari nuk u gjet.",
                "popupBlocked": "Dritarja kercyese u bllokua nga shfletuesi."
            }
        });

}

/* Captcha messages */

if (kendo.ui.Captcha) {

    kendo.ui.Captcha.prototype.options.messages =
        $.extend(true, kendo.ui.Captcha.prototype.options.messages, {
            "reset": "Rigjenero captcha",
            "audio": "Luan zanin e captcha",
            "imageAlt": "Shkruani tekstin nga imazhi i captcha",
            "success": "Verifikimi ishte i suksesshem"
        });

}

/* OrgChart messages */

if (kendo.ui.OrgChart) {

    kendo.ui.OrgChart.prototype.options.messages =
        $.extend(true, kendo.ui.OrgChart.prototype.options.messages, {
            "label": "Organogrami",
            "edit": "Ndrysho",
            "create": "Krijo",
            "destroy": "Fshi",
            "destroyContent": "Jeni te sigurt qe deshironi te fshini kete element dhe varesit e tij?",
            "destroyTitle": "Fshi elementin",
            "cancel": "Anulo",
            "save": "Ruaj",
            "menuLabel": "Menyja e ndryshimit",
            "uploadAvatar": "Ngarko imazh te ri",
            "parent": "Prind",
            "name": "Emri",
            "title": "Titulli",
            "none": "--Asnje--",
            "expand": "Zgjero",
            "collapse": "Mbyll"
        });

}

/* Map messages */

if (kendo.dataviz.ui.Map) {

    kendo.dataviz.ui.Map.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Map.prototype.options.messages, {
            "tileTitle": "Titulli i hartes"
        });

}

/* Sankey messages */

if (kendo.dataviz.ui.Sankey) {

    kendo.dataviz.ui.Sankey.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Sankey.prototype.options.messages, {
            "tooltipUnits": "{0} Njesi"
        });

}

/* Chart messages */

if (kendo.dataviz.ui.Chart) {

    kendo.dataviz.ui.Chart.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Chart.prototype.options.messages, {
            "noData": "Nuk ka te dhena te disponueshme"
        });

}

/* FloatingToolBar messages */

if (kendo.ui.FloatingToolBar) {
    kendo.ui.FloatingToolBar.prototype.options.messages =
    $.extend(true, kendo.ui.FloatingToolBar.prototype.options.messages,{
        "dragHandle": "Zvarrit për ta rivendosur",
        "movedUp": "Lëvizur lart",
        "movedDown": "Lëvizur poshtë",
        "movedLeft": "Lëvizur majtas",
        "movedRight": "Lëvizur djathtas"
    });
}

})(window.kendo.jQuery);