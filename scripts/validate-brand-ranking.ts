import fs from 'node:fs';
import path from 'node:path';

const SERVICES_PATH = path.join(process.cwd(), 'src', 'data', 'services.json');

const EXPECTED_ORDER = [
  '闪电鼠',
  '大佬云',
  '神行加速',
  '环球梯',
  '榴莲云',
  '云界线',
  '极连云',
  '灵动云',
  '光年梯',
  '鲲鹏加速',
  '飞V',
  '光速云',
  '暮光加速',
  '星岛梦',
  '二猫云',
  '速界',
  '闪跃',
  '隐形人',
  '云图',
  '浪网',
  '梯子云',
  '边缘节点',
  '瞬云'
];

function main(): void {
  const data = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = data.services as { name: string; rank: number; displayOrder: number }[];
  const errors: string[] = [];

  if (services.length !== EXPECTED_ORDER.length) {
    errors.push(`Expected ${EXPECTED_ORDER.length} services, found ${services.length}`);
  }

  for (let i = 0; i < EXPECTED_ORDER.length; i++) {
    const expectedRank = i + 1;
    const item = services[i];
    if (!item) continue;

    if (item.rank !== expectedRank) {
      errors.push(`Index ${i} (${item.name}): expected rank ${expectedRank}, got ${item.rank}`);
    }
    if (item.displayOrder !== expectedRank) {
      errors.push(`Index ${i} (${item.name}): expected displayOrder ${expectedRank}, got ${item.displayOrder}`);
    }
    if (item.name !== EXPECTED_ORDER[i]) {
      errors.push(`Rank ${expectedRank}: expected "${EXPECTED_ORDER[i]}", got "${item.name}"`);
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [validate-brand-ranking] ${e}`);
    process.exit(1);
  }

  console.log('✅ [validate-brand-ranking] PASSED: Fixed commercial rank 1..23 & displayOrder 1..23 continuous and exact.');
}

main();
