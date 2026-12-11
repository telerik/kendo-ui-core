(function($, undefined) {

/* FlatColorPicker messages */

if (kendo.ui.FlatColorPicker) {
kendo.ui.FlatColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.FlatColorPicker.prototype.options.messages,{
  "apply": "Aplicar",
  "cancel": "Cancelar"
});
}

/* ColorPicker messages */

if (kendo.ui.ColorPicker) {
kendo.ui.ColorPicker.prototype.options.messages =
$.extend(true, kendo.ui.ColorPicker.prototype.options.messages,{
  "apply": "Aplicar",
  "cancel": "Cancelar"
});
}

/* ColumnMenu messages */

if (kendo.ui.ColumnMenu) {
kendo.ui.ColumnMenu.prototype.options.messages =
$.extend(true, kendo.ui.ColumnMenu.prototype.options.messages,{
  "sortAscending": "Ordenação Ascendente",
  "sortDescending": "Ordenação Descendente",
  "filter": "Filtro",
  "columns": "Colunas",
  "done": "Feito",
  "settings": "Definições da Coluna",
  "lock": "Trancar",
  "unlock": "Destrancar"
});
}

/* Editor messages */

if (kendo.ui.Editor) {
kendo.ui.Editor.prototype.options.messages =
$.extend(true, kendo.ui.Editor.prototype.options.messages,{
  "bold": "Negrito",
  "italic": "Itálico",
  "underline": "Sublinhado",
  "strikethrough": "Rasurado",
  "superscript": "Superior à linha",
  "subscript": "Inferior à linha",
  "justifyCenter": "Centrar texto",
  "justifyLeft": "Alinhar texto à esquerda",
  "justifyRight": "Alinhar texto à direita",
  "justifyFull": "Justificar",
  "insertUnorderedList": "Inserir lista de marcas",
  "insertOrderedList": "Inserir lista numerada",
  "indent": "Aumentar avanço",
  "outdent": "Diminuir avanço",
  "createLink": "Inserir ligação",
  "unlink": "Remover ligação",
  "insertImage": "Inserir imagem",
  "insertFile": "Inserir ficheiro",
  "insertHtml": "Inserir HTML",
  "viewHtml": "Ver HTML",
  "fontName": "Selecionar tipo de letra",
  "fontNameInherit": "(tipo de letra herdado)",
  "fontSize": "Selecionar tamanho da letra",
  "fontSizeInherit": "(tamanho herdado)",
  "formatBlock": "Formatar",
  "formatting": "Formatar",
  "foreColor": "Cor",
  "backColor": "Cor do fundo",
  "style": "Estilos",
  "emptyFolder": "Pasta Vazia",
  "uploadFile": "Submeter",
  "orderBy": "Ordenar por:",
  "orderBySize": "Tamanho",
  "orderByName": "Nome",
  "invalidFileType": "O ficheiro selecionado \"{0}\" não é válido. Tipos suportados são {1}.",
  "deleteFile": 'Tem a certeza que quer eliminar "{0}"?',
  "overwriteFile": 'Um ficheiro com o nome "{0}" já existe na pasta atual. Quer substituí-lo?',
  "directoryNotFound": "Não foi encontrada nenhuma pasta com este nome.",
  "imageWebAddress": "Endereço Web",
  "imageAltText": "Texto alternativo",
  "imageWidth": "Largura (px)",
  "imageHeight": "Altura (px)",
  "fileWebAddress": "Endereço Web",
  "fileTitle": "Título",
  "linkWebAddress": "Endereço Web",
  "linkText": "Texto",
  "linkToolTip": "ToolTip",
  "linkOpenInNewWindow": "Abrir ligação numa nova janela",
  "dialogUpdate": "Atualizar",
  "dialogInsert": "Inserir",
  "dialogButtonSeparator": "ou",
  "dialogCancel": "Cancelar",
  "createTable": "Criar tabela",
  "addColumnLeft": "Adicionar coluna à esquerda",
  "addColumnRight": "Adicionar coluna à direita",
  "addRowAbove": "Adicionar linha acima",
  "addRowBelow": "Adicionar linha abaixo",
  "deleteRow": "Eliminar linha",
  "deleteColumn": "Eliminar coluna"
});
}

/* FileBrowser messages */

if (kendo.ui.FileBrowser) {
kendo.ui.FileBrowser.prototype.options.messages =
$.extend(true, kendo.ui.FileBrowser.prototype.options.messages,{
  "uploadFile": "Submeter",
  "orderBy": "Ordenar por",
  "orderByName": "Nome",
  "orderBySize": "Tamanho",
  "directoryNotFound": "Não foi encontrada nenhuma pasta com este nome.",
  "emptyFolder": "Pasta Vazia",
  "deleteFile": 'Tem a certeza que quer eliminar "{0}"?',
  "invalidFileType": "O ficheiro selecionado \"{0}\" não é válido. Tipos suportados são {1}.",
  "overwriteFile": "Um ficheiro com o nome \"{0}\" já existe nesta pasta. Quer substituí-lo?",
  "dropFilesHere": "Largue um ficheiro aqui para o submeter",
  "search": "Pesquisar"
});
}

/* FilterCell messages */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.messages =
$.extend(true, kendo.ui.FilterCell.prototype.options.messages,{
  "isTrue": "é verdadeiro",
  "isFalse": "é falso",
  "filter": "Filtrar",
  "clear": "Limpar",
  "operator": "Operador"
});
}

/* FilterCell operators */

if (kendo.ui.FilterCell) {
kendo.ui.FilterCell.prototype.options.operators =
$.extend(true, kendo.ui.FilterCell.prototype.options.operators,{
  "string": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "startswith": "Começa com",
    "contains": "Contém",
    "doesnotcontain": "Não contém",
    "endswith": "Termina com",
    "isnull": "É nulo",
    "isnotnull": "É não nulo",
    "isempty": "É vazio",
    "isnotempty": "É não vazio"
  },
  "number": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "gte": "É maior ou igual a",
    "gt": "É maior que",
    "lte": "É menor ou igual a",
    "lt": "É menor que",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  },
  "date": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "gte": "É posterior ou igual a",
    "gt": "É posterior a",
    "lte": "É anterior ou igual a",
    "lt": "É anterior a",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  },
  "enums": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  }
});
}

/* FilterMenu messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.messages =
$.extend(true, kendo.ui.FilterMenu.prototype.options.messages,{
  "info": "Mostrar itens com valor que:",
  "title": "Mostrar itens com valor que",
  "isTrue": "é verdadeiro",
  "isFalse": "é falso",
  "filter": "Filtrar",
  "clear": "Limpar",
  "and": "E",
  "or": "OU",
  "selectValue": "-Selecionar valor-",
  "operator": "Operador",
  "value": "Valor",
  "cancel": "Cancelar"
});
}

/* FilterMenu operator messages */

if (kendo.ui.FilterMenu) {
kendo.ui.FilterMenu.prototype.options.operators =
$.extend(true, kendo.ui.FilterMenu.prototype.options.operators,{
  "string": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "startswith": "Começa com",
    "contains": "Contém",
    "doesnotcontain": "Não contém",
    "endswith": "Termina com",
    "isnull": "É nulo",
    "isnotnull": "É não nulo",
    "isempty": "É vazio",
    "isnotempty": "É não vazio"
  },
  "number": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "gte": "É maior ou igual a",
    "gt": "É maior que",
    "lte": "É menor ou igual a",
    "lt": "É menor que",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  },
  "date": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "gte": "É posterior ou igual a",
    "gt": "É posterior a",
    "lte": "É anterior ou igual a",
    "lt": "É anterior a",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  },
  "enums": {
    "eq": "É igual a",
    "neq": "Não é igual a",
    "isnull": "É nulo",
    "isnotnull": "É não nulo"
  }
});
}

