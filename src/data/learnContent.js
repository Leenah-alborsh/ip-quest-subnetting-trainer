import { prefixToMask } from '../utils/subnetUtils'

export function getLearnContent(t) {
  return {
    conceptCards: [
      {
        title: t.ipAddressing,
        summary: t.ipAddressingText,
        bullets: [
          t.bulletIp1,
          t.bulletIp2,
          t.bulletIp3,
          'Class A uses /8, Class B uses /16, and Class C uses /24 as natural masks.',
        ],
      },
      {
        title: t.subnetMask,
        summary: t.subnetMaskText,
        bullets: [
          t.bulletMask1,
          t.bulletMask2,
          t.bulletMask3,
          'Instructor flow: masked bits = CIDR - natural mask, host bits = 32 - CIDR.',
        ],
      },
      {
        title: t.subnettingRules,
        summary: t.subnettingRulesText,
        bullets: [
          t.bulletRules1,
          t.bulletRules2,
          t.bulletRules3,
          'Block size = 2^host bits, and valid subnets move by that block size.',
        ],
      },
      {
        title: 'VLSM',
        summary: 'VLSM means subnetting a subnet and assigning different block sizes as needed.',
        bullets: [
          'Start with the largest host requirement first.',
          'Add 2 for network and broadcast before choosing the block size.',
          'Use the next power of 2, then convert that block size to a CIDR prefix.',
          'This reduces wasted IP addresses compared with fixed-size subnetting.',
        ],
      },
    ],
    formulaCards: [
      {
        title: t.formulaSubnets,
        expression: '2^n',
        description: t.formulaSubnetsDesc,
      },
      {
        title: t.formulaHosts,
        expression: '2^h - 2',
        description: t.formulaHostsDesc,
      },
      {
        title: 'Block size',
        expression: '2^h',
        description: 'The instructor uses block size first to list valid subnet jumps and ranges.',
      },
    ],
    subnetExamples: [
      {
        cidr: '/24',
        mask: prefixToMask(24),
        hosts: 254,
        note: t.quickNote24,
      },
      {
        cidr: '/26',
        mask: prefixToMask(26),
        hosts: 62,
        note: t.quickNote26,
      },
      {
        cidr: '/28',
        mask: prefixToMask(28),
        hosts: 14,
        note: t.quickNote28,
      },
      {
        cidr: '/27',
        mask: prefixToMask(27),
        hosts: 30,
        note: 'Example from the slides: /27 has block size 32 and 30 usable hosts.',
      },
    ],
  }
}
