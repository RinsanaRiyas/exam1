var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_WardBoundary_1 = new ol.format.GeoJSON();
var features_WardBoundary_1 = format_WardBoundary_1.readFeatures(json_WardBoundary_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WardBoundary_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WardBoundary_1.addFeatures(features_WardBoundary_1);
var lyr_WardBoundary_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WardBoundary_1, 
                style: style_WardBoundary_1,
                popuplayertitle: 'WardBoundary',
                interactive: true,
    title: 'WardBoundary<br />\
    <img src="styles/legend/WardBoundary_1_0.png" /> ARANMULA<br />\
    <img src="styles/legend/WardBoundary_1_1.png" /> ARANMULA WEST<br />\
    <img src="styles/legend/WardBoundary_1_2.png" /> ARATTUPUZHA<br />\
    <img src="styles/legend/WardBoundary_1_3.png" /> EDASSERIMALA<br />\
    <img src="styles/legend/WardBoundary_1_4.png" /> EDAYARANMULA NORTH<br />\
    <img src="styles/legend/WardBoundary_1_5.png" /> ERUMAKKADU<br />\
    <img src="styles/legend/WardBoundary_1_6.png" /> GURUKKANKUNNU<br />\
    <img src="styles/legend/WardBoundary_1_7.png" /> KALARIKKODU<br />\
    <img src="styles/legend/WardBoundary_1_8.png" /> KIDANGANNUR EAST<br />\
    <img src="styles/legend/WardBoundary_1_9.png" /> KIDANGANNUR WEST<br />\
    <img src="styles/legend/WardBoundary_1_10.png" /> KOTTA EAST<br />\
    <img src="styles/legend/WardBoundary_1_11.png" /> KOTTA WEST<br />\
    <img src="styles/legend/WardBoundary_1_12.png" /> KOTTAKAKAM<br />\
    <img src="styles/legend/WardBoundary_1_13.png" /> KURICHIMUTTAM NORTH<br />\
    <img src="styles/legend/WardBoundary_1_14.png" /> KURICHIMUTTAM SOUTH<br />\
    <img src="styles/legend/WardBoundary_1_15.png" /> MALAKKARA<br />\
    <img src="styles/legend/WardBoundary_1_16.png" /> NALKALIKKAL<br />\
    <img src="styles/legend/WardBoundary_1_17.png" /> NEERVILAKAM<br />\
    <img src="styles/legend/WardBoundary_1_18.png" /> VALLANA<br />\
    <img src="styles/legend/WardBoundary_1_19.png" /> <br />' });
var format_Road01_2 = new ol.format.GeoJSON();
var features_Road01_2 = format_Road01_2.readFeatures(json_Road01_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Road01_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road01_2.addFeatures(features_Road01_2);
var lyr_Road01_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road01_2, 
                style: style_Road01_2,
                popuplayertitle: 'Road01',
                interactive: true,
    title: 'Road01<br />\
    <img src="styles/legend/Road01_2_0.png" /> Aranmula - Kidangannur road<br />\
    <img src="styles/legend/Road01_2_1.png" /> Aranmula - Kulanada Road<br />\
    <img src="styles/legend/Road01_2_2.png" /> Aranmula Maramon road<br />\
    <img src="styles/legend/Road01_2_3.png" /> Arattupuzha Bridge<br />\
    <img src="styles/legend/Road01_2_4.png" /> Arattupuzha Koippuram Road<br />\
    <img src="styles/legend/Road01_2_5.png" /> Chengannur - Kidangannoor Road<br />\
    <img src="styles/legend/Road01_2_6.png" /> Cherupuzhakkattu Bridge<br />\
    <img src="styles/legend/Road01_2_7.png" /> Erumakkadu-vallana Road<br />\
    <img src="styles/legend/Road01_2_8.png" /> Ezhikkad Bridge<br />\
    <img src="styles/legend/Road01_2_9.png" /> Karakkad - Kozhippalam Road<br />\
    <img src="styles/legend/Road01_2_10.png" /> KIdangannur - Alakodu Road<br />\
    <img src="styles/legend/Road01_2_11.png" /> kotta - kidangannur road<br />\
    <img src="styles/legend/Road01_2_12.png" /> Kotta - Kidangannur Road<br />\
    <img src="styles/legend/Road01_2_13.png" /> kotta-kidangannur<br />\
    <img src="styles/legend/Road01_2_14.png" /> Kozhippalam<br />\
    <img src="styles/legend/Road01_2_15.png" /> Kozhippalam- Poovathur Bridge<br />\
    <img src="styles/legend/Road01_2_16.png" /> Laka - Vilakkumadam Road<br />\
    <img src="styles/legend/Road01_2_17.png" /> Mavelikkara - Kozhencherry Road<br />\
    <img src="styles/legend/Road01_2_18.png" /> Path To Pampa River<br />\
    <img src="styles/legend/Road01_2_19.png" /> Puthencavu Bridge<br />\
    <img src="styles/legend/Road01_2_20.png" /> Puthuenkavu - Kidangannoor Road<br />\
    <img src="styles/legend/Road01_2_21.png" /> Road to Aranmula Temple<br />\
    <img src="styles/legend/Road01_2_22.png" /> Road to pallimukkam devi temple<br />\
    <img src="styles/legend/Road01_2_23.png" /> Sathra Kadavu Road<br />\
    <img src="styles/legend/Road01_2_24.png" /> Temple Road<br />\
    <img src="styles/legend/Road01_2_25.png" /> unknown road<br />\
    <img src="styles/legend/Road01_2_26.png" /> Vallakadavu Road<br />\
    <img src="styles/legend/Road01_2_27.png" /> Vilakkumadam Kadavu<br />\
    <img src="styles/legend/Road01_2_28.png" /> <br />' });