/* FilterMultiCheck messages */

if (kendo.ui.FilterMultiCheck) {
kendo.ui.FilterMultiCheck.prototype.options.messages =
$.extend(true, kendo.ui.FilterMultiCheck.prototype.options.messages,{
  "checkAll": "Selecionar Tudo",
  "clear": "Limpar",
  "filter": "Filtrar",
  "search": "Pesquisar"
});
}

/* Gantt messages */

if (kendo.ui.Gantt) {
kendo.ui.Gantt.prototype.options.messages =
$.extend(true, kendo.ui.Gantt.prototype.options.messages,{
  "actions": {
    "addChild": "Adicionar Descendente",
    "append": "Adicionar Tarefa",
    "insertAfter": "Adicionar Abaixo",
    "insertBefore": "Adicionar Acima",
    "pdf": "Exportar para PDF"
  },
  "cancel": "Cancelar",
  "deleteDependencyWindowTitle": "Eliminar dependência",
  "deleteTaskWindowTitle": "Eliminar tarefa",
  "destroy": "Eliminar",
  "editor": {
    "assingButton": "Atribuir",
    "editorTitle": "Tarefa",
    "end": "Fim",
    "percentComplete": "Completo",
    "resources": "Recursos",
    "resourcesEditorTitle": "Recursos",
    "resourcesHeader": "Recursos",
    "start": "Início",
    "title": "Título",
    "unitsHeader": "Unidades"
  },
  "save": "Guardar",
  "views": {
    "day": "Dia",
    "end": "Fim",
    "month": "Mês",
    "start": "Início",
    "week": "Semana",
    "year": "Ano"
  }
});
}

/* Grid messages */

if (kendo.ui.Grid) {
kendo.ui.Grid.prototype.options.messages =
$.extend(true, kendo.ui.Grid.prototype.options.messages,{
  "commands": {
    "cancel": "Cancelar alterações",
    "canceledit": "Cancelar",
    "create": "Adicionar novo registo",
    "add": "Adicionar novo registo",
    "destroy": "Eliminar",
    "edit": "Editar",
    "excel": "Exportar para Excel",
    "pdf": "Exportar para PDF",
    "save": "Guardar alterações",
    "select": "Selecionar",
    "update": "Atualizar"
  },
  "editable": {
    "cancelDelete": "Cancelar",
    "confirmation": "Tem a certeza que pretende eliminar este registo?",
    "confirmDelete": "Eliminar"
  },
  "noRecords": "Nenhum registo disponível."
});
}

/* Groupable messages */

if (kendo.ui.Groupable) {
kendo.ui.Groupable.prototype.options.messages =
$.extend(true, kendo.ui.Groupable.prototype.options.messages,{
  "empty": "Arraste uma coluna para este espaço para agrupar pelo valor da mesma"
});
}

/* ImageEditor messages */

