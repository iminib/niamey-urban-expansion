# **Expanding areas of Niamey: prioritization for basic service investment**


## **At a glance**

| Question | Which expanding areas of the city of Niamey should be prioritized for investment in basic services? |
| --- | --- |
| Study area in Google Maps | [https://www.google.com/maps/place/13°31'26.1"N+2°06'35.2"E/@13.523924,2.109787,12z/data=!4m4!3m3!8m2!3d13.523924!4d2.109787?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D](https://www.google.com/maps/place/13%C2%B031'26.1%22N+2%C2%B006'35.2%22E/@13.523924,2.109787,12z/data=!4m4!3m3!8m2!3d13.523924!4d2.109787?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D) |
| Analytical period | 2017-2024 |
| GitHub repository | [iminib/niamey-urban-expansion](https://github.com/iminib/niamey-urban-expansion) |
| Interactive map | [https://iminib.github.io/niamey-urban-expansion/](https://iminib.github.io/niamey-urban-expansion/) |


## **Datasets**

| Dataset 1 | Impact Observatory, Esri and Microsoft’s [10m Annual Land Use Land Cover (9-class)](https://registry.opendata.aws/io-lulc/), 2017 and 2024. Licensed under CC BY 4.0. |
| --- | --- |
| Dataset 2 | OpenStreetMap contributors, education and healthcare facilities, parks and gardens in Niamey, extracted through Overpass Turbo. Licensed under the Open Database Licence (ODbL) 1.0. |


## **Workflow milestones**

1. A study area around Niamey was delineated.
2. 2017 and 2024 land-cover datasets were downloaded, as well as the features (education and healthcare facilities, parks and gardens) datasets.
3. WGS 84/UTM zone 31N coordinate reference system (EPSG:32631) was used for harmonizing the datasets.
4. The study area was divided into grid cells of 1 km × 1 km each.
5. The two land-cover rasters were clipped to the study area, then aligned and reclassified into built-up and non-built-up categories.
6. Reclassified rasters were compared, and areas converted from non-built-up to built-up land between 2017 and 2024 were identified.
7. Education and healthcare records were screened. Duplicates/disused facilities/restricted-access facilities were excluded.
8. Straight-line distances were calculated from the centre of each newly built-up pixel to the nearest facility.
9. Newly built-up areas beyond the respective distance thresholds of 1,000 m for education and 2,000 m for healthcare were identified.
10. Urban expansion and service gaps were quantified for each grid cell.
11. Park and garden polygons were merged and clipped to each grid cell and then the proportion of each cell covered by green space was calculated.
12. A priority score was calculated for each expanding grid cell by multiplying its percentage of newly built-up land by the weighted average of its service gap fractions. Equal weights of 50% were assigned to education and healthcare. Green-space coverage was excluded from the score.
13. Expanding grid cells were ranked (in descending order of priority scores) and classified into investment priority categories.
14. For quality assurance, spatial geometries, area calculations, measurement units, missing values and consistency of results were verified.
15. Specific priority areas (locations) for investment in education and healthcare facilities were identified on the basemap.


## **Findings**

| Main findings | Emerging priority areas where education and healthcare facilities require attention are: (i) the city’s expanding northern periphery (most shortlisted cells are in the north), particularly around Bangou-Tondibia and Goudal Gorou, beyond Tchangarey II, and (ii) the eastern periphery around Saga Gorou 1 and Saga Gorou 2. |
| --- | --- |
| Limitations | Missing sites (or facilities not mapped in the source datasets) can overstate gaps, the same way closed or inaccessible sites can hide them. Other than that, land-cover comparison covers 2017 and 2024 but OpenStreetMap extracts date from December 2026. Also, other factors like population and actual journeys/accessibility were outside the analysis. |


## **Key figures**

| Indicator | Result |
| --- | --- |
| Built-up area in 2017 | 162.2814 km² |
| Built-up area in 2024 | 245.3439 km² |
| Gross newly built-up area | 8,390.46 ha |
| All grid cells (squares) in study area | 832 cells |
| Cells with expansion | 365 cells |
| Eligible education facilities | 900 records |
| Eligible healthcare facilities | 117 records |
| Mapped parks and gardens | 80.32 ha |
| Cells with mapped green space | 34 cells |
| Mapped green-space share | 0.0965% |
| Newly built-up land beyond the education threshold | 25.47% |
| Newly built-up land beyond the healthcare threshold | 58.46% |
| Newly built-up land beyond at least one threshold | 66.35% |
| High and very high priority squares | 9 |
| Northern periphery priority squares | 7 |
| Eastern periphery priority squares | 2 |


## **Technical environment (GIS stack)**

- QGIS 4.2.3 (and qgis2web)
- VS Code (and Live Server)