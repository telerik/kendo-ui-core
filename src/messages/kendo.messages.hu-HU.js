(function($, undefined) {

/* FlatColorPicker messages */

if (kendo.ui.FlatColorPicker) {
kendo.ui.FlatColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.FlatColorPicker.prototype.options.messages,{
  "apply": "Alkalmaz",
  "cancel": "Mégse",
  "noColor": "nincs szín",
  "clearColor": "Tiszta szín"
});
}

/* ColorPicker messages */

if (kendo.ui.ColorPicker) {
kendo.ui.ColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.ColorPicker.prototype.options.messages,{
  "apply": "Alkalmaz",
  "cancel": "Mégse",
  "noColor": "nincs szín",
  "clearColor": "Tiszta szín"
});
}

/* ColumnMenu messages */

if (kendo.ui.ColumnMenu) {
kendo.ui.ColumnMenu.prototype.options.messages =
$.extend(true, kendo.ui.ColumnMenu.prototype.options.messages,{
  "sortAscending": "Rendezés növekvő",
  "sortDescending": "Rendezés csökkenő",
  "filter": "Szűrés",
  "columns": "Oszlopok",
  "done": "Kész",
  "settings": "Oszlopbeállítások",
  "lock": "Rögzít",
  "unlock": "Felold"
});
}

/* Editor messages */

if (kendo.ui.Editor) {
kendo.ui.Editor.prototype.options.messages =
$.extend(true, kendo.ui.Editor.prototype.options.messages,{
  "bold": "Félkövér",
  "italic": "Dőlt",
  "underline": "Aláhúzott",
  "strikethrough": "Áthúzott",
  "superscript": "Felső index",
  "subscript": "Alsó index",
  "justifyCenter": "Középre igazítás",
  "justifyLeft": "Balra igazítás",
  "justifyRight": "Jobbra igazítás",
  "justifyFull": "Sorkizárás",
  "insertUnorderedList": "Számozatlan lista beszúrása",
  "insertOrderedList": "Számozott lista beszúrása",
  "indent": "Behúzás növelése",
  "outdent": "Behúzás csökkentése",
  "createLink": "Hivatkozás beszúrása",
  "unlink": "Hivatkozás eltávolítása",
  "insertImage": "Kép beszúrása",
  "insertFile": "Fájl beszúrása",
  "insertHtml": "HTML beszúrása",
  "viewHtml": "HTML megtekintése",
  "fontName": "Betűtípus választás",
  "fontNameInherit": "(örökölt betűtípus)",
  "fontSize": "Betűméret választás",
  "fontSizeInherit": "(örökölt méret)",
  "formatBlock": "Formátum",
  "formatting": "Formázás",
  "foreColor": "Tintaszín",
  "backColor": "Háttérszín",
  "style": "Stílusok",
  "emptyFolder": "Üres mappa",
  "uploadFile": "Feltöltés",
  "overflowAnchor": "További eszközök",
  "orderBy": "Rendezés:",
  "orderBySize": "Méret",
  "orderByName": "Név",
  "invalidFileType": "A fájl \"{0}\" nem megfelelő típusú. Támogatott fájltípusok: {1}.",
  "deleteFile": "Biztos, hogy törli a fájlt: \"{0}\"?",
  "overwriteFile": "A mappában már létezik \"{0}\" nevű fájl. Kívánja felülírni?",
  "directoryNotFound": "Nincs ilyen nevű könyvtár.",
  "imageWebAddress": "Webcím",
  "imageAltText": "Alternatív szöveg",
  "imageWidth": "Szélesség (px)",
  "imageHeight": "Magasság (px)",
  "fileWebAddress": "Webcím",
  "fileTitle": "Cím",
  "linkWebAddress": "Webcím",
  "linkText": "Szöveg",
  "linkToolTip": "Helyi súgó",
  "linkOpenInNewWindow": "Megnyitás új ablakban",
  "dialogUpdate": "Frissítés",
  "dialogInsert": "Beszúrás",
  "dialogButtonSeparator": "vagy",
  "dialogCancel": "Mégse",
  "cleanFormatting": "Formázás törlése",
  "createTable": "Táblázat létrehozása",
  "addColumnLeft": "Oszlop beszúrása balra",
  "addColumnRight": "Oszlop beszúrása jobbra",
  "addRowAbove": "Sor beszúrása fölé",
  "addRowBelow": "Sor beszúrása alá",
  "deleteRow": "Sor törlése",
  "deleteColumn": "Oszlop törlése",
  "dialogOk": "OK",
  "tableWizard": "Tábla varázsló",
  "tableTab": "Tábla",
  "cellTab": "Cella",
  "accessibilityTab": "Hozzáférhetőség",
  "caption": "Szöveg",
  "summary": "Összegzés",
  "width": "Szélesség",
  "height": "Magasság",
  "units": "Mértékegységek",
  "cellSpacing": "Cella térköz",
  "cellPadding": "Cella párnázás",
  "cellMargin": "Cella margó",
  "alignment": "Igazítás",
  "background": "Háttér",
  "cssClass": "CSS osztály",
  "id": "ID",
  "border": "Szegély",
  "borderStyle": "Szegély stílusa",
  "collapseBorders": "Keretek összeomlasztása",
  "wrapText": "Szövegtörés",
  "associateCellsWithHeaders": "Cellák társítása a fejlécekkel",
  "alignLeft": "Balra igazítás",
  "alignCenter": "Középre igazítás",
  "alignRight": "Jobbra igazítás",
  "alignLeftTop": "Igazítás balra és felülre",
  "alignCenterTop": "Igazítás vízszintesen középre és felülre",
  "alignRightTop": "Igazítás jobbra és felülre",
  "alignLeftMiddle": "Igazítás balra és függőlegesen középre",
  "alignCenterMiddle": "Igazítás vízszintesen és függőlegesen középre",
  "alignRightMiddle": "Igazítás jobbra és függőlegesen középre",
  "alignLeftBottom": "Igazítás balra és alulra",
  "alignCenterBottom": "Igazítás vízszintesen középre és alulra",
  "alignRightBottom": "Igazítás jobbra és alulra",
  "alignRemove": "Igazítás törlése",
  "columns": "Oszlopok",
  "rows": "Sorok",
  "selectAllCells": "Összes cella kiválasztása"
});
}

/* FileBrowser messages */

if (kendo.ui.FileBrowser) {
kendo.ui.FileBrowser.prototype.options.messages =
$.extend(true, kendo.ui.FileBrowser.prototype.options.messages,{
  "uploadFile": "Feltöltés",
  "orderBy": "Rendezés",
  "orderByName": "Név",
  "orderBySize": "Méret",
  "directoryNotFound": "Nincs ilyen nevű könyvtár.",
  "emptyFolder": "Üres könyvtár",
  "deleteFile": "Biztos, hogy törli a fájlt: \"{0}\"?",
  "invalidFileType": "A fájl \"{0}\" nem megfelelő típusú. Támogatott fájltípusok: {1}.",
  "overwriteFile": "A mappában már létezik \"{0}\" nevű fájl. Kívánja felülírni?",
  "dropFilesHere": "Húzza ide a feltöltendő fájlokat",
  "search": "Keresés"
});
}

/* FilterCell messages */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.messages =
$.extend(true, kendo.ui.FilterCell.prototype.options.messages,{
  "isTrue": "igaz",
  "isFalse": "hamis",
  "filter": "Szűrés",
  "clear": "Törlés",
  "operator": "Művelet"
});
}

/* FilterCell operators */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.operators =
$.extend(true, kendo.ui.FilterCell.prototype.options.operators,{
  "string": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "startswith": "kezdődik",
    "contains": "tartalmazza",
    "doesnotcontain": "nem tartalmazza",
    "endswith": "végződik",
    "isnull": "null",
    "isnotnull": "nem null",
    "isempty": "üres",
    "isnotempty": "nem üres",
    "isnullorempty": "nincs értéke",
    "isnotnullorempty": "van értéke"
  },
  "number": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "gte": "nagyobb vagy egyenlő",
    "gt": "nagyobb",
    "lte": "kisebb vagy egyenlő",
    "lt": "kisebb",
    "isnull": "null",
    "isnotnull": "nem null"
  },
  "date": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "gte": "utána vagy ekkor",
    "gt": "utána",
    "lte": "előtte vagy ekkor",
    "lt": "előtte",
    "isnull": "null",
    "isnotnull": "nem null"
  },
  "enums": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "isnull": "null",
    "isnotnull": "nem null"
  }
});
}