if (kendo.ui.ImageEditor) {
kendo.ui.ImageEditor.prototype.options.messages =
$.extend(true, kendo.ui.ImageEditor.prototype.options.messages,{
  "sidebarTools": "Ferramentas",
  "toolbar": {
    "open": "Abrir imagem",
    "save": "Guardar imagem",
    "undo": "Desfazer",
    "redo": "Refazer",
    "crop": "Recortar",
    "resize": "Redimensionar",
    "zoomIn": "Aumentar zoom",
    "zoomOut": "Diminuir zoom",
    "zoomDropdown": "Opções de zoom",
    "zoomFit": "Ajustar",
    "zoomFill": "Preencher"
  },
  "panes": {
    "crop": {
      "title": "Recortar",
      "aspectRatio": "Proporção",
      "aspectRatioItems": {
        "originalRatio": "Original",
        "1:1": "1:1",
        "3:2": "3:2",
        "4:3": "4:3",
        "5:4": "5:4",
        "7:5": "7:5",
        "16:9": "16:9",
        "custom": "Personalizado"
      },
      "orientation": "Orientação",
      "portrait": "Retrato",
      "landscape": "Paisagem"
    },
    "resize": {
      "title": "Redimensionar",
      "scaleUnit": "Unidade de escala",
      "pixels": "Píxeis",
      "percents": "Percentagem",
      "widthShort": "L",
      "heightShort": "A"
    },
    "rotate": {
      "title": "Rodar",
      "rotation": "Rotação",
      "rotateRight": "Rodar para a direita",
      "rotateLeft": "Rodar para a esquerda",
      "flipHorizontal": "Inverter horizontalmente",
      "flipVertical": "Inverter verticalmente",
      "rotateOptions": "Opções de rotação",
      "flipOptions": "Opções de inversão"
    },
    "adjustments": {
      "title": "Ajustes",
      "brightness": "Brilho",
      "contrast": "Contraste",
      "saturation": "Saturação",
      "hue": "Matiz",
      "exposure": "Exposição",
      "blur": "Desfocagem",
      "opacity": "Opacidade"
    },
    "filters": {
      "title": "Filtros",
      "none": "Nenhum",
      "blackAndWhite": "Preto e branco",
      "greyscale": "Escala de cinzentos",
      "sepia": "Sépia",
      "warm": "Quente",
      "cold": "Frio",
      "chrome": "Cromado",
      "invert": "Inverter",
      "monochrome": "Monocromático",
      "colorTemperature": "Temperatura de cor & ambiente",
      "colorReversal": "Inversão de cores"
    },
    "redaction": {
      "titleBlur": "Desfocar",
      "titlePixelate": "Pixelizar",
      "blur": "Desfocar",
      "pixelate": "Pixelizar",
      "shape": "Forma da ferramenta de seleção",
      "rectangular": "Retangular",
      "elliptical": "Elíptica",
      "intensity": "Intensidade",
      "blurIntensity": "Intensidade da desfocagem",
      "pixelateIntensity": "Intensidade da pixelização",
      "rotation": "Rotação",
      "mode": "Ferramenta de ocultação"
    },
    "text": {
      "title": "Texto",
      "fontFamily": "Tipo de letra",
      "fontSize": "Tamanho da letra",
      "alignment": "Alinhamento",
      "format": "Formatação",
      "fillColor": "Cor de preenchimento",
      "textOpacity": "Opacidade do texto",
      "alignHorizontal": "Alinhamento horizontal",
      "alignVertical": "Alinhamento vertical",
      "rotation": "Rotação",
      "rotateOptions": "Opções de rotação",
      "flipOptions": "Opções de inversão",
      "alignLeft": "Alinhar à esquerda",
      "alignCenter": "Centrar",
      "alignRight": "Alinhar à direita",
      "alignTop": "Alinhar ao topo",
      "alignMiddle": "Alinhar ao meio",
      "alignBottom": "Alinhar ao fundo",
      "bold": "Negrito",
      "italic": "Itálico",
      "underline": "Sublinhado",
      "strikethrough": "Rasurado",
      "uppercase": "Maiúsculas",
      "lowercase": "Minúsculas",
      "rotateRight": "Rodar para a direita",
      "rotateLeft": "Rodar para a esquerda",
      "flipHorizontal": "Inverter horizontalmente",
      "flipVertical": "Inverter verticalmente",
      "placeholder": "Adicione o seu texto"
    },
    "shapes": {
      "title": "Formas e linhas",
      "mode": "Forma ou linha",
      "shape": "Forma",
      "line": "Linha",
      "type": "Tipo",
      "square": "Quadrado",
      "rectangle": "Retângulo",
      "circle": "Círculo",
      "oval": "Oval",
      "triangle": "Triângulo",
      "star": "Estrela",
      "heart": "Coração",
      "diamond": "Losango",
      "hexagon": "Hexágono",
      "pentagon": "Pentágono",
      "arrow": "Seta",
      "strokeColor": "Cor do contorno",
      "strokeWidth": "Espessura do contorno",
      "fillColor": "Cor de preenchimento",
      "textColor": "Cor do texto",
      "strokeType": "Tipo de contorno",
      "solid": "Contínuo",
      "dashed": "Tracejado",
      "dotted": "Pontilhado",
      "startPoint": "Ponto inicial",
      "endPoint": "Ponto final",
      "none": "Nenhum",
      "opacity": "Opacidade",
      "fontFamily": "Tipo de letra",
      "fontSize": "Tamanho da letra",
      "alignment": "Alinhamento",
      "format": "Formatação",
      "alignHorizontal": "Alinhamento horizontal",
      "alignVertical": "Alinhamento vertical",
      "rotation": "Rotação",
      "rotateOptions": "Opções de rotação",
      "flipOptions": "Opções de inversão",
      "alignLeft": "Alinhar à esquerda",
      "alignCenter": "Centrar",
      "alignRight": "Alinhar à direita",
      "alignTop": "Alinhar ao topo",
      "alignMiddle": "Alinhar ao meio",
      "alignBottom": "Alinhar ao fundo",
      "bold": "Negrito",
      "italic": "Itálico",
      "underline": "Sublinhado",
      "strikethrough": "Rasurado",
      "uppercase": "Maiúsculas",
      "lowercase": "Minúsculas",
      "rotateRight": "Rodar para a direita",
      "rotateLeft": "Rodar para a esquerda",
      "flipHorizontal": "Inverter horizontalmente",
      "flipVertical": "Inverter verticalmente"
    },
    "frames": {
      "title": "Moldura",
      "frameStyle": "Estilo da moldura",
      "none": "Nenhum",
      "single": "Simples",
      "multiple": "Múltiplo",
      "imageRoundness": "Arredondamento da imagem",
      "frameThickness": "Espessura da moldura",
      "frameRoundness": "Arredondamento da moldura",
      "strokeType": "Tipo de contorno",
      "strokeColor": "Cor do contorno",
      "offset": "Deslocamento",
      "framesAmount": "Número de molduras",
      "solid": "Contínuo",
      "dashed": "Tracejado"
    },
    "shadow": {
      "title": "Sombra",
      "position": "Posição",
      "positionX": "Posição X",
      "positionY": "Posição Y",
      "blur": "Desfocagem",
      "spread": "Expansão",
      "color": "Cor",
      "opacity": "Opacidade"
    }
  },
  "common": {
    "width": "Largura",
    "height": "Altura",
    "cancel": "Cancelar",
    "close": "Fechar",
    "confirm": "Confirmar",
    "apply": "Aplicar",
    "reset": "Repor",
    "insert": "Inserir",
    "remove": "Remover",
    "lockAspectRatio": "Bloquear proporção"
  },
  "unsupportedFormat": {
    "title": "Formato de ficheiro n?o suportado",
    "text": "O formato de ficheiro selecionado n?o ? suportado. Tente novamente com um ficheiro {0}.",
    "browseFiles": "Procurar ficheiros"
  },
  "failedUpload": {
    "title": "N?o foi poss?vel carregar a imagem",
    "text": "Tente novamente com outra imagem."
  },
  "unsavedChanges": {
    "title": "Alterações não guardadas",
    "text": "Tem alterações não guardadas. Clique em Confirmar para as guardar.",
    "discard": "Descartar",
    "confirm": "Confirmar"
  },
  "deleteAnnotation": {
    "title": "Eliminar anotação",
    "text": "Está prestes a eliminar esta anotação.",
    "cancel": "Cancelar",
    "confirm": "Eliminar"
  },
  "deleteImage": {
    "title": "Eliminar imagem",
    "text": "Está prestes a eliminar esta imagem.",
    "cancel": "Cancelar",
    "confirm": "Eliminar"
  },
  "floatingToolbar": {
    "label": "Ações da seleção",
    "duplicate": "Duplicar",
    "edit": "Editar",
    "flipHorizontal": "Inverter horizontalmente",
    "flipVertical": "Inverter verticalmente",
    "delete": "Eliminar",
    "download": "Transferir",
    "deleteImage": "Eliminar imagem"
  },
  "export": {
    "title": "Exportar imagem",
    "fileName": "Nome do ficheiro",
    "fileFormat": "Formato do ficheiro",
    "fileSize": "Tamanho do ficheiro:",
    "exportButton": "Exportar"
  },
  "placeholder": {
    "title": "Pronto para criar?",
    "text": "Carregue um ficheiro JPEG, PNG ou WebP para desbloquear todas as capacidades do editor de imagens.",
    "buttonText": "Carregar imagem"
  }
});
}

/* NumericTextBox messages */

if (kendo.ui.NumericTextBox) {
kendo.ui.NumericTextBox.prototype.options =
$.extend(true, kendo.ui.NumericTextBox.prototype.options,{
  "upArrowText": "Aumentar valor",
  "downArrowText": "Diminuir valor"
});
}

/* Pager messages */

if (kendo.ui.Pager) {
kendo.ui.Pager.prototype.options.messages =
$.extend(true, kendo.ui.Pager.prototype.options.messages,{
  "allPages": "Tudo",
  "display": "Registos {0} - {1} de {2}",
  "empty": "Sem registos para apresentar.",
  "page": "Página",
  "of": "de {0}",
  "itemsPerPage": "itens por página",
  "first": "Ir para a primeira página",
  "previous": "Ir para a página anterior",
  "next": "Ir para a próxima página",
  "last": "Ir para a última página",
  "refresh": "Atualizar",
  "morePages": "Mais páginas"
});
}

/* TreeListPager messages */

if (kendo.ui.TreeListPager) {
kendo.ui.TreeListPager.prototype.options.messages =
$.extend(true, kendo.ui.TreeListPager.prototype.options.messages,{
  "allPages": "Tudo",
  "display": "Registos {0} - {1} de {2}",
  "empty": "Sem registos para apresentar.",
  "page": "Página",
  "of": "de {0}",
  "itemsPerPage": "itens por página",
  "first": "Ir para a primeira página",
  "previous": "Ir para a página anterior",
  "next": "Ir para a próxima página",
  "last": "Ir para a última página",
  "refresh": "Atualizar",
  "morePages": "Mais páginas"
});
}

/* PivotGrid messages */

if (kendo.ui.PivotGrid) {
kendo.ui.PivotGrid.prototype.options.messages =
$.extend(true, kendo.ui.PivotGrid.prototype.options.messages,{
  "measureFields": "Largue campos de dados aqui",
  "columnFields": "Largue campos de colunas aqui",
  "rowFields": "Largue campos de linhas aqui"
});
}

/* PivotFieldMenu messages */

