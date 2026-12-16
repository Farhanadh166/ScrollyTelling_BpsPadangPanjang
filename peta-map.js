/* Shared map styling and view-mode behavior for the Padang Panjang ward map. */
(function (root) {
  function getThemePalette(isDark) {
    if (isDark) {
      return {
        background: '#132c31',
        barat: '#28626a',
        timur: '#e5a044',
        hover: '#5c969d',
        selected: '#661114',
        line: '#d5e8ea',
        lineHover: '#ffffff',
        lineSelected: '#ffffff'
      };
    }
    return {
      background: '#e7ece8',
      barat: '#28626a',
      timur: '#e5a044',
      hover: '#4f8b92',
      selected: '#661114',
      line: '#f3f6f4',
      lineHover: '#ffffff',
      lineSelected: '#ffffff'
    };
  }

  function wardColor(palette) {
    return [
      'case',
      ['boolean', ['feature-state', 'selected'], false], palette.selected,
      ['boolean', ['feature-state', 'hover'], false], palette.hover,
      ['match', ['get', 'nmkec'],
        'PADANG PANJANG BARAT', palette.barat,
        'PADANG PANJANG TIMUR', palette.timur,
        palette.barat
      ]
    ];
  }

  function boundaryColor(palette) {
    return [
      'case',
      ['boolean', ['feature-state', 'selected'], false], palette.lineSelected,
      ['boolean', ['feature-state', 'hover'], false], palette.lineHover,
      palette.line
    ];
  }

  function boundaryWidth() {
    return [
      'case',
      ['boolean', ['feature-state', 'selected'], false], 2.4,
      ['boolean', ['feature-state', 'hover'], false], 1.7,
      0.9
    ];
  }

  function createStyle(data, options) {
    var palette = getThemePalette(Boolean(options && options.dark));
    var fill = wardColor(palette);
    return {
      version: 8,
      sources: {
        kelurahan: {
          type: 'geojson',
          data: data,
          promoteId: 'iddesa'
        }
      },
      layers: [
        {
          id: 'map-background',
          type: 'background',
          paint: { 'background-color': palette.background }
        },
        {
          id: 'kelurahan-fill',
          type: 'fill',
          source: 'kelurahan',
          layout: { visibility: 'visible' },
          paint: {
            'fill-color': fill,
            'fill-opacity': 0.98,
            'fill-outline-color': palette.line
          }
        },
        {
          id: 'kelurahan-extrusion',
          type: 'fill-extrusion',
          source: 'kelurahan',
          layout: { visibility: 'none' },
          paint: {
            'fill-extrusion-color': fill,
            'fill-extrusion-height': 170,
            'fill-extrusion-base': 0,
            'fill-extrusion-opacity': 0.98,
            'fill-extrusion-vertical-gradient': true
          }
        },
        {
          id: 'kelurahan-boundaries',
          type: 'line',
          source: 'kelurahan',
          paint: {
            'line-color': boundaryColor(palette),
            'line-width': boundaryWidth()
          }
        }
      ]
    };
  }

  function applyTheme(map, isDark) {
    if (!map || typeof map.setPaintProperty !== 'function') return;
    var palette = getThemePalette(Boolean(isDark));
    var fill = wardColor(palette);
    map.setPaintProperty('map-background', 'background-color', palette.background);
    map.setPaintProperty('kelurahan-fill', 'fill-color', fill);
    map.setPaintProperty('kelurahan-fill', 'fill-outline-color', palette.line);
    map.setPaintProperty('kelurahan-extrusion', 'fill-extrusion-color', fill);
    map.setPaintProperty('kelurahan-boundaries', 'line-color', boundaryColor(palette));
  }

  function displayName(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function extendBounds(bounds, value) {
    if (!Array.isArray(value)) return;
    if (typeof value[0] === 'number' && typeof value[1] === 'number') {
      if (value[0] < bounds[0][0]) bounds[0][0] = value[0];
      if (value[1] < bounds[0][1]) bounds[0][1] = value[1];
      if (value[0] > bounds[1][0]) bounds[1][0] = value[0];
      if (value[1] > bounds[1][1]) bounds[1][1] = value[1];
      return;
    }
    for (var i = 0; i < value.length; i++) {
      extendBounds(bounds, value[i]);
    }
  }

  function getFeatureBounds(feature) {
    var bounds = [[Infinity, Infinity], [-Infinity, -Infinity]];
    if (feature && feature.geometry && feature.geometry.coordinates) {
      extendBounds(bounds, feature.geometry.coordinates);
    }
    return bounds;
  }

  function getBounds(geojson) {
    var bounds = [[Infinity, Infinity], [-Infinity, -Infinity]];
    if (!geojson || !Array.isArray(geojson.features)) return bounds;
    for (var i = 0; i < geojson.features.length; i++) {
      var feature = geojson.features[i];
      if (feature && feature.geometry && feature.geometry.coordinates) {
        extendBounds(bounds, feature.geometry.coordinates);
      }
    }
    return bounds;
  }

  function pointInRing(pt, ring) {
    var inside = false;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      var xi = ring[i][0], yi = ring[i][1];
      var xj = ring[j][0], yj = ring[j][1];
      if (((yi > pt[1]) !== (yj > pt[1])) &&
          (pt[0] < (xj - xi) * (pt[1] - yi) / ((yj - yi) || 1e-18) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function distToSegmentSq(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var lenSq = dx * dx + dy * dy;
    var t = lenSq > 0 ? ((px - x1) * dx + (py - y1) * dy) / lenSq : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    var projX = x1 + t * dx;
    var projY = y1 + t * dy;
    var rx = px - projX;
    var ry = py - projY;
    return rx * rx + ry * ry;
  }

  function minRingDistSq(pt, ring) {
    var best = Infinity;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      var d = distToSegmentSq(pt[0], pt[1], ring[j][0], ring[j][1], ring[i][0], ring[i][1]);
      if (d < best) best = d;
    }
    return best;
  }

  function ringCentroidAndArea(ring) {
    var area2 = 0;
    var cx = 0;
    var cy = 0;
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (var i = 0; i < ring.length; i++) {
      var x0 = ring[i][0];
      var y0 = ring[i][1];
      if (x0 < minX) minX = x0;
      if (y0 < minY) minY = y0;
      if (x0 > maxX) maxX = x0;
      if (y0 > maxY) maxY = y0;
      if (i < ring.length - 1) {
        var x1 = ring[i + 1][0];
        var y1 = ring[i + 1][1];
        var cross = x0 * y1 - x1 * y0;
        area2 += cross;
        cx += (x0 + x1) * cross;
        cy += (y0 + y1) * cross;
      }
    }
    var area = Math.abs(area2) / 2;
    var pt = Math.abs(area2) > 1e-14
      ? [cx / (3 * area2), cy / (3 * area2)]
      : [(minX + maxX) / 2, (minY + maxY) / 2];

    if (!pointInRing(pt, ring) && maxX > minX && maxY > minY) {
      var bestPt = pt;
      var bestScore = -1;
      var steps = 9;
      for (var gx = 1; gx < steps; gx++) {
        for (var gy = 1; gy < steps; gy++) {
          var cand = [
            minX + (maxX - minX) * (gx / steps),
            minY + (maxY - minY) * (gy / steps)
          ];
          if (!pointInRing(cand, ring)) continue;
          var edgeDist = minRingDistSq(cand, ring);
          if (edgeDist > bestScore) {
            bestScore = edgeDist;
            bestPt = cand;
          }
        }
      }
      pt = bestPt;
    }

    return { lng: pt[0], lat: pt[1], area: area };
  }

  function getFeatureAnchor(feature) {
    if (!feature || !feature.geometry) return { lng: 0, lat: 0, area: 0 };
    var geom = feature.geometry;
    var polygons = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    var best = null;
    for (var i = 0; i < polygons.length; i++) {
      var ring = polygons[i] && polygons[i][0];
      if (!ring || ring.length < 3) continue;
      var info = ringCentroidAndArea(ring);
      if (!best || info.area > best.area) {
        best = info;
      }
    }
    return best || { lng: 0, lat: 0, area: 0 };
  }

  function applyMode(map, buttons, mode, reducedMotion) {
    var is3d = mode === '3d';
    map.setLayoutProperty('kelurahan-fill', 'visibility', is3d ? 'none' : 'visible');
    map.setLayoutProperty('kelurahan-extrusion', 'visibility', is3d ? 'visible' : 'none');
    map.easeTo({
      pitch: is3d ? 52 : 0,
      bearing: is3d ? -12 : 0,
      duration: reducedMotion ? 0 : 650
    });
    buttons['2d'].setAttribute('aria-pressed', String(!is3d));
    buttons['3d'].setAttribute('aria-pressed', String(is3d));
  }

  root.PadangMap = {
    getThemePalette: getThemePalette,
    createStyle: createStyle,
    applyTheme: applyTheme,
    displayName: displayName,
    getBounds: getBounds,
    getFeatureBounds: getFeatureBounds,
    getFeatureAnchor: getFeatureAnchor,
    applyMode: applyMode
  };
})(window);
