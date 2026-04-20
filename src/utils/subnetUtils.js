const randomItem = (items) => items[Math.floor(Math.random() * items.length)]

export const formulas = [
  {
    title: 'Number of subnets',
    expression: '2^n',
    description: 'n is the number of masked bits borrowed from the host side.',
  },
  {
    title: 'Number of hosts',
    expression: '2^h - 2',
    description: 'h is the number of remaining host bits after subnetting.',
  },
]

const DEFAULT_CLASS_INFO = {
  A: { naturalPrefix: 8, mask: '255.0.0.0' },
  B: { naturalPrefix: 16, mask: '255.255.0.0' },
  C: { naturalPrefix: 24, mask: '255.255.255.0' },
}

const COLOR_PALETTE = [
  'from-cyan-500/20 to-blue-500/20 border-cyan-400/30',
  'from-violet-500/20 to-fuchsia-500/20 border-violet-400/30',
  'from-emerald-500/20 to-teal-500/20 border-emerald-400/30',
  'from-amber-500/20 to-orange-500/20 border-amber-400/30',
]

export function calculateHosts(prefix) {
  const hostBits = 32 - prefix
  return {
    hostBits,
    hosts: Math.max(0, 2 ** hostBits - 2),
    blockSize: 2 ** hostBits,
  }
}

export function calculateSubnets(basePrefix, newPrefix) {
  const borrowedBits = Math.max(0, newPrefix - basePrefix)
  return {
    borrowedBits,
    subnets: 2 ** borrowedBits,
  }
}

export function prefixToMask(prefix) {
  const octets = [0, 0, 0, 0]

  for (let i = 0; i < 4; i += 1) {
    const remaining = Math.max(0, Math.min(8, prefix - i * 8))
    octets[i] = remaining === 0 ? 0 : 256 - 2 ** (8 - remaining)
  }

  return octets.join('.')
}

export function getAddressClass(ipAddress) {
  const firstOctet = Number((ipAddress || '').split('.')[0])

  if (firstOctet >= 1 && firstOctet <= 126) return 'A'
  if (firstOctet >= 128 && firstOctet <= 191) return 'B'
  if (firstOctet >= 192 && firstOctet <= 223) return 'C'
  if (firstOctet >= 224 && firstOctet <= 239) return 'D'
  return 'E'
}

export function getClassInfo(ipAddress) {
  const addressClass = getAddressClass(ipAddress)
  return {
    addressClass,
    ...(DEFAULT_CLASS_INFO[addressClass] || DEFAULT_CLASS_INFO.C),
  }
}

export function buildSubnetBlocks(prefix, t = {}) {
  const map = generateSubnetMap('192.168.10.15', prefix)

  return map.subnets.slice(0, 4).map((subnet, index) => ({
    ...subnet,
    label: `${t.subnetLabel || 'Subnet'} ${index + 1}`,
  }))
}

export function ipToInt(ipAddress) {
  return ipAddress
    .split('.')
    .map(Number)
    .reduce((accumulator, octet) => accumulator * 256 + octet, 0)
}

export function intToIp(value) {
  return [
    Math.floor(value / 16777216) % 256,
    Math.floor(value / 65536) % 256,
    Math.floor(value / 256) % 256,
    value % 256,
  ].join('.')
}

export function isValidIpv4(ipAddress) {
  const parts = (ipAddress || '').trim().split('.')
  if (parts.length !== 4) return false

  return parts.every((part) => {
    if (part === '' || Number.isNaN(Number(part))) return false
    const value = Number(part)
    return value >= 0 && value <= 255
  })
}

function getClassNetworkStart(ipAddress, naturalPrefix) {
  const ipInt = ipToInt(ipAddress)
  const classBlockSize = 2 ** (32 - naturalPrefix)
  return Math.floor(ipInt / classBlockSize) * classBlockSize
}