if (kendo.ui.PivotFieldMenu) {
kendo.ui.PivotFieldMenu.prototype.options.messages =
$.extend(true, kendo.ui.PivotFieldMenu.prototype.options.messages,{
  "info": "mostrar itens com valor que:",
  "filterFields": "Filtro de Campos",
  "filter": "Filtrar",
  "include": "Incluir Campos...",
  "title": "Campos a incluir",
  "clear": "Limpar",
  "ok": "Ok",
  "cancel": "Cancelar",
  "operators": {
    "contains": "Contém",
    "doesnotcontain": "Não contém",
    "startswith": "Começa com",
    "endswith": "Termina com",
    "eq": "É igual a",
    "neq": "Não é igual a"
  }
});
}

/* RecurrenceEditor messages */

if (kendo.ui.RecurrenceEditor) {
kendo.ui.RecurrenceEditor.prototype.options.messages =
$.extend(true, kendo.ui.RecurrenceEditor.prototype.options.messages,{
  "recurrenceEditorTitle": "Editor de recorrência",
  "removeRecurrence": "Remover recorrência",
  "cancel": "Cancelar",
  "update": "Guardar",
  "frequencies": {
    "never": "Nunca",
    "hourly": "A cada hora",
    "daily": "Diariamente",
    "weekly": "Semanalmente",
    "monthly": "Mensalmente",
    "yearly": "Anualmente"
  },
  "hourly": {
    "repeatEvery": "Repetir a cada",
    "interval": " hora(s)"
  },
  "daily": {
    "repeatEvery": "Repetir a cada",
    "interval": " dia(s)"
  },
  "weekly": {
    "interval": " semana(s)",
    "repeatEvery": "Repetir a cada",
    "repeatOn": "Repetir em"
  },
  "monthly": {
    "repeatEvery": "Repetir a cada",
    "repeatOn": "Repetir em",
    "interval": " mês(es)",
    "day": "Dia "
  },
  "yearly": {
    "repeatEvery": "Repetir a cada",
    "repeatOn": "Repetir em",
    "interval": " ano(s)",
    "of": " de "
  },
  "end": {
    "label": "Fim",
    "mobileLabel": "Fim",
    "never": "Nunca",
    "after": "Depois",
    "occurrence": " ocorrência(s)",
    "on": "Em "
  },
  "offsetPositions": {
    "first": "primeiro",
    "second": "segundo",
    "third": "terceiro",
    "fourth": "quarto",
    "last": "último"
  },
  "weekdays": {
    "day": "dia",
    "weekday": "semana",
    "weekend": "fim de semana"
  },
  "makeRecurring": "Tornar recorrente",
  "editRecurring": "Editar recorrência",
  "summary": {
    "on": "na",
    "onThe": "na",
    "onDay": "no dia",
    "until": "até"
  }
});
}

/* Scheduler messages */

if (kendo.ui.Scheduler) {
kendo.ui.Scheduler.prototype.options.messages =
$.extend(true, kendo.ui.Scheduler.prototype.options.messages,{
  "allDay": "todo o dia",
  "date": "Data",
  "event": "Evento",
  "search": "Pesquisa...",
  "time": "Hora",
  "showFullDay": "Mostrar dia completo",
  "showWorkDay": "Mostrar horário de trabalho",
  "today": "Hoje",
  "create": "Novo evento",
  "save": "Guardar",
  "cancel": "Cancelar",
  "destroy": "Eliminar",
  "quickCreate": {
    "save": "Guardar",
    "moreOptions": "Mais opções",
    "cancel": "Cancelar"
  },
  "eventOverview": {
    "edit": "Editar",
    "destroy": "Eliminar",
    "editRecurring": "Editar este evento ou a série de ocorrências",
    "destroyRecurring": "Eliminar este evento ou a série de ocorrências"
  },
  "resetSeries": "Redefinir série",
  "deleteWindowTitle": "Eliminar evento",
  "ariaSlotLabel": "Selecionado entre {0:t} e {1:t}",
  "ariaEventLabel": "{0} em {1:D} às {2:t}",
  "editable": {
    "confirmation": "Tem a certeza que quer eliminar este evento?"
  },
  "views": {
    "day": "Dia",
    "week": "Semana",
    "workWeek": "Semana de Trabalho",
    "agenda": "Agenda",
    "month": "Mês"
  },
  "recurrenceMessages": {
    "deleteWindowTitle": "Eliminar item recorrente",
    "deleteWindowOccurrence": "Eliminar este evento",
    "deleteWindowSeries": "Eliminar série de ocorrências",
    "editWindowTitle": "Editar Item Recorrente",
    "editWindowOccurrence": "Editar este evento",
    "editWindowSeries": "Editar série de ocorrências",
    "deleteRecurring": "Quer eliminar só esta ocorrência ou toda a série de ocorrências?",
    "deleteRecurringConfirmation": "Tem a certeza de que pretende eliminar esta ocorrência do evento?",
    "deleteSeriesConfirmation": "Tem a certeza de que pretende eliminar toda a série?",
    "resetSeriesConfirmation": "Tem a certeza de que pretende redefinir toda a série?",
    "editRecurring": "Quer editar só esta ocorrência ou toda a série de ocorrências?"
  },
  "editor": {
    "title": "Titulo",
    "start": "Início",
    "end": "Fim",
    "allDayEvent": "Evento todo o dia",
    "description": "Descrição",
    "descriptionPlaceholder": "Adicionar descrição",
    "from": "de",
    "to": "até",
    "cancelTimezoneReset": "Não",
    "resetTimezone": "Sim",
    "resetTimezoneConfirmation": "Tem a certeza de que pretende redefinir o fuso horário?",
    "resetTimezoneWindowTitle": "Redefinir fuso horário",
    "repeat": "Repetição",
    "timezone": "Fuso Horário",
    "startTimezone": "Início do fuso horário",
    "endTimezone": "Fim do fuso horário",
    "separateTimezones": "Usar fusos horários de início e fim separados",
    "timezoneEditorTitle": "Fusos Horários",
    "timezoneEditorButton": "Fuso horário",
    "timezoneTitle": "Fusos Horários",
    "noTimezone": "Sem fuso horário",
    "editorTitle": "Evento",
    "newEvent": "Novo evento",
    "editEvent": "Editar evento"
  }
});
}

/* Spreadsheet messages */

