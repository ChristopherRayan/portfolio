import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { projects } from '../src/content/projects.ts';
import { recognition } from '../src/content/recognition.ts';

// Catches typos when editing the content files by hand.
const exists = url => !url || /^https?:/.test(url) || fs.existsSync(`public${url}`);

test('project and recognition slugs are unique', () => {
  for (const list of [projects, recognition]) {
    const slugs = list.map(item => item.slug);
    assert.equal(new Set(slugs).size, slugs.length, `duplicate slug in ${slugs}`);
  }
});

test('every referenced image exists in public/', () => {
  for (const project of projects) {
    assert.ok(exists(project.imageUrl), `${project.slug}: missing ${project.imageUrl}`);
    for (const url of Object.values(project.screenshots || {})) assert.ok(exists(url), `${project.slug}: missing ${url}`);
  }
  for (const item of recognition) for (const image of item.images) assert.ok(exists(image.url), `${item.slug}: missing ${image.url}`);
});

test('recognition entries point at real projects and valid dates', () => {
  const slugs = new Set(projects.map(project => project.slug));
  for (const item of recognition) {
    if (item.project) assert.ok(slugs.has(item.project), `${item.slug}: unknown project ${item.project}`);
    assert.ok(!Number.isNaN(Date.parse(item.date)), `${item.slug}: bad date ${item.date}`);
  }
});