function calculateNetworkValues(ipAddress, prefix) {
  const ipInt = ipToInt(ipAddress)
  const hostBits = 32 - prefix
  const blockSize = 2 ** hostBits
  const networkIdInt = Math.floor(ipInt / blockSize) * blockSize
  const broadcastInt = networkIdInt + blockSize - 1

  return {
    networkId: intToIp(networkIdInt),
    firstValidHost: intToIp(networkIdInt + 1),
    lastValidHost: intToIp(broadcastInt - 1),
    broadcastId: intToIp(broadcastInt),
    blockSize,
  }
}

function formatValidSubnets(ipAddress, prefix) {
  const { naturalPrefix } = getClassInfo(ipAddress)
  const hostBits = 32 - prefix
  const blockSize = 2 ** hostBits

  if (naturalPrefix === 24) {
    return Array.from({ length: 256 / blockSize }, (_, index) => index * blockSize).join(', ')
  }

  if (naturalPrefix === 16) {
    const jump = Math.max(1, blockSize / 256)
    return Array.from({ length: Math.min(16, 256 / jump) }, (_, index) => `${index * jump}.0`).join(', ')
  }

  const jump = Math.max(1, blockSize / 65536)
  return Array.from({ length: Math.min(16, 256 / jump) }, (_, index) => `${index * jump}.0.0`).join(', ')
}

function hostsToPrefix(hostRequirement) {
  const neededAddresses = hostRequirement + 2
  const blockSize = 2 ** Math.ceil(Math.log2(neededAddresses))
  const prefix = 32 - Math.log2(blockSize)

  return {
    blockSize,
    prefix,
    usableHosts: blockSize - 2,
  }
}

function vlsmAllocate(baseNetwork, hostRequirements) {
  const sorted = [...hostRequirements].sort((a, b) => b.hosts - a.hosts)
  let cursor = ipToInt(baseNetwork)

  return sorted.map((entry) => {
    const allocation = hostsToPrefix(entry.hosts)
    const networkId = intToIp(cursor)
    const broadcast = intToIp(cursor + allocation.blockSize - 1)
    const firstValidHost = intToIp(cursor + 1)
    const lastValidHost = intToIp(cursor + allocation.blockSize - 2)

    cursor += allocation.blockSize

    return {
      ...entry,
      ...allocation,
      networkId,
      firstValidHost,
      lastValidHost,
      broadcast,
    }
  })
}

export function clampPrefixForIp(ipAddress, prefix) {
  const { naturalPrefix } = getClassInfo(ipAddress)
  const numericPrefix = Number(prefix) || naturalPrefix
  return Math.min(30, Math.max(naturalPrefix, numericPrefix))
}

export function getPrefixOptionsForIp(ipAddress) {
  const { naturalPrefix } = getClassInfo(ipAddress)
  return Array.from({ length: Math.min(7, 31 - naturalPrefix) }, (_, index) => naturalPrefix + index)
}