if (kendo.spreadsheet && kendo.spreadsheet.messages.borderPalette) {
kendo.spreadsheet.messages.borderPalette =
$.extend(true, kendo.spreadsheet.messages.borderPalette,{
  "allBorders": "Todas as bordas",
  "insideBorders": "Bordas interiores",
  "insideHorizontalBorders": "Bordas interiores horizontais",
  "insideVerticalBorders": "Bordas interiores verticais",
  "outsideBorders": "Bordas exteriores",
  "leftBorder": "Borda esquerda",
  "topBorder": "Borda superior",
  "rightBorder": "Borda direita",
  "bottomBorder": "Borda inferior",
  "noBorders": "Sem bordas",
  "reset": "Reiniciar cor",
  "customColor": "Personalizar cor...",
  "apply": "Aplicar",
  "cancel": "Cancelar"
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.dialogs) {
kendo.spreadsheet.messages.dialogs =
$.extend(true, kendo.spreadsheet.messages.dialogs,{
  "apply": "Aplicar",
  "save": "Guardar",
  "cancel": "Cancelar",
  "remove": "Remover",
  "retry": "Tentar Novamente",
  "revert": "Reverter",
  "okText": "OK",
  "formatCellsDialog": {
    "title": "Formatar",
    "categories": {
      "number": "Número",
      "currency": "Moeda",
      "date": "Data"
      }
  },
  "fontFamilyDialog": {
    "title": "Tipo de Letra"
  },
  "fontSizeDialog": {
    "title": "Tamanho da Letra"
  },
  "bordersDialog": {
    "title": "Bordas"
  },
  "alignmentDialog": {
    "title": "Alinhamento de texto",
    "buttons": {
     "justifyLeft": "Alinhar à esquerda",
     "justifyCenter": "Centro",
     "justifyRight": "Alinhar à direita",
     "justifyFull": "Justificar",
     "alignTop": "Alinhar ao topo",
     "alignMiddle": "Alinhar ao centro",
     "alignBottom": "Alinhar ao fundo"
    }
  },
  "mergeDialog": {
    "title": "Unir Células",
    "buttons": {
      "mergeCells": "Unir tudo",
      "mergeHorizontally": "Unir horizontalmente",
      "mergeVertically": "Unir verticalmente",
      "unmerge": "Desunir"
    }
  },
  "freezeDialog": {
    "title": "Congelar painéis",
    "buttons": {
      "freezePanes": "Congelar painéis",
      "freezeRows": "Congelar linhas",
      "freezeColumns": "Congelar colunas",
      "unfreeze": "Descongelar painéis"
    }
  },
  "validationDialog": {
    "title": "Validação de Dados",
    "hintMessage": "Por favor indique um valor {1} válido {0}.",
    "hintTitle": "Validação {0}",
    "criteria": {
      "any": "Qualquer valor",
      "number": "Número",
      "text": "Texto",
      "date": "Data",
      "custom": "Personalizar Fórmula",
      "list": "Lista"
    },
    "comparers": {
      "greaterThan": "maior que",
      "lessThan": "menor que",
      "between": "entre",
      "notBetween": "não entre",
      "equalTo": "igual a",
      "notEqualTo": "não igual a",
      "greaterThanOrEqualTo": "maior que ou igual a",
      "lessThanOrEqualTo": "menor que ou igual a"
    },
    "comparerMessages": {
      "greaterThan": "maior que {0}",
      "lessThan": "menor que {0}",
      "between": "entre {0} e {1}",
      "notBetween": "não entre {0} e {1}",
      "equalTo": "igual a {0}",
      "notEqualTo": "não igual a {0}",
      "greaterThanOrEqualTo": "maior que ou igual a {0}",
      "lessThanOrEqualTo": "menor que ou igual a {0}",
      "custom": "que satisfaça a fórmula: {0}"
    },
    "labels": {
      "criteria": "Critério",
      "comparer": "Comparador",
      "min": "Min",
      "max": "Max",
      "value": "Valor",
      "start": "Inicio",
      "end": "Fim",
      "onInvalidData": "Quando dados inválidos",
      "rejectInput": "Rejeitar entrada",
      "showWarning": "Mostrar aviso",
      "showHint": "Mostrar dica",
      "hintTitle": "Título da dica",
      "hintMessage": "Mensagem da dica",
      "ignoreBlank": "Ignorar brancos"
    },
    "placeholders": {
      "typeTitle": "Digite o título",
      "typeMessage": "Digite a mensagem"
    }
  },
  "exportAsDialog": {
    "title": "Exportar...",
    "labels": {
      "fileName": "Nome do ficheiro",
      "saveAsType": "Guardar como tipo",
      "exportArea": "Exportar",
      "paperSize": "Dimensão do papel",
      "margins": "Margens",
      "orientation": "Orientação",
      "print": "Imprimir",
      "guidelines": "Guias",
      "center": "Centrar",
      "horizontally": "Horizontalmente",
      "vertically": "Verticalmente"
    }
  },
  "modifyMergedDialog": {
    "errorMessage": "Não pode fazer parte de uma célula unida."
  },
  "useKeyboardDialog": {
    "title": "Copiar e colar",
    "errorMessage": "Estas ações não podem ser invocadas pelo menu. Por favor use antes os atalhos do teclado:",
    "labels": {
      "forCopy": "para copiar",
      "forCut": "para cortar",
      "forPaste": "para colar"
    }
  },
  "unsupportedSelectionDialog": {
    "errorMessage": "Esta ação não pode ser efectuada em seleções múltiplas."
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.filterMenu) {
kendo.spreadsheet.messages.filterMenu =
$.extend(true, kendo.spreadsheet.messages.filterMenu,{
  "sortAscending": "Ordenar intervalo de A a Z",
  "sortDescending": "Ordenar intervalo de Z a A",
  "filterByValue": "Filtrar por valor",
  "filterByCondition": "Filtrar por condição",
  "apply": "Aplicar",
  "search": "Pesquisar",
  "addToCurrent": "Adicionar à seleção atual",
  "clear": "Limpar",
  "blanks": "(Brancos)",
  "operatorNone": "Nenhum",
  "and": "E",
  "or": "OU",
  "operators": {
    "string": {
      "contains": "Texto contém",
      "doesnotcontain": "Texto não contém",
      "startswith": "Texto começa com",
      "endswith": "Texto termina com"
    },
    "date": {
      "eq": "Data é",
      "neq": "Data não é",
      "lt": "Data é anterior",
      "gt": "Data é posterior"
    },
    "number": {
      "eq": "É igual a",
      "neq": "Não é igual a",
      "gte": "É maior que ou igual a",
      "gt": "É maior que",
      "lte": "É menor que ou igual a",
      "lt": "É menor que"
    }
  }
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.toolbar) {
kendo.spreadsheet.messages.toolbar =
$.extend(true, kendo.spreadsheet.messages.toolbar,{
  "addColumnLeft": "Adicionar coluna à esquerda",
  "addColumnRight": "Adicionar coluna à direita",
  "addRowAbove": "Adicionar linha acima",
  "addRowBelow": "Adicionar linha abaixo",
  "alignment": "Alinhmento",
  "alignmentButtons": {
    "justifyLeft": "Alinhar à esquerda",
    "justifyCenter": "Centrar",
    "justifyRight": "Alinhar à direita",
    "justifyFull": "Justificar",
    "alignTop": "Alinhar ao topo",
    "alignMiddle": "Alinhar ao meio",
    "alignBottom": "Alinhar ao fundo"
  },
  "backgroundColor": "Fundo",
  "bold": "Negrito",
  "borders": "Bordas",
  "colorPicker": {
    "reset": "Repôr cor",
    "customColor": "Personalizar cor..."
  },
  "copy": "Copiar",
  "cut": "Cortar",
  "deleteColumn": "Eliminar coluna",
  "deleteRow": "Eliminar linha",
  "excelImport": "Importar de Excel...",
  "filter": "Filtrar",
  "fontFamily": "Tipo de letra",
  "fontSize": "Tamanho da letra",
  "format": "Personalizar formatação...",
  "formatTypes": {
    "automatic": "Automático",
    "number": "Número",
    "percent": "Percentagem",
    "financial": "Financeiro",
    "currency": "Moeda",
    "date": "Data",
    "time": "Hora",
    "dateTime": "Data e hora",
    "duration": "Duração",
    "moreFormats": "Mais formatos..."
  },
  "formatDecreaseDecimal": "Decrementar decimais",
  "formatIncreaseDecimal": "Incrementar decimais",
  "freeze": "Congelar painéis",
  "freezeButtons": {
    "freezePanes": "Congelar paineis",
    "freezeRows": "Congelar linhas",
    "freezeColumns": "Congelar colunas",
    "unfreeze": "Descongelar painéis"
  },
  "italic": "Itálico",
  "merge": "Unir células",
  "mergeButtons": {
    "mergeCells": "Unir tudo",
    "mergeHorizontally": "Unir horizontalmente",
    "mergeVertically": "Unir verticalmente",
    "unmerge": "Desunir"
  },
  "open": "Abrir...",
  "paste": "Colar",
  "quickAccess": {
    "redo": "Refazer",
    "undo": "Desfazer"
  },
  "saveAs": "Guardar como...",
  "sortAsc": "Ordenação ascendente",
  "sortDesc": "Ordenação descendente",
  "sortButtons": {
    "sortSheetAsc": "Ordenar folha de A a Z",
    "sortSheetDesc": "Ordenar folha de Z a A",
    "sortRangeAsc": "Ordenar folha de A a Z",
    "sortRangeDesc": "Ordenar folha de Z a A"
  },
  "textColor": "Cor do Texto",
  "textWrap": "Quebrar texto",
  "underline": "Sublinhado",
  "validation": "Validação de dados..."
});
}

if (kendo.spreadsheet && kendo.spreadsheet.messages.view) {
kendo.spreadsheet.messages.view =
$.extend(true, kendo.spreadsheet.messages.view,{
  "errors": {
    "shiftingNonblankCells": "Não é possível inserir células devido a possível perda de dados. Escolha outra localização para inserir ou elimine os dados do final da sua folha de dados.",
    "filterRangeContainingMerges": "Não é possível criar um filtro dentro de um intervalo contendo uniões",
    "validationError": "O valor que indicou viola as regras de validação definidas na célula."
  },
  "tabs": {
    "home": "Início",
    "insert": "Inserir",
    "data": "Dados"
  }
});
}

/* Slider messages */

if (kendo.ui.Slider) {
kendo.ui.Slider.prototype.options =
$.extend(true, kendo.ui.Slider.prototype.options,{
  "increaseButtonTitle": "Incrementar",
  "decreaseButtonTitle": "Decrementar"
});
}

/* TreeList messages */

if (kendo.ui.TreeList) {
kendo.ui.TreeList.prototype.options.messages =
$.extend(true, kendo.ui.TreeList.prototype.options.messages,{
  "noRows": "Sem registos para mostrar",
  "loading": "A carregar...",
  "requestFailed": "Pedido falhado.",
  "retry": "Repetir",
  "commands": {
      "edit": "Editar",
      "update": "Atualizar",
      "canceledit": "Cancelar",
      "create": "Adicionar novo registo",
      "createchild": "Adicionar registo descendente",
      "destroy": "Eliminar",
      "excel": "Exportar para Excel",
      "pdf": "Exportar para PDF"
  }
});
}

/* TreeView messages */

if (kendo.ui.TreeView) {
kendo.ui.TreeView.prototype.options.messages =
$.extend(true, kendo.ui.TreeView.prototype.options.messages,{
  "loading": "A carregar...",
  "requestFailed": "O pedido falhou.",
  "retry": "Repetir"
});
}

/* Upload messages */

if (kendo.ui.Upload) {
kendo.ui.Upload.prototype.options.localization =
$.extend(true, kendo.ui.Upload.prototype.options.localization,{
  "select": "Selecionar ficheiros...",
  "cancel": "Cancelar",
  "retry": "Repetir",
  "remove": "Remover",
  "uploadSelectedFiles": "Submeter ficheiros",
  "dropFilesHere": "largue ficheiros aqui para submeter",
  "statusUploading": "a enviar",
  "statusUploaded": "submetido",
  "statusWarning": "aviso",
  "statusFailed": "falhou",
  "headerStatusUploading": "Enviando...",
  "headerStatusUploaded": "Feito"
});
}

/* Validator messages */

if (kendo.ui.Validator) {
kendo.ui.Validator.prototype.options.messages =
$.extend(true, kendo.ui.Validator.prototype.options.messages,{
  "required": "{0} é obrigatório",
  "pattern": "{0} não é válido",
  "min": "{0} deve ser maior ou igual a {1}",
  "max": "{0} deve ser menor ou igual a {1}",
  "step": "{0} não é válido",
  "email": "{0} não é um email válido",
  "url": "{0} não é um endereço web válido",
  "date": "{0} não é uma data válida",
  "dateCompare": "A data final deve ser posterior à data inicial"
});
}

/* Dialog */

if (kendo.ui.Dialog) {
kendo.ui.Dialog.prototype.options.messages =
$.extend(true, kendo.ui.Dialog.prototype.options.localization, {
  "close": "Fechar"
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
  "cancel": "Cancelar"
});
}

/* Prompt */
if (kendo.ui.Prompt) {
kendo.ui.Prompt.prototype.options.messages =
$.extend(true, kendo.ui.Prompt.prototype.options.localization, {
  "okText": "OK",
  "cancel": "Cancelar"
});
}

/* ColorGradient messages */

if (kendo.ui.ColorGradient) {

    kendo.ui.ColorGradient.prototype.options.messages =
        $.extend(true, kendo.ui.ColorGradient.prototype.options.messages, {
            "contrastRatio": "Rácio de contraste:",
            "fail": "Falha",
            "pass": "Aprovado",
            "hex": "HEX",
            "toggleFormat": "Alternar formato",
            "red": "Vermelho",
            "green": "Verde",
            "blue": "Azul",
            "alpha": "Alfa"
        });

}

/* DateRangePicker messages */

if (kendo.ui.DateRangePicker) {

    kendo.ui.DateRangePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateRangePicker.prototype.options.messages, {
            "startLabel": "Início",
            "endLabel": "Fim"
        });

}

/* FileManager messages */

if (kendo.ui.FileManager) {

    kendo.ui.FileManager.prototype.options.messages =
        $.extend(true, kendo.ui.FileManager.prototype.options.messages, {
            "toolbar": {
                "createFolder": "Nova pasta",
                "upload": "Carregar",
                "sortDirection": "Direção de ordenação",
                "sortDirectionAsc": "Ascendente",
                "sortDirectionDesc": "Descendente",
                "sortField": "Ordenar por",
                "nameField": "Nome",
                "sizeField": "Tamanho",
                "typeField": "Tipo",
                "dateModifiedField": "Data de modificação",
                "dateCreatedField": "Data de criação",
                "listView": "Vista de lista",
                "gridView": "Vista de grelha",
                "search": "Pesquisar",
                "details": "Detalhes",
                "detailsChecked": "Sim",
                "detailsUnchecked": "Não",
                "Delete": "Eliminar",
                "Rename": "Renomear"
            },
            "views": {
                "nameField": "Nome",
                "sizeField": "Tamanho",
                "typeField": "Tipo",
                "dateModifiedField": "Data de modificação",
                "dateCreatedField": "Data de criação",
                "items": "itens"
            },
            "dialogs": {
                "upload": {
                    "title": "Carregar ficheiros",
                    "clear": "Limpar",
                    "done": "Concluído"
                },
                "moveConfirm": {
                    "title": " ",
                    "content": "<p class='k-text-center'>Pretende mover ou copiar os ficheiros selecionados?</p>",
                    "okText": "Copiar",
                    "cancel": "Mover",
                    "close": "Fechar"
                },
                "deleteConfirm": {
                    "title": "Confirmar eliminação",
                    "content": "<p class='k-text-center'>Tem a certeza de que pretende eliminar os ficheiros selecionados?<br/>Esta ação não pode ser anulada.</p>",
                    "okText": "Eliminar",
                    "cancel": "Cancelar",
                    "close": "Fechar"
                },
                "renamePrompt": {
                    "title": "Renomear",
                    "content": "<p class='k-text-center'>Introduza um novo nome de ficheiro</p>",
                    "okText": "Renomear",
                    "cancel": "Cancelar",
                    "close": "Fechar"
                }
            },
            "previewPane": {
                "noFileSelected": "Nenhum ficheiro selecionado",
                "extension": "Tipo",
                "size": "Tamanho",
                "created": "Data de criação",
                "createdUtc": "Data de criação (UTC)",
                "modified": "Data de modificação",
                "modifiedUtc": "Data de modificação (UTC)",
                "items": "itens"
            }
        });

}

/* TaskBoard messages */

if (kendo.ui.TaskBoard) {

    kendo.ui.TaskBoard.prototype.options.messages =
        $.extend(true, kendo.ui.TaskBoard.prototype.options.messages, {
            "edit": "Editar",
            "createNewCard": "Novo cartão",
            "create": "Criar",
            "search": "Pesquisar",
            "previewCard": "Pré-visualizar cartão",
            "addCard": "Adicionar cartão",
            "editCard": "Editar cartão",
            "deleteCard": "Eliminar cartão",
            "addColumn": "Adicionar coluna",
            "editColumn": "Editar coluna",
            "deleteColumn": "Eliminar coluna",
            "close": "Fechar",
            "cancel": "Cancelar",
            "delete": "Eliminar",
            "saveChanges": "Guardar alterações",
            "title": "Título:",
            "description": "Descrição:",
            "newColumn": "Nova coluna",
            "deleteColumnConfirm": "Tem a certeza de que pretende eliminar esta coluna?",
            "deleteCardConfirm": "Tem a certeza de que pretende eliminar este cartão?"
        });

}

/* MediaPlayer messages */

if (kendo.ui.MediaPlayer) {

    kendo.ui.MediaPlayer.prototype.options.messages =
        $.extend(true, kendo.ui.MediaPlayer.prototype.options.messages, {
            "pause": "Pausa",
            "play": "Reproduzir",
            "mute": "Silenciar",
            "unmute": "Ativar som",
            "quality": "Qualidade",
            "fullscreen": "Ecrã inteiro"
        });

}

/* PivotConfiguratorV2 messages */

if (kendo.ui.PivotConfiguratorV2) {

    kendo.ui.PivotConfiguratorV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotConfiguratorV2.prototype.options.messages, {
            "title": "Definições",
            "cancelButtonText": "Cancelar",
            "applyButtonText": "Aplicar",
            "measures": "Selecione campos para começar",
            "columns": "Selecione campos para começar",
            "rows": "Selecione campos para começar"
        });

}

/* PivotFieldMenuV2 messages */

if (kendo.ui.PivotFieldMenuV2) {

    kendo.ui.PivotFieldMenuV2.prototype.options.messages =
        $.extend(true, kendo.ui.PivotFieldMenuV2.prototype.options.messages, {
            "apply": "Aplicar",
            "sortAscending": "Ordem ascendente",
            "sortDescending": "Ordem descendente",
            "filterFields": "Filtro de campos",
            "filter": "Filtrar",
            "include": "Incluir campos...",
            "clear": "Limpar",
            "reset": "Repor",
            "moveToColumns": "Mover para colunas",
            "moveToRows": "Mover para linhas",
            "movePrevious": "Mover anterior",
            "moveNext": "Mover seguinte",
            "filterOperatorsDropDownLabel": "Operadores de filtro",
            "filterValueTextBoxLabel": "Valor do filtro",
            "operators": {
                "contains": "Contém",
                "doesnotcontain": "Não contém",
                "startswith": "Começa com",
                "endswith": "Termina com",
                "eq": "É igual a",
                "neq": "Não é igual a"
            }
        });

}

/* MobileRecurrenceEditor messages */

if (kendo.ui.MobileRecurrenceEditor) {

    kendo.ui.MobileRecurrenceEditor.prototype.options.messages =
        $.extend(true, kendo.ui.MobileRecurrenceEditor.prototype.options.messages, {
            "cancel": "Cancelar",
            "update": "Guardar",
            "endTitle": "Fim da recorrência",
            "repeatTitle": "Padrão de repetição",
            "headerTitle": "Repetir evento",
            "end": {
                "never": "Nunca",
                "after": "Após",
                "on": "Em"
            },
            "daily": {
                "interval": "dia(s)"
            },
            "weekly": {
                "interval": "semana(s)"
            },
            "monthly": {
                "interval": "mês(es)",
                "repeatBy": "Repetir por: ",
                "dayOfMonth": "Dia do mês",
                "dayOfWeek": "Dia da semana"
            },
            "yearly": {
                "interval": "ano(s)",
                "repeatBy": "Repetir por: ",
                "dayOfMonth": "Dia do mês",
                "dayOfWeek": "Dia da semana",
                "of": " de "
            },
            "endRule": {
                "after": " ocorrência(s)",
                "on": "Em "
            }
        });

}

/* ListBox messaages */

/* ListBox messaages */

if (kendo.ui.ListBox) {

    kendo.ui.ListBox.prototype.options.messages =
        $.extend(true, kendo.ui.ListBox.prototype.options.messages, {
            "tools": {
                "remove": "Remover",
                "moveUp": "Mover para cima",
                "moveDown": "Mover para baixo",
                "transferTo": "Transferir para",
                "transferFrom": "Transferir de",
                "transferAllTo": "Transferir tudo para",
                "transferAllFrom": "Transferir tudo de"
            }
        });

}

/* kendo.ui.progress method */

if (kendo.ui.progress) {

    kendo.ui.progress.messages =
        $.extend(true, kendo.ui.progress.messages, {
            "loading": "A carregar..."
        });

}

/* TimePicker */

/* TimePicker */

if (kendo.ui.TimePicker) {

    kendo.ui.TimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.TimePicker.prototype.options.messages, {
            "set": "Definir",
            "cancel": "Cancelar",
            "hour": "hora",
            "minute": "minuto",
            "second": "segundo",
            "millisecond": "milissegundo",
            "now": "Agora"
        });

}

/* DateTimePicker */

/* DateTimePicker */

if (kendo.ui.DateTimePicker) {

    kendo.ui.DateTimePicker.prototype.options.messages =
        $.extend(true, kendo.ui.DateTimePicker.prototype.options.messages, {
            "set": "Definir",
            "cancel": "Cancelar",
            "hour": "hora",
            "minute": "minuto",
            "second": "segundo",
            "millisecond": "milissegundo",
            "now": "Agora",
            "date": "Data",
            "time": "Hora",
            "today": "Hoje",
            "weekColumnHeader": ""
        });

}

/* Calendar */

/* Calendar */

if (kendo.ui.Calendar) {

    kendo.ui.Calendar.prototype.options.messages =
        $.extend(true, kendo.ui.Calendar.prototype.options.messages, {
            "weekColumnHeader": "",
            "today": "Hoje",
            "navigateTo": "Navegar para: ",
            "parentViews": {
                "month": "Vista anual",
                "year": "Vista por década",
                "decade": "Vista por século"
            }
        });

}

/* DateInput */

/* DateInput */

if (kendo.ui.DateInput) {

    kendo.ui.DateInput.prototype.options.messages =
        $.extend(true, kendo.ui.DateInput.prototype.options.messages, {
            "year": "ano",
            "month": "mês",
            "day": "dia",
            "weekday": "dia da semana",
            "hour": "horas",
            "minute": "minutos",
            "second": "segundos",
            "dayperiod": "AM/PM"
        });

}

/* List messages */

if (kendo.ui.List) {

    kendo.ui.List.prototype.options.messages =
        $.extend(true, kendo.ui.List.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado."
        });

}

/* DropDownList messages */

if (kendo.ui.DropDownList) {

    kendo.ui.DropDownList.prototype.options.messages =
        $.extend(true, kendo.ui.DropDownList.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado."
        });

}

/* ComboBox messages */

if (kendo.ui.ComboBox) {

    kendo.ui.ComboBox.prototype.options.messages =
        $.extend(true, kendo.ui.ComboBox.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado."
        });

}

/* AutoComplete messages */

if (kendo.ui.AutoComplete) {

    kendo.ui.AutoComplete.prototype.options.messages =
        $.extend(true, kendo.ui.AutoComplete.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado."
        });

}