/* FilterMenu messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.messages =
$.extend(true, kendo.ui.FilterMenu.prototype.options.messages,{
  "info": "Megjelenítendő elemek értéke:",
  "title": "Megjelenítendő elemek értéke",
  "isTrue": "igaz",
  "isFalse": "hamis",
  "filter": "Szűrés",
  "clear": "Törlés",
  "and": "és",
  "or": "vagy",
  "selectValue": "-Válasszon-",
  "operator": "Művelet",
  "value": "Érték",
  "cancel": "Mégse"
});
}

/* FilterMenu operator messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.operators =
$.extend(true, kendo.ui.FilterMenu.prototype.options.operators,{
  "string": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "startswith": "kezdődik",
    "contains": "tartalmazza",
    "doesnotcontain": "nem tartalmazza",
    "endswith": "végződik",
    "isnull": "null",
    "isnotnull": "nem null",
    "isempty": "üres",
    "isnotempty": "nem üres",
    "isnullorempty": "nincs értéke",
    "isnotnullorempty": "van értéke"
  },
  "number": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "gte": "nagyobb vagy egyenlő",
    "gt": "nagyobb",
    "lte": "kisebb vagy egyenlő",
    "lt": "kisebb",
    "isnull": "null",
    "isnotnull": "nem null"
  },
  "date": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "gte": "utána vagy ekkor",
    "gt": "utána",
    "lte": "előtte vagy ekkor",
    "lt": "előtte",
    "isnull": "null",
    "isnotnull": "nem null"
  },
  "enums": {
    "eq": "egyenlő",
    "neq": "nem egyenlő",
    "isnull": "null",
    "isnotnull": "nem null"
  }
});
}

/* FilterMultiCheck messages */

if (kendo.ui.FilterMultiCheck) {
kendo.ui.FilterMultiCheck.prototype.options.messages =
$.extend(true, kendo.ui.FilterMultiCheck.prototype.options.messages,{
  "checkAll": "Összes kijelölése",
  "clear": "Törlés",
  "filter": "Szűrés",
  "search": "Keresés"
});
}

/* Gantt messages */

if (kendo.ui.Gantt) {
kendo.ui.Gantt.prototype.options.messages =
$.extend(true, kendo.ui.Gantt.prototype.options.messages,{
  "actions": {
    "addChild": "Gyermekelem hozzáadása",
    "append": "Feladat hozzáadása",
    "insertAfter": "Hozzáadás alá",
    "insertBefore": "Hozzáadás fölé",
    "pdf": "Exportálás PDF-be"
  },
  "cancel": "Mégse",
  "deleteDependencyWindowTitle": "Függőség törlése",
  "deleteTaskWindowTitle": "Feladat törlése",
  "destroy": "Törlés",
  "editor": {
    "assingButton": "Hozzárendelés",
    "editorTitle": "Feladat",
    "end": "Vége",
    "percentComplete": "Befejezés",
    "resources": "Erőforrások",
    "resourcesEditorTitle": "Erőforrások",
    "resourcesHeader": "Erőforrások",
    "start": "Indítás",
    "title": "Cím",
    "unitsHeader": "Mértékegységek"
  },
  "save": "Mentés",
  "views": {
    "day": "nap",
    "end": "vége",
    "month": "hónap",
    "start": "eleje",
    "week": "hét",
    "year": "év"
  }
});
}

/* Grid messages */

if (kendo.ui.Grid) {
kendo.ui.Grid.prototype.options.messages =
$.extend(true, kendo.ui.Grid.prototype.options.messages,{
  "commands": {
    "cancel": "Módosítások elvetése",
    "canceledit": "Mégse",
    "create": "Új elem",
    "add": "Új elem",
    "destroy": "Törlés",
    "edit": "Szerkesztés",
    "excel": "Exportálás Excel-be",
    "pdf": "Exportálás PDF-be",
    "save": "Módosítások mentése",
    "select": "Választás",
    "update": "Frissítés"
  },
  "editable": {
    "cancelDelete": "Mégse",
    "confirmation": "Biztos, hogy törli az elemet?",
    "confirmDelete": "Törlés"
  },
  "noRecords": "Nincsenek elérhető elemek.",
  "expandCollapseColumnHeader": ""
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
    "noRows": "Nincsenek megjeleníthető elemek",
    "loading": "Betöltés...",
    "requestFailed": "A kérés sikertelen.",
    "retry": "Újra",
    "commands": {
        "edit": "Szerkesztés",
        "update": "Frissítés",
        "canceledit": "Mégse",
        "create": "Új elem",
        "createchild": "Gyermekelem hozzáadása",
        "destroy": "Törlés",
        "excel": "Exportálás Excel-be",
        "pdf": "Exportálás PDF-be"
    }
});
}

/* Groupable messages */

if (kendo.ui.Groupable) {
kendo.ui.Groupable.prototype.options.messages =
$.extend(true, kendo.ui.Groupable.prototype.options.messages,{
  "empty": "Húzza ide az oszlopfejlécet a csoportosításhoz"
});
}

/* ImageEditor messages */