export function generateSubnetMap(ipAddress, prefix) {
  const safeIp = isValidIpv4(ipAddress) ? ipAddress : '192.168.10.15'
  const { addressClass, naturalPrefix } = getClassInfo(safeIp)
  const normalizedPrefix = clampPrefixForIp(safeIp, prefix)
  const borrowedBits = normalizedPrefix - naturalPrefix
  const hostBits = 32 - normalizedPrefix
  const blockSize = 2 ** hostBits
  const usableHosts = Math.max(0, blockSize - 2)
  const totalSubnets = 2 ** borrowedBits
  const classNetworkStart = getClassNetworkStart(safeIp, naturalPrefix)
  const visibleSubnetCount = Math.min(totalSubnets, 16)

  const subnets = Array.from({ length: visibleSubnetCount }, (_, index) => {
    const networkInt = classNetworkStart + index * blockSize
    const networkAddress = intToIp(networkInt)
    const broadcastInt = networkInt + blockSize - 1
    const usagePercent = Math.round((usableHosts / Math.max(1, blockSize)) * 100)

    return {
      id: `${networkAddress}/${normalizedPrefix}`,
      label: `Subnet ${index + 1}`,
      prefix: normalizedPrefix,
      colorClass: COLOR_PALETTE[index % COLOR_PALETTE.length],
      networkAddress,
      broadcastAddress: intToIp(broadcastInt),
      firstUsableIp: intToIp(networkInt + 1),
      lastUsableIp: intToIp(broadcastInt - 1),
      usableHosts,
      blockSize,
      hostBits,
      usagePercent,
      hostVisualCount: Math.min(12, Math.max(4, Math.ceil(usableHosts / Math.max(2, blockSize / 8)))),
    }
  })

  return {
    ipAddress: safeIp,
    addressClass,
    naturalPrefix,
    prefix: normalizedPrefix,
    borrowedBits,
    hostBits,
    blockSize,
    usableHosts,
    totalSubnets,
    visibleSubnetCount,
    hiddenSubnetCount: Math.max(0, totalSubnets - visibleSubnetCount),
    networkAddress: intToIp(classNetworkStart),
    subnetMask: prefixToMask(normalizedPrefix),
    subnets,
  }
}

export function formatExplanation(question, t = {}) {
  if (question.type === 'hosts') {
    return t.languageCode === 'ar'
      ? `هذه شبكة من الفئة ${question.addressClass} وقناعها الطبيعي /${question.naturalPrefix}. عدد البتات المقنعة = ${question.maskedBits}، وبتات المضيف = ${question.hostBits}، لذلك عدد المضيفين = 2^${question.hostBits} - 2 = ${question.answer}.`
      : `This is a Class ${question.addressClass} network, so the natural mask is /${question.naturalPrefix}. Masked bits = ${question.maskedBits}, host bits = ${question.hostBits}, and hosts = 2^${question.hostBits} - 2 = ${question.answer}.`
  }

  if (question.type === 'subnets') {
    return t.languageCode === 'ar'
      ? `الفئة ${question.addressClass} تعني أن القناع الطبيعي هو /${question.naturalPrefix}. عدد البتات المقنعة = ${question.maskedBits}، لذلك عدد الشبكات = 2^${question.maskedBits} = ${question.answer}.`
      : `For Class ${question.addressClass}, the natural mask is /${question.naturalPrefix}. Masked bits = ${question.maskedBits}, so subnets = 2^${question.maskedBits} = ${question.answer}.`
  }

  if (question.type === 'division') {
    return t.languageCode === 'ar'
      ? `عدد بتات المضيف = ${question.hostBits}، لذلك حجم البلوك = 2^${question.hostBits} = ${question.answer}. القفزات الصحيحة للشبكات هي: ${question.validSubnets}.`
      : `Host bits = ${question.hostBits}, so block size = 2^${question.hostBits} = ${question.answer}. The valid subnet jumps are ${question.validSubnets}.`
  }

  return t.languageCode === 'ar'
    ? `في VLSM نرتب الأقسام من الأكبر إلى الأصغر. قسم ${question.department} يحتاج ${question.neededHosts} مضيفًا، لذلك نضيف 2 ثم نأخذ أقرب قوة للعدد 2 وهي ${question.answerBlock}. إذن الـ CIDR المناسب هو /${question.answer}.`
    : `In VLSM, we sort host needs from largest to smallest. ${question.department} needs ${question.neededHosts} hosts, so we add 2, round up to the next power of 2 (${question.answerBlock}), and get /${question.answer}.`
}

export function generatePracticeQuestion(t = {}) {
  return generateAllocationQuestion(t)
}

export function generateLevelQuestion(level, t = {}) {
  const map = {
    1: generateHostsQuestion,
    2: generateSubnetsQuestion,
    3: generateDivisionQuestion,
    4: generateScenarioQuestion,
  }

  return map[level](t)
}

