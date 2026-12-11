
// Clinical Pharmacy Research Tools (CPRT)
// 公開済みShinyアプリのURLを登録

const sections = [
  {
    id: 'analytical',
    title: 'Analytical Chemistry',
    description: '機器分析・定量分析・分析法バリデーション',

    apps: [
      {
        name: 'Gradient Analyzer',
        tag: 'CHROMATOGRAPHY',
        description: 'HPLC・LC-MS/MSのグラジエント条件の可視化と画像出力。',
        icon: 'gradient',
        url: 'https://antibioticslab.shinyapps.io/Gradient/',
        pending: false
      },
      {
        name: 'Calibration Analyzer',
        tag: 'QUANTITATIVE ANALYSIS',
        description: '検量線作成、重み付け回帰、逆算濃度・相対誤差の評価。',
        icon: 'calibration',
        url: ' https://antibioticslab.shinyapps.io/Calibration_App/',
         pending: false
      },
      {
        name: 'Precision / CV Analyzer',
        tag: 'METHOD VALIDATION',
        description: 'Area・Area Ratioの再現性と変動係数の評価。',
        icon: 'cv',
        url: '',
        pending: true
      }
    ]
  },

  {
    id: 'pk',
    title: 'Clinical Pharmacokinetics',
    description: '臨床薬物動態・PK/PD解析',

    apps: [
      {
        name: 'Cefepime PK/PD Analyzer',
        tag: 'PHARMACOKINETICS',
        description: '血中濃度予測・ベイズ推定・投与設計の研究支援。',
        icon: 'pk',
        url: '',
        pending: true
      },
      {
        name: 'PTA Simulator',
        tag: 'MONTE CARLO',
        description: 'PK/PD目標達成確率のシミュレーション。',
        icon: 'pta',
        url: '',
        pending: true
      }
    ]
  },

  {
    id: 'clinical',
    title: 'Clinical Research & Statistics',
    description: '臨床研究・統計解析支援',

    apps: [
      {
        name: 'Clinical Research Tools',
        tag: 'STATISTICAL ANALYSIS',
        description: '今後開発する臨床研究・統計解析ツール。',
        icon: 'stats',
        url: '',
        pending: true
      }
    ]
  }
];
