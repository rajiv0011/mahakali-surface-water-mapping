var gsw = ee.Image('JRC/GSW1_4/GlobalSurfaceWater');

var hydrobasins = ee.FeatureCollection(
  'WWF/HydroSHEDS/v1/Basins/hybas_6'
);

// 1. Select a Basin
// Map.addLayer(hydrobasins)
var basin = hydrobasins.filter(
  ee.Filter.eq('HYBAS_ID', 4060840120));
Map.addLayer(basin, {color:'grey'},'Basin')
Map.centerObject(basin, 7)
// 2. Extract max exter of water from 1984 to 2021
var waterBody = gsw.select('max_extent');
print(waterBody);
var visParams = {
  min: 0,
  max: 1,
  palette: ['white', 'blue']
};
var clipped = waterBody.clip(basin)
// Suggested options are
// a) Global Surface Water dataset
// b) Sentinel-2/Landsat-8 with manual or automated thresholding
// c) Sentinel-2/Landsat-8 with Unsupervised Clustering
Map.addLayer(clipped.selfMask(), visParams, 'waterBody')
// 3. Post-process the result to remove noise and false detections.
var clipped = clipped.unmask(0);
var waterProcessed = clipped.focalMax({
  'radius': 30,
  'units': 'meters',
  'kernelType': 'square',
  'iterations': 2
}).focalMin({
    'radius': 30,
    'units': 'meters',
    'kernelType': 'square',
  'iterations': 2
});
Map.addLayer(waterProcessed.selfMask(), visParams, 'Processed')


// 4. Convert to vector
var waterProcessed = waterProcessed.selfMask()
var vector = waterProcessed.reduceToVectors({
geometry: basin,
scale: 30,
maxPixels: 1e10,
eightConnected: false});
Map.addLayer(vector, {color: 'cyan'}, 'Vector')

// 5. Export the results as a shapefile
Export.table.toDrive({
  collection: basin,
  description: 'MahakaliBasin',
  folder: 'earthengine',
  fileFormat: 'SHP'});
Export.table.toDrive({
  collection: vector,
  description: 'MAX_extent of Mahakali River(Vector)',
  folder: 'earthengine',
  fileFormat: 'SHP'});