function generateHostsQuestion(t = {}) {
  const samples = [
    { ip: '192.168.10.15', prefix: 26 },
    { ip: '172.16.10.15', prefix: 20 },
    { ip: '204.17.5.99', prefix: 27 },
  ]
  const sample = randomItem(samples)
  const { addressClass, naturalPrefix } = getClassInfo(sample.ip)
  const { hostBits, hosts } = calculateHosts(sample.prefix)

  return {
    id: crypto.randomUUID(),
    type: 'hosts',
    ip: sample.ip,
    prefix: sample.prefix,
    addressClass,
    naturalPrefix,
    maskedBits: sample.prefix - naturalPrefix,
    hostBits,
    answer: hosts,
    inputLabel: t.usableHosts || 'Usable hosts',
    prompt:
      t.languageCode === 'ar'
        ? `كم عدد المضيفين المتاحين للعنوان ${sample.ip}/${sample.prefix}؟`
        : `How many usable hosts are available for ${sample.ip}/${sample.prefix}?`,
    explanation:
      t.languageCode === 'ar'
        ? 'ابدأ بتحديد الفئة ثم اطرح القناع الطبيعي من قيمة CIDR لإيجاد البتات المقنعة.'
        : 'Start by finding the class, then subtract the natural mask from the CIDR to get masked bits.',
  }
}

function generateSubnetsQuestion(t = {}) {
  const samples = [
    { ip: '192.168.10.15', prefix: 26 },
    { ip: '172.16.10.15', prefix: 20 },
    { ip: '204.17.5.99', prefix: 27 },
  ]
  const sample = randomItem(samples)
  const { addressClass, naturalPrefix } = getClassInfo(sample.ip)
  const maskedBits = sample.prefix - naturalPrefix
  const { subnets } = calculateSubnets(naturalPrefix, sample.prefix)

  return {
    id: crypto.randomUUID(),
    type: 'subnets',
    ip: sample.ip,
    prefix: sample.prefix,
    addressClass,
    naturalPrefix,
    maskedBits,
    answer: subnets,
    inputLabel: t.numberOfSubnets || 'Number of subnets',
    prompt:
      t.languageCode === 'ar'
        ? `كم عدد الشبكات الفرعية الناتجة من ${sample.ip}/${sample.prefix}؟`
        : `How many subnets are created by ${sample.ip}/${sample.prefix}?`,
    explanation:
      t.languageCode === 'ar'
        ? 'عدد الشبكات يعتمد على عدد البتات المقنعة فقط: 2^n.'
        : 'The number of subnets depends only on the masked bits: 2^n.',
  }
}

function generateDivisionQuestion(t = {}) {
  const samples = [
    { ip: '192.168.10.15', prefix: 26 },
    { ip: '204.17.5.99', prefix: 27 },
    { ip: '172.16.10.15', prefix: 20 },
  ]
  const sample = randomItem(samples)
  const { hostBits } = calculateHosts(sample.prefix)
  const { blockSize, networkId, firstValidHost, lastValidHost, broadcastId } = calculateNetworkValues(
    sample.ip,
    sample.prefix,
  )

  return {
    id: crypto.randomUUID(),
    type: 'division',
    ip: sample.ip,
    prefix: sample.prefix,
    hostBits,
    validSubnets: formatValidSubnets(sample.ip, sample.prefix),
    answer: blockSize,
    networkId,
    firstValidHost,
    lastValidHost,
    broadcastId,
    inputLabel: t.equalSubnets || 'Block size',
    prompt:
      t.languageCode === 'ar'
        ? `للعنوان ${sample.ip}/${sample.prefix}، ما حجم البلوك إذا كان Block size = 2^y؟`
        : `For ${sample.ip}/${sample.prefix}, what is the block size if Block size = 2^y?`,
    explanation:
      t.languageCode === 'ar'
        ? 'بعد إيجاد حجم البلوك، يمكن تحديد عنوان الشبكة وأول وآخر مضيف وعنوان البث.'
        : 'After finding the block size, you can determine the Network ID, Broadcast, and the first/last valid hosts.',
  }
}

