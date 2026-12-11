import fs from 'node:fs';
import path from 'node:path';

const SERVICES_PATH = path.join(process.cwd(), 'src', 'data', 'services.json');

const EXPECTED_RECORDS: Array<{
  id: string;
  referralUrl: string;
  discountCode: string | null;
  priceFrom: number;
}> = [
  { id: 'shandianshu', referralUrl: 'https://chenpin.shandianshuaff.com/#/?code=m28TvPVX', discountCode: 'sd88', priceFrom: 8 },
  { id: 'dalaoyun', referralUrl: 'https://chenpin01.dalaoyunaff.com/#/?code=GQ6CL6Km', discountCode: 'dly88', priceFrom: 8 },
  { id: 'shenxing', referralUrl: 'https://chenpingan01.shenxingaff.com/#/?code=RZ48f9wP', discountCode: 'sx0077', priceFrom: 15 },
  { id: 'huanqiuti', referralUrl: 'https://chenpingan01.huanqiutiaff.com/#/?code=FGCcYdFo', discountCode: 'hq66', priceFrom: 8 },
  { id: 'liulianyun', referralUrl: 'https://chenpingan.liulianyunaff.com/#/?code=7pdjs9zt', discountCode: 'll88', priceFrom: 8 },
  { id: 'yunjiexian', referralUrl: 'https://chenpinga.yunjiexianaff.com/#/?code=rTCMGvQT', discountCode: 'yjx888', priceFrom: 15 },
  { id: 'jilianyun', referralUrl: 'https://haozevpn.jlyvipaff.com/#/?code=6h2TMD5b', discountCode: 'jly888', priceFrom: 18 },
  { id: 'lingdongyun', referralUrl: 'https://xv.lingdongaff.com/#/?code=o90hdEVFl', discountCode: 'ld888', priceFrom: 20 },
  { id: 'guangnianti', referralUrl: 'https://gnt001.gntvipaff.cc/#/?code=rN3ybxa7', discountCode: null, priceFrom: 10 },
  { id: 'kunpeng', referralUrl: 'https://kunpengjiasu.com/#/register?code=oBWoiCcv', discountCode: null, priceFrom: 15 },
  { id: 'flyv', referralUrl: 'https://xz.flyvaff.com/#/?code=MfoDYZhb', discountCode: 'fly1111', priceFrom: 25 },
  { id: 'guangsuyun', referralUrl: 'https://hu8jnfv.gsyvipaff.com/#/?code=vELLETdq', discountCode: null, priceFrom: 15 },
  { id: 'muguang', referralUrl: 'https://njn.twilightaff.com/#/?code=AwUDlUfF', discountCode: 'mm88', priceFrom: 20 },
  { id: 'xingdaomeng', referralUrl: 'https://rweqr.xdmttt4.click/#/?code=lSVhHFnY', discountCode: null, priceFrom: 20 },
  { id: 'ermaoyun', referralUrl: 'https://server.ermaotztz3.homes/#/?code=Vf45aB7S', discountCode: null, priceFrom: 25 },
  { id: 'sujie', referralUrl: 'https://pygllc.speedworldaff.cc/#/?code=ll8LjYBJ', discountCode: 'sujie80', priceFrom: 15 },
  { id: 'shanyue', referralUrl: 'https://koolykh88.flashleapaff.com/#/?code=vIqdvntr', discountCode: 'shanyue', priceFrom: 24 },
  { id: 'yinxingren', referralUrl: 'https://lw.invisibleaff.com/#/?code=8msgQBgl', discountCode: 'yxr888', priceFrom: 24 },
  { id: 'yuntu', referralUrl: 'https://super.ytjcok.org/#/register?code=BKvuyYJI', discountCode: null, priceFrom: 20 },
  { id: 'langwang', referralUrl: 'https://sa.wavenetaff.com/#/?code=SYKgKyc7', discountCode: 'lw888', priceFrom: 30 },
  { id: 'tiziyun', referralUrl: 'https://hz.ladderaff.com/#/?code=F0toRraB', discountCode: '2hy85', priceFrom: 25 },
  { id: 'bianyuanjiedian', referralUrl: 'https://wep.edgenovaaff.com/#/?code=papME7sh', discountCode: 'xk808', priceFrom: 22 },
  { id: 'shunyun', referralUrl: 'https://ddd.jichang.best/#/register?code=weN73kGq', discountCode: null, priceFrom: 20 }
];

function main(): void {
  const data = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = data.services as Array<{
    id: string;
    referralUrl: string;
    discountCode: string | null;
    priceFrom: number;
  }>;

  const errors: string[] = [];
  for (const exp of EXPECTED_RECORDS) {
    const actual = services.find((s) => s.id === exp.id);
    if (!actual) {
      errors.push(`Missing service id: ${exp.id}`);
      continue;
    }
    if (actual.referralUrl !== exp.referralUrl) {
      errors.push(`[${exp.id}] referralUrl mismatch!\n  expected: ${exp.referralUrl}\n  actual:   ${actual.referralUrl}`);
    }
    if (actual.discountCode !== exp.discountCode) {
      errors.push(`[${exp.id}] discountCode mismatch: expected ${exp.discountCode}, got ${actual.discountCode}`);
    }
    if (actual.priceFrom !== exp.priceFrom) {
      errors.push(`[${exp.id}] priceFrom mismatch: expected ${exp.priceFrom}, got ${actual.priceFrom}`);
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-referral-links] ${e}`);
    process.exit(1);
  }

  console.log('✅ [check-referral-links] PASSED: All 23 referralUrl (incl. hash/code/case), discountCode, and priceFrom match verbatim.');
}

main();
