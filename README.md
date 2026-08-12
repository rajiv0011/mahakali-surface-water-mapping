# Mahakali River Basin Surface-Water Mapping

## Overview

This project maps the maximum observed surface-water extent within the Mahakali River Basin using Google Earth Engine (GEE), HydroSHEDS Level-6 basin data, and the JRC Global Surface Water dataset.

The extracted surface-water mask was processed using morphological operations to reduce small gaps and irregularities, converted from raster to vector format, and subsequently visualized and analyzed in QGIS.

The project demonstrates a workflow for combining hydrological basin data, satellite-derived surface-water information, Google Earth Engine processing, and GIS-based spatial analysis.

---

## Objectives

The main objectives of this project were to:

- Delineate the Mahakali River Basin using HydroSHEDS Level-6 data.
- Extract the maximum observed surface-water extent using JRC Global Surface Water.
- Apply morphological image processing to improve the extracted water mask.
- Convert the processed raster water mask into vector polygons.
- Quantify the resulting surface-water extent.
- Visualize the results using QGIS.

---

## Study Area

The analysis focuses on the Mahakali River Basin in the Himalayan region of South Asia.

The basin boundary was obtained from the HydroSHEDS Level-6 hydrological basin dataset.

**Basin area:** 19,506.7 km²

---

## Data Sources

### HydroSHEDS

HydroSHEDS Level-6 basin boundaries were used to define the hydrological study area.

### JRC Global Surface Water

The JRC Global Surface Water dataset was used to obtain information on observed surface water. The `max_extent` band was used to represent the maximum observed surface-water extent over the dataset observation period.

---

## Methodology

The workflow was implemented primarily in Google Earth Engine.

### 1. Basin Delineation

The HydroSHEDS Level-6 basin dataset was used to identify the Mahakali River Basin.

### 2. Surface-Water Extraction

The `max_extent` band from the JRC Global Surface Water dataset was used to identify the maximum observed surface-water extent within the basin.

### 3. Spatial Processing

The extracted water mask was processed using morphological operations to reduce small gaps and improve the spatial continuity of the resulting water features.

The following operations were applied:

- Focal maximum
- Focal minimum

This closing-type operation helped smooth and connect nearby water pixels.

### 4. Raster-to-Vector Conversion

The processed water raster was converted into vector polygons within Google Earth Engine.

### 5. GIS Visualization and Analysis

The resulting vector layer was exported and analyzed in QGIS. The final map was prepared using the QGIS Layout Manager.

---

## Results

The analysis produced the following results:

| Metric | Result |
|---|---:|
| Basin area | 19,506.7 km² |
| Maximum observed surface-water extent | 872 km² |
| Surface-water coverage | 4.47% |
| Extracted surface-water polygons | 7,493 |
| Largest extracted polygon | 713.099 km² |

The extracted maximum observed surface-water extent covers approximately **4.47% of the total basin area**.

The largest extracted polygon has an area of approximately **713.099 km²**.

> Note: The 7,493 features represent extracted surface-water polygons and should not necessarily be interpreted as 7,493 individual water bodies.

---

## Map

The final surface-water map was prepared in QGIS.

![Mahakali River Basin Maximum Surface-Water Extent](figures/Max_extent_in%20MahakaliRiver(GSW).png)

---

## Tools and Technologies

- **Google Earth Engine**
- **JavaScript**
- **QGIS**
- **HydroSHEDS**
- **JRC Global Surface Water**
- **Remote Sensing**
- **GIS / Spatial Analysis**

---

## Repository Structure

```text
mahakali-surface-water-mapping/
│
├── gee/
│   └── mahakali_surface_water.js
│
├── qgis/
│   └── mahakali_surface_water.qgz
│
├── figures/
│   └── Max_extent_in MahakaliRiver(GSW).png
│
├── statistics/
│   └── results.txt
│
├── outputs/
│   └── surface-water vector output
│
└── README.md