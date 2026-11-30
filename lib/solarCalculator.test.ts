import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSolarSystem,
  buildWhatsAppQuoteUrl,
  ALL_SERVICES,
  VALUE_HIGHLIGHTS,
  SECTORS,
} from './solarCalculator';
import { SUCCESS_STORIES, filterSuccessStories } from './successStories';

test('rejects invalid or out-of-range load watts and backup hours', () => {
  const lowLoad = calculateSolarSystem({
    loadWatts: 40,
    backupHours: 8,
    sector: 'Residential Solar',
    batteryType: 'Lithium (LiFePO4)',
  });
  assert.equal(lowLoad.valid, false);

  const highLoad = calculateSolarSystem({
    loadWatts: 150000,
    backupHours: 8,
    sector: 'Commercial Solar',
    batteryType: 'Tubular Deep-Cycle',
  });
  assert.equal(highLoad.valid, false);

  const badHours = calculateSolarSystem({
    loadWatts: 2000,
    backupHours: 30,
    sector: 'Residential Solar',
    batteryType: 'Lithium (LiFePO4)',
  });
  assert.equal(badHours.valid, false);
});

test('computes deterministic inverter, battery, and solar sizing for residential lithium system', () => {
  const res = calculateSolarSystem({
    loadWatts: 2000,
    backupHours: 8,
    sector: 'Residential Solar',
    batteryType: 'Lithium (LiFePO4)',
  });

  assert.equal(res.valid, true);
  if (res.valid) {
    // 2000W / 0.8 * 1.25 = 3.125 kVA -> rounds to standard 3.5 kVA
    assert.equal(res.recommendedInverterKva, 3.5);
    assert.ok(res.recommendedBatteryKwh > 16);
    assert.ok(res.recommendedSolarKw >= 4);
    assert.ok(res.estimatedPanelsCount >= 6);
    assert.equal(res.systemArchitecture, 'Hybrid Solar + Storage');
  }
});

test('tubular battery requires higher gross kWh capacity than lithium for same load', () => {
  const lithium = calculateSolarSystem({
    loadWatts: 3000,
    backupHours: 10,
    sector: 'Commercial Solar',
    batteryType: 'Lithium (LiFePO4)',
  });
  const tubular = calculateSolarSystem({
    loadWatts: 3000,
    backupHours: 10,
    sector: 'Commercial Solar',
    batteryType: 'Tubular Deep-Cycle',
  });

  assert.equal(lithium.valid, true);
  assert.equal(tubular.valid, true);
  if (lithium.valid && tubular.valid) {
    assert.ok(tubular.recommendedBatteryKwh > lithium.recommendedBatteryKwh);
  }
});

test('telecom and water pumping default to Off-Grid / Heavy Duty architecture', () => {
  const telecom = calculateSolarSystem({
    loadWatts: 4000,
    backupHours: 18,
    sector: 'Telecom Power',
    batteryType: 'Lithium (LiFePO4)',
  });
  assert.equal(telecom.valid, true);
  if (telecom.valid) {
    assert.equal(telecom.systemArchitecture, 'Off-Grid / Heavy Duty');
  }
});

test('builds WhatsApp URL pointing to 2348146522221 with encoded spec', () => {
  const res = calculateSolarSystem({
    loadWatts: 2500,
    backupHours: 10,
    sector: 'Residential Solar',
    batteryType: 'Lithium (LiFePO4)',
  });
  assert.equal(res.valid, true);
  if (res.valid) {
    const url = buildWhatsAppQuoteUrl(res, 'Adeola');
    assert.ok(url.startsWith('https://wa.me/2348146522221?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('Adeola'));
    assert.ok(decoded.includes('Residential Solar'));
    assert.ok(decoded.includes('2,500 W'));
  }
});

test('catalog contains all 6 required services, 4 sectors, 8 highlights, and zero warranty claims', () => {
  assert.equal(ALL_SERVICES.length, 6);
  assert.equal(SECTORS.length, 4);
  assert.equal(VALUE_HIGHLIGHTS.length, 8);
  const allText = JSON.stringify({ ALL_SERVICES, SECTORS, VALUE_HIGHLIGHTS }).toLowerCase();
  assert.equal(allText.includes('warranty'), false);
  assert.equal(allText.includes('years of experience'), false);
});

test('success stories filter cleanly by residential and commercial and exclude forbidden phrases', () => {
  assert.equal(filterSuccessStories('All').length, 4);
  const residential = filterSuccessStories('Residential');
  const commercial = filterSuccessStories('Commercial');
  assert.equal(residential.length, 2);
  assert.equal(commercial.length, 2);
  assert.ok(residential.every((s) => s.category === 'Residential'));
  assert.ok(commercial.every((s) => s.category === 'Commercial'));

  const storiesText = JSON.stringify(SUCCESS_STORIES).toLowerCase();
  assert.equal(storiesText.includes('warranty'), false);
  assert.equal(storiesText.includes('years of experience'), false);
});