if (kendo.ui.ImageEditor) {
kendo.ui.ImageEditor.prototype.options.messages =
$.extend(true, kendo.ui.ImageEditor.prototype.options.messages,{
  "sidebarTools": "Eszközök",
  "toolbar": {
    "open": "Kép megnyitása",
    "save": "Kép mentése",
    "undo": "Visszavonás",
    "redo": "Mégis",
    "crop": "Körülvágás",
    "resize": "Átméretezés",
    "zoomIn": "Nagyítás",
    "zoomOut": "Kicsinyítés",
    "zoomDropdown": "Nagyítási beállítások",
    "zoomFit": "Illesztés",
    "zoomFill": "Kitöltés"
  },
  "panes": {
    "crop": {
      "title": "Körülvágás",
      "aspectRatio": "Képarány",
      "aspectRatioItems": {
        "originalRatio": "Eredeti",
        "1:1": "1:1",
        "3:2": "3:2",
        "4:3": "4:3",
        "5:4": "5:4",
        "7:5": "7:5",
        "16:9": "16:9",
        "custom": "Egyéni"
      },
      "orientation": "Tájolás",
      "portrait": "Álló",
      "landscape": "Fekvő"
    },
    "resize": {
      "title": "Átméretezés",
      "scaleUnit": "Mértékegység",
      "pixels": "Képpont",
      "percents": "Százalék",
      "widthShort": "Sz",
      "heightShort": "M"
    },
    "rotate": {
      "title": "Forgatás",
      "rotation": "Elforgatás",
      "rotateRight": "Forgatás jobbra",
      "rotateLeft": "Forgatás balra",
      "flipHorizontal": "Vízszintes tükrözés",
      "flipVertical": "Függőleges tükrözés",
      "rotateOptions": "Forgatási beállítások",
      "flipOptions": "Tükrözési beállítások"
    },
    "adjustments": {
      "title": "Korrekciók",
      "brightness": "Fényerő",
      "contrast": "Kontraszt",
      "saturation": "Telítettség",
      "hue": "Színárnyalat",
      "exposure": "Expozíció",
      "blur": "Elmosás",
      "opacity": "Átlátszatlanság"
    },
    "filters": {
      "title": "Szűrők",
      "none": "Nincs",
      "blackAndWhite": "Fekete-fehér",
      "greyscale": "Szürkeárnyalatos",
      "sepia": "Szépia",
      "warm": "Meleg",
      "cold": "Hideg",
      "chrome": "Króm",
      "invert": "Negatív",
      "monochrome": "Monokróm",
      "colorTemperature": "Színhőmérséklet & hangulat",
      "colorReversal": "Színek invertálása"
    },
    "redaction": {
      "titleBlur": "Elmosás",
      "titlePixelate": "Pixelesítés",
      "blur": "Elmosás",
      "pixelate": "Pixelesítés",
      "shape": "Kijelölőeszköz alakja",
      "rectangular": "Téglalap",
      "elliptical": "Ellipszis",
      "intensity": "Intenzitás",
      "blurIntensity": "Elmosás intenzitása",
      "pixelateIntensity": "Pixelesítés intenzitása",
      "rotation": "Elforgatás",
      "mode": "Kitakarási eszköz"
    },
    "text": {
      "title": "Szöveg",
      "fontFamily": "Betűtípus",
      "fontSize": "Betűméret",
      "alignment": "Igazítás",
      "format": "Formátum",
      "fillColor": "Kitöltőszín",
      "textOpacity": "Szöveg átlátszatlansága",
      "alignHorizontal": "Vízszintes igazítás",
      "alignVertical": "Függőleges igazítás",
      "rotation": "Elforgatás",
      "rotateOptions": "Forgatási beállítások",
      "flipOptions": "Tükrözési beállítások",
      "alignLeft": "Balra igazítás",
      "alignCenter": "Középre igazítás",
      "alignRight": "Jobbra igazítás",
      "alignTop": "Felülre igazítás",
      "alignMiddle": "Függőlegesen középre igazítás",
      "alignBottom": "Alulra igazítás",
      "bold": "Félkövér",
      "italic": "Dőlt",
      "underline": "Aláhúzott",
      "strikethrough": "Áthúzott",
      "uppercase": "Nagybetűs",
      "lowercase": "Kisbetűs",
      "rotateRight": "Forgatás jobbra",
      "rotateLeft": "Forgatás balra",
      "flipHorizontal": "Vízszintes tükrözés",
      "flipVertical": "Függőleges tükrözés",
      "placeholder": "Írja be a szöveget"
    },
    "shapes": {
      "title": "Alakzatok és vonalak",
      "mode": "Alakzat vagy vonal",
      "shape": "Alakzat",
      "line": "Vonal",
      "type": "Típus",
      "square": "Négyzet",
      "rectangle": "Téglalap",
      "circle": "Kör",
      "oval": "Ovális",
      "triangle": "Háromszög",
      "star": "Csillag",
      "heart": "Szív",
      "diamond": "Rombusz",
      "hexagon": "Hatszög",
      "pentagon": "Ötszög",
      "arrow": "Nyíl",
      "strokeColor": "Körvonal színe",
      "strokeWidth": "Körvonal vastagsága",
      "fillColor": "Kitöltőszín",
      "textColor": "Szövegszín",
      "strokeType": "Körvonal típusa",
      "solid": "Folytonos",
      "dashed": "Szaggatott",
      "dotted": "Pontozott",
      "startPoint": "Kezdőpont",
      "endPoint": "Végpont",
      "none": "Nincs",
      "opacity": "Átlátszatlanság",
      "fontFamily": "Betűtípus",
      "fontSize": "Betűméret",
      "alignment": "Igazítás",
      "format": "Formátum",
      "alignHorizontal": "Vízszintes igazítás",
      "alignVertical": "Függőleges igazítás",
      "rotation": "Elforgatás",
      "rotateOptions": "Forgatási beállítások",
      "flipOptions": "Tükrözési beállítások",
      "alignLeft": "Balra igazítás",
      "alignCenter": "Középre igazítás",
      "alignRight": "Jobbra igazítás",
      "alignTop": "Felülre igazítás",
      "alignMiddle": "Függőlegesen középre igazítás",
      "alignBottom": "Alulra igazítás",
      "bold": "Félkövér",
      "italic": "Dőlt",
      "underline": "Aláhúzott",
      "strikethrough": "Áthúzott",
      "uppercase": "Nagybetűs",
      "lowercase": "Kisbetűs",
      "rotateRight": "Forgatás jobbra",
      "rotateLeft": "Forgatás balra",
      "flipHorizontal": "Vízszintes tükrözés",
      "flipVertical": "Függőleges tükrözés"
    },
    "frames": {
      "title": "Keret",
      "frameStyle": "Keretstílus",
      "none": "Nincs",
      "single": "Egyszeres",
      "multiple": "Többszörös",
      "imageRoundness": "Kép lekerekítése",
      "frameThickness": "Keret vastagsága",
      "frameRoundness": "Keret lekerekítése",
      "strokeType": "Körvonal típusa",
      "strokeColor": "Körvonal színe",
      "offset": "Eltolás",
      "framesAmount": "Keretek száma",
      "solid": "Folytonos",
      "dashed": "Szaggatott"
    },
    "shadow": {
      "title": "Árnyék",
      "position": "Pozíció",
      "positionX": "X pozíció",
      "positionY": "Y pozíció",
      "blur": "Elmosás",
      "spread": "Kiterjedés",
      "color": "Szín",
      "opacity": "Átlátszatlanság"
    }
  },
  "common": {
    "width": "Szélesség",
    "height": "Magasság",
    "cancel": "Mégse",
    "close": "Bezárás",
    "confirm": "Megerősítés",
    "apply": "Alkalmaz",
    "reset": "Visszaállítás",
    "insert": "Beszúrás",
    "remove": "Eltávolítás",
    "lockAspectRatio": "Képarány zárolása"
  },
  "unsupportedFormat": {
    "title": "Nem t?mogatott f?jlform?tum",
    "text": "A kiv?lasztott f?jlform?tum nem t?mogatott. Pr?b?lkozzon ?jra egy {0} f?jllal.",
    "browseFiles": "F?jlok tall?z?sa"
  },
  "failedUpload": {
    "title": "A k?p nem t?lthet? be",
    "text": "Pr?b?lkozzon ?jra egy m?sik k?ppel."
  },
  "unsavedChanges": {
    "title": "Nem mentett módosítások",
    "text": "Nem mentett módosításai vannak. A mentésükhöz kattintson a Megerősítés gombra.",
    "discard": "Elvetés",
    "confirm": "Megerősítés"
  },
  "deleteAnnotation": {
    "title": "Annotáció törlése",
    "text": "Ön törölni készül ezt az annotációt.",
    "cancel": "Mégse",
    "confirm": "Törlés"
  },
  "deleteImage": {
    "title": "Kép törlése",
    "text": "Ön törölni készül ezt a képet.",
    "cancel": "Mégse",
    "confirm": "Törlés"
  },
  "floatingToolbar": {
    "label": "Kijelölési műveletek",
    "duplicate": "Duplikálás",
    "edit": "Szerkesztés",
    "flipHorizontal": "Vízszintes tükrözés",
    "flipVertical": "Függőleges tükrözés",
    "delete": "Törlés",
    "download": "Letöltés",
    "deleteImage": "Kép törlése"
  },
  "export": {
    "title": "Kép exportálása",
    "fileName": "Fájlnév",
    "fileFormat": "Fájlformátum",
    "fileSize": "Fájlméret:",
    "exportButton": "Exportálás"
  },
  "placeholder": {
    "title": "Készen áll az alkotásra?",
    "text": "Töltsön fel egy JPEG, PNG vagy WebP fájlt az ImageEditor összes funkciójának eléréséhez.",
    "buttonText": "Kép feltöltése"
  }
});
}

/* NumericTextBox messages */

if (kendo.ui.NumericTextBox) {
kendo.ui.NumericTextBox.prototype.options =
$.extend(true, kendo.ui.NumericTextBox.prototype.options,{
  "upArrowText": "Érték növelése",
  "downArrowText": "Érték csökkentése"
});
}

/* MediaPlayer messages */

if (kendo.ui.MediaPlayer) {
kendo.ui.MediaPlayer.prototype.options.messages =
$.extend(true, kendo.ui.MediaPlayer.prototype.options.messages,{
  "pause": "Szünet",
  "play": "Lejátszás",
  "mute": "Némítás",
  "unmute": "Némítás feloldása",
  "quality": "Minőség",
  "fullscreen": "Teljes képernyő"
});
}

/* Pager messages */