/* MultiColumnComboBox messages */

if (kendo.ui.MultiColumnComboBox) {

    kendo.ui.MultiColumnComboBox.prototype.options.messages =
        $.extend(true, kendo.ui.MultiColumnComboBox.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado."
        });

}

/* DropDownTree messages */

if (kendo.ui.DropDownTree) {

    kendo.ui.DropDownTree.prototype.options.messages =
        $.extend(true, kendo.ui.DropDownTree.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado.",
            "singleTag": "item(ns) selecionado(s)"
        });

}

/* MultiSelect messages */

if (kendo.ui.MultiSelect) {

    kendo.ui.MultiSelect.prototype.options.messages =
        $.extend(true, kendo.ui.MultiSelect.prototype.options.messages, {
            "clear": "limpar",
            "noData": "Nenhum dado encontrado.",
            "singleTag": "item(ns) selecionado(s)"
        });

}

/* Chat messages */

if (kendo.ui.Chat) {

    kendo.ui.Chat.prototype.options.messages =
        $.extend(true, kendo.ui.Chat.prototype.options.messages, {
            "placeholder": "Escreva uma mensagem...",
            "toggleButton": "Alternar barra de ferramentas",
            "sendButton": "Enviar"
        });

}

/* Wizard messages */

if (kendo.ui.Wizard) {

    kendo.ui.Wizard.prototype.options.messages =
        $.extend(true, kendo.ui.Wizard.prototype.options.messages, {
            "reset": "Repor",
            "previous": "Anterior",
            "next": "Seguinte",
            "done": "Concluído",
            "step": "Passo",
            "of": "de"
        });

}

