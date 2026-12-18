var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1 = new ol.format.GeoJSON();
var features_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1 = format_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.readFeatures(json_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.addFeatures(features_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1);
var lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1, 
                style: style_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1,
                popuplayertitle: 'INFRASTRUCTURES EDUCATIVES AU BURKINA FASO',
                interactive: true,
    title: 'INFRASTRUCTURES EDUCATIVES AU BURKINA FASO<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_0.png" /> CEBNF/CPAF<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_1.png" /> CEG<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_2.png" /> Centre de formation<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_3.png" /> Complexe scolaire<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_4.png" /> Ecole franco-arabe/médersa<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_5.png" /> Ecole primaire<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_6.png" /> Institut ou école supérieure<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_7.png" /> Lycée d’enseignement général<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_8.png" /> Lycée technique/professionnel<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_9.png" /> Préscolaire<br />\
    <img src="styles/legend/INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1_10.png" /> <br />' });

lyr_communes_bf_0.setVisible(true);lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'ind_nb_points_eau': 'ind_nb_points_eau', 'ind_menages_2025_fictif': 'ind_menages_2025_fictif', });
lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.set('fieldAliases', {'Région': 'Région', 'province': 'province', 'Région_1': 'Région_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Précision': 'Précision', 'Sources financement': 'Sources financement', 'Disponibilité électricité': 'Disponibilité électricité', 'Disponibilité eau potable': 'Disponibilité eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'ind_nb_points_eau': 'Range', 'ind_menages_2025_fictif': 'Range', });
lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.set('fieldImages', {'Région': 'TextEdit', 'province': 'TextEdit', 'Région_1': 'TextEdit', 'Commune': 'TextEdit', 'Arrondissement': 'TextEdit', 'Villages': 'TextEdit', 'Nom de Infrastructures': 'TextEdit', 'Nom complet de l\'infrastructure': 'TextEdit', 'Categorie Infrastructure': 'TextEdit', 'Etat infrastructure': 'TextEdit', 'Accessibilite physique': 'TextEdit', 'Fonctionnalite': 'TextEdit', 'Materiaux_construction': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Précision': 'TextEdit', 'Sources financement': 'TextEdit', 'Disponibilité électricité': 'TextEdit', 'Disponibilité eau potable': 'TextEdit', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'inline label - always visible', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'inline label - always visible', 'ind_nb_points_eau': 'inline label - always visible', 'ind_menages_2025_fictif': 'inline label - always visible', });
lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.set('fieldLabels', {'Région': 'inline label - always visible', 'province': 'inline label - always visible', 'Région_1': 'inline label - always visible', 'Commune': 'inline label - always visible', 'Arrondissement': 'inline label - always visible', 'Villages': 'inline label - always visible', 'Nom de Infrastructures': 'inline label - always visible', 'Nom complet de l\'infrastructure': 'inline label - always visible', 'Categorie Infrastructure': 'inline label - always visible', 'Etat infrastructure': 'inline label - always visible', 'Accessibilite physique': 'inline label - always visible', 'Fonctionnalite': 'inline label - always visible', 'Materiaux_construction': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Altitude': 'inline label - always visible', 'Précision': 'inline label - always visible', 'Sources financement': 'inline label - always visible', 'Disponibilité électricité': 'inline label - always visible', 'Disponibilité eau potable': 'inline label - always visible', });
lyr_INFRASTRUCTURESEDUCATIVESAUBURKINAFASO_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});