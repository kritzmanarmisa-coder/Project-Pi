// Office Open XML template for the annual detailed workbook.
const detailedTemplate={
  "docProps/app.xml": "<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\"><Application>Microsoft Excel Compatible / Openpyxl 3.1.5</Application><AppVersion>3.1</AppVersion></Properties>",
  "docProps/core.xml": "<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\"><dc:creator xmlns:dc=\"http://purl.org/dc/elements/1.1/\">openpyxl</dc:creator><dcterms:created xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"dcterms:W3CDTF\">2026-12-31T12:52:48Z</dcterms:created><dcterms:modified xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:type=\"dcterms:W3CDTF\">2026-12-31T12:52:48Z</dcterms:modified></cp:coreProperties>",
  "xl/theme/theme1.xml": "<?xml version=\"1.0\"?>\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\">\n  <a:themeElements>\n    <a:clrScheme name=\"Office\">\n      <a:dk1>\n        <a:sysClr val=\"windowText\" lastClr=\"000000\"/>\n      </a:dk1>\n      <a:lt1>\n        <a:sysClr val=\"window\" lastClr=\"FFFFFF\"/>\n      </a:lt1>\n      <a:dk2>\n        <a:srgbClr val=\"1F497D\"/>\n      </a:dk2>\n      <a:lt2>\n        <a:srgbClr val=\"EEECE1\"/>\n      </a:lt2>\n      <a:accent1>\n        <a:srgbClr val=\"4F81BD\"/>\n      </a:accent1>\n      <a:accent2>\n        <a:srgbClr val=\"C0504D\"/>\n      </a:accent2>\n      <a:accent3>\n        <a:srgbClr val=\"9BBB59\"/>\n      </a:accent3>\n      <a:accent4>\n        <a:srgbClr val=\"8064A2\"/>\n      </a:accent4>\n      <a:accent5>\n        <a:srgbClr val=\"4BACC6\"/>\n      </a:accent5>\n      <a:accent6>\n        <a:srgbClr val=\"F79646\"/>\n      </a:accent6>\n      <a:hlink>\n        <a:srgbClr val=\"0000FF\"/>\n      </a:hlink>\n      <a:folHlink>\n        <a:srgbClr val=\"800080\"/>\n      </a:folHlink>\n    </a:clrScheme>\n    <a:fontScheme name=\"Office\">\n      <a:majorFont>\n        <a:latin typeface=\"Cambria\"/>\n        <a:ea typeface=\"\"/>\n        <a:cs typeface=\"\"/>\n        <a:font script=\"Jpan\" typeface=\"&#xFF2D;&#xFF33; &#xFF30;&#x30B4;&#x30B7;&#x30C3;&#x30AF;\"/>\n        <a:font script=\"Hang\" typeface=\"&#xB9D1;&#xC740; &#xACE0;&#xB515;\"/>\n        <a:font script=\"Hans\" typeface=\"&#x5B8B;&#x4F53;\"/>\n        <a:font script=\"Hant\" typeface=\"&#x65B0;&#x7D30;&#x660E;&#x9AD4;\"/>\n        <a:font script=\"Arab\" typeface=\"Times New Roman\"/>\n        <a:font script=\"Hebr\" typeface=\"Times New Roman\"/>\n        <a:font script=\"Thai\" typeface=\"Tahoma\"/>\n        <a:font script=\"Ethi\" typeface=\"Nyala\"/>\n        <a:font script=\"Beng\" typeface=\"Vrinda\"/>\n        <a:font script=\"Gujr\" typeface=\"Shruti\"/>\n        <a:font script=\"Khmr\" typeface=\"MoolBoran\"/>\n        <a:font script=\"Knda\" typeface=\"Tunga\"/>\n        <a:font script=\"Guru\" typeface=\"Raavi\"/>\n        <a:font script=\"Cans\" typeface=\"Euphemia\"/>\n        <a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>\n        <a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>\n        <a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>\n        <a:font script=\"Thaa\" typeface=\"MV Boli\"/>\n        <a:font script=\"Deva\" typeface=\"Mangal\"/>\n        <a:font script=\"Telu\" typeface=\"Gautami\"/>\n        <a:font script=\"Taml\" typeface=\"Latha\"/>\n        <a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>\n        <a:font script=\"Orya\" typeface=\"Kalinga\"/>\n        <a:font script=\"Mlym\" typeface=\"Kartika\"/>\n        <a:font script=\"Laoo\" typeface=\"DokChampa\"/>\n        <a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>\n        <a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>\n        <a:font script=\"Viet\" typeface=\"Times New Roman\"/>\n        <a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>\n      </a:majorFont>\n      <a:minorFont>\n        <a:latin typeface=\"Calibri\"/>\n        <a:ea typeface=\"\"/>\n        <a:cs typeface=\"\"/>\n        <a:font script=\"Jpan\" typeface=\"&#xFF2D;&#xFF33; &#xFF30;&#x30B4;&#x30B7;&#x30C3;&#x30AF;\"/>\n        <a:font script=\"Hang\" typeface=\"&#xB9D1;&#xC740; &#xACE0;&#xB515;\"/>\n        <a:font script=\"Hans\" typeface=\"&#x5B8B;&#x4F53;\"/>\n        <a:font script=\"Hant\" typeface=\"&#x65B0;&#x7D30;&#x660E;&#x9AD4;\"/>\n        <a:font script=\"Arab\" typeface=\"Arial\"/>\n        <a:font script=\"Hebr\" typeface=\"Arial\"/>\n        <a:font script=\"Thai\" typeface=\"Tahoma\"/>\n        <a:font script=\"Ethi\" typeface=\"Nyala\"/>\n        <a:font script=\"Beng\" typeface=\"Vrinda\"/>\n        <a:font script=\"Gujr\" typeface=\"Shruti\"/>\n        <a:font script=\"Khmr\" typeface=\"DaunPenh\"/>\n        <a:font script=\"Knda\" typeface=\"Tunga\"/>\n        <a:font script=\"Guru\" typeface=\"Raavi\"/>\n        <a:font script=\"Cans\" typeface=\"Euphemia\"/>\n        <a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>\n        <a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>\n        <a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>\n        <a:font script=\"Thaa\" typeface=\"MV Boli\"/>\n        <a:font script=\"Deva\" typeface=\"Mangal\"/>\n        <a:font script=\"Telu\" typeface=\"Gautami\"/>\n        <a:font script=\"Taml\" typeface=\"Latha\"/>\n        <a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>\n        <a:font script=\"Orya\" typeface=\"Kalinga\"/>\n        <a:font script=\"Mlym\" typeface=\"Kartika\"/>\n        <a:font script=\"Laoo\" typeface=\"DokChampa\"/>\n        <a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>\n        <a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>\n        <a:font script=\"Viet\" typeface=\"Arial\"/>\n        <a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>\n      </a:minorFont>\n    </a:fontScheme>\n    <a:fmtScheme name=\"Office\">\n      <a:fillStyleLst>\n        <a:solidFill>\n          <a:schemeClr val=\"phClr\"/>\n        </a:solidFill>\n        <a:gradFill rotWithShape=\"1\">\n          <a:gsLst>\n            <a:gs pos=\"0\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"50000\"/>\n                <a:satMod val=\"300000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"35000\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"37000\"/>\n                <a:satMod val=\"300000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"100000\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"15000\"/>\n                <a:satMod val=\"350000\"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:lin ang=\"16200000\" scaled=\"1\"/>\n        </a:gradFill>\n        <a:gradFill rotWithShape=\"1\">\n          <a:gsLst>\n            <a:gs pos=\"0\">\n              <a:schemeClr val=\"phClr\">\n                <a:shade val=\"51000\"/>\n                <a:satMod val=\"130000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"80000\">\n              <a:schemeClr val=\"phClr\">\n                <a:shade val=\"93000\"/>\n                <a:satMod val=\"130000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"100000\">\n              <a:schemeClr val=\"phClr\">\n                <a:shade val=\"94000\"/>\n                <a:satMod val=\"135000\"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:lin ang=\"16200000\" scaled=\"0\"/>\n        </a:gradFill>\n      </a:fillStyleLst>\n      <a:lnStyleLst>\n        <a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\">\n          <a:solidFill>\n            <a:schemeClr val=\"phClr\">\n              <a:shade val=\"95000\"/>\n              <a:satMod val=\"105000\"/>\n            </a:schemeClr>\n          </a:solidFill>\n          <a:prstDash val=\"solid\"/>\n        </a:ln>\n        <a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\">\n          <a:solidFill>\n            <a:schemeClr val=\"phClr\"/>\n          </a:solidFill>\n          <a:prstDash val=\"solid\"/>\n        </a:ln>\n        <a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\">\n          <a:solidFill>\n            <a:schemeClr val=\"phClr\"/>\n          </a:solidFill>\n          <a:prstDash val=\"solid\"/>\n        </a:ln>\n      </a:lnStyleLst>\n      <a:effectStyleLst>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\">\n              <a:srgbClr val=\"000000\">\n                <a:alpha val=\"38000\"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n        </a:effectStyle>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\">\n              <a:srgbClr val=\"000000\">\n                <a:alpha val=\"35000\"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n        </a:effectStyle>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\">\n              <a:srgbClr val=\"000000\">\n                <a:alpha val=\"35000\"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n          <a:scene3d>\n            <a:camera prst=\"orthographicFront\">\n              <a:rot lat=\"0\" lon=\"0\" rev=\"0\"/>\n            </a:camera>\n            <a:lightRig rig=\"threePt\" dir=\"t\">\n              <a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/>\n            </a:lightRig>\n          </a:scene3d>\n          <a:sp3d>\n            <a:bevelT w=\"63500\" h=\"25400\"/>\n          </a:sp3d>\n        </a:effectStyle>\n      </a:effectStyleLst>\n      <a:bgFillStyleLst>\n        <a:solidFill>\n          <a:schemeClr val=\"phClr\"/>\n        </a:solidFill>\n        <a:gradFill rotWithShape=\"1\">\n          <a:gsLst>\n            <a:gs pos=\"0\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"40000\"/>\n                <a:satMod val=\"350000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"40000\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"45000\"/>\n                <a:shade val=\"99000\"/>\n                <a:satMod val=\"350000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"100000\">\n              <a:schemeClr val=\"phClr\">\n                <a:shade val=\"20000\"/>\n                <a:satMod val=\"255000\"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:path path=\"circle\">\n            <a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/>\n          </a:path>\n        </a:gradFill>\n        <a:gradFill rotWithShape=\"1\">\n          <a:gsLst>\n            <a:gs pos=\"0\">\n              <a:schemeClr val=\"phClr\">\n                <a:tint val=\"80000\"/>\n                <a:satMod val=\"300000\"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos=\"100000\">\n              <a:schemeClr val=\"phClr\">\n                <a:shade val=\"30000\"/>\n                <a:satMod val=\"200000\"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:path path=\"circle\">\n            <a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/>\n          </a:path>\n        </a:gradFill>\n      </a:bgFillStyleLst>\n    </a:fmtScheme>\n  </a:themeElements>\n  <a:objectDefaults/>\n  <a:extraClrSchemeLst/>\n</a:theme>\n",
  "xl/worksheets/sheet1.xml": "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetPr><outlinePr summaryBelow=\"1\" summaryRight=\"1\"/><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ref=\"A1:L10\"/><sheetViews><sheetView showGridLines=\"0\" workbookViewId=\"0\"><selection activeCell=\"A1\" sqref=\"A1\"/></sheetView></sheetViews><sheetFormatPr baseColWidth=\"8\" defaultRowHeight=\"17\"/><cols><col width=\"15\" customWidth=\"1\" min=\"1\" max=\"1\"/><col width=\"15\" customWidth=\"1\" min=\"2\" max=\"2\"/><col width=\"15\" customWidth=\"1\" min=\"3\" max=\"3\"/><col width=\"15\" customWidth=\"1\" min=\"4\" max=\"4\"/><col width=\"15\" customWidth=\"1\" min=\"5\" max=\"5\"/><col width=\"15\" customWidth=\"1\" min=\"6\" max=\"6\"/><col width=\"15\" customWidth=\"1\" min=\"7\" max=\"7\"/><col width=\"15\" customWidth=\"1\" min=\"8\" max=\"8\"/><col width=\"15\" customWidth=\"1\" min=\"9\" max=\"9\"/><col width=\"15\" customWidth=\"1\" min=\"10\" max=\"10\"/><col width=\"15\" customWidth=\"1\" min=\"11\" max=\"11\"/><col width=\"15\" customWidth=\"1\" min=\"12\" max=\"12\"/></cols><sheetData><row r=\"1\"><c r=\"A1\" s=\"1\" t=\"inlineStr\"><is><t>x</t></is></c></row><row r=\"2\"></row><row r=\"3\"></row><row r=\"4\"></row><row r=\"7\"><c r=\"A7\" s=\"2\" t=\"inlineStr\"><is><t>x</t></is></c></row><row r=\"8\"><c r=\"A8\" s=\"3\" t=\"inlineStr\"><is><t>x</t></is></c></row><row r=\"9\"><c r=\"A9\" s=\"4\" t=\"inlineStr\"><is><t>x</t></is></c></row><row r=\"10\"><c r=\"A10\" s=\"5\" t=\"inlineStr\"><is><t>x</t></is></c></row></sheetData><mergeCells count=\"19\"><mergeCell ref=\"G2:H2\"/><mergeCell ref=\"I2:J2\"/><mergeCell ref=\"C4:D4\"/><mergeCell ref=\"E4:F4\"/><mergeCell ref=\"A3:B3\"/><mergeCell ref=\"G3:H3\"/><mergeCell ref=\"I3:J3\"/><mergeCell ref=\"A2:B2\"/><mergeCell ref=\"C2:D2\"/><mergeCell ref=\"E2:F2\"/><mergeCell ref=\"K2:L2\"/><mergeCell ref=\"A4:B4\"/><mergeCell ref=\"G4:H4\"/><mergeCell ref=\"I4:J4\"/><mergeCell ref=\"A1:L1\"/><mergeCell ref=\"K4:L4\"/><mergeCell ref=\"C3:D3\"/><mergeCell ref=\"E3:F3\"/><mergeCell ref=\"K3:L3\"/></mergeCells><pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.5\" footer=\"0.5\"/><pageSetup orientation=\"landscape\" paperSize=\"1\" fitToHeight=\"1\" fitToWidth=\"1\"/><drawing xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId1\"/></worksheet>",
  "xl/drawings/drawing1.xml": "<wsDr xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing\"><oneCellAnchor><from><col>0</col><colOff>0</colOff><row>5</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"1\" name=\"Chart 1\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId1\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor><oneCellAnchor><from><col>4</col><colOff>0</colOff><row>5</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"2\" name=\"Chart 2\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId2\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor><oneCellAnchor><from><col>8</col><colOff>0</colOff><row>5</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"3\" name=\"Chart 3\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId3\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor><oneCellAnchor><from><col>0</col><colOff>0</colOff><row>19</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"4\" name=\"Chart 4\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId4\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor><oneCellAnchor><from><col>4</col><colOff>0</colOff><row>19</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"5\" name=\"Chart 5\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId5\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor><oneCellAnchor><from><col>8</col><colOff>0</colOff><row>19</row><rowOff>0</rowOff></from><ext cx=\"3816000\" cy=\"2844000\"/><graphicFrame><nvGraphicFramePr><cNvPr id=\"6\" name=\"Chart 6\"/><cNvGraphicFramePr/></nvGraphicFramePr><xfrm/><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:id=\"rId6\"/></a:graphicData></a:graphic></graphicFrame><clientData/></oneCellAnchor></wsDr>",
  "xl/drawings/_rels/drawing1.xml.rels": "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart1.xml\" Id=\"rId1\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart2.xml\" Id=\"rId2\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart3.xml\" Id=\"rId3\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart4.xml\" Id=\"rId4\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart5.xml\" Id=\"rId5\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"/xl/charts/chart6.xml\" Id=\"rId6\"/></Relationships>",
  "xl/worksheets/_rels/sheet1.xml.rels": "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing\" Target=\"/xl/drawings/drawing1.xml\" Id=\"rId1\"/></Relationships>",
  "xl/worksheets/sheet2.xml": "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetPr><outlinePr summaryBelow=\"1\" summaryRight=\"1\"/><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ref=\"A1:K1\"/><sheetViews><sheetView showGridLines=\"0\" workbookViewId=\"0\"><pane ySplit=\"2\" topLeftCell=\"A3\" activePane=\"bottomLeft\" state=\"frozen\"/><selection pane=\"bottomLeft\" activeCell=\"A1\" sqref=\"A1\"/></sheetView></sheetViews><sheetFormatPr baseColWidth=\"8\" defaultRowHeight=\"15\"/><cols><col width=\"21\" customWidth=\"1\" min=\"1\" max=\"1\"/><col width=\"14\" customWidth=\"1\" min=\"2\" max=\"2\"/><col width=\"22\" customWidth=\"1\" min=\"3\" max=\"3\"/><col width=\"31\" customWidth=\"1\" min=\"4\" max=\"4\"/><col width=\"10\" customWidth=\"1\" min=\"5\" max=\"5\"/><col width=\"13\" customWidth=\"1\" min=\"6\" max=\"6\"/><col width=\"15\" customWidth=\"1\" min=\"7\" max=\"7\"/><col width=\"14\" customWidth=\"1\" min=\"8\" max=\"8\"/><col width=\"14\" customWidth=\"1\" min=\"9\" max=\"9\"/><col width=\"16\" customWidth=\"1\" min=\"10\" max=\"10\"/><col width=\"15\" customWidth=\"1\" min=\"11\" max=\"11\"/></cols><sheetData><row r=\"1\"></row></sheetData><mergeCells count=\"1\"><mergeCell ref=\"A1:K1\"/></mergeCells><pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.5\" footer=\"0.5\"/><pageSetup orientation=\"landscape\" paperSize=\"1\" fitToHeight=\"0\" fitToWidth=\"1\"/></worksheet>",
  "xl/worksheets/sheet3.xml": "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetPr><outlinePr summaryBelow=\"1\" summaryRight=\"1\"/><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ref=\"A1:G1\"/><sheetViews><sheetView showGridLines=\"0\" workbookViewId=\"0\"><pane ySplit=\"2\" topLeftCell=\"A3\" activePane=\"bottomLeft\" state=\"frozen\"/><selection pane=\"bottomLeft\" activeCell=\"A1\" sqref=\"A1\"/></sheetView></sheetViews><sheetFormatPr baseColWidth=\"8\" defaultRowHeight=\"15\"/><cols><col width=\"21\" customWidth=\"1\" min=\"1\" max=\"1\"/><col width=\"14\" customWidth=\"1\" min=\"2\" max=\"2\"/><col width=\"23\" customWidth=\"1\" min=\"3\" max=\"3\"/><col width=\"16\" customWidth=\"1\" min=\"4\" max=\"4\"/><col width=\"19\" customWidth=\"1\" min=\"5\" max=\"5\"/><col width=\"24\" customWidth=\"1\" min=\"6\" max=\"6\"/><col width=\"35\" customWidth=\"1\" min=\"7\" max=\"7\"/></cols><sheetData><row r=\"1\"></row></sheetData><mergeCells count=\"1\"><mergeCell ref=\"A1:G1\"/></mergeCells><pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.5\" footer=\"0.5\"/><pageSetup orientation=\"landscape\" paperSize=\"1\" fitToHeight=\"0\" fitToWidth=\"1\"/></worksheet>",
  "xl/worksheets/sheet4.xml": "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetPr><outlinePr summaryBelow=\"1\" summaryRight=\"1\"/><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ref=\"A1:G1\"/><sheetViews><sheetView showGridLines=\"0\" workbookViewId=\"0\"><pane ySplit=\"2\" topLeftCell=\"A3\" activePane=\"bottomLeft\" state=\"frozen\"/><selection pane=\"bottomLeft\" activeCell=\"A1\" sqref=\"A1\"/></sheetView></sheetViews><sheetFormatPr baseColWidth=\"8\" defaultRowHeight=\"15\"/><cols><col width=\"21\" customWidth=\"1\" min=\"1\" max=\"1\"/><col width=\"21\" customWidth=\"1\" min=\"2\" max=\"2\"/><col width=\"14\" customWidth=\"1\" min=\"3\" max=\"3\"/><col width=\"25\" customWidth=\"1\" min=\"4\" max=\"4\"/><col width=\"17\" customWidth=\"1\" min=\"5\" max=\"5\"/><col width=\"19\" customWidth=\"1\" min=\"6\" max=\"6\"/><col width=\"25\" customWidth=\"1\" min=\"7\" max=\"7\"/></cols><sheetData><row r=\"1\"></row></sheetData><mergeCells count=\"1\"><mergeCell ref=\"A1:G1\"/></mergeCells><pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.5\" footer=\"0.5\"/><pageSetup orientation=\"landscape\" paperSize=\"1\" fitToHeight=\"0\" fitToWidth=\"1\"/></worksheet>",
  "xl/worksheets/sheet5.xml": "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetPr><outlinePr summaryBelow=\"1\" summaryRight=\"1\"/><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ref=\"A1:B1\"/><sheetViews><sheetView showGridLines=\"0\" workbookViewId=\"0\"><pane ySplit=\"2\" topLeftCell=\"A3\" activePane=\"bottomLeft\" state=\"frozen\"/><selection pane=\"bottomLeft\" activeCell=\"A1\" sqref=\"A1\"/></sheetView></sheetViews><sheetFormatPr baseColWidth=\"8\" defaultRowHeight=\"15\"/><cols><col width=\"30\" customWidth=\"1\" min=\"1\" max=\"1\"/><col width=\"18\" customWidth=\"1\" min=\"2\" max=\"2\"/></cols><sheetData><row r=\"1\"></row></sheetData><mergeCells count=\"1\"><mergeCell ref=\"A1:B1\"/></mergeCells><pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.5\" footer=\"0.5\"/><pageSetup orientation=\"landscape\" paperSize=\"1\" fitToHeight=\"0\" fitToWidth=\"1\"/></worksheet>",
  "xl/charts/chart1.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"10\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Payments vs. balance (PHP)</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Financial Summary'!$N$3:$N$99</f></numRef></cat><val><numRef><f>'Financial Summary'!$O$3:$O$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/charts/chart2.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"11\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Shirts by size</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Size Distribution'!$A$3:$A$99</f></numRef></cat><val><numRef><f>'Size Distribution'!$B$3:$B$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/charts/chart3.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"12\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Payment status \u00b7 orders</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Financial Summary'!$R$3:$R$99</f></numRef></cat><val><numRef><f>'Financial Summary'!$S$3:$S$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/charts/chart4.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"13\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Release status \u00b7 shirts</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Financial Summary'!$T$3:$T$99</f></numRef></cat><val><numRef><f>'Financial Summary'!$U$3:$U$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/charts/chart5.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"14\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Expenses by purpose (PHP)</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Financial Summary'!$V$3:$V$99</f></numRef></cat><val><numRef><f>'Financial Summary'!$W$3:$W$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/charts/chart6.xml": "<chartSpace xmlns=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"><style val=\"15\"/><chart><title><tx><rich><a:bodyPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"/><a:p xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:pPr><a:defRPr/></a:pPr><a:r><a:t>Payment source (PHP)</a:t></a:r></a:p></rich></tx></title><plotArea><pieChart><varyColors val=\"1\"/><ser><idx val=\"0\"/><order val=\"0\"/><spPr><a:ln xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:prstDash val=\"solid\"/></a:ln></spPr><cat><numRef><f>'Financial Summary'!$X$3:$X$99</f></numRef></cat><val><numRef><f>'Financial Summary'!$Y$3:$Y$99</f></numRef></val></ser><dLbls><showVal val=\"0\"/><showCatName val=\"0\"/><showSerName val=\"0\"/><showPercent val=\"1\"/></dLbls><firstSliceAng val=\"0\"/></pieChart></plotArea><legend><legendPos val=\"b\"/></legend><plotVisOnly val=\"1\"/><dispBlanksAs val=\"gap\"/></chart></chartSpace>",
  "xl/styles.xml": "<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><numFmts count=\"1\"><numFmt numFmtId=\"164\" formatCode=\"#,##0.00;[Red](#,##0.00);0.00\"/></numFmts><fonts count=\"5\"><font><name val=\"Calibri\"/><family val=\"2\"/><color theme=\"1\"/><sz val=\"11\"/><scheme val=\"minor\"/></font><font><name val=\"Calibri\"/><b val=\"1\"/><color rgb=\"00FFFFFF\"/><sz val=\"13\"/></font><font><name val=\"Calibri\"/><b val=\"1\"/><color rgb=\"00252941\"/><sz val=\"11\"/></font><font><name val=\"Calibri\"/><color rgb=\"00253650\"/><sz val=\"11\"/></font><font><name val=\"Calibri\"/><b val=\"1\"/><color rgb=\"00184739\"/><sz val=\"11\"/></font></fonts><fills count=\"6\"><fill><patternFill/></fill><fill><patternFill patternType=\"gray125\"/></fill><fill><patternFill patternType=\"solid\"><fgColor rgb=\"00303652\"/></patternFill></fill><fill><patternFill patternType=\"solid\"><fgColor rgb=\"00DCD8FC\"/></patternFill></fill><fill><patternFill patternType=\"solid\"><fgColor rgb=\"00F0F3FB\"/></patternFill></fill><fill><patternFill patternType=\"solid\"><fgColor rgb=\"00E2F7EF\"/></patternFill></fill></fills><borders count=\"1\"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count=\"1\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/></cellStyleXfs><cellXfs count=\"6\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"/><xf numFmtId=\"0\" fontId=\"1\" fillId=\"2\" borderId=\"0\" applyAlignment=\"1\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"><alignment horizontal=\"left\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"0\" fontId=\"2\" fillId=\"3\" borderId=\"0\" applyAlignment=\"1\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"><alignment horizontal=\"left\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"0\" fontId=\"3\" fillId=\"4\" borderId=\"0\" applyAlignment=\"1\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"><alignment horizontal=\"left\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"164\" fontId=\"4\" fillId=\"5\" borderId=\"0\" applyAlignment=\"1\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"><alignment horizontal=\"right\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"1\" fontId=\"4\" fillId=\"5\" borderId=\"0\" applyAlignment=\"1\" pivotButton=\"0\" quotePrefix=\"0\" xfId=\"0\"><alignment horizontal=\"right\" vertical=\"center\" wrapText=\"1\"/></xf></cellXfs><cellStyles count=\"1\"><cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\" hidden=\"0\"/></cellStyles><tableStyles count=\"0\" defaultTableStyle=\"TableStyleMedium9\" defaultPivotStyle=\"PivotStyleLight16\"/><colors><indexedColors><rgbColor rgb=\"00000000\"/><rgbColor rgb=\"00FFFFFF\"/><rgbColor rgb=\"00FF0000\"/><rgbColor rgb=\"0000FF00\"/><rgbColor rgb=\"000000FF\"/><rgbColor rgb=\"00FFFF00\"/><rgbColor rgb=\"00FF00FF\"/><rgbColor rgb=\"0000FFFF\"/><rgbColor rgb=\"00000000\"/><rgbColor rgb=\"00FFFFFF\"/><rgbColor rgb=\"00FF0000\"/><rgbColor rgb=\"0000FF00\"/><rgbColor rgb=\"000000FF\"/><rgbColor rgb=\"00FFFF00\"/><rgbColor rgb=\"00FF00FF\"/><rgbColor rgb=\"0000FFFF\"/><rgbColor rgb=\"00800000\"/><rgbColor rgb=\"00008000\"/><rgbColor rgb=\"00000080\"/><rgbColor rgb=\"00808000\"/><rgbColor rgb=\"00800080\"/><rgbColor rgb=\"00008080\"/><rgbColor rgb=\"00C0C0C0\"/><rgbColor rgb=\"00808080\"/><rgbColor rgb=\"009999FF\"/><rgbColor rgb=\"00993366\"/><rgbColor rgb=\"00FFFFCC\"/><rgbColor rgb=\"00CCFFFF\"/><rgbColor rgb=\"00660066\"/><rgbColor rgb=\"00FF8080\"/><rgbColor rgb=\"000066CC\"/><rgbColor rgb=\"00CCCCFF\"/><rgbColor rgb=\"00000080\"/><rgbColor rgb=\"00FF00FF\"/><rgbColor rgb=\"00FFFF00\"/><rgbColor rgb=\"0000FFFF\"/><rgbColor rgb=\"00800080\"/><rgbColor rgb=\"00800000\"/><rgbColor rgb=\"00008080\"/><rgbColor rgb=\"000000FF\"/><rgbColor rgb=\"0000CCFF\"/><rgbColor rgb=\"00CCFFFF\"/><rgbColor rgb=\"00CCFFCC\"/><rgbColor rgb=\"00FFFF99\"/><rgbColor rgb=\"0099CCFF\"/><rgbColor rgb=\"00FF99CC\"/><rgbColor rgb=\"00CC99FF\"/><rgbColor rgb=\"00FFCC99\"/><rgbColor rgb=\"003366FF\"/><rgbColor rgb=\"0033CCCC\"/><rgbColor rgb=\"0099CC00\"/><rgbColor rgb=\"00FFCC00\"/><rgbColor rgb=\"00FF9900\"/><rgbColor rgb=\"00FF6600\"/><rgbColor rgb=\"00666699\"/><rgbColor rgb=\"00969696\"/><rgbColor rgb=\"00003366\"/><rgbColor rgb=\"00339966\"/><rgbColor rgb=\"00003300\"/><rgbColor rgb=\"00333300\"/><rgbColor rgb=\"00993300\"/><rgbColor rgb=\"00993366\"/><rgbColor rgb=\"00333399\"/><rgbColor rgb=\"00333333\"/></indexedColors></colors></styleSheet>",
  "_rels/.rels": "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\" Id=\"rId1\"/><Relationship Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\" Id=\"rId2\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\" Target=\"docProps/app.xml\" Id=\"rId3\"/></Relationships>",
  "xl/workbook.xml": "<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><workbookPr/><workbookProtection/><bookViews><workbookView visibility=\"visible\" minimized=\"0\" showHorizontalScroll=\"1\" showVerticalScroll=\"1\" showSheetTabs=\"1\" tabRatio=\"600\" firstSheet=\"0\" activeTab=\"0\" autoFilterDateGrouping=\"1\"/></bookViews><sheets><sheet xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" name=\"Financial Summary\" sheetId=\"1\" state=\"visible\" r:id=\"rId1\"/><sheet xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" name=\"Shirt Requests\" sheetId=\"2\" state=\"visible\" r:id=\"rId2\"/><sheet xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" name=\"Cash-out Records\" sheetId=\"3\" state=\"visible\" r:id=\"rId3\"/><sheet xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" name=\"Payment History\" sheetId=\"4\" state=\"visible\" r:id=\"rId4\"/><sheet xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" name=\"Size Distribution\" sheetId=\"5\" state=\"visible\" r:id=\"rId5\"/></sheets><definedNames><definedName name=\"_xlnm.Print_Area\" localSheetId=\"0\">'Financial Summary'!$A$1:$L$33</definedName><definedName name=\"_xlnm.Print_Titles\" localSheetId=\"1\">'Shirt Requests'!$1:$2</definedName><definedName name=\"_xlnm.Print_Titles\" localSheetId=\"2\">'Cash-out Records'!$1:$2</definedName><definedName name=\"_xlnm.Print_Titles\" localSheetId=\"3\">'Payment History'!$1:$2</definedName><definedName name=\"_xlnm.Print_Titles\" localSheetId=\"4\">'Size Distribution'!$1:$2</definedName></definedNames><calcPr calcId=\"124519\" fullCalcOnLoad=\"1\"/></workbook>",
  "xl/_rels/workbook.xml.rels": "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"/xl/worksheets/sheet1.xml\" Id=\"rId1\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"/xl/worksheets/sheet2.xml\" Id=\"rId2\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"/xl/worksheets/sheet3.xml\" Id=\"rId3\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"/xl/worksheets/sheet4.xml\" Id=\"rId4\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"/xl/worksheets/sheet5.xml\" Id=\"rId5\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\" Id=\"rId6\"/><Relationship Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme\" Target=\"theme/theme1.xml\" Id=\"rId7\"/></Relationships>",
  "[Content_Types].xml": "<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/><Override PartName=\"/xl/theme/theme1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.theme+xml\"/><Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/><Override PartName=\"/docProps/app.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\"/><Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/drawings/drawing1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawing+xml\"/><Override PartName=\"/xl/worksheets/sheet2.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet3.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet4.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet5.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/charts/chart1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/charts/chart2.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/charts/chart3.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/charts/chart4.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/charts/chart5.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/charts/chart6.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/></Types>"
};
function detailedWorkbook(){
  const a=annual(), orders=a.filter(r=>r.pay), costs=a.filter(r=>r.out)
  const sales=sum(orders,r=>r.amount), received=sum(orders,paid), spent=sum(costs,r=>r.amount)
  const units=sum(orders,qty), released=sum(orders,r=>r.release?qty(r):0), partial=orders.filter(due).length
  const sizesMap=new Map(sizes.slice(0,-1).map(label=>[label,0])), purposes=new Map(), methods=new Map()
  const add=(m,k,n)=>m.set(k,(m.get(k)||0)+n)
  const amounts=m=>Array.from(m,([key,n])=>[key,n/100])
  const payments=[]
  for(const r of orders){
    for(const x of sizeLines(r))add(sizesMap,x.label,x.count)
    for(const p of r.pay){
      payments.push([r.id,p.id||r.id,p.date,r.full,p.amount/100,p.source,p.by])
      if(p.amount)add(methods,p.source,p.amount)
    }
  }
  for(const r of costs)for(const item of r.items)add(purposes,item.purpose,item.amount)
  const datasets=[
    [['Collected',received/100],['Outstanding',(sales-received)/100]],
    [...sizesMap],
    [['Fully paid',orders.length-partial],['Partial',partial]],
    [['Released',released],['Unreleased',units-released]],
    amounts(purposes),amounts(methods)
  ]
  const summaryRows=[
    ['Mathematics Department    /    T-shirt summary    /    '+year+'    /    PHP'],
    ['Total sales',null,sales/100,null,'Payments collected',null,received/100,null,'Outstanding',null,(sales-received)/100],
    ['Expenses',null,spent/100,null,'Net cash',null,(received-spent)/100,null,'Profit / loss',null,(sales-spent)/100],
    ['Shirts requested',null,units,null,'Released',null,released,null,'Unreleased',null,units-released]
  ]
  const names=['Order value','Size','Payment status','Release status','Expense purpose','Payment source']
  const files={...detailedTemplate}
  datasets.forEach((data,i)=>{
    if(!data.length)data.push(['No activity',0])
    if(i!==1){
      const col=13+i*2
      summaryRows[1][col]=names[i]; summaryRows[1][col+1]=i===2||i===3?'Count':'PHP'
      data.forEach(([label,v],j)=>{
        const row=summaryRows[j+2]||=[]
        row[col]=label; row[col+1]=v
      })
    }
    const path='xl/charts/chart'+(i+1)+'.xml'
    const cache=(tag,col)=>'<'+tag+'><ptCount val="'+data.length+'"/>'+data.map((row,n)=>'<pt idx="'+n+'"><v>'+xmlSafe(row[col])+'</v></pt>').join('')+'</'+tag+'>'
    files[path]=files[path].replaceAll('$99','$'+(data.length+2))
      .replace('<cat><numRef>','<cat><strRef>')
      .replace('</numRef></cat>',()=>cache('strCache',0)+'</strRef></cat>')
      .replace('</numRef></val>',()=>cache('numCache',1)+'</numRef></val>')
  })
  const sheet=(name,headers,data)=>[[name+'    /    '+year+'    /    Mathematics Department    /    PHP'],headers,...data]
  const tables=[summaryRows,
    sheet('Shirt requests',['Reference','Date','Customer','Sizes','Qty','Unit price','Total','Paid','Balance','Status','Release date'],
      orders.map(r=>[r.id,r.date,r.full,sizeText(r),qty(r),r.price/100,r.amount/100,paid(r)/100,due(r)/100,due(r)?'Partial':'Fully paid',r.release||'Pending'])),
    sheet('Cash-out records',['Reference','Date','Recipient','Amount','Source','Purpose','Description'],
      costs.flatMap(r=>r.items.map(x=>[r.id,r.date,x.full,x.amount/100,r.source,x.purpose,x.note]))),
    sheet('Payment history',['Order reference','Payment reference','Date','Customer','Amount','Source','Received by'],payments),
    sheet('Size distribution',['Size','Quantity'],datasets[1])]
  const widths=[[],[19,12,18,26,8,11,13,12,12,14,13],[19,12,20,14,17,20,30],[19,19,12,20,15,17,20],[26,15]]
  tables.forEach((table,t)=>{
    const path='xl/worksheets/sheet'+(t+1)+'.xml'
    const rows=table.map((row,i)=>{
      let height=i===0?34:26
      const cells=row.map((v,j)=>{
        if(v==null)return ''
        const num=typeof v==='number'
        const count=t===4||t===1&&j===4||!t&&(j<12&&i===3||[18,20].includes(j))
        const style=!i?1:num?count?5:4:i===1||!t&&j<12?2:3
        if(t&&i>1)height=Math.max(height,17*Math.ceil(String(v).length/widths[t][j])+8)
        return '<c r="'+String.fromCharCode(65+j)+(i+1)+'" s="'+style+'" '+(num?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+xmlSafe(v)+'</t></is>')+'</c>'
      }).join('')
      return '<row r="'+(i+1)+'" ht="'+Math.min(409,height)+'" customHeight="1">'+cells+'</row>'
    }).join('')
    files[path]=files[path].replace(/<dimension [^>]*\/>/,'').replace(/<sheetData>.*?<\/sheetData>/s,()=>'<sheetData>'+rows+'</sheetData>')
  })
  download(zip(files),'T-Shirts-'+year+'-Detailed.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
}
function xmlSafe(s){return esc(s).replace(/[\x00-\x08\x0b-\x1f]/g,'')}

// Letter PDF, generated locally. Standard fonts keep ordinary receipts searchable.
function downloadPDF(){
  const pdf=receiptPDF(copies)
  download(pdf,copies[0][1][1]+(copies.length>1?'-individual':'')+'.pdf','application/pdf')
}
function receiptPDF(receipts){
  const pages=[], special='€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ'
  const encode=s=>Array.from(s.normalize('NFC'),c=>{
    const n=c.charCodeAt(0)
    return n<=255?n:special.includes(c)?128+special.indexOf(c):-1
  })
  let stream='',y
  function textAt(x,top,size,s,bold=false,color='0.12 0.16 0.28'){
    const bytes=encode(String(s))
    if(bytes.includes(-1)){
      // Render scripts outside WinAnsi using the browser's installed fonts.
      const canvas=document.createElement('canvas')
      const ctx=canvas.getContext('2d'),font=(bold?'bold ':'')+size*3+'px sans-serif'
      ctx.font=font
      canvas.width=Math.ceil(ctx.measureText(s).width)+6;canvas.height=Math.ceil(size*4.8)
      ctx.font=font;ctx.fillText(s,2,size*3.5)
      const data=ctx.getImageData(0,0,canvas.width,canvas.height).data
      let pixels=''
      for(let k=3;k<data.length;k+=4)pixels+=(255-data[k]).toString(16).padStart(2,'0')
      stream+='q '+Math.min(canvas.width/3,555-x)+' 0 0 '+canvas.height/3+' '+x+' '+(792-top-size*.43)+' cm BI /W '+canvas.width+' /H '+canvas.height+' /CS /G /BPC 8 /F /AHx ID\n'+pixels+'>\nEI Q\n'
      return
    }
    const hex=bytes.map(n=>n.toString(16).padStart(2,'0')).join('')
    stream+='BT '+color+' rg /F'+(bold?2:1)+' '+size+' Tf '+x+' '+(792-top)+' Td <'+hex+'> Tj ET\n'
  }
  function rect(x,top,w,h,rgb){stream+=rgb+' rg '+x+' '+(792-top-h)+' '+w+' '+h+' re f\n'}
  function wrap(value){
    const lines=['']
    for(const word of String(value).split(/\s+/)){
      for(const piece of word.match(/.{1,33}/gu)||['']){
        const i=lines.length-1
        if(lines[i].length+piece.length>32&&lines[i])lines.push(piece)
        else lines[i]+=(lines[i]?' ':'')+piece
      }
    }
    return lines
  }
  for(const rows of receipts){
    const outgoing=rows[0][1]==='Cash-out voucher'
    const fund=rows[5]?.[0]==='Shirt year'?'T-shirt Fund – '+rows[5][1]:''
    const shirt=fund&&!outgoing
    const shade=outgoing?'1 .90 .85':'.83 .96 .91'
    const ink=outgoing?'.54 .20 .08':'.05 .35 .26'
    function start(){
      stream=''
      rect(48,46,516,5,ink)
      textAt(48,79,13,'MATHEMATICS DEPARTMENT',true)
      if(fund)textAt(345,79,11,fund,true,ink)
      textAt(48,118,shirt?22:25,rows[0][1],true)
      textAt(345,115,11,'Reference No.   '+rows[1][1],true)
      rect(48,139,516,35,shade)
      textAt(60,161,11,rows[2][1],true,ink)
      textAt(355,161,11,receiptDate(rows[3][1])+'     '+rows[4][1])
      y=192
    }
    function finish(){
      rect(48,732,516,1,'.79 .82 .86')
      textAt(48,752,9,rows[1][1])
      textAt(506,752,9,'Page '+(pages.length+1))
      pages.push(stream)
    }
    if(rows[1][0]==='Receipt No.'){
      // Align the group header using Helvetica Bold glyph widths.
      function centerLine(value,top,size){
        const widths=[722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611]
        const width=Array.from(value).reduce((a,c)=>a+(widths[c.charCodeAt(0)-65]||({' ':278,'.':278,':':333,'-':333,'i':278,'t':333,'o':611,'p':611})[c]||556),0)
        textAt(306-size*width/2000,top,size,value,true)
      }
      const rule=top=>rect(52,top,508,1,'.42 .47 .53')
      function groupStart(){
        stream=''
        centerLine('MATHEMATICS DEPARTMENT',60,15)
        centerLine('PAYMENT RECEIPT',84,16)
        centerLine('Receipt No.: '+rows[1][1],106,12)
        centerLine('INFLOW – PAYMENT RECEIVED',127,12)
        rule(142)
        y=166
      }
      function room(h){
        if(y+h>720){finish();groupStart()}
      }
      function fieldLine(label,value){
        const parts=wrap(String(value))
        room(parts.length*16+6)
        textAt(56,y,11,label+':',true)
        for(const part of parts){textAt(164,y,11,part);y+=16}
        y+=6
      }
      const cash=n=>'PHP '+php(Math.round(n*100)).slice(1)
      groupStart()
      fieldLine('Date',receiptDate(rows[3][1]))
      for(const [label,v] of rows.slice(4,9))fieldLine(label,typeof v==='number'?cash(v):v)
      function heading(){
        textAt(56,y,11,'Group Payment of:',true)
        textAt(435,y,11,'Year Level',true)
        rule(y+7)
        y+=24
      }
      room(46);heading()
      rows[9][1].forEach(({name,level},i)=>{
        const parts=wrap(name),gradeLines=wrap(level).flatMap(line=>line.match(/.{1,15}/gu)||[''])
        const length=Math.max(parts.length,gradeLines.length)
        if(y+length*16+4>712){finish();groupStart();heading()}
        textAt(87,y,11,String(rows[9][2]||i+1)+'.')
        for(let j=0;j<length;j++){
          if(parts[j])textAt(115,y,11,parts[j])
          if(gradeLines[j])textAt(435,y,10,gradeLines[j])
          y+=16
        }
        y+=4
      })
      y+=5;room(168)
      fieldLine(...rows[10])
      rule(y-5);y+=19
      textAt(56,y,14,'TOTAL: '+cash(rows[11][1]),true)
      rule(y+12);y+=40
      textAt(56,y,12,'RECEIVED BY:',true)
      y+=22;fieldLine(...rows[13])
      textAt(56,y+16,11,'Signature:')
      rect(118,y+17,240,1,'.28 .32 .42')
      finish()
      continue
    }
    start()
    for(const [label,v] of rows.slice(fund?6:5)){
      if(shirt&&label==='Order status'){
        if(y+146>714){finish();start()}
        const [bg,fg,remark]={
          'Fully Paid':['.83 .96 .87','.04 .32 .20','OKAY TO RELEASE'],
          'Partial Payment':['1 .94 .72','.42 .25 .02','PAY REMAINING AMOUNT'],
          'Released':['.91 .87 1','.29 .18 .52','RELEASED']
        }[v]
        rect(48,y+6,516,40,bg)
        textAt(60,y+31,11,v==='Released'?'Fully Paid':v,true,fg)
        textAt(305,y+31,12,remark,true,fg)
        y+=77
        textAt(60,y,11,'Release date',true)
        textAt(305,y,11,'Recipient signature',true)
        const releaseDate=rows[rows.length-1][1]
        if(releaseDate)textAt(60,y+28,11,releaseDate)
        rect(60,y+35,185,1,'.35 .4 .48')
        rect(305,y+35,242,1,'.35 .4 .48')
        break
      }
      const total=label==='Total',signature=label.startsWith('Signature')
      const lines=wrap(typeof v==='number'?'PHP '+php(Math.round(v*100)).slice(1):v)
      const height=signature?56:total?43:20+lines.length*15
      const reserve=shirt?(label==='Received by'?height+146:0):total?250:label==='RECEIVED BY:'?195:label==='Treasurer'?95:0
      if(shirt&&height>500){
        for(let offset=0;offset<lines.length;offset+=28){
          const block=lines.slice(offset,offset+28)
          if(y+24+block.length*15>714){finish();start()}
          textAt(60,y+22,10,label+(offset?' (cont.)':''),true)
          block.forEach((line,j)=>textAt(200,y+22+15*j,11,line))
          y+=20+block.length*15
        }
        continue
      }
      if(y+Math.max(height,reserve)>714){finish();start()}
      if(total)rect(48,y,516,height,shade)
      if(label==='RECEIVED BY:')textAt(60,y+23,12,label,true,ink)
      else{
        textAt(60,y+(signature?44:total?27:22),total?14:11,label.replace(/:$/,''),true,total?ink:undefined)
        if(signature)rect(200,y+46,292,1,'.30 .35 .43')
        else lines.forEach((line,j)=>textAt(200,y+(total?27:22)+15*j,total?15:11,line,total||label==='Name',total?ink:undefined))
        if(!total&&!signature)rect(48,y+height-1,516,.5,'.86 .88 .91')
      }
      y+=height
    }
    finish()
  }
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','',
    ...['Helvetica','Helvetica-Bold'].map(font=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+font+' /Encoding /WinAnsiEncoding >>')]
  const kids=[]
  for(const body of pages){
    const id=objects.length+1
    kids.push(id+' 0 R')
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(id+1)+' 0 R >>',
      '<< /Length '+body.length+' >>\nstream\n'+body+'endstream')
  }
  objects[1]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>'
  let out='%PDF-1.4\n',xref='0000000000 65535 f \n'
  objects.forEach((obj,i)=>{
    xref+=String(out.length).padStart(10,'0')+' 00000 n \n'
    out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'
  })
  return out+'xref\n0 '+(objects.length+1)+'\n'+xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+out.length+'\n%%EOF\n'
}