/* PDFViewer messages */

/* PDFViewer messages */

if (kendo.ui.PDFViewer) {

    kendo.ui.PDFViewer.prototype.options.messages =
        $.extend(true, kendo.ui.PDFViewer.prototype.options.messages, {
            "defaultFileName": "Documento",
            "toolbar": {
                "zoom": {
                    "zoomLevel": "Nível de zoom",
                    "zoomOut": "Diminuir zoom",
                    "zoomIn": "Aumentar zoom",
                    "actualWidth": "Largura real",
                    "autoWidth": "Largura automática",
                    "fitToWidth": "Ajustar à largura",
                    "fitToPage": "Ajustar à página"
                },
                "open": "Abrir",
                "exportAs": "Exportar",
                "download": "Transferir",
                "pager": {
                    "first": "Ir para a primeira página",
                    "previous": "Ir para a página anterior",
                    "next": "Ir para a página seguinte",
                    "last": "Ir para a última página",
                    "of": "de",
                    "page": "página",
                    "pages": "páginas"
                },
                "print": "Imprimir",
                "toggleSelection": "Ativar seleção",
                "togglePan": "Ativar deslocamento",
                "search": "Pesquisar"
            },
            "errorMessages": {
                "notSupported": "Apenas ficheiros PDF são suportados.",
                "parseError": "Não foi possível processar o ficheiro PDF.",
                "notFound": "Ficheiro não encontrado.",
                "popupBlocked": "O popup está bloqueado pelo navegador."
            }
        });

}