function generateScenarioQuestion(t = {}) {
  const scenarios = [
    {
      base: '192.168.10.0',
      departments: [
        { department: 'A', hosts: 60 },
        { department: 'D', hosts: 31 },
        { department: 'B', hosts: 15 },
        { department: 'C', hosts: 6 },
      ],
    },
    {
      base: '192.168.1.0',
      departments: [
        { department: 'IT', hosts: 90 },
        { department: 'HR', hosts: 23 },
        { department: 'Sales', hosts: 14 },
        { department: 'Support', hosts: 5 },
      ],
    },
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع الطوابق'
          : 'VLSM - Floor Allocation',
      baseNetwork: '192.168.50.0',
      basePrefix: 24,
      introIp: '192.168.50.33',
      segments: [
        { name: 'A', hosts: 90 },
        { name: 'B', hosts: 20 },
        { name: 'C', hosts: 6 },
      ],
    },
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع الفروع'
          : 'VLSM - Branch Allocation',
      baseNetwork: '172.20.14.0',
      basePrefix: 24,
      introIp: '172.20.14.101',
      segments: [
        { name: 'A', hosts: 50 },
        { name: 'B', hosts: 25 },
        { name: 'C', hosts: 8 },
      ],
    },
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع الوحدات'
          : 'VLSM - Unit Allocation',
      baseNetwork: '10.20.30.0',
      basePrefix: 24,
      introIp: '10.20.30.88',
      segments: [
        { name: 'A', hosts: 70 },
        { name: 'B', hosts: 18 },
        { name: 'C', hosts: 10 },
      ],
    },
  ]
  const scenario = randomItem(scenarios)
  const allocations = vlsmAllocate(scenario.base, scenario.departments)
  const chosen = randomItem(allocations)

  return {
    id: crypto.randomUUID(),
    type: 'scenario',
    ip: chosen.networkId,
    department: chosen.department,
    neededHosts: chosen.hosts,
    answer: chosen.prefix,
    answerBlock: chosen.blockSize,
    answerPrefix: chosen.prefix,
    networkId: chosen.networkId,
    firstValidHost: chosen.firstValidHost,
    lastValidHost: chosen.lastValidHost,
    broadcastId: chosen.broadcast,
    inputLabel: t.languageCode === 'ar' ? 'قيمة CIDR' : 'CIDR prefix',
    prompt:
      t.languageCode === 'ar'
        ? `في تصميم VLSM للشبكة ${scenario.base}/24، ما هو الـ CIDR المناسب للقسم ${chosen.department} إذا كان يحتاج ${chosen.hosts} مضيفًا؟`
        : `In a VLSM design for ${scenario.base}/24, what CIDR prefix should be assigned to ${chosen.department} if it needs ${chosen.hosts} hosts?`,
    explanation:
      t.languageCode === 'ar'
        ? 'في VLSM نضيف 2 ثم ننتقل إلى أقرب block size مناسب قبل تحديد الـ prefix.'
        : 'In VLSM, add 2 first, then move to the next suitable block size before choosing the prefix.',
  }
}

function getBaseNetworkInfo(baseNetwork, basePrefix) {
  const networkStart = ipToInt(baseNetwork)
  const blockSize = 2 ** (32 - basePrefix)

  return {
    blockSize,
    networkStart,
    networkEnd: networkStart + blockSize - 1,
  }
}

