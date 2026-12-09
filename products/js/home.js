/* Homepage behaviour, kept small: pill tabs swap hero content in place, promo carousel, EN/FR toggle. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Hero pills: swap the hero content in place (no page change) ---------- */
  var P = function (img, label, href) { return { img: (['filter-tips','gloves','conical-tubes','microcentrifuge-tubes','cell-culture','syringe-filters','pipettes','cell-counters','spectrophotometers','microscopes','agarose','pcr'].indexOf(img) > -1 ? 'img/ref/' : 'img/hero/') + img + '.jpg', label: label, href: href }; };
  var ALL = [P('filter-tips', 'Filter Tips', 'filter-tips.html'), P('gloves', 'Gloves', 'pdp-gloves.html'), P('conical-tubes', 'Conical Tubes', 'consumables.html'), P('microcentrifuge-tubes', 'Microcentrifuge Tubes', 'consumables.html'),
    P('cell-culture', 'Cell Culture', 'pdp-cell-culture-dish.html'), P('syringe-filters', 'Syringe Filters', 'plp.html'), P('pipettes', 'Pipettes & Controllers', 'instruments.html'), P('cell-counters', 'Cell Counters', 'pdp-ls620.html'),
    P('spectrophotometers', 'Spectrophotometers', 'instruments.html'), P('microscopes', 'Microscopes', 'microscopes.html'), P('agarose', 'Agarose', 'reagents.html'), P('pcr', 'PCR', 'reagents.html')];
  var DATA = {
    all: { h: 'Life science, pathology and microscopy supplies for labs', p: 'Consumables, instruments and reagents from a Toronto distributor, in business since 2009.', cta: 'Browse all products', href: 'life-science.html', t: ALL },
    consumables: { h: 'Consumables for everyday lab work', p: 'Tips, tubes, gloves and cell culture plastics, shipped from Toronto.', cta: 'Shop consumables', href: 'consumables.html', t: [ALL[0], ALL[1], ALL[2], ALL[3], ALL[4], ALL[5], ALL[11]] },
    instruments: { h: 'Instruments you can rely on', p: 'Pipetting, cell counting and spectrophotometry for routine and research work.', cta: 'Shop instruments', href: 'instruments.html', t: [ALL[6], ALL[7], ALL[8], ALL[9]] },
    reagents: { h: 'Reagents for molecular biology', p: 'Agarose, PCR supplies and more for your daily workflows.', cta: 'Shop reagents', href: 'reagents.html', t: [ALL[10], ALL[11], ALL[5]] },
    cryo: { h: 'Protect your samples', p: 'Ultra-low freezers and sample storage for reliable cold chain.', cta: 'Shop cryo solutions', href: 'cryo-solutions.html', t: [{ img: 'img/hl/cryo.jpg', label: 'ULT -80°C Freezers', href: 'cryo-freezers.html' }, { img: 'img/mix/m4.jpg', label: 'Cryo Tubes & Vials', href: 'cryo-tubes.html' }, { img: 'img/ph.svg', label: 'Cryoboxes', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Storage Racks', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Liquid Nitrogen Storage', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Dry Ice', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Transport Containers', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Controlled-Rate Freezers', href: 'cryo-solutions.html' }, ALL[1], { img: 'img/ph.svg', label: 'Barcode Readers', href: 'cryo-solutions.html' }, { img: 'img/ph.svg', label: 'Temperature Monitoring', href: 'cryo-solutions.html' }, ALL[0]] },
    microscopy: { h: 'Microscopes for research and teaching', p: 'Confocal, inverted, upright, stereo and live cell imaging systems, plus cameras and accessories, for research, clinical and teaching labs.', cta: 'Shop microscopes', href: 'microscopes.html', t: [{ img: 'img/ph.svg', label: 'Confocal', href: 'microscopes.html' }, { img: 'img/gal/microscope-2.jpg', label: 'Inverted', href: 'microscopes.html' }, { img: 'img/gal/microscope-1.jpg', label: 'Upright', href: 'upright.html' }, { img: 'img/ph.svg', label: 'Stereo', href: 'microscopes.html' }, { img: 'img/gal/microscope-2.jpg', label: 'Live Cell Imaging', href: 'live-cell-imaging.html' }, { img: 'img/ph.svg', label: 'Educational', href: 'microscopes.html' }, { img: 'img/microscope.jpg', label: 'Digital Microscopes', href: 'pdp-microscope.html' }, { img: 'img/ph.svg', label: 'Cameras', href: 'microscopes.html' }, { img: 'img/ph.svg', label: 'Objectives', href: 'microscopes.html' }, { img: 'img/ph.svg', label: 'Slides & Coverslips', href: 'microscopes.html' }, { img: 'img/ph.svg', label: 'Accessories', href: 'microscopes.html' }, ALL[7]] },
    cleanroom: { h: 'Cleanroom supplies for controlled environments', p: 'Gloves, filter tips and contamination control products for clean work.', cta: 'Shop cleanroom', href: 'cleanroom.html', t: [ALL[0], ALL[1], { img: 'img/ph.svg', label: 'Cleanroom Wipes', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Face Masks', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Gowns & Coveralls', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Shoe Covers', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Hair & Beard Nets', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Sticky Mats', href: 'cleanroom.html' }, { img: 'img/ph.svg', label: 'Disinfectants', href: 'cleanroom.html' }, ALL[2], ALL[5], ALL[4]] },
    cytology: { h: 'Cytology and cell culture essentials', p: 'Cell culture plastics, counters and imaging for cell-based work.', cta: 'Shop cytology', href: 'cytology.html', t: [ALL[4], ALL[7], ALL[9], ALL[6], ALL[2], ALL[3], { img: 'img/ph.svg', label: 'Slides & Coverslips', href: 'cytology.html' }, { img: 'img/ph.svg', label: 'Centrifuges', href: 'cytology.html' }, { img: 'img/ph.svg', label: 'Stains', href: 'cytology.html' }, { img: 'img/ph.svg', label: 'Fixatives', href: 'cytology.html' }, ALL[0], ALL[1]] },
    ivf: { h: 'IVF laboratory products', p: 'Dishes, pipetting and imaging for reproductive labs.', cta: 'Shop IVF', href: 'ivf.html', t: [ALL[4], ALL[6], ALL[9], { img: 'img/ph.svg', label: 'IVF Dishes', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Culture Media', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Micropipettes', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Incubators', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Cryopreservation', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Needles & Catheters', href: 'ivf.html' }, { img: 'img/ph.svg', label: 'Embryo Imaging', href: 'ivf.html' }, ALL[0], ALL[1]] },
    pathology: { h: 'Pathology instruments and supplies for your lab', p: 'Histology equipment, reagents and consumables, from grossing to digital pathology.', cta: 'Shop pathology', href: 'pathology.html', t: [
      { img: 'img/gal/stainer-1.jpg', label: 'Gross Pathology', href: 'gross-pathology.html' }, { img: 'img/stainer-hd.jpg', label: 'Sample Preparation', href: 'sample-prep.html' }, { img: 'img/ph.svg', label: 'Frozen Tissue', href: 'pathology.html' }, { img: 'img/ph.svg', label: 'Tissue Processing', href: 'pathology.html' },
      { img: 'img/ph.svg', label: 'Embedding', href: 'pathology.html' }, { img: 'img/ph.svg', label: 'Microtomy', href: 'pathology.html' }, { img: 'img/area/path.jpg', label: 'Digital Pathology', href: 'digital-pathology.html' }, { img: 'img/ph.svg', label: 'Tissue Microarrays', href: 'pathology.html' },
      { img: 'img/stainer.jpg', label: 'Staining', href: 'staining-ihc.html' }, { img: 'img/ph.svg', label: 'Primary Antibodies', href: 'staining-ihc.html' }, { img: 'img/ph.svg', label: 'IHC Reagents', href: 'staining-ihc.html' }, { img: 'img/ph.svg', label: 'Consumables & Accessories', href: 'pathology.html' }] }
  };

  /* ---------- 2nd section ("Featured in …") follows the selected category ---------- */
  var C = function (img, pill, brand, title, desc, href) { return { img: img, pill: pill, brand: brand, title: title, desc: desc, href: href }; };
  var FC = {
    pip: C('img/ref/lc-pip.png', 'Pipettes', 'Gilson', 'PIPETMAN&reg; pipettes', 'Single-channel, 8-channel and 12-channel models.', 'instruments.html'),
    frz: C('img/ref/lc-frz.png', 'Cryo Solutions', 'FroggaBio', '-86&deg;C Ultra-Low Temperature Freezers', '338 L and 728 L upright models, adjustable from -40&deg;C to -86&deg;C.', 'cryo-freezers.html'),
    tub: C('img/ref/lc-tub.png', 'Sample tubes', 'Azenta Life Sciences', 'FluidX&trade; Storage Tubes', 'External and internal thread tubes: 2D-coded, dual-coded and tri-coded.', 'cryo-tubes.html'),
    cel: C('img/ref/lc-cel.png', 'Cell Counters', 'DeNovix', 'CellDrop&trade; Automated Cell Counters', 'Counts cells without slides. A brightfield count takes 3 seconds.', 'pdp-ls620.html'),
    qpc: C('img/ref/lc-qpc.png', 'qPCR', 'Bioer', 'QuantGene 9600&trade; qPCR system', '96 &times; 0.2 ml wells, 5 channels.', 'pdp-ls720.html'),
    opt: C('img/ref/lc-opt.png', 'Microscopes', 'OPTIKA', 'B-510BF4K digital microscope', 'Ultra HD, for clinical work and pathological anatomy.', 'pdp-microscope.html'),
    tip: C('img/hero/filter-tips.jpg', 'Filter Tips', 'FroggaBio', 'Premium Filter Tips', '$89 per case when you buy 10.', 'filter-tips.html'),
    glv: C('img/hero/gloves.jpg', 'Gloves', 'FroggaBio', 'Nitrile Gloves', 'Buy 4, get 1 free.', 'pdp-gloves.html'),
    con: C('img/hero/conical-tubes.jpg', 'Tubes', 'FroggaBio', 'Conical Tubes', 'Sterile conical tubes for everyday lab work.', 'consumables.html'),
    ccd: C('img/hero/cell-culture.jpg', 'Cell Culture', 'FroggaBio', 'Cell culture dishes', 'Tissue-culture treated dishes and flasks.', 'pdp-cell-culture-dish.html'),
    spe: C('img/hero/spectrophotometers.jpg', 'Spectrophotometers', 'FroggaBio', 'Spectrophotometers', 'Routine and research absorbance measurements.', 'instruments.html'),
    aga: C('img/hero/agarose.jpg', 'Agarose', 'FroggaBio', 'Froggarose agarose', 'Molecular biology grade agarose.', 'reagents.html'),
    pcr: C('img/hero/pcr.jpg', 'PCR', 'FroggaBio', 'PCR plates and supplies', 'Plates, seals and consumables for PCR.', 'reagents.html'),
    mic: C('img/microscope.jpg', 'Microscopes', 'OPTIKA', 'Optika 4K Digital Microscope', 'Digital imaging for research and teaching.', 'pdp-microscope.html'),
    cry: C('img/hl/cryo.jpg', 'Cryo Solutions', 'FroggaBio', 'ULT -80&deg;C Freezers', 'Reliable cold chain for sample storage.', 'cryo-freezers.html'),
    mct: C('img/hero/microcentrifuge-tubes.jpg', 'Tubes', 'FroggaBio', 'Microcentrifuge Tubes', 'Tubes for sample prep, storage and spin-down.', 'consumables.html'),
    cut: C('img/ref/pc4.jpg', 'Microtomy', 'SLEE', 'CUT 6062 fully automatic microtome', 'Motorized sectioning, 0.5-100 &micro;m section thickness.', 'pathology.html'),
    tma: C('img/ref/pc5.jpg', 'Tissue Microarrays', '3DHISTECH', 'TMA Grand Master', 'Automated tissue microarrayer for building TMA blocks.', 'pathology.html'),
    pan: C('img/ref/pc6.jpg', 'Digital Pathology', '3DHISTECH', 'PANNORAMIC&trade; Digital Slide Scanners', 'From single-slide to high-capacity scanners, brightfield and fluorescence.', 'digital-pathology.html'),
    elu: C('img/gal/microscope-2.jpg', 'Live Cell Imaging', 'Etaluma', 'Etaluma live cell imaging', 'High-resolution live cell imaging.', 'live-cell-imaging.html'),
    upr: C('img/gal/microscope-1.jpg', 'Microscopes', 'OPTIKA', 'OPTIKA upright microscopes', 'Upright microscopes for routine and clinical work.', 'upright.html'),
    cvl: C('img/mix/m4.jpg', 'Cryovials', 'FroggaBio', 'Cryovials', 'Storage vials for cryogenic samples.', 'cryo-tubes.html'),
    cst: C('img/mix/m3.jpg', 'Cryo storage', 'FroggaBio', 'Cryogenic Storage & Accessories', 'Racks, boxes and accessories for cold storage.', 'cryo-solutions.html'),
    ice: C('img/mix/m1.jpg', 'Ice containers', 'FroggaBio', 'Ice Containers', 'Insulated containers for ice and dry ice.', 'consumables.html'),
    cam: C('img/area/micro.jpg', 'Microscope Cameras', 'OPTIKA', 'Microscope Cameras', 'Digital cameras for imaging and documentation.', 'microscopes.html'),
    stm: C('img/hero/microscopes.jpg', 'Stereo Microscopes', 'OPTIKA', 'Stereo Microscopes', 'Stereo microscopes for inspection and dissection.', 'stereo.html'),
    pol: C('img/hi/polyjet.jpg', 'Transfection', 'PolyJet', 'PolyJet transfection reagent', 'In vitro DNA transfection reagent.', 'reagents.html'),
    syg: C('img/hero/pcr.jpg', 'qPCR', 'PCRBIO', 'qPCRBIO SyGreen', 'SYBR Green qPCR mixes and PCR plates.', 'reagents.html'),
    blu: C('img/hi/transilluminator.jpg', 'Transilluminators', 'FroggaBio', 'BluPAD LED transilluminator', 'Blue-light gel visualization for nucleic acids.', 'instruments.html'),
    syr: C('img/hero/syringe-filters.jpg', 'Filters', 'FroggaBio', 'Syringe Filters', 'Sterile filtration for clean workflows.', 'plp.html'),
    mac: C('img/ref/pc1.jpg', 'Gross Pathology', 'Milestone', 'MacroPATH macro digital imaging system', 'Macro digital imaging for the grossing room.', 'gross-pathology.html'),
    asp: C('img/ref/pc2.png', 'Sample Preparation', 'Axlab', 'AS-410M Auto Slide Preparation System', 'Cuts up to 95 paraffin blocks and delivers 400 mounted slides in about 3 hours.', 'sample-prep.html'),
    lgs: C('img/ref/pc3.jpg', 'Tissue Processing', 'Milestone', 'LOGOS EVO tissue processor', 'Advanced tissue processing for the histology lab.', 'pathology.html'),
    dp3: C('img/stainer.jpg', 'Staining', 'Dakewe', 'DP360 automated slide stainer', 'Fully automated slide staining for the histology lab.', 'staining-ihc.html')
  };

  /* banner sub-categories: names from the live site, 8 at most, shown without boxes */
  var T = function (img, label, href) { return { img: img, label: label, href: href }; };
  DATA.all.t = ALL;
  DATA.pathology = { h: 'Pathology instruments and supplies for your lab', p: 'Histology equipment, reagents and consumables, from grossing to digital pathology.', cta: 'Shop pathology', href: 'pathology.html', t: [
    T('img/ref/pt01.jpg', 'Gross Pathology', 'gross-pathology.html'), T('img/ref/pt02.jpg', 'Sample Preparation', 'sample-prep.html'), T('img/ref/pt03.jpg', 'Frozen Tissue', 'pathology.html'), T('img/ref/pt04.jpg', 'Tissue Processing', 'pathology.html'),
    T('img/ref/pt05.jpg', 'Embedding', 'pathology.html'), T('img/ref/pt06.jpg', 'Microtomy', 'pathology.html'), T('img/ref/pt07.jpg', 'Digital Pathology', 'digital-pathology.html'), T('img/ref/pt08.jpg', 'Tissue Microarrays', 'pathology.html'),
    T('img/ref/pt09.jpg', 'Staining', 'staining-ihc.html'), T('img/ref/pt10.jpg', 'Primary Antibodies', 'staining-ihc.html'), T('img/ref/pt11.jpg', 'IHC Reagents', 'staining-ihc.html'), T('img/ref/pt12.jpg', 'Consumables & Accessories', 'pathology.html')] };
  var M1 = 'img/ref/filter-tips.jpg', M2 = 'img/ref/gloves.jpg', M3 = 'img/ref/conical-tubes.jpg', M4 = 'img/ref/microcentrifuge-tubes.jpg';
  DATA.microscopy = { h: 'Microscopes for research and teaching', p: 'Confocal, inverted, upright, stereo and live cell imaging systems, plus cameras and accessories, for research, clinical and teaching labs.', cta: 'Shop microscopes', href: 'microscopes.html', t: [
    T('img/ref/microscopes.jpg', 'Confocal', 'confocal.html'), T('img/ref/lc-opt.png', 'Live Cell Imaging', 'live-cell-imaging.html'), T('img/ref/microscopes.jpg', 'Inverted', 'inverted.html'), T('img/ref/lc-opt.png', 'Stereo', 'stereo.html'),
    T('img/ref/microscopes.jpg', 'Upright', 'upright.html'), T('img/ref/lc-opt.png', 'Educational', 'microscopes.html'), T('img/ref/microscopes.jpg', 'Microscope Cameras', 'microscopes.html'), T(M1, 'Microscope Accessories', 'microscopes.html'),
    T(M3, 'Slides & Coverslips', 'consumables.html'), T('img/ref/cell-culture.jpg', 'Cell Culture', 'pdp-cell-culture-dish.html'), T(M2, 'Gloves', 'pdp-gloves.html'), T(M4, 'Microcentrifuge Tubes', 'consumables.html')] };
  DATA.cryo = { h: 'Protect your samples', p: 'Ultra-low freezers and sample storage for reliable cold chain.', cta: 'Shop cryo solutions', href: 'cryo-solutions.html', t: [
    T('img/ref/lc-frz.png', 'Cryo Freezers', 'cryo-freezers.html'), T('img/ref/lc-tub.png', 'Sample tubes', 'cryo-tubes.html'), T(M1, 'Automation', 'cryo-automation.html'), T(M2, 'Sample Handling', 'sample-handling.html'),
    T('img/ref/lc-frz.png', 'Sample cooling & freezing', 'cryo-solutions.html'), T(M4, 'Cryovials', 'cryo-tubes.html'), T(M3, 'Cryogenic Storage & Accessories', 'cryo-solutions.html'), T(M1, 'Ice Containers', 'consumables.html'),
    T(M2, 'Racks & Boxes', 'consumables.html'), T(M3, 'Cryogenic Flasks', 'cryo-solutions.html'), T(M4, 'Dry-Ice Maker', 'cryo-solutions.html'), T(M1, 'Liquid N2 Generator', 'cryo-solutions.html')] };
  DATA.cleanroom = { h: 'Cleanroom supplies for controlled environments', p: 'Gloves, filter tips and contamination control products for clean work.', cta: 'Shop cleanroom', href: 'cleanroom.html', t: [
    T(M2, 'Gloves', 'pdp-gloves.html'), T(M1, 'Filter Tips', 'filter-tips.html'), T(M1, 'Pipette Tips', 'filter-tips.html'), T(M3, 'Conical Tubes', 'consumables.html'),
    T(M4, 'Microcentrifuge Tubes', 'consumables.html'), T('img/ref/syringe-filters.jpg', 'Syringe Filters', 'plp.html'), T(M3, 'Tubes', 'consumables.html'), T('img/ref/cell-culture.jpg', 'Cell Culture', 'pdp-cell-culture-dish.html'),
    T(M4, 'Plate Sealing', 'consumables.html'), T(M2, 'Racks & Boxes', 'consumables.html'), T(M1, 'Reservoirs', 'consumables.html'), T(M3, 'Slides & Coverslips', 'consumables.html')] };
  DATA.cytology = { h: 'Cytology and cell culture essentials', p: 'Cell culture plastics, counters and imaging for cell-based work.', cta: 'Shop cytology', href: 'cytology.html', t: [
    T('img/ref/cell-culture.jpg', 'Cell Culture', 'pdp-cell-culture-dish.html'), T('img/ref/cell-counters.jpg', 'Cell Counters', 'pdp-ls620.html'), T('img/ref/microscopes.jpg', 'Microscopes', 'microscopes.html'), T('img/ref/pipettes.jpg', 'Pipettes & Controllers', 'instruments.html'),
    T(M3, 'Conical Tubes', 'consumables.html'), T(M4, 'Microcentrifuge Tubes', 'consumables.html'), T('img/ref/syringe-filters.jpg', 'Syringe Filters', 'plp.html'), T(M1, 'Filter Tips', 'filter-tips.html'),
    T(M2, 'Gloves', 'pdp-gloves.html'), T('img/ref/spectrophotometers.jpg', 'Spectrophotometers', 'instruments.html'), T(M4, 'Slides & Coverslips', 'consumables.html'), T(M3, 'Racks & Boxes', 'consumables.html')] };
  DATA.ivf = { h: 'IVF laboratory products', p: 'Dishes, pipetting and imaging for reproductive labs.', cta: 'Shop IVF', href: 'ivf.html', t: [
    T('img/ref/cell-culture.jpg', 'Culture Dishes', 'pdp-cell-culture-dish.html'), T('img/ref/pipettes.jpg', 'Pipettes & Controllers', 'instruments.html'), T('img/ref/microscopes.jpg', 'Microscopes', 'microscopes.html'), T('img/ref/cell-counters.jpg', 'Cell Counters', 'pdp-ls620.html'),
    T(M1, 'Filter Tips', 'filter-tips.html'), T(M2, 'Gloves', 'pdp-gloves.html'), T(M3, 'Conical Tubes', 'consumables.html'), T(M4, 'Microcentrifuge Tubes', 'consumables.html'),
    T('img/ref/syringe-filters.jpg', 'Syringe Filters', 'plp.html'), T(M2, 'Racks & Boxes', 'consumables.html'), T('img/ref/spectrophotometers.jpg', 'Spectrophotometers', 'instruments.html'), T(M1, 'Pipette Tips', 'filter-tips.html')] };
  var SHOP = { all: 'Shop Life Science', consumables: 'Shop Consumables', instruments: 'Shop Instruments', reagents: 'Shop Reagents', cryo: 'Shop Cryo Solutions', microscopy: 'Shop Microscopy', pathology: 'Shop Pathology', cleanroom: 'Shop Cleanroom', cytology: 'Shop Cytology', ivf: 'Shop IVF' };
  Object.keys(SHOP).forEach(function (k) { if (DATA[k]) DATA[k].cta = SHOP[k]; });
  var FEAT = {
    all: { n: 'life science', href: 'life-science.html', c: ['pip', 'frz', 'tub', 'cel', 'qpc', 'opt'] },
    consumables: { n: 'consumables', href: 'consumables.html', c: ['tip', 'glv', 'con', 'ccd', 'syr', 'mct'] },
    instruments: { n: 'instruments', href: 'instruments.html', c: ['pip', 'cel', 'qpc', 'spe', 'blu', 'frz'] },
    reagents: { n: 'reagents', href: 'reagents.html', c: ['aga', 'pcr', 'qpc', 'pol', 'syg', 'blu'] },
    cryo: { n: 'cryo solutions', href: 'cryo-solutions.html', c: ['frz', 'tub', 'cvl', 'cst', 'ice', 'con'] },
    microscopy: { n: 'microscopy', href: 'microscopes.html', c: ['opt', 'mic', 'elu', 'upr', 'cam', 'stm'] },
    pathology: { n: 'pathology', href: 'pathology.html', c: ['mac', 'asp', 'lgs', 'cut', 'tma', 'pan'] },
    cleanroom: { n: 'cleanroom', href: 'cleanroom.html', c: ['glv', 'tip', 'syr', 'con', 'mct', 'ccd'] },
    cytology: { n: 'cytology', href: 'cytology.html', c: ['ccd', 'cel', 'opt', 'pip', 'mic', 'elu'] },
    ivf: { n: 'IVF', href: 'ivf.html', c: ['ccd', 'pip', 'opt', 'cel', 'mic', 'upr'] }
  };
  function renderFeat(key) {
    var sec = $('.hm-fl'); if (!sec || !FEAT[key]) return;
    var d = FEAT[key], h = $('h2', sec), ask = $('.ask', sec), grid = $('.fl-grid', sec);
    if (h) h.textContent = 'Featured in ' + d.n;
    if (ask) { ask.textContent = 'All ' + d.n + ' products'; ask.setAttribute('href', d.href); }
    if (grid) grid.innerHTML = d.c.map(function (k) { var c = FC[k]; return '<a class="fl-card" href="' + c.href + '"><span class="fl-img"><img src="' + c.img + '" alt="" loading="lazy"></span><span class="fl-body"><span class="fl-tags"><span class="fl-pill">' + c.pill + '</span><span class="fl-brand">' + c.brand + '</span></span><b>' + c.title + '</b><span class="fl-d">' + c.desc + '</span><span class="fl-go"><span>Explore</span><i>&rarr;</i></span></span></a>'; }).join('');
  }
  var hero = $('.hm-hero:not([data-static])');
  if (hero) {
    var pills = $$('.hm-pill', hero), cur = 'all';
    var h1 = $('h1', hero), pp = $('.hm-copy p', hero), pri = $('.hm-cta .pri span', hero), priA = $('.hm-cta .pri', hero), tiles = $('.hm-tiles', hero);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    function show(key) {
      var d = DATA[key]; cur = key;
      h1.textContent = d.h; if (d.h === "Life science, pathology and microscopy supplies for labs") { h1.innerHTML = "Life science, pathology<br>and microscopy<br>supplies for labs"; h1.classList.add("t3"); } else h1.classList.remove("t3"); pp.textContent = d.p; pri.textContent = d.cta; priA.setAttribute('href', d.href);
      tiles.className = 'hm-tiles' + (d.t.length < 8 ? ' few' : '');
      tiles.innerHTML = d.t.map(function (t) { return '<a class="hm-tile" href="' + t.href + '"><img src="' + t.img + '" alt="" loading="lazy"><span>' + esc(t.label) + '</span></a>'; }).join('');
      pills.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === key)); b.hidden = (b.dataset.tab === key); });
      renderFeat(key);
      if (window.FBfr && window.FBfr.lang === 'fr') window.FBfr.apply('fr');
    }
    /* Clicking an area updates the hero in place (heading, text, sub-categories); the rest of the page stays the same */
    if (!pills.some(function (b) { return b.hasAttribute('aria-current'); })) {
      pills.forEach(function (b) { b.addEventListener('click', function (e) { var k = b.dataset.tab; if (k !== 'consumables' && DATA[k]) { e.preventDefault(); show(k); } }); });
      var NAV = { 'life science': 'all', 'cleanroom': 'cleanroom', 'cytology': 'cytology', 'cryo solutions': 'cryo', 'microscopy': 'microscopy', 'pathology': 'pathology', 'ivf': 'ivf' };
      $$('header a, .mainnav a, nav a').forEach(function (a) {
        if (hero.contains(a)) return;
        var k = NAV[(a.textContent || '').trim().toLowerCase()];
        if (k) a.addEventListener('click', function (e) { e.preventDefault(); show(k); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      });
      window.fbShow = function (k) { if (DATA[k]) { show(k); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
      var q = 'all'; try { q = new URLSearchParams(location.search).get('cat') || 'all'; } catch (e) {}
      show(DATA[q] ? q : 'all');
    }
  }

  /* ---------- Promotions carousel (slides link to product pages) ---------- */
  var car = $('.hm-car');
  if (car) {
    var tr = $('.tr', car), n = tr.children.length, i = 0, dots = $$('.dots i', car);
    var go = function (k) { i = (k + n) % n; tr.style.transform = 'translateX(' + (-100 * i) + '%)'; dots.forEach(function (d, j) { d.classList.toggle('on', j === i); }); };
    $('.hm-promo .nav.p').addEventListener('click', function () { go(i - 1); });
    $('.hm-promo .nav.n').addEventListener('click', function () { go(i + 1); });
  }

  /* ---------- VIP page form ---------- */
  var vf = $('#vip-form'); try { var qe = new URLSearchParams(location.search).get('email'); if (qe && $('#vip-email')) $('#vip-email').value = qe; } catch (e) {}
  if (vf) vf.addEventListener('submit', function (e) { e.preventDefault(); var bad = $$('[required]', vf).some(function (f) { return f.type === 'checkbox' ? !f.checked : !f.value.trim(); }); var er = $('#vip-err'); if (er) er.hidden = !bad; if (bad) return;
    /* HubSpot sync: fill data-hs-portal / data-hs-form on #vip-form with the real portal ID and form GUID and the submission is sent to HubSpot's Forms API. Without them this stays a demo. */
    var fd = function (n) { var e = vf.querySelector('[name="' + n + '"]'); return e ? e.value.trim() : ''; };
    var ints = $$('[name="i"]:checked', vf).map(function (c) { return c.value; }).join(';');
    var fields = [{ name: 'firstname', value: fd('first') }, { name: 'lastname', value: fd('last') }, { name: 'email', value: fd('email') }, { name: 'phone', value: fd('phone') }, { name: 'company', value: fd('org') }, { name: 'vip_interests', value: ints }];
    var portal = vf.getAttribute('data-hs-portal'), form = vf.getAttribute('data-hs-form');
    var done = function () { $('#vip-ok').hidden = false; vf.hidden = true; if (window.FBfr && window.FBfr.lang === 'fr') window.FBfr.apply('fr'); };
    if (portal && form && window.fetch) {
      fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + encodeURIComponent(portal) + '/' + encodeURIComponent(form), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: fields, context: { pageUri: location.href, pageName: document.title }, legalConsentOptions: { consent: { consentToProcess: true, text: 'Email me VIP offers and new products. I can unsubscribe at any time.' } } }) }).then(done, done);
    } else { try { console.info('VIP form (demo, HubSpot not configured):', fields); } catch (x) {} done(); }
  });

})();