var format_Anganawadi01_3 = new ol.format.GeoJSON();
var features_Anganawadi01_3 = format_Anganawadi01_3.readFeatures(json_Anganawadi01_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Anganawadi01_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Anganawadi01_3.addFeatures(features_Anganawadi01_3);
var lyr_Anganawadi01_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Anganawadi01_3, 
                style: style_Anganawadi01_3,
                popuplayertitle: 'Anganawadi01',
                interactive: true,
                title: '<img src="styles/legend/Anganawadi01_3.png" /> Anganawadi01'
            });

lyr_OSMStandard_0.setVisible(true);lyr_WardBoundary_1.setVisible(true);lyr_Road01_2.setVisible(true);lyr_Anganawadi01_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_WardBoundary_1,lyr_Road01_2,lyr_Anganawadi01_3];
lyr_WardBoundary_1.set('fieldAliases', {'gml_parent': 'gml_parent', 'gml_pare_1': 'gml_pare_1', 'gml_id': 'gml_id', 'geom': 'geom', 'District': 'District', 'LSGD': 'LSGD', 'Ward_Name': 'Ward_Name', 'Ward_No': 'Ward_No', 'Lsgd_Type': 'Lsgd_Type', 'Created_Da': 'Created_Da', 'Surveyor': 'Surveyor', 'Mob_No': 'Mob_No', 'Remarks': 'Remarks', '_distLsgd': '_distLsgd', 'OBJECTID': 'OBJECTID', '_result': '_result', '_ulid': '_ulid', '_distLsgd2': '_distLsgd2', });
lyr_Road01_2.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', });
lyr_Anganawadi01_3.set('fieldAliases', {'id': 'id', 'AssetName': 'AssetName', 'Location': 'Location', 'Date': 'Date', 'LULC': 'LULC', 'Remarks': 'Remarks', 'Photo': 'Photo', 'Surveyor': 'Surveyor', 'layer': 'layer', 'path': 'path', });
lyr_WardBoundary_1.set('fieldImages', {'gml_parent': 'TextEdit', 'gml_pare_1': 'TextEdit', 'gml_id': 'TextEdit', 'geom': 'TextEdit', 'District': 'TextEdit', 'LSGD': 'TextEdit', 'Ward_Name': 'TextEdit', 'Ward_No': 'TextEdit', 'Lsgd_Type': 'TextEdit', 'Created_Da': 'TextEdit', 'Surveyor': 'TextEdit', 'Mob_No': 'TextEdit', 'Remarks': 'TextEdit', '_distLsgd': 'TextEdit', 'OBJECTID': 'TextEdit', '_result': 'TextEdit', '_ulid': 'TextEdit', '_distLsgd2': 'TextEdit', });
lyr_Road01_2.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'waterway': 'TextEdit', 'aerialway': 'TextEdit', 'barrier': 'TextEdit', 'man_made': 'TextEdit', 'railway': 'TextEdit', 'z_order': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Anganawadi01_3.set('fieldImages', {'id': '', 'AssetName': '', 'Location': '', 'Date': '', 'LULC': '', 'Remarks': '', 'Photo': '', 'Surveyor': '', 'layer': '', 'path': '', });
lyr_WardBoundary_1.set('fieldLabels', {'gml_parent': 'no label', 'gml_pare_1': 'no label', 'gml_id': 'no label', 'geom': 'no label', 'District': 'no label', 'LSGD': 'inline label - always visible', 'Ward_Name': 'inline label - always visible', 'Ward_No': 'no label', 'Lsgd_Type': 'no label', 'Created_Da': 'no label', 'Surveyor': 'no label', 'Mob_No': 'no label', 'Remarks': 'no label', '_distLsgd': 'no label', 'OBJECTID': 'no label', '_result': 'no label', '_ulid': 'no label', '_distLsgd2': 'no label', });
lyr_Road01_2.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'highway': 'inline label - always visible', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', });
lyr_Anganawadi01_3.set('fieldLabels', {'id': 'no label', 'AssetName': 'no label', 'Location': 'no label', 'Date': 'no label', 'LULC': 'no label', 'Remarks': 'no label', 'Photo': 'no label', 'Surveyor': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Anganawadi01_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});