ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([102.304558, 7.597320, 108.306021, 11.490037]);
var wms_layers = [];

var format_DBSCL_BT2_0 = new ol.format.GeoJSON();
var features_DBSCL_BT2_0 = format_DBSCL_BT2_0.readFeatures(json_DBSCL_BT2_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_DBSCL_BT2_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DBSCL_BT2_0.addFeatures(features_DBSCL_BT2_0);
var lyr_DBSCL_BT2_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DBSCL_BT2_0, 
                style: style_DBSCL_BT2_0,
                popuplayertitle: 'DBSCL_BT2',
                interactive: true,
    title: 'DBSCL_BT2<br />\
    <img src="styles/legend/DBSCL_BT2_0_0.png" /> An Giang<br />\
    <img src="styles/legend/DBSCL_BT2_0_1.png" /> Cà Mau<br />\
    <img src="styles/legend/DBSCL_BT2_0_2.png" /> Cần Thơ<br />\
    <img src="styles/legend/DBSCL_BT2_0_3.png" /> Đồng Tháp<br />\
    <img src="styles/legend/DBSCL_BT2_0_4.png" /> Tây Ninh<br />\
    <img src="styles/legend/DBSCL_BT2_0_5.png" /> Vĩnh Long<br />' });

lyr_DBSCL_BT2_0.setVisible(true);
var layersList = [lyr_DBSCL_BT2_0];
lyr_DBSCL_BT2_0.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr_DBSCL_BT2_0.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', });
lyr_DBSCL_BT2_0.set('fieldLabels', {'ID_0': 'inline label - always visible', 'ISO': 'inline label - always visible', 'NAME_0': 'inline label - visible with data', 'ID_1': 'inline label - always visible', 'NAME_1': 'inline label - always visible', 'TYPE_1': 'inline label - visible with data', 'ENGTYPE_1': 'inline label - visible with data', 'NL_NAME_1': 'inline label - visible with data', 'VARNAME_1': 'inline label - always visible', });
lyr_DBSCL_BT2_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});