if (kendo.ui.Pager) {
kendo.ui.Pager.prototype.options.messages =
$.extend(true, kendo.ui.Pager.prototype.options.messages,{
  "allPages": "Összes",
  "display": "{0}-{1} a(z) {2} elemből",
  "empty": "Nincsenek megjeleníthető elemek",
  "page": "Oldal",
  "of": "a(z) {0}",
  "itemsPerPage": "elem / oldal",
  "first": "Ugrás az első oldalra",
  "previous": "Ugrás az előző oldalra",
  "next": "Ugrás a következő oldalra",
  "last": "Ugrás az utolsó oldalra",
  "refresh": "Frissítés",
  "morePages": "További oldalak"
});
}

/* TreeListPager messages */

if (kendo.ui.TreeListPager) {
kendo.ui.TreeListPager.prototype.options.messages =
$.extend(true, kendo.ui.TreeListPager.prototype.options.messages,{
  "allPages": "Összes",
  "display": "{0}-{1} a(z) {2} elemből",
  "empty": "Nincsenek megjeleníthető elemek",
  "page": "Oldal",
  "of": "a(z) {0}",
  "itemsPerPage": "elem / oldal",
  "first": "Ugrás az első oldalra",
  "previous": "Ugrás az előző oldalra",
  "next": "Ugrás a következő oldalra",
  "last": "Ugrás az utolsó oldalra",
  "refresh": "Frissítés",
  "morePages": "További oldalak"
});
}

/* PivotGrid messages */

if (kendo.ui.PivotGrid) {
kendo.ui.PivotGrid.prototype.options.messages =
$.extend(true, kendo.ui.PivotGrid.prototype.options.messages,{
  "measureFields": "Húzza az adatelemeket ide",
  "columnFields": "Húzza az oszlopelemeket ide",
  "rowFields": "Húzza a sorelemeket ide"
});
}

/* PivotFieldMenu messages */

if (kendo.ui.PivotFieldMenu) {
kendo.ui.PivotFieldMenu.prototype.options.messages =
$.extend(true, kendo.ui.PivotFieldMenu.prototype.options.messages,{
  "info": "Megjelenítendő elemek értéke:",
  "filterFields": "Mezőszűrő",
  "filter": "Szűrés",
  "include": "Mezők befoglalása...",
  "title": "Befoglalandó mezők",
  "clear": "Törlés",
  "ok": "OK",
  "cancel": "Mégse",
  "operators": {
    "contains": "tartalmazza",
    "doesnotcontain": "nem tartalmazza",
    "startswith": "kezdődik",
    "endswith": "végződik",
    "eq": "egyenlő",
    "neq": "nem egyenlő"
  }
});
}

/* RecurrenceEditor messages */

if (kendo.ui.RecurrenceEditor) {
kendo.ui.RecurrenceEditor.prototype.options.messages =
$.extend(true, kendo.ui.RecurrenceEditor.prototype.options.messages,{
  "recurrenceEditorTitle": "Ismétlődés-szerkesztő",
  "removeRecurrence": "Ismétlődés eltávolítása",
  "cancel": "Mégse",
  "update": "Mentés",
  "frequencies": {
    "never": "Soha",
    "hourly": "Óránként",
    "daily": "Naponta",
    "weekly": "Hetente",
    "monthly": "Havonta",
    "yearly": "Évente"
  },
  "hourly": {
    "repeatEvery": "Ismételje minden",
    "interval": " óra(k)"
  },
  "daily": {
    "repeatEvery": "Ismételje minden",
    "interval": " nap(ok)"
  },
  "weekly": {
    "interval": " hét(ek)",
    "repeatEvery": "Ismételje minden",
    "repeatOn": "Ismételje"
  },
  "monthly": {
    "repeatEvery": "Ismételje minden",
    "repeatOn": "Ismételje",
    "interval": " hónap(ok)",
    "day": "nap "
  },
  "yearly": {
    "repeatEvery": "Ismételje minden",
    "repeatOn": "Ismételje",
    "interval": " év(ek)",
    "of": " a(z) "
  },
  "end": {
    "label": "Vége",
    "mobileLabel": "Végződik",
    "never": "Soha",
    "after": "Után ",
    "occurrence": " előfordulás(ok)",
    "on": "Ekkor: "
  },
  "offsetPositions": {
    "first": "első",
    "second": "második",
    "third": "harmadik",
    "fourth": "negyedik",
    "last": "utolsó"
  },
  "weekdays": {
    "day": "nap",
    "weekday": "munkanap",
    "weekend": "pihenőnap"
  },
  "makeRecurring": "Ismétlővé tétel",
  "editRecurring": "Ismétlődés szerkesztése",
  "summary": {
    "on": "napján",
    "onThe": "napján",
    "onDay": "a napon",
    "until": "ig"
  }
});
}

/* Scheduler messages */

if (kendo.ui.Scheduler) {
kendo.ui.Scheduler.prototype.options.messages =
$.extend(true, kendo.ui.Scheduler.prototype.options.messages,{
  "allDay": "egész nap",
  "date": "Dátum",
  "event": "Esemény",
  "time": "Idő",
  "showFullDay": "Teljes nap mutatása",
  "showWorkDay": "Munkaórák mutatása",
  "today": "Ma",
  "create": "Új esemény",
  "save": "Mentés",
  "cancel": "Mégse",
  "destroy": "Törlés",
  "quickCreate": {
    "save": "Mentés",
    "moreOptions": "További beállítások",
    "cancel": "Mégse"
  },
  "eventOverview": {
    "edit": "Szerkesztés",
    "destroy": "Törlés",
    "editRecurring": "Az esemény vagy az összes ismétlődés szerkesztése",
    "destroyRecurring": "Az esemény vagy az összes ismétlődés törlése"
  },
  "resetSeries": "Sorozat visszaállítása",
  "deleteWindowTitle": "Esemény törlése",
  "ariaSlotLabel": "Kiválasztva {0:t}-tól {1:t}-ig",
  "ariaEventLabel": "{0} {1:D} {2:t}",
  "editable": {
    "confirmation": "Biztos, hogy törölni akarja az eseményt?"
  },
  "views": {
    "day": "nap",
    "week": "Hét",
    "workWeek": "Munkahét",
    "agenda": "Naptár",
    "month": "Hónap"
  },
  "recurrenceMessages": {
    "deleteWindowTitle": "Ismétlődő elem törlése",
    "deleteWindowOccurrence": "Ezen esemény törlése",
    "deleteWindowSeries": "Összes ismétlődés törlése",
    "deleteRecurringConfirmation": "Biztos, hogy törölni akarja ezt az alakalmat?",
    "deleteSeriesConfirmation": "Biztos, hogy törölni akarja az összes ismétlődést?",
    "resetSeriesConfirmation": "Biztosan visszaállítja a teljes sorozatot?",
    "editWindowTitle": "Ismétlődő elem szerkesztése",
    "editWindowOccurrence": "Ezen esemény szerkesztése",
    "editWindowSeries": "Összes ismétlődés szerkesztése",
    "deleteRecurring": "Csak ezt az alkalmat szeretné törölni, vagy az összes ismétlődést?",
    "editRecurring": "Csak ezt az alkalmat szeretné szerkeszteni, vagy az összes ismétlődést?"
  },
  "editor": {
    "title": "Cím",
    "start": "Kezdés",
    "end": "Befejezés",
    "allDayEvent": "Egész napos esemény",
    "description": "Leírás",
    "descriptionPlaceholder": "Leírás hozzáadása",
    "from": "ettől",
    "to": "eddig",
    "cancelTimezoneReset": "Nem",
    "resetTimezone": "Igen",
    "resetTimezoneConfirmation": "Biztosan visszaállítja az időzónát?",
    "resetTimezoneWindowTitle": "Időzóna visszaállítása",
    "repeat": "Ismétlődés",
    "timezone": " ",
    "startTimezone": "Kezdés időzónája",
    "endTimezone": "Befejezés időzónája",
    "separateTimezones": "A kezdés és a befejezés időzónája eltérő",
    "timezoneEditorTitle": "Időzónák",
    "timezoneEditorButton": "Időzóna",
    "timezoneTitle": "Időzónák",
    "noTimezone": "Nincs időzóna",
    "editorTitle": "Esemény",
    "newEvent": "Új esemény",
    "editEvent": "Esemény szerkesztése"
  }
});
}

