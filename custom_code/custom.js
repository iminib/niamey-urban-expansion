/* Dataset credits and land cover legend for the public copy. */
(function () {
    map.attributionControl.addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> (<a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>)');
    map.attributionControl.addAttribution('<a href="https://docs.planet.com/data/public-data/other-datasets/impact-observatory-lulc-map/">Impact Observatory / Esri land cover</a> 2017 &amp; 2024 (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)');
    var legend = L.control({position: 'bottomleft'});
    legend.onAdd = function () {
        var panel = L.DomUtil.create('details', 'public-legend');
        panel.open = window.innerWidth > 600;
        panel.innerHTML = '<summary>Land cover</summary>' +
            '<div><span class="swatch" style="background:#419bdf"></span>Water</div>' +
            '<div><span class="swatch" style="background:#397d49"></span>Trees</div>' +
            '<div><span class="swatch" style="background:#7a87c6"></span>Flooded vegetation</div>' +
            '<div><span class="swatch" style="background:#e49635"></span>Crops</div>' +
            '<div><span class="swatch" style="background:#c4281b"></span>Built-up area</div>' +
            '<div><span class="swatch" style="background:#a59b8f"></span>Bare ground</div>' +
            '<div><span class="swatch" style="background:#e3e2c3"></span>Rangeland</div>' +
            '<p>2017 and 2024 · same colour key</p>';
        L.DomEvent.disableClickPropagation(panel);
        L.DomEvent.disableScrollPropagation(panel);
        return panel;
    };
    legend.addTo(map);
    function syncLegend() {
        legend.getContainer().style.display = (map.hasLayer(layer_Niamey_LandCover_2017_0) || map.hasLayer(layer_Niamey_LandCover_2024_1)) ? '' : 'none';
    }
    map.on('overlayadd overlayremove', syncLegend);
    syncLegend();
    map.invalidateSize();
})();