export function generateAllocationQuestion(t = {}) {
  const scenarios = [
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع القاعات'
          : 'VLSM - Room Allocation',
      baseNetwork: '192.168.10.0',
      basePrefix: 24,
      introIp: '192.168.10.45',
      segments: [
        { name: 'A', hosts: 100 },
        { name: 'B', hosts: 60 },
        { name: 'C', hosts: 28 },
      ],
    },
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع الأقسام'
          : 'VLSM - Department Allocation',
      baseNetwork: '172.16.20.0',
      basePrefix: 24,
      introIp: '172.16.20.77',
      segments: [
        { name: 'A', hosts: 62 },
        { name: 'B', hosts: 30 },
        { name: 'C', hosts: 12 },
      ],
    },
    {
      title:
        t.languageCode === 'ar'
          ? 'VLSM - توزيع المختبرات'
          : 'VLSM - Lab Allocation',
      baseNetwork: '10.10.8.0',
      basePrefix: 24,
      introIp: '10.10.8.19',
      segments: [
        { name: 'A', hosts: 80 },
        { name: 'B', hosts: 40 },
        { name: 'C', hosts: 14 },
      ],
    },
  ]

  const scenario = randomItem(scenarios)
  const allocations = vlsmAllocate(scenario.baseNetwork, scenario.segments)
  const { networkEnd } = getBaseNetworkInfo(scenario.baseNetwork, scenario.basePrefix)
  const remainingAfterLast = Math.max(0, networkEnd - (ipToInt(allocations[allocations.length - 1].broadcast) + 1) + 1)
  const totalUnused =
    allocations.reduce((sum, entry) => sum + (entry.usableHosts - entry.hosts), 0) + remainingAfterLast

  return {
    id: crypto.randomUUID(),
    type: 'allocation',
    title: scenario.title,
    introIp: scenario.introIp,
    baseNetwork: scenario.baseNetwork,
    basePrefix: scenario.basePrefix,
    prompt:
      t.languageCode === 'ar'
        ? `لديك الشبكة ${scenario.introIp} ضمن ${scenario.baseNetwork}/${scenario.basePrefix}. وزّعها على ثلاثة أقسام بترتيب تصاعدي، بدون تداخل وبدون فجوات بين التخصيصات.`
        : `You are given ${scenario.introIp} within ${scenario.baseNetwork}/${scenario.basePrefix}. Allocate it to three segments in ascending order, without overlaps and without gaps between allocations.`,
    instructions:
      t.languageCode === 'ar'
        ? [
            'اكتب Network ID لكل قسم.',
            'اكتب عدد العناوين غير المستخدمة داخل كل subnet.',
            'أخيرًا اكتب المجموع الكلي للعناوين غير المستخدمة.',
          ]
        : [
            'Provide the Network ID for each segment.',
            'Provide the number of unused addresses inside each subnet.',
            'Finally, provide the grand total of unused addresses.',
          ],
    note:
      t.languageCode === 'ar'
        ? 'مطلوب فقط القيم الظاهرة. يجب أن تكون الشبكات متتابعة، تصاعدية، وبدون تداخل.'
        : 'Provide only the requested values. Networks must be contiguous, ascending, and non-overlapping.',
    segments: allocations.map((entry, index) => ({
      id: `segment-${index + 1}`,
      fieldNumber: index * 2 + 1,
      unusedFieldNumber: index * 2 + 2,
      name: entry.name,
      hosts: entry.hosts,
      networkId: entry.networkId,
      prefix: entry.prefix,
      blockSize: entry.blockSize,
      broadcast: entry.broadcast,
      firstValidHost: entry.firstValidHost,
      lastValidHost: entry.lastValidHost,
      unusedAddresses: entry.usableHosts - entry.hosts,
      positionHint:
        index === 0
          ? t.languageCode === 'ar'
            ? 'ابدأ بهذا القسم أولًا'
            : 'Allocate this one first'
          : t.languageCode === 'ar'
            ? `مباشرة بعد القسم ${allocations[index - 1].name}`
            : `Immediately after segment ${allocations[index - 1].name}`,
    })),
    totalUnused,
    trailingUnused: remainingAfterLast,
  }
}