/* Spreadsheet messages */

if (kendo.spreadsheet && kendo.spreadsheet.messages.borderPalette) {
kendo.spreadsheet.messages.borderPalette =
$.extend(true, kendo.spreadsheet.messages.borderPalette,{
  "allBorders": "Minden szegély",
  "insideBorders": "Belső szegélyek",
  "insideHorizontalBorders": "Belső vízszintes szegélyek",
  "insideVerticalBorders": "Belső függőleges szegélyek",
  "outsideBorders": "Külső szegélyek",
  "leftBorder": "Bal szegély",
  "topBorder": "Felső szegély",
  "rightBorder": "Jobb szegély",
  "bottomBorder": "Alsó szegély",
  "noBorders": "Nincs szegély",
  "reset": "Alapértelmezett szín",
  "customColor": "Egyéni szín...",
  "apply": "Alkalmaz",
  "cancel": "Mégse"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.dialogs) {
kendo.spreadsheet.messages.dialogs =
$.extend(true, kendo.spreadsheet.messages.dialogs,{
  "apply": "Alkalmaz",
  "save": "Mentés",
  "cancel": "Mégse",
  "remove": "Eltávolítás",
  "retry": "Újra",
  "revert": "Visszaállítás",
  "okText": "OK",
  "formatCellsDialog": {
    "title": "Formázás",
    "categories": {
      "number": "Szám",
      "currency": "Pénznem",
      "date": "Dátum"
      }
  },
  "fontFamilyDialog": {
    "title": "Betűtípus"
  },
  "fontSizeDialog": {
    "title": "Betűméret"
  },
  "bordersDialog": {
    "title": "Szegélyek"
  },
  "alignmentDialog": {
    "title": "Igazítás",
    "buttons": {
     "justifyLeft": "Balra igazítás",
     "justifyCenter": "Középre igazítás",
     "justifyRight": "Jobbra igazítás",
     "justifyFull": "Sorkizárás",
     "alignTop": "Függőleges igazítás felülre",
     "alignMiddle": "Függőleges igazítás középre",
     "alignBottom": "Függőleges igazítás alulra"
    }
  },
  "mergeDialog": {
    "title": "Cellaegyesítés",
    "buttons": {
      "mergeCells": "Összes egyesítése",
      "mergeHorizontally": "Egyesítés vízszintesen",
      "mergeVertically": "Egyesítés függőlegesen",
      "unmerge": "Szétválasztás"
    }
  },
  "freezeDialog": {
    "title": "Ablaktábla rögzítése",
    "buttons": {
      "freezePanes": "Ablaktábla rögzítése",
      "freezeRows": "Sorok rögzítése",
      "freezeColumns": "Oszlopok rögzítése",
      "unfreeze": "Rögzítés feloldása"
    }
  },
  "confirmationDialog": {
    "text": "Biztos, hogy törli ezt a munkalapot?",
    "title": "Munkalap törlése"
  },
  "overflowDialog": {
    "errorMessage": 'Nem illeszthető be, mert a másolási és a beillesztési terület nem azonos méretű és alakú.'
  },
  "validationDialog": {
    "title": "Adatellenőrzés",
    "hintMessage": "Kérem, írjon be egy érvényes {0} értéket {1}.",
    "hintTitle": "Ellenőrzés {0}",
    "criteria": {
      "any": "Bármely érték",
      "number": "Szám",
      "text": "Szöveg",
      "date": "Dátum",
      "custom": "Egyéni szabály",
      "list": "Lista"
    },
    "comparers": {
      "greaterThan": "nagyobb, mint",
      "lessThan": "kisebb, mint",
      "between": "a következők közé esik",
      "notBetween": "nem esik a következők közé",
      "equalTo": "egyenlő",
      "notEqualTo": "nem egyenlő",
      "greaterThanOrEqualTo": "nagyobb vagy egyenlő",
      "lessThanOrEqualTo": "kisebb vagy egyenlő"
    },
    "comparerMessages": {
      "greaterThan": "nagyobb, mint {0}",
      "lessThan": "kisebb, mint {0}",
      "between": "{0} és {1} közé esik",
      "notBetween": "nem esik {0} és {1} közé",
      "equalTo": "egyenlő {0}",
      "notEqualTo": "nem egyenlő {0}",
      "greaterThanOrEqualTo": "nagyobb vagy egyenlő {0}",
      "lessThanOrEqualTo": "kisebb vagy egyenlő {0}",
      "custom": "megfelel a képletnek: {0}"
    },
    "labels": {
      "criteria": "Feltétel",
      "comparer": "Összehasonlító",
      "min": "Minimum",
      "max": "Maximum",
      "value": "Érték",
      "start": "Kezdés",
      "end": "Befejezés",
      "onInvalidData": "Érvénytelen adat beírásakor",
      "rejectInput": "Bevitel visszautasítása",
      "showWarning": "Figyelmeztetés megjelenítése",
      "showHint": "Javaslat megjelenítése",
      "hintTitle": "Javaslat címe",
      "hintMessage": "Javaslat szövege",
      "ignoreBlank": "Üres cellák mellőzése"
    },
    "placeholders": {
      "typeTitle": "Típus cím",
      "typeMessage": "Típus üzenet"
    }
  },
  "exportAsDialog": {
    "title": "Exportálás...",
    "labels": {
      "fileName": "Fájlnév",
      "saveAsType": "Fájl típusa",
      "exportArea": "Exportálás",
      "paperSize": "Papírméret",
      "margins": "Margók",
      "orientation": "Tájolás",
      "print": "Nyomtatás",
      "guidelines": "Segédvonalak",
      "center": "Középre",
      "horizontally": "Vízszintesen",
      "vertically": "Függőlegesen"
    }
  },
  "modifyMergedDialog": {
    "errorMessage": "Nem lehet módosítani az egyesített cella egy részét."
  },
  "useKeyboardDialog": {
    "title": "Másolás és beillesztés",
    "errorMessage": "Ezek a műveletek nem érhetők el a menüből. Kérem, használja a következő billentyűkombinációkat:",
    "labels": {
      "forCopy": "másoláshoz",
      "forCut": "kivágáshoz",
      "forPaste": "beillesztéshez"
    }
  },
  "unsupportedSelectionDialog": {
    "errorMessage": "A művelet nem hajtható végre többes kijelölésen."
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.filterMenu) {
kendo.spreadsheet.messages.filterMenu =
$.extend(true, kendo.spreadsheet.messages.filterMenu,{
  "sortAscending": "Tartomány rendezése A-Z",
  "sortDescending": "Tartomány rendezése Z-A",
  "filterByValue": "Szűrés érték szerint",
  "filterByCondition": "Szűrés feltétel alapján",
  "apply": "Alkalmaz",
  "search": "Keresés",
  "addToCurrent": "Hozzáadás az aktuális kijelöléshez",
  "clear": "Törlés",
  "blanks": "(Üresek)",
  "operatorNone": "Egyik sem",
  "and": "és",
  "or": "vagy",
  "operators": {
    "string": {
      "contains": "A szöveg tartalmazza",
      "doesnotcontain": "A szöveg nem tartalmazza",
      "startswith": "A szöveg eleje",
      "endswith": "A szöveg vége"
    },
    "date": {
      "eq": "A dátum",
      "neq": "A dátum nem",
      "lt": "Ezen dátum előtt",
      "gt": "Ezen dátum után"
    },
    "number": {
      "eq": "egyenlő",
      "neq": "nem egyenlő",
      "gte": "nagyobb vagy egyenlő",
      "gt": "nagyobb",
      "lte": "kisebb vagy egyenlő",
      "lt": "kisebb"
    }
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.colorPicker) {
kendo.spreadsheet.messages.colorPicker =
$.extend(true, kendo.spreadsheet.messages.colorPicker,{
  "reset": "Alapértelmezett szín",
  "customColor": "Egyéni szín...",
  "apply": "Alkalmaz",
  "cancel": "Mégse"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.toolbar) {
kendo.spreadsheet.messages.toolbar =
$.extend(true, kendo.spreadsheet.messages.toolbar,{
  "addColumnLeft": "Oszlop hozzáadása balra",
  "addColumnRight": "Oszlop hozzáadása jobbra",
  "addRowAbove": "Sor hozzáadása fölé",
  "addRowBelow": "Sor hozzáadása alá",
  "alignment": "Igazítás",
  "alignmentButtons": {
    "justifyLeft": "Balra igazítás",
    "justifyCenter": "Középre igazítás",
    "justifyRight": "Jobbra igazítás",
    "justifyFull": "Sorkizárás",
    "alignTop": "Függőleges igazítás felülre",
    "alignMiddle": "Függőleges igazítás középre",
    "alignBottom": "Függőleges igazítás alulra"
  },
  "backgroundColor": "Kitöltőszín",
  "bold": "Félkövér",
  "borders": "Szegélyek",
  "colorPicker": {
    "reset": "Alapértelmezett szín",
    "customColor": "Egyéni szín..."
  },
  "copy": "Másolás",
  "cut": "Kivágás",
  "deleteColumn": "Oszlop törlése",
  "deleteRow": "Sor törlése",
  "excelImport": "Importálás Excel-ből...",
  "filter": "Szűrés",
  "fontFamily": "Betűtípus",
  "fontSize": "Betűméret",
  "format": "Egyéni formátum...",
  "formatTypes": {
    "automatic": "Automatikus",
    "number": "Szám",
    "percent": "Százalék",
    "financial": "Könyvelési",
    "currency": "Pénznem",
    "date": "Dátum",
    "time": "Idő",
    "dateTime": "Dátum-idő",
    "duration": "Időtartam",
    "moreFormats": "Egyéb formátum..."
  },
  "formatDecreaseDecimal": "Tizedeshelyek csökkentése",
  "formatIncreaseDecimal": "Tizedeshelyek növelése",
  "freeze": "Ablaktábla rögzítése",
  "freezeButtons": {
    "freezePanes": "Ablaktábla rögzítése",
    "freezeRows": "Sorok rögzítése",
    "freezeColumns": "Oszlopok rögzítése",
    "unfreeze": "Rögzítés feloldása"
  },
  "italic": "Dőlt",
  "merge": "Cellaegyesítés",
  "mergeButtons": {
    "mergeCells": "Összes egyesítése",
    "mergeHorizontally": "Egyesítés vízszintesen",
    "mergeVertically": "Egyesítés függőlegesen",
    "unmerge": "Szétválasztás"
  },
  "open": "Megnyitás...",
  "paste": "Beillesztés",
  "quickAccess": {
    "redo": "Mégis",
    "undo": "Visszavonás"
  },
  "saveAs": "Mentés másként...",
  "sortAsc": "Rendezés növekvő",
  "sortDesc": "Rendezés csökkenő",
  "sortButtons": {
    "sortSheetAsc": "Munkalap rendezése A-Z",
    "sortSheetDesc": "Munkalap rendezése Z-A",
    "sortRangeAsc": "Tartomány rendezése A-Z",
    "sortRangeDesc": "Tartomány rendezése Z-A"
  },
  "textColor": "Tintaszín",
  "textWrap": "Szöveg törése több sorba",
  "underline": "Aláhúzott",
  "validation": "Adatellenőrzés..."
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.view) {
kendo.spreadsheet.messages.view =
$.extend(true, kendo.spreadsheet.messages.view,{
  "errors": {
    "shiftingNonblankCells": "Adatvesztés nélkül nem lehet a cellákat beszúrni. Válasszon másik beszúrási pozíciót, vagy törölje az adatokat a munkalap végéről.",
    "filterRangeContainingMerges": "Nem lehet szűrőt készíteni összevonásokat tartalmazó tartományon belül",
    "validationError": "A beírt érték megsérti a cellára beállított adatellenőrzési szabályokat.",
	"cannotModifyDisabled": 'Nem lehet módosítani a letiltott cellákat.'
  },
  "tabs": {
    "home": "Elejére",
    "insert": "Beszúrás",
    "data": "Adat"
  }
});
}

/* Slider messages */

if (kendo.ui.Slider) {
kendo.ui.Slider.prototype.options =
$.extend(true, kendo.ui.Slider.prototype.options,{
  "increaseButtonTitle": "Növelés",
  "decreaseButtonTitle": "Csökkentés"
});
}

/* ListBox messaages */

if (kendo.ui.ListBox) {
kendo.ui.ListBox.prototype.options.messages =
$.extend(true, kendo.ui.ListBox.prototype.options.messages,{
  "tools": {
    "remove": "Törlés",
    "moveUp": "Mozgatás felfelé",
    "moveDown": "Mozgatás lefelé",
    "transferTo": "Felvétel",
    "transferFrom": "Eltávolítás",
    "transferAllTo": "Összes felvétele",
    "transferAllFrom": "Összes eltávolítása"
  }
});
}

/* DateTimePicker messages */
if (kendo.ui.DateTimePicker) {
kendo.ui.DateTimePicker.prototype.options.messages =
$.extend(true, kendo.ui.DateTimePicker.prototype.options.messages, {
  "set": "Beállít",
  "cancel": "Mégse",
  "hour": "Óra",
  "minute": "Perc",
  "second": "Másodperc",
  "milisecond": "Millisec",
  "now": "Most",
  "date": "Dátum",
  "time": "Idő"
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
  "noRows": "Nincsenek megjeleníthető elemek",
  "loading": "Betöltés...",
  "requestFailed": "A kérés sikertelen",
  "retry": "Újra",
  "commands": {
      "edit": "Szerkesztés",
      "update": "Frissítés",
      "canceledit": "Mégse",
      "create": "Új elem",
      "createchild": "Gyermekelem hozzáadása",
      "destroy": "Törlés",
      "excel": "Exportálás Excel-be",
      "pdf": "Exportálás PDF-be"
  }
});
}

/* TreeView messages */

if (kendo.ui.TreeView) {
kendo.ui.TreeView.prototype.options.messages =
$.extend(true, kendo.ui.TreeView.prototype.options.messages,{
  "loading": "Betöltés...",
  "requestFailed": "A kérés sikertelen",
  "retry": "Újra"
});
}

/* Upload messages */

if (kendo.ui.Upload) {
kendo.ui.Upload.prototype.options.localization =
$.extend(true, kendo.ui.Upload.prototype.options.localization,{
  "select": "Választás...",
  "cancel": "Mégse",
  "retry": "Újra",
  "remove": "Eltávolítás",
  "clearSelectedFiles": "Törlés",
  "uploadSelectedFiles": "Fájlok feltöltése",
  "dropFilesHere": "Húzza ide a feltöltendő fájlokat",
  "statusUploading": "feltöltés",
  "statusUploaded": "feltöltve",
  "statusWarning": "figyelem",
  "statusFailed": "sikertelen",
  "headerStatusUploading": "Feltöltés...",
  "headerStatusUploaded": "Kész",
  "invalidMaxFileSize": "A fájl túl nagy.",
  "invalidMinFileSize": "A fájl túl kicsi.",
  "invalidFileExtension": "A fájltípus nem engedélyezett."
});
}

/* Validator messages */

if (kendo.ui.Validator) {
kendo.ui.Validator.prototype.options.messages =
$.extend(true, kendo.ui.Validator.prototype.options.messages,{
  "required": "{0} szükséges",
  "pattern": "{0} érvénytelen",
  "min": "{0} nagyobb vagy egyenlő kell hogy legyen, mint {1}",
  "max": "{0} kisebb vagy egyenlő kell hogy legyen, mint {1}",
  "step": "{0} érvénytelen",
  "email": "{0} érvénytelen email",
  "url": "{0} érvénytelen URL",
  "date": "{0} érvénytelen dátum",
  "dateCompare": "A végdátum nagyobb vagy egyenlő kell hogy legyen, mint a kezdődátum"
});
}

/* kendo.ui.progress method */
if (kendo.ui.progress) {
kendo.ui.progress.messages =
$.extend(true, kendo.ui.progress.messages, {
    loading: "Betöltés..."
});
}

/* Dialog */

if (kendo.ui.Dialog) {
kendo.ui.Dialog.prototype.options.messages =
$.extend(true, kendo.ui.Dialog.prototype.options.localization, {
  "close": "Bezárás"
});
}

/* Calendar */
if (kendo.ui.Calendar) {
kendo.ui.Calendar.prototype.options.messages =
$.extend(true, kendo.ui.Calendar.prototype.options.messages, {
  "weekColumnHeader": "",
  "today": "Ma"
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
  "cancel": "Mégse"
});
}

/* Prompt */
if (kendo.ui.Prompt) {
kendo.ui.Prompt.prototype.options.messages =
$.extend(true, kendo.ui.Prompt.prototype.options.localization, {
  "okText": "OK",
  "cancel": "Mégse"
});
}

/* DateInput */
if (kendo.ui.DateInput) {
  kendo.ui.DateInput.prototype.options.messages =
    $.extend(true, kendo.ui.DateInput.prototype.options.messages, {
      "year": "év",
      "month": "hónap",
      "day": "nap",
      "weekday": "a hét napja",
      "hour": "órák",
      "minute": "prcek",
      "second": "másodpercek",
      "dayperiod": "DE/DU"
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
            "contrastRatio": "Kontrasztarany:",
            "fail": "Sikertelen",
            "pass": "Megfelelt",
            "hex": "HEX",
            "toggleFormat": "Formatum valtasa",
            "red": "Piros",
            "green": "Zold",
            "blue": "Kek",
            "alpha": "Alfa"
        });

}

/* DateRangePicker messages */

if (kendo.ui.DateRangePicker) {

    kendo.ui.DateRangePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateRangePicker.prototype.options.messages, {
            "startLabel": "Kezdet",
            "endLabel": "Veg"
        });

}

/* FileManager messages */

if (kendo.ui.FileManager) {

    kendo.ui.FileManager.prototype.options.messages =
        $.extend(true, kendo.ui.FileManager.prototype.options.messages, {
            "toolbar": {
                "createFolder": "Uj mappa",
                "upload": "Feltoltes",
                "sortDirection": "Rendezesi irany",
                "sortDirectionAsc": "Novekvo",
                "sortDirectionDesc": "Csokkeno",
                "sortField": "Rendezes",
                "nameField": "Nev",
                "sizeField": "Meret",
                "typeField": "Tipus",
                "dateModifiedField": "Modositas datuma",
                "dateCreatedField": "Letrehozas datuma",
                "listView": "Lista nezet",
                "gridView": "Racs nezet",
                "search": "Kereses",
                "details": "Reszletek",
                "detailsChecked": "Igen",
                "detailsUnchecked": "Nem",
                "Delete": "Torles",
                "Rename": "Atnevezes"
            },
            "views": {
                "nameField": "Nev",
                "sizeField": "Meret",
                "typeField": "Tipus",
                "dateModifiedField": "Modositas datuma",
                "dateCreatedField": "Letrehozas datuma",
                "items": "elem"
            },
            "dialogs": {
                "upload": {
                    "title": "Fajlok feltoltese",
                    "clear": "Torles",
                    "done": "Kesz"
                },
                "moveConfirm": {
                    "title": " ",
                    "content": "<p class='k-text-center'>Atherlyezni vagy masolni szeretne a kivalasztott fajlokat?</p>",
                    "okText": "Masolas",
                    "cancel": "Athelyezes",
                    "close": "Bezaras"
                },
                "deleteConfirm": {
                    "title": "Torles megerositese",
                    "content": "<p class='k-text-center'>Biztosan torolni szeretne a kivalasztott fajlokat?<br/>Ez a muvelet nem vonhato vissza.</p>",
                    "okText": "Torles",
                    "cancel": "Megse",
                    "close": "Bezaras"
                },
                "renamePrompt": {
                    "title": "Atnevezes",
                    "content": "<p class='k-text-center'>Adja meg az uj fajlnevet</p>",
                    "okText": "Atnevezes",
                    "cancel": "Megse",
                    "close": "Bezaras"
                }
            },
            "previewPane": {
                "noFileSelected": "Nincs kivalasztott fajl",
                "extension": "Tipus",
                "size": "Meret",
                "created": "Letrehozas datuma",
                "createdUtc": "Letrehozas datuma (UTC)",
                "modified": "Modositas datuma",
                "modifiedUtc": "Modositas datuma (UTC)",
                "items": "elem"
            }
        });

}

/* TaskBoard messages */

if (kendo.ui.TaskBoard) {

    kendo.ui.TaskBoard.prototype.options.messages =
        $.extend(true, kendo.ui.TaskBoard.prototype.options.messages, {
            "edit": "Szerkesztes",
            "createNewCard": "Uj kartya",
            "create": "Letrehozas",
            "search": "Kereses",
            "previewCard": "Kartya elonezet",
            "addCard": "Kartya hozzaadasa",
            "editCard": "Kartya szerkesztese",
            "deleteCard": "Kartya torlese",
            "addColumn": "Oszlop hozzaadasa",
            "editColumn": "Oszlop szerkesztese",
            "deleteColumn": "Oszlop torlese",
            "close": "Bezaras",
            "cancel": "Megse",
            "delete": "Torles",
            "saveChanges": "Valtozasok mentese",
            "title": "Cim:",
            "description": "Leiras:",
            "newColumn": "Uj oszlop",
            "deleteColumnConfirm": "Biztosan torolni szeretne ezt az oszlopot?",
            "deleteCardConfirm": "Biztosan torolni szeretne ezt a kartyat?"
        });

}

/* PivotConfiguratorV2 messages */

if (kendo.ui.PivotConfiguratorV2) {

    kendo.ui.PivotConfiguratorV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotConfiguratorV2.prototype.options.messages, {
            "title": "Beallitasok",
            "cancelButtonText": "Megse",
            "applyButtonText": "Alkalmaz",
            "measures": "Valasszon mezoket a kezdeshez",
            "columns": "Valasszon mezoket a kezdeshez",
            "rows": "Valasszon mezoket a kezdeshez"
        });

}

/* PivotFieldMenuV2 messages */

if (kendo.ui.PivotFieldMenuV2) {

    kendo.ui.PivotFieldMenuV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotFieldMenuV2.prototype.options.messages, {
            "apply": "Alkalmaz",
            "sortAscending": "Novekvo",
            "sortDescending": "Csokkeno",
            "filterFields": "Mezoszuro",
            "filter": "Szuro",
            "include": "Mezok beallitasa...",
            "clear": "Torles",
            "reset": "Visszaallitas",
            "moveToColumns": "Athelyezes oszlopokba",
            "moveToRows": "Athelyezes sorokba",
            "movePrevious": "Vissza",
            "moveNext": "Elore",
            "filterOperatorsDropDownLabel": "Szurooperatorok",
            "filterValueTextBoxLabel": "Szuroertek",
            "operators": {
                "contains": "Tartalmazza",
                "doesnotcontain": "Nem tartalmazza",
                "startswith": "Kezdodik",
                "endswith": "Vegzodik",
                "eq": "Egyenlo",
                "neq": "Nem egyenlo"
            }
        });

}

/* MobileRecurrenceEditor messages */

if (kendo.ui.MobileRecurrenceEditor) {

    kendo.ui.MobileRecurrenceEditor.prototype.options.messages =
        $.extend(true, kendo.ui.MobileRecurrenceEditor.prototype.options.messages, {
            "cancel": "Megse",
            "update": "Mentes",
            "endTitle": "Ismetles vege",
            "repeatTitle": "Ismetlesi minta",
            "headerTitle": "Esemeny ismetlese",
            "end": {
                "never": "Soha",
                "after": "Utan",
                "on": "Datum"
            },
            "daily": {
                "interval": "nap"
            },
            "weekly": {
                "interval": "het"
            },
            "monthly": {
                "interval": "honap",
                "repeatBy": "Ismetles: ",
                "dayOfMonth": "Honap napja",
                "dayOfWeek": "Het napja"
            },
            "yearly": {
                "interval": "ev",
                "repeatBy": "Ismetles: ",
                "dayOfMonth": "Honap napja",
                "dayOfWeek": "Het napja",
                "of": " / "
            },
            "endRule": {
                "after": " alkalommal",
                "on": "Datum "
            }
        });

}

/* TimePicker */

if (kendo.ui.TimePicker) {

    kendo.ui.TimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.TimePicker.prototype.options.messages, {
            "set": "Beallitas",
            "cancel": "Megse",
            "hour": "ora",
            "minute": "perc",
            "second": "masodperc",
            "millisecond": "ezredmasodperc",
            "now": "Most"
        });

}

/* DateTimePicker */

if (kendo.ui.DateTimePicker) {

    kendo.ui.DateTimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateTimePicker.prototype.options.messages, {
            "set": "Beallitas",
            "cancel": "Megse",
            "hour": "ora",
            "minute": "perc",
            "second": "masodperc",
            "millisecond": "ezredmasodperc",
            "now": "Most",
            "date": "Datum",
            "time": "Ido",
            "today": "Ma",
            "weekColumnHeader": ""
        });

}

/* List messages */

if (kendo.ui.List) {

    kendo.ui.List.prototype.options.messages =
        $.extend(true, kendo.ui.List.prototype.options.messages, {
            "clear": "torles",
            "noData": "Nincs adat."
        });

}

/* DropDownTree messages */

if (kendo.ui.DropDownTree) {

    kendo.ui.DropDownTree.prototype.options.messages =
        $.extend(true, kendo.ui.DropDownTree.prototype.options.messages, {
            "clear": "torles",
            "noData": "Nincs adat.",
            "singleTag": "kivalasztott elem"
        });

}

/* MultiSelect messages */

if (kendo.ui.MultiSelect) {

    kendo.ui.MultiSelect.prototype.options.messages =
        $.extend(true, kendo.ui.MultiSelect.prototype.options.messages, {
            "clear": "torles",
            "noData": "Nincs adat.",
            "singleTag": "kivalasztott elem"
        });

}

/* Chat messages */

if (kendo.ui.Chat) {

    kendo.ui.Chat.prototype.options.messages =
        $.extend(true, kendo.ui.Chat.prototype.options.messages, {
            "placeholder": "Irjon uzenetet...",
            "toggleButton": "Eszkoztar",
            "sendButton": "Kuldes"
        });

}

/* Wizard messages */

if (kendo.ui.Wizard) {

    kendo.ui.Wizard.prototype.options.messages =
        $.extend(true, kendo.ui.Wizard.prototype.options.messages, {
            "reset": "Visszaallitas",
            "previous": "Elozo",
            "next": "Kovetkezo",
            "done": "Kesz",
            "step": "Lepes",
            "of": "/"
        });

}

/* PDFViewer messages */

if (kendo.ui.PDFViewer) {

    kendo.ui.PDFViewer.prototype.options.messages =
        $.extend(true, kendo.ui.PDFViewer.prototype.options.messages, {
            "defaultFileName": "Dokumentum",
            "toolbar": {
                "zoom": {
                    "zoomLevel": "Nagyitasi szint",
                    "zoomOut": "Kicsinyites",
                    "zoomIn": "Nagyitas",
                    "actualWidth": "Valos szelesseg",
                    "autoWidth": "Automatikus szelesseg",
                    "fitToWidth": "Szelesseghez igazitas",
                    "fitToPage": "Oldalhoz igazitas"
                },
                "open": "Megnyitas",
                "exportAs": "Exportalas",
                "download": "Letoltes",
                "pager": {
                    "first": "Elso oldalra",
                    "previous": "Elozo oldalra",
                    "next": "Kovetkezo oldalra",
                    "last": "Utolso oldalra",
                    "of": "/",
                    "page": "oldal",
                    "pages": "oldal"
                },
                "print": "Nyomtatas",
                "toggleSelection": "Kivalasztas",
                "togglePan": "Gorgetes",
                "search": "Kereses"
            },
            "errorMessages": {
                "notSupported": "Csak PDF fajlok tamogatottak.",
                "parseError": "A PDF fajl feldolgozasa sikertelen.",
                "notFound": "A fajl nem talalhato.",
                "popupBlocked": "A felugro ablakot a bongeszo blokkolta."
            }
        });

}

/* Captcha messages */

if (kendo.ui.Captcha) {

    kendo.ui.Captcha.prototype.options.messages =
        $.extend(true, kendo.ui.Captcha.prototype.options.messages, {
            "reset": "Captcha ujrageneralasa",
            "audio": "Captcha hang lejatszasa",
            "imageAlt": "Irja be a keprol a szoveget",
            "success": "Az ellenorzes sikeres"
        });

}

/* OrgChart messages */

if (kendo.ui.OrgChart) {

    kendo.ui.OrgChart.prototype.options.messages =
        $.extend(true, kendo.ui.OrgChart.prototype.options.messages, {
            "label": "Szervezeti diagram",
            "edit": "Szerkesztes",
            "create": "Letrehozas",
            "destroy": "Torles",
            "destroyContent": "Biztosan torolni szeretne ezt az elemet es az alarendeltjeit?",
            "destroyTitle": "Elem torlese",
            "cancel": "Megse",
            "save": "Mentes",
            "menuLabel": "Szerkesztes menu",
            "uploadAvatar": "Uj kep feltoltese",
            "parent": "Szulo",
            "name": "Nev",
            "title": "Cim",
            "none": "--Nincs--",
            "expand": "Kibontas",
            "collapse": "Osszecsukas"
        });

}

/* Map messages */

if (kendo.dataviz.ui.Map) {

    kendo.dataviz.ui.Map.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Map.prototype.options.messages, {
            "tileTitle": "Terkep cim"
        });

}

/* Sankey messages */

if (kendo.dataviz.ui.Sankey) {

    kendo.dataviz.ui.Sankey.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Sankey.prototype.options.messages, {
            "tooltipUnits": "{0} Egyseg"
        });

}

/* Chart messages */

if (kendo.dataviz.ui.Chart) {

    kendo.dataviz.ui.Chart.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Chart.prototype.options.messages, {
            "noData": "Nincs elerheto adat"
        });

}


/* ToolCall messages */

if (kendo.ui.ToolCall) {
    kendo.ui.ToolCall.prototype.options.messages =
    $.extend(true, kendo.ui.ToolCall.prototype.options.messages,{
        "states": {
            "active": "Aktív",
            "completed": "Befejezve",
            "awaitingApproval": "Jóváhagyásra vár",
            "error": "Hiba"
        },
        "approve": "Jóváhagyás",
        "reject": "Elutasítás",
        "parametersLabel": "Paraméterek",
        "resultLabel": "Eredmény"
    });
}

/* Citation messages */

if (kendo.ui.Citation) {
    kendo.ui.Citation.prototype.options.messages =
    $.extend(true, kendo.ui.Citation.prototype.options.messages,{
        "previousSourceAction": "Előző forrás",
        "nextSourceAction": "Következő forrás"
    });
}

/* Checkpoint messages */

if (kendo.ui.Checkpoint) {
    kendo.ui.Checkpoint.prototype.options.messages =
    $.extend(true, kendo.ui.Checkpoint.prototype.options.messages,{
        "startOver": "Újrakezdés",
        "restore": "Ellenőrzési pont visszaállítása",
        "redo": "Újra",
        "checkpointRestoredText": "Ellenőrzési pont visszaállítva"
    });
}

/* FloatingToolBar messages */

if (kendo.ui.FloatingToolBar) {
    kendo.ui.FloatingToolBar.prototype.options.messages =
    $.extend(true, kendo.ui.FloatingToolBar.prototype.options.messages,{
        "dragHandle": "Húzza az áthelyezéshez",
        "movedUp": "Felfelé mozgatva",
        "movedDown": "Lefelé mozgatva",
        "movedLeft": "Balra mozgatva",
        "movedRight": "Jobbra mozgatva"
    });
}

})(window.kendo.jQuery);