/* Captcha messages */

if (kendo.ui.Captcha) {

    kendo.ui.Captcha.prototype.options.messages =
        $.extend(true, kendo.ui.Captcha.prototype.options.messages, {
            "reset": "Regenerar captcha",
            "audio": "Reproduzir áudio do captcha",
            "imageAlt": "Introduza o texto da imagem do captcha",
            "success": "Verificação bem-sucedida"
        });

}

/* OrgChart messages */

if (kendo.ui.OrgChart) {

    kendo.ui.OrgChart.prototype.options.messages =
        $.extend(true, kendo.ui.OrgChart.prototype.options.messages, {
            "label": "Organograma",
            "edit": "Editar",
            "create": "Criar",
            "destroy": "Eliminar",
            "destroyContent": "Tem a certeza de que pretende eliminar este item e os seus subordinados?",
            "destroyTitle": "Eliminar item",
            "cancel": "Cancelar",
            "save": "Guardar",
            "menuLabel": "Menu de edição",
            "uploadAvatar": "Carregar nova imagem",
            "parent": "Superior",
            "name": "Nome",
            "title": "Título",
            "none": "--Nenhum--",
            "expand": "Expandir",
            "collapse": "Recolher"
        });

}

/* Map messages */

if (kendo.dataviz.ui.Map) {

    kendo.dataviz.ui.Map.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Map.prototype.options.messages, {
            "tileTitle": "Título do mapa"
        });

}

/* Sankey messages */

if (kendo.dataviz.ui.Sankey) {

    kendo.dataviz.ui.Sankey.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Sankey.prototype.options.messages, {
            "tooltipUnits": "{0} Unidades"
        });

}

/* Chart messages */

if (kendo.dataviz.ui.Chart) {

    kendo.dataviz.ui.Chart.prototype.options.messages =
        $.extend(true, kendo.dataviz.ui.Chart.prototype.options.messages, {
            "noData": "Nenhum dado disponível"
        });

}


/* ToolCall messages */

if (kendo.ui.ToolCall) {
    kendo.ui.ToolCall.prototype.options.messages =
    $.extend(true, kendo.ui.ToolCall.prototype.options.messages,{
        "states": {
            "active": "Ativo",
            "completed": "Concluído",
            "awaitingApproval": "A aguardar aprovação",
            "error": "Erro"
        },
        "approve": "Aprovar",
        "reject": "Rejeitar",
        "parametersLabel": "Parâmetros",
        "resultLabel": "Resultado"
    });
}

/* Citation messages */

if (kendo.ui.Citation) {
    kendo.ui.Citation.prototype.options.messages =
    $.extend(true, kendo.ui.Citation.prototype.options.messages,{
        "previousSourceAction": "Fonte anterior",
        "nextSourceAction": "Fonte seguinte"
    });
}

/* Checkpoint messages */

if (kendo.ui.Checkpoint) {
    kendo.ui.Checkpoint.prototype.options.messages =
    $.extend(true, kendo.ui.Checkpoint.prototype.options.messages,{
        "startOver": "Recomeçar",
        "restore": "Restaurar ponto de controlo",
        "redo": "Refazer",
        "checkpointRestoredText": "Ponto de controlo restaurado"
    });
}

/* FloatingToolBar messages */

if (kendo.ui.FloatingToolBar) {
    kendo.ui.FloatingToolBar.prototype.options.messages =
    $.extend(true, kendo.ui.FloatingToolBar.prototype.options.messages,{
        "dragHandle": "Arraste para reposicionar",
        "movedUp": "Movido para cima",
        "movedDown": "Movido para baixo",
        "movedLeft": "Movido para a esquerda",
        "movedRight": "Movido para a direita"
    });
}

})(window.kendo.jQuery);