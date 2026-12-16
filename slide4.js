/* SLIDE 4: Peta interaktif umum kelurahan Padang Panjang */
(function () {
  var data = window.PADANG_PANJANG_GEOJSON;
  var mapLibrary = window.maplibregl;
  var mapElement = document.getElementById('ward-map');
  var mapLabels = document.getElementById('map-labels');
  var mapTooltip = document.getElementById('map-tooltip');
  var tooltipName = document.getElementById('map-tooltip-name');
  var tooltipDistrict = document.getElementById('map-tooltip-district');
  var mapStatus = document.getElementById('map-status');
  var detailName = document.getElementById('ward-detail-name');
  var detailDistrict = document.getElementById('ward-detail-district');
  var resetButton = document.getElementById('map-reset');
  var modeButtons = {
    '2d': document.getElementById('map-mode-2d'),
    '3d': document.getElementById('map-mode-3d')
  };
  var map = null;
  var mapReady = false;
  var selectedId = null;
  var hoveredId = null;
  var currentMode = '2d';
  var labelItems = [];
  var labelFrame = 0;

  var WARD_AREA_KM2 = {
    'BALAI-BALAI': '0,373',
    'BUKIT SURUNGAN': '0,695',
    'EKOR LUBUK': '2,052',
    'GANTING': '2,400',
    'GUGUK MALINTANG': '0,986',
    'KAMPUNG MANGGIS': '3,933',
    'KOTO KATIK': '1,255',
    'KOTO PANJANG': '0,933',
    'NGALAU': '1,505',
    'PASAR BARU': '0,089',
    'PASAR USANG': '0,436',
    'SIGANDO': '1,312',
    'SILAING ATAS': '0,376',
    'SILAING BAWAH': '2,241',
    'TANAH HITAM': '2,334',
    'TANAH PAK LAMBIK': '0,168'
  };

  function getAreaText(name) {
    var key = displayName(name).toUpperCase().trim();
    return WARD_AREA_KM2[key] || '';
  }

  function displayName(value) {
    return window.PadangMap.displayName(value);
  }

  function titleCase(value) {
    return displayName(value).toLowerCase().replace(/(^|\s)\S/g, function (part) {
      return part.toUpperCase();
    });
  }

  function isReducedMotion() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isDarkMode() {
    var root = document.documentElement;
    var theme = root && typeof root.getAttribute === 'function' ? root.getAttribute('data-theme') : '';
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function setMapStatus(message, isError) {
    mapStatus.textContent = message;
    mapStatus.classList.toggle('is-error', Boolean(isError));
    mapStatus.hidden = false;
  }

  function setControlsDisabled(disabled) {
    modeButtons['2d'].disabled = disabled;
    modeButtons['3d'].disabled = disabled;
    if (resetButton) resetButton.disabled = disabled;
  }

  function buildLabels() {
    if (!mapLabels || typeof document.createElement !== 'function') return;
    mapLabels.innerHTML = '';
    labelItems = data.features.map(function (feature) {
      var id = String(feature.properties.iddesa);
      var anchor = window.PadangMap.getFeatureAnchor(feature);
      var el = document.createElement('span');
      el.className = 'map-ward-label';
      el.textContent = titleCase(feature.properties.nmdesa);
      mapLabels.appendChild(el);
      return {
        id: id,
        anchor: anchor,
        el: el,
        width: 0,
        height: 0
      };
    });
  }

  function updateLabels() {
    labelFrame = 0;
    if (!mapReady || !mapLabels || !labelItems.length) return;
    var width = mapElement.clientWidth;
    var height = mapElement.clientHeight;
    if (!width || !height) return;

    var ordered = labelItems.slice().sort(function (a, b) {
      if (a.id === selectedId) return -1;
      if (b.id === selectedId) return 1;
      if (a.id === hoveredId) return -1;
      if (b.id === hoveredId) return 1;
      return b.anchor.area - a.anchor.area;
    });

    var placed = [];
    var pad = 5;
    var yOffset = currentMode === '3d' ? -10 : 0;

    for (var i = 0; i < ordered.length; i++) {
      var item = ordered[i];
      var isSelected = item.id === selectedId;
      item.el.classList.toggle('is-selected', isSelected);

      if (!item.width || !item.height) {
        item.width = item.el.offsetWidth || 84;
        item.height = item.el.offsetHeight || 22;
      }

      var pt = map.project([item.anchor.lng, item.anchor.lat]);
      var x = pt.x;
      var y = pt.y + yOffset;
      var halfW = item.width / 2;
      var halfH = item.height / 2;

      var inBounds = x - halfW >= 8 && x + halfW <= width - 8 &&
        y - halfH >= 8 && y + halfH <= height - 8;

      var overlapsChrome = !isSelected && (
        (x - halfW < 216 && y - halfH < 74) ||
        (x - halfW < 204 && y + halfH > height - 82)
      );

      var box = {
        left: x - halfW - pad,
        right: x + halfW + pad,
        top: y - halfH - pad,
        bottom: y + halfH + pad
      };

      var collides = false;
      if (!isSelected) {
        for (var j = 0; j < placed.length; j++) {
          var other = placed[j];
          if (box.left < other.right && box.right > other.left &&
              box.top < other.bottom && box.bottom > other.top) {
            collides = true;
            break;
          }
        }
      }

      var visible = inBounds && !overlapsChrome && (!collides || isSelected);
      item.el.classList.toggle('is-visible', visible);
      if (visible) {
        item.el.style.transform = 'translate3d(' + Math.round(x - halfW) + 'px,' + Math.round(y - halfH) + 'px,0)';
        placed.push(box);
      }
    }
  }

  function scheduleLabels() {
    if (!mapReady || !mapLabels || labelFrame) return;
    if (typeof requestAnimationFrame === 'function') {
      labelFrame = requestAnimationFrame(updateLabels);
    } else {
      updateLabels();
    }
  }

  function showTooltip(feature, point) {
    if (!mapTooltip || !tooltipName || !tooltipDistrict || !point) return;
    tooltipName.textContent = titleCase(feature.properties.nmdesa);
    var tipArea = getAreaText(feature.properties.nmdesa);
    tooltipDistrict.textContent = 'Kec. ' + titleCase(feature.properties.nmkec) + (tipArea ? ' · ' + tipArea + ' km²' : '');
    mapTooltip.hidden = false;

    var cardW = mapElement.clientWidth || 360;
    var cardH = mapElement.clientHeight || 360;
    var tipW = mapTooltip.offsetWidth || 160;
    var tipH = mapTooltip.offsetHeight || 48;
    var left = Math.min(Math.max(12, point.x + 14), Math.max(12, cardW - tipW - 12));
    var top = point.y - tipH - 12;
    if (top < 72) {
      top = Math.min(cardH - tipH - 12, point.y + 16);
    }
    mapTooltip.style.transform = 'translate3d(' + Math.round(left) + 'px,' + Math.round(top) + 'px,0)';
  }

  function hideTooltip() {
    if (mapTooltip) mapTooltip.hidden = true;
  }

  function focusBounds(bounds, maxZoom, duration, preserveOrientation) {
    if (!mapReady || !bounds) return;
    var padding = { top: 76, right: 44, bottom: 76, left: 44 };
    if (typeof map.cameraForBounds === 'function') {
      var camera = map.cameraForBounds(bounds, {
        padding: padding,
        maxZoom: maxZoom
      });
      if (camera) {
        var options = {
          center: camera.center,
          zoom: camera.zoom,
          duration: duration
        };
        if (preserveOrientation && typeof map.getPitch === 'function' && typeof map.getBearing === 'function') {
          options.pitch = map.getPitch();
          options.bearing = map.getBearing();
        }
        map.easeTo(options);
        return;
      }
    }
    map.fitBounds(bounds, {
      padding: padding,
      maxZoom: maxZoom,
      duration: duration
    });
  }

  function showWard(feature, shouldFocus) {
    var properties = feature.properties;
    var id = String(properties.iddesa);
    if (mapReady && selectedId && selectedId !== id) {
      map.setFeatureState({ source: 'kelurahan', id: selectedId }, { selected: false });
    }
    selectedId = id;
    detailName.textContent = titleCase(properties.nmdesa);
    var detailArea = getAreaText(properties.nmdesa);
    detailDistrict.textContent = 'Kecamatan ' + titleCase(properties.nmkec) + (detailArea ? ' · Luas ' + detailArea + ' km²' : '');
    if (mapReady) {
      map.setFeatureState({ source: 'kelurahan', id: id }, { selected: true, hover: false });
      if (shouldFocus !== false) {
        focusBounds(
          window.PadangMap.getFeatureBounds(feature),
          14.1,
          isReducedMotion() ? 0 : 650,
          true
        );
      }
      scheduleLabels();
    }
  }

  function setHover(feature, point) {
    var id = String(feature.properties.iddesa);
    showTooltip(feature, point);
    if (hoveredId === id) return;
    if (mapReady && hoveredId && hoveredId !== selectedId) {
      map.setFeatureState({ source: 'kelurahan', id: hoveredId }, { hover: false });
    }
    hoveredId = id;
    if (mapReady && id !== selectedId) {
      map.setFeatureState({ source: 'kelurahan', id: id }, { hover: true });
    }
    scheduleLabels();
  }

  function clearHover() {
    hideTooltip();
    if (mapReady && hoveredId && hoveredId !== selectedId) {
      map.setFeatureState({ source: 'kelurahan', id: hoveredId }, { hover: false });
    }
    hoveredId = null;
    scheduleLabels();
  }

  function resetView() {
    if (!mapReady) return;
    focusBounds(
      window.PadangMap.getBounds(data),
      12.8,
      isReducedMotion() ? 0 : 650,
      true
    );
  }

  if (!data || !Array.isArray(data.features) || !data.features.length || !window.PadangMap) {
    setMapStatus('Data peta belum tersedia.', true);
    setControlsDisabled(true);
    return;
  }

  buildLabels();

  if (!mapLibrary || typeof mapLibrary.Map !== 'function' ||
      (typeof mapLibrary.supported === 'function' && !mapLibrary.supported())) {
    setMapStatus('Peta interaktif tidak dapat dimuat di peramban ini.', true);
    setControlsDisabled(true);
    return;
  }

  try {
    map = new mapLibrary.Map({
      container: mapElement,
      style: window.PadangMap.createStyle(data, { dark: isDarkMode() }),
      center: [100.4009, -0.4693],
      zoom: 11.5,
      minZoom: 10,
      maxZoom: 15,
      maxPitch: 58,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      renderWorldCopies: false,
      cooperativeGestures: true
    });
    map.addControl(new mapLibrary.NavigationControl({ showCompass: false }), 'bottom-right');
  } catch (error) {
    setMapStatus('Peta interaktif tidak dapat dimuat di peramban ini.', true);
    setControlsDisabled(true);
    return;
  }

  map.on('load', function () {
    mapReady = true;
    map.resize();
    map.fitBounds(window.PadangMap.getBounds(data), {
      padding: { top: 78, right: 44, bottom: 76, left: 44 },
      maxZoom: 12.8,
      duration: 0
    });
    mapStatus.hidden = true;
    setControlsDisabled(false);

    ['kelurahan-fill', 'kelurahan-extrusion'].forEach(function (layerId) {
      map.on('mousemove', layerId, function (event) {
        if (event.features && event.features.length) {
          setHover(event.features[0], event.point);
        }
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', layerId, function () {
        clearHover();
        map.getCanvas().style.cursor = '';
      });
      map.on('click', layerId, function (event) {
        if (event.features && event.features.length) {
          hideTooltip();
          showWard(event.features[0], true);
        }
      });
    });

    map.on('move', scheduleLabels);
    map.on('resize', scheduleLabels);
    map.on('dragstart', hideTooltip);
    map.on('zoomstart', hideTooltip);

    scheduleLabels();
  });

  map.on('error', function () {
    setMapStatus('Peta mengalami kendala saat dimuat.', true);
  });

  modeButtons['2d'].addEventListener('click', function () {
    currentMode = '2d';
    window.PadangMap.applyMode(map, modeButtons, '2d', isReducedMotion());
    scheduleLabels();
  });
  modeButtons['3d'].addEventListener('click', function () {
    currentMode = '3d';
    window.PadangMap.applyMode(map, modeButtons, '3d', isReducedMotion());
    scheduleLabels();
  });

  if (resetButton) {
    resetButton.addEventListener('click', resetView);
  }

  function syncTheme() {
    if (mapReady) {
      window.PadangMap.applyTheme(map, isDarkMode());
    }
  }

  if (typeof window.matchMedia === 'function') {
    var colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (typeof colorSchemeQuery.addEventListener === 'function') {
      colorSchemeQuery.addEventListener('change', syncTheme);
    } else if (typeof colorSchemeQuery.addListener === 'function') {
      colorSchemeQuery.addListener(syncTheme);
    }
  }

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(syncTheme).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }
})();
