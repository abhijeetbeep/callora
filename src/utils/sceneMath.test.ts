import test from 'node:test';
import assert from 'node:assert/strict';
import {
  interpolateSceneByScroll,
  computeServiceNodePosition,
  expDampFactor,
  validateAppointmentInput,
  validateContactInput,
} from './sceneMath.ts';
import { CALLORA_SERVICES } from '../data/calloraData.ts';

test('interpolateSceneByScroll transitions smoothly from hero to cta', () => {
  const start = interpolateSceneByScroll(0);
  assert.equal(start.activeChapter, 'hero');
  assert.equal(start.serviceSpread, 0);
  assert.equal(start.convergence, 0);

  const mid = interpolateSceneByScroll(0.35);
  assert.equal(mid.activeChapter, 'services');
  assert.ok(mid.serviceSpread > 0.7);

  const end = interpolateSceneByScroll(1);
  assert.equal(end.activeChapter, 'cta');
  assert.equal(end.convergence, 1);
  assert.ok(end.sphereScale > 1);
});

test('computeServiceNodePosition expands radially and isolates focused node', () => {
  const compact = computeServiceNodePosition(0, 6, 0, 0, false, false);
  const spread = computeServiceNodePosition(0, 6, 1, 0, false, false);
  const rCompact = Math.hypot(compact[0], compact[1]);
  const rSpread = Math.hypot(spread[0], spread[1]);
  assert.ok(rSpread > rCompact * 1.5);

  const focused = computeServiceNodePosition(2, 7, 1, 0, true, true);
  const background = computeServiceNodePosition(0, 7, 1, 0, false, true);
  assert.ok(focused[2] > background[2]);
});

test('CALLORA_SERVICES has all 7 services in required sequence with Staff Augmentation primary', () => {
  assert.deepEqual(
    CALLORA_SERVICES.map((s) => ({ index: s.index, title: s.title })),
    [
      { index: '01', title: 'Staff Augmentation' },
      { index: '02', title: 'AI & Automation' },
      { index: '03', title: 'Digital Solutions' },
      { index: '04', title: 'Hiring Solutions' },
      { index: '05', title: 'Tech & Development' },
      { index: '06', title: 'Digital Marketing' },
      { index: '07', title: 'BPO & Customer Operations' },
    ],
  );

  const primary = CALLORA_SERVICES[0];
  assert.equal(primary.isPrimary, true);
  assert.equal(primary.coverageAreas?.length, 8);
  assert.ok(primary.extendingTeamsExplanation);
  assert.ok(primary.differentiation);
});

test('expDampFactor stays bounded in [0, 1]', () => {
  assert.equal(expDampFactor(8, 0), 0);
  const f = expDampFactor(8, 0.016);
  assert.ok(f > 0 && f < 1);
});

test('validateAppointmentInput and validateContactInput reject invalid inputs and accept valid ones', () => {
  const badAppt = validateAppointmentInput({
    fullName: '',
    email: 'invalid',
    company: '',
    service: '',
    date: '',
    timeSlot: '',
  });
  assert.ok(badAppt.length >= 5);

  const goodAppt = validateAppointmentInput({
    fullName: 'Elena Vance',
    email: 'elena@acme-ops.com',
    company: 'Acme Operations',
    service: 'AI & Automation',
    date: '2026-12-10',
    timeSlot: '10:00 AM UTC',
  });
  assert.equal(goodAppt.length, 0);

  const badContact = validateContactInput({
    name: 'A',
    email: 'nope',
    topic: '',
    message: 'short',
  });
  assert.equal(badContact.length, 4);

  const goodContact = validateContactInput({
    name: 'Marcus Chen',
    email: 'marcus@callora-partner.io',
    topic: 'BPO & Customer Operations',
    message: 'Looking to launch a 24/7 multilingual support pod for Q1.',
  });
  assert.equal(goodContact.length, 0);
});
