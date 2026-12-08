import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  interpolateSceneByScroll,
  computeServiceNodePosition,
  expDampFactor,
  validateAppointmentInput,
  validateContactInput,
} from './sceneMath.ts';
import { CALLORA_SERVICES } from '../data/calloraData.ts';
import { SERVICE_DETAILS_BY_SLUG } from '../data/serviceDetailsData.ts';
import { SHOWCASE_DEMOS, IN_DEVELOPMENT_PRODUCTS } from '../data/showcaseData.ts';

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

test('SERVICE_DETAILS_BY_SLUG provides unique content, headlines, capabilities, and FAQs for all 7 services', () => {
  const seenHeadlines = new Set<string>();
  const seenFaqQuestions = new Set<string>();

  for (const svc of CALLORA_SERVICES) {
    const detail = SERVICE_DETAILS_BY_SLUG[svc.slug];
    assert.ok(detail, `Missing rich service detail for ${svc.slug}`);
    assert.equal(detail.slug, svc.slug);
    assert.ok(detail.heroHeadline.length > 0);
    assert.equal(seenHeadlines.has(detail.heroHeadline), false);
    seenHeadlines.add(detail.heroHeadline);

    assert.ok(detail.capabilities.length >= 6, `Expected >=6 capabilities for ${svc.slug}`);
    assert.equal(detail.useCases.length, 2, `Expected 2 use cases for ${svc.slug}`);
    assert.ok(detail.processSteps.length >= 6, `Expected >=6 process steps for ${svc.slug}`);
    assert.ok(detail.whyCalloraItems.length >= 6, `Expected >=6 why items for ${svc.slug}`);
    assert.ok(detail.faqs.length >= 6, `Expected >=6 FAQs for ${svc.slug}`);

    for (const faq of detail.faqs) {
      assert.equal(
        seenFaqQuestions.has(faq.question),
        false,
        `Duplicate FAQ question detected: ${faq.question}`,
      );
      seenFaqQuestions.add(faq.question);
    }
  }
});

test('SHOWCASE_DEMOS references 7 existing static product demos and in-development products', () => {
  assert.equal(SHOWCASE_DEMOS.length, 7);
  for (const demo of SHOWCASE_DEMOS) {
    assert.ok(demo.demoPath.startsWith('/showcase/'));
    const diskPath = path.resolve(process.cwd(), 'public', demo.demoPath.replace(/^\/+/, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing showcase file: ${diskPath}`);
  }
  assert.equal(IN_DEVELOPMENT_PRODUCTS.length, 2);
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
