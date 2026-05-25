// --- ĐỊNH NGHĨA GIẢ LẬP ĐỂ GIỮ NGUYÊN CODE GỐC ---
window.__firebase_config = JSON.stringify({
  apiKey: "AIza-mock-key",
  authDomain: "mock.firebaseapp.com",
  projectId: "mock-project",
  storageBucket: "mock.appspot.com",
  messagingSenderId: "12345",
  appId: "1:12345:web:67890"
});
window.__app_id = "default-app-id";
window.__initial_auth_token = null;
// --------------------------------------------------
import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
import { 
  ArrowUp, 
  ArrowDown, 
  TrendingUp, 
  PieChart, 
  BarChart3, 
  Activity,
  DollarSign, 
  Percent, 
  Table, 
  ListTree, 
  Target, 
  PackageMinus, 
  Layers,
  ShoppingBag,
  TrendingDown,
  Calendar,
  Briefcase,
  Settings,
  Download,
  Upload,
  CheckCircle,
  FileSpreadsheet,
  Link as LinkIcon,
  Filter,
  Cloud,
  CloudLightning,
  CloudOff,
  UserCheck,
  Lock,
  Unlock,
  ShieldAlert,
  Users,
  X,
  LineChart,
  Trash2,
  Save,
  Settings2,
  ArrowUpCircle,
  ArrowDownCircle,
  Search
} from 'lucide-react';

const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// ==========================================
// MOCK DỮ LIỆU LINE CHART
// ==========================================
const DEFAULT_LINE_CHART_DATA = {
  all: [
    { month: 'Jan', muf_nsv: 225.5, iop_nsv: 235.0, ly_nsv: 170.5, muf_gm: 34.2, iop_gm: 35.1, ly_gm: 34.8 },
    { month: 'Feb', muf_nsv: 210.0, iop_nsv: 220.5, ly_nsv: 165.2, muf_gm: 33.5, iop_gm: 34.5, ly_gm: 33.0 },
    { month: 'Mar', muf_nsv: 324.8, iop_nsv: 310.0, ly_nsv: 195.4, muf_gm: 33.1, iop_gm: 33.5, ly_gm: 31.5 },
    { month: 'Apr', muf_nsv: 275.2, iop_nsv: 280.0, ly_nsv: 185.0, muf_gm: 32.8, iop_gm: 33.0, ly_gm: 30.2 },
    { month: 'May', muf_nsv: 295.4, iop_nsv: 320.5, ly_nsv: 210.3, muf_gm: 32.0, iop_gm: 31.5, ly_gm: 28.5 },
    { month: 'Jun', muf_nsv: 333.5, iop_nsv: 350.4, ly_nsv: 235.6, muf_gm: 32.2, iop_gm: 30.5, ly_gm: 27.8 },
    { month: 'Jul', muf_nsv: 310.0, iop_nsv: 335.0, ly_nsv: 220.0, muf_gm: 32.5, iop_gm: 31.0, ly_gm: 28.5 },
    { month: 'Aug', muf_nsv: 325.5, iop_nsv: 340.0, ly_nsv: 225.5, muf_gm: 32.8, iop_gm: 31.8, ly_gm: 29.2 },
    { month: 'Sep', muf_nsv: 345.0, iop_nsv: 365.0, ly_nsv: 245.0, muf_gm: 33.5, iop_gm: 32.5, ly_gm: 30.5 },
    { month: 'Oct', muf_nsv: 380.0, iop_nsv: 410.0, ly_nsv: 275.0, muf_gm: 34.5, iop_gm: 33.8, ly_gm: 32.0 },
    { month: 'Nov', muf_nsv: 420.5, iop_nsv: 445.0, ly_nsv: 310.5, muf_gm: 35.8, iop_gm: 35.0, ly_gm: 33.5 },
    { month: 'Dec', muf_nsv: 485.0, iop_nsv: 510.0, ly_nsv: 350.0, muf_gm: 37.0, iop_gm: 36.5, ly_gm: 35.0 }
  ],
  hcb: [
    { month: 'Jan', muf_nsv: 116.1, iop_nsv: 116.5, ly_nsv: 79.9, muf_gm: 36.8, iop_gm: 37.0, ly_gm: 37.2 },
    { month: 'Feb', muf_nsv: 105.5, iop_nsv: 110.0, ly_nsv: 85.0, muf_gm: 35.5, iop_gm: 36.5, ly_gm: 35.0 },
    { month: 'Mar', muf_nsv: 163.6, iop_nsv: 140.2, ly_nsv: 95.5, muf_gm: 34.2, iop_gm: 35.0, ly_gm: 32.1 },
    { month: 'Apr', muf_nsv: 123.4, iop_nsv: 130.0, ly_nsv: 88.0, muf_gm: 33.5, iop_gm: 34.0, ly_gm: 30.5 },
    { month: 'May', muf_nsv: 141.9, iop_nsv: 164.0, ly_nsv: 99.6, muf_gm: 32.4, iop_gm: 30.7, ly_gm: 26.8 },
    { month: 'Jun', muf_nsv: 155.1, iop_nsv: 178.4, ly_nsv: 113.3, muf_gm: 32.4, iop_gm: 29.2, ly_gm: 26.0 },
    { month: 'Jul', muf_nsv: 148.0, iop_nsv: 165.0, ly_nsv: 105.0, muf_gm: 33.0, iop_gm: 30.0, ly_gm: 27.5 },
    { month: 'Aug', muf_nsv: 152.5, iop_nsv: 170.0, ly_nsv: 110.5, muf_gm: 33.5, iop_gm: 31.0, ly_gm: 28.0 },
    { month: 'Sep', muf_nsv: 160.0, iop_nsv: 185.0, ly_nsv: 120.0, muf_gm: 34.0, iop_gm: 31.5, ly_gm: 29.5 },
    { month: 'Oct', muf_nsv: 175.0, iop_nsv: 195.0, ly_nsv: 135.0, muf_gm: 35.2, iop_gm: 33.0, ly_gm: 31.0 },
    { month: 'Nov', muf_nsv: 185.5, iop_nsv: 210.0, ly_nsv: 145.5, muf_gm: 36.5, iop_gm: 34.5, ly_gm: 33.5 },
    { month: 'Dec', muf_nsv: 205.0, iop_nsv: 230.0, ly_nsv: 160.0, muf_gm: 38.0, iop_gm: 36.0, ly_gm: 35.0 }
  ],
  ponnie: [
    { month: 'Jan', muf_nsv: 109.4, iop_nsv: 118.5, ly_nsv: 90.6, muf_gm: 31.6, iop_gm: 33.2, ly_gm: 32.4 },
    { month: 'Feb', muf_nsv: 104.5, iop_nsv: 110.5, ly_nsv: 80.2, muf_gm: 31.5, iop_gm: 32.5, ly_gm: 31.0 },
    { month: 'Mar', muf_nsv: 161.2, iop_nsv: 169.8, ly_nsv: 99.9, muf_gm: 32.0, iop_gm: 32.0, ly_gm: 30.9 },
    { month: 'Apr', muf_nsv: 151.8, iop_nsv: 150.0, ly_nsv: 97.0, muf_gm: 32.1, iop_gm: 32.0, ly_gm: 29.9 },
    { month: 'May', muf_nsv: 153.5, iop_nsv: 156.5, ly_nsv: 110.7, muf_gm: 31.6, iop_gm: 32.3, ly_gm: 30.2 },
    { month: 'Jun', muf_nsv: 178.4, iop_nsv: 172.0, ly_nsv: 122.3, muf_gm: 32.0, iop_gm: 31.8, ly_gm: 29.6 },
    { month: 'Jul', muf_nsv: 162.0, iop_nsv: 170.0, ly_nsv: 115.0, muf_gm: 32.0, iop_gm: 32.0, ly_gm: 29.5 },
    { month: 'Aug', muf_nsv: 173.0, iop_nsv: 170.0, ly_nsv: 115.0, muf_gm: 32.1, iop_gm: 32.6, ly_gm: 30.4 },
    { month: 'Sep', muf_nsv: 185.0, iop_nsv: 180.0, ly_nsv: 125.0, muf_gm: 33.0, iop_gm: 33.5, ly_gm: 31.5 },
    { month: 'Oct', muf_nsv: 205.0, iop_nsv: 215.0, ly_nsv: 140.0, muf_gm: 33.8, iop_gm: 34.6, ly_gm: 33.0 },
    { month: 'Nov', muf_nsv: 235.0, iop_nsv: 235.0, ly_nsv: 165.0, muf_gm: 35.1, iop_gm: 35.5, ly_gm: 33.5 },
    { month: 'Dec', muf_nsv: 280.0, iop_nsv: 280.0, ly_nsv: 190.0, muf_gm: 36.0, iop_gm: 37.0, ly_gm: 35.0 }
  ]
};

// ==========================================
// COMPONENT VẼ BIỂU ĐỒ ĐƯỜNG BẰNG SVG TRỰC TIẾP
// ==========================================
const SvgLineChart = ({ data, type = 'nsv' }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const padding = { top: 40, right: 30, bottom: 40, left: 50 };
  const width = 800;
  const height = 350;
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const keyPrefix = type === 'nsv' ? '_nsv' : '_gm';
  const dataKeys = [
    { key: `ly${keyPrefix}`,  color: '#cbd5e1', label: 'LY', strokeWidth: 2, dashed: false, type: 'ly' },
    { key: `iop${keyPrefix}`, color: type === 'nsv' ? '#818cf8' : '#fb923c', label: 'IOP', strokeWidth: 2.5, dashed: true, type: 'iop' }, 
    { key: `muf${keyPrefix}`, color: type === 'nsv' ? '#4338ca' : '#c2410c', label: 'MUF', strokeWidth: 3.5, dashed: false, type: 'muf' } 
  ];

  if (!data || data.length === 0) return null;

  let min = Infinity, max = -Infinity;
  data.forEach(d => {
    dataKeys.forEach(k => {
      if (d[k.key] < min) min = d[k.key];
      if (d[k.key] > max) max = d[k.key];
    });
  });
  
  const range = max - min;
  max = max + (range * 0.2); 
  min = min - (range * 0.1);
  if (min < 0 && type === 'nsv') min = 0; 

  const getX = (index) => padding.left + (index / (data.length - 1)) * innerWidth;
  const getY = (val) => padding.top + innerHeight - ((val - min) / (max - min)) * innerHeight;

  const getSmoothPath = (k) => {
    if (data.length === 0) return '';
    let path = `M ${getX(0)},${getY(data[0][k])}`;
    for (let i = 0; i < data.length - 1; i++) {
      const x0 = getX(i);
      const y0 = getY(data[i][k]);
      const x1 = getX(i + 1);
      const y1 = getY(data[i + 1][k]);
      const cx = (x0 + x1) / 2;
      path += ` C ${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    return path;
  };

  const getAreaPath = (k) => {
    let path = getSmoothPath(k);
    path += ` L ${getX(data.length - 1)},${height - padding.bottom} L ${getX(0)},${height - padding.bottom} Z`;
    return path;
  };

  const yTicks = Array.from({length: 6}, (_, i) => min + ((max - min) * (i / 5)));
  const gradId = `areaGrad-${type}`;

  return (
    <div className="relative w-full h-full pb-2">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible drop-shadow-sm">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={type === 'nsv' ? '#4338ca' : '#c2410c'} stopOpacity="0.25" />
            <stop offset="100%" stopColor={type === 'nsv' ? '#4338ca' : '#c2410c'} stopOpacity="0.0" />
          </linearGradient>
          
          <filter id={`glow-${type}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {yTicks.map((tick, i) => (
          <g key={`grid-y-${i}`}>
            <line 
              x1={padding.left} y1={getY(tick)} 
              x2={width - padding.right} y2={getY(tick)} 
              stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" 
            />
            <text x={padding.left - 10} y={getY(tick)} textAnchor="end" alignmentBaseline="middle" className="text-[11px] fill-slate-400 font-sans font-medium">
              {type === 'nsv' ? Math.round(tick) : tick.toFixed(1)}
            </text>
          </g>
        ))}

        <line x1={padding.left} y1={height - padding.bottom} x2={width - padding.right} y2={height - padding.bottom} stroke="#cbd5e1" strokeWidth="2" />
        {data.map((d, i) => (
          <text key={`tick-x-${i}`} x={getX(i)} y={height - padding.bottom + 22} textAnchor="middle" className="text-[12px] fill-slate-500 font-sans font-bold">
            {d.month}
          </text>
        ))}

        {dataKeys.filter(k => k.type === 'muf').map(k => (
          <path 
            key={`area-${k.key}`}
            d={getAreaPath(k.key)}
            fill={`url(#${gradId})`}
            className="transition-all duration-700 ease-in-out"
          />
        ))}

        {dataKeys.map((k) => (
          <path 
            key={k.key} 
            d={getSmoothPath(k.key)} 
            stroke={k.color} 
            strokeWidth={k.strokeWidth} 
            fill="none" 
            strokeDasharray={k.dashed ? "6,6" : "none"} 
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={k.type === 'muf' ? `url(#glow-${type})` : ''}
            className={`transition-all duration-700 ease-in-out ${k.type === 'ly' ? 'opacity-70' : 'opacity-100'}`}
          />
        ))}

        {data.map((d, i) => {
          const isHovered = hoveredPoint === i;
          return (
            <g key={`points-${i}`}>
              <rect 
                x={getX(i) - (innerWidth / data.length) / 2} 
                y={padding.top} 
                width={innerWidth / data.length} 
                height={innerHeight} 
                fill="transparent"
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                className="cursor-pointer"
              />
              
              <line 
                x1={getX(i)} y1={padding.top} 
                x2={getX(i)} y2={height - padding.bottom} 
                stroke={isHovered ? "#94a3b8" : "transparent"} 
                strokeWidth="1.5" strokeDasharray="4,4" 
                className="transition-colors duration-200 pointer-events-none"
              />

              {dataKeys.map(k => (
                <circle 
                  key={`circle-${k.key}-${i}`}
                  cx={getX(i)} 
                  cy={getY(d[k.key])} 
                  r={isHovered ? 6 : (k.type === 'muf' ? 4 : (k.type === 'iop' ? 3 : 0))} 
                  fill={isHovered ? k.color : (k.type === 'muf' ? '#fff' : k.color)}
                  stroke={k.color}
                  strokeWidth={isHovered ? 2 : (k.type === 'muf' ? 2 : 0)}
                  className={`transition-all duration-300 pointer-events-none ${k.type === 'ly' ? 'opacity-0' : 'opacity-100'}`}
                />
              ))}
            </g>
          );
        })}
      </svg>

      {hoveredPoint !== null && (
        <div 
          className="absolute bg-white/95 backdrop-blur-sm text-slate-800 p-3.5 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 text-xs font-sans z-50 pointer-events-none transform -translate-x-1/2 -translate-y-[110%] transition-all duration-200"
          style={{ 
            left: `${(hoveredPoint / (data.length - 1)) * 100}%`,
            marginLeft: `${(0.5 - (hoveredPoint / (data.length - 1))) * (padding.left + padding.right)}px`,
            top: '30%',
            minWidth: '150px'
          }}
        >
          <div className="font-extrabold text-slate-800 border-b border-slate-100 pb-2 mb-2 text-center uppercase tracking-wider">
            Tháng {data[hoveredPoint].month}
          </div>
          <div className="flex flex-col gap-2">
            {[...dataKeys].reverse().map(k => (
              <div key={k.key} className="flex justify-between items-center gap-4">
                <span className="flex items-center gap-2 font-semibold text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: k.color }}></span>
                  {k.label}
                </span>
                <span className={`font-black text-[13px] ${k.type === 'muf' ? 'text-slate-900' : 'text-slate-600'}`}>
                  {data[hoveredPoint][k.key]} {type === 'nsv' ? 'Bn' : '%'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


const DEFAULT_KPI_DATA = {
  nsv: { value: 1057.2, iop: 48.6, ly: 221.0, unit: 'Bn' },
  gm: { value: 33.2, iop: 0.8, ly: -1.1, unit: '%' },
  tr: { value: 10.3, iop: 2.7, ly: 9.6, unit: '%' }
};

const DEFAULT_FY_TRACKING_DATA = {
  nsv: { current: 1057.2, target: 3532.8, pct: 29.9 },
  tr: { current: 108.5, target: 232.0, pct: 46.8 }
};

const DEFAULT_BRAND_DATA = [
  { name: 'HCB', color: 'bg-blue-600', hoverColor: 'hover:bg-blue-50', textBorder: 'border-blue-200', textBrand: 'text-blue-600', nsv: 508.5, gm: 37.2, tr: 19.2, nsvIOP: 32.9 },
  { name: 'PONNIE', color: 'bg-orange-500', hoverColor: 'hover:bg-orange-50', textBorder: 'border-orange-200', textBrand: 'text-orange-600', nsv: 548.7, gm: 29.5, tr: 2.0, nsvIOP: 15.7 }
];

const DEFAULT_MONTHLY_DATA = [
  { month: 'January', hcb: 90.5, ponnie: 88.0 },
  { month: 'February', hcb: 105.5, ponnie: 104.5 },
  { month: 'March', hcb: 163.6, ponnie: 161.2 },
  { month: 'April', hcb: 123.4, ponnie: 151.8 }
];

const DEFAULT_GM_TREND_DATA = {
  quarters: ['Q1.25', 'Q2.25', 'Q3.25', 'Q4.25', 'Q1.26', 'Q2.26', 'Q3.26', 'Q4.26'],
  targets: { low: 38, high: 42 },
  all: {
    skuTotals: [56, 52, 51, 55, 60, 60, 52, 56],
    skuDistribution: [
      { band: 'Group GM >= 42%', values: [12, 9, 9, 11, 13, 8, 6, 9], color: 'bg-emerald-500', text: 'text-emerald-600', stroke: '#10b981' },
      { band: 'Group GM 35% - 42%', values: [14, 18, 11, 10, 11, 17, 19, 20], color: 'bg-indigo-500', text: 'text-indigo-600', stroke: '#6366f1' },
      { band: 'Group GM 30% - 35%', values: [12, 8, 6, 12, 15, 11, 11, 8], color: 'bg-amber-500', text: 'text-amber-600', stroke: '#f59e0b' },
      { band: 'Group GM < 30%', values: [18, 17, 25, 22, 21, 24, 16, 19], color: 'bg-rose-500', text: 'text-rose-600', stroke: '#f43f5e' }
    ],
    salesContribution: [
      { band: 'Group GM >= 42%', values: [8.3, 14.2, 12.5, 15.0, 13.5, 11.8, 12.0, 14.0], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [40.7, 38.8, 40.1, 40.5, 40.0, 38.4, 40.1, 39.2], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [32.7, 31.5, 31.4, 30.4, 31.4, 32.9, 31.6, 31.6], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [18.3, 15.5, 16.0, 14.1, 15.1, 16.9, 16.3, 15.2], color: 'bg-rose-500' }
    ],
    avgGM: [
      { band: 'Group GM >= 42%', values: [45.2, 44.8, 45.0, 46.1, 45.8, 44.9, 45.2, 46.0], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [40.7, 38.8, 40.1, 40.5, 40.0, 38.4, 40.1, 39.2], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [32.7, 31.5, 31.4, 30.4, 31.4, 32.9, 31.6, 31.6], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [18.3, 15.5, 16.0, 14.1, 15.1, 16.9, 16.3, 15.2], color: 'bg-rose-500' }
    ],
    avgTR: [
      { band: 'Group GM >= 42%', values: [21.3, 20.8, 22.1, 23.0, 22.5, 21.9, 22.0, 23.5], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [15.2, 14.9, 15.5, 16.0, 15.8, 14.2, 15.1, 15.5], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [8.5, 7.9, 8.2, 9.0, 8.7, 9.2, 8.9, 9.0], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [-3.2, -4.5, -2.1, -1.8, -2.5, -3.0, -1.5, -0.8], color: 'bg-rose-500' }
    ],
    totalAvgGM: [33.5, 33.0, 33.2, 34.0, 33.7, 33.1, 33.4, 33.9],
    totalAvgTR: [10.5, 9.8, 10.8, 11.6, 11.1, 10.5, 11.0, 11.7]
  },
  hcb: {
    skuTotals: [24, 21, 20, 22, 25, 25, 22, 24],
    skuDistribution: [
      { band: 'Group GM >= 42%', values: [8, 6, 6, 8, 9, 5, 4, 6], color: 'bg-emerald-500', text: 'text-emerald-600', stroke: '#10b981' },
      { band: 'Group GM 35% - 42%', values: [6, 8, 5, 4, 5, 8, 9, 10], color: 'bg-indigo-500', text: 'text-indigo-600', stroke: '#6366f1' },
      { band: 'Group GM 30% - 35%', values: [4, 3, 2, 5, 6, 5, 4, 3], color: 'bg-amber-500', text: 'text-amber-600', stroke: '#f59e0b' },
      { band: 'Group GM < 30%', values: [6, 4, 7, 5, 5, 7, 5, 5], color: 'bg-rose-500', text: 'text-rose-600', stroke: '#f43f5e' }
    ],
    salesContribution: [
      { band: 'Group GM >= 42%', values: [12.4, 18.5, 16.2, 19.1, 17.5, 15.2, 16.0, 18.5], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [45.2, 43.1, 44.5, 43.9, 44.0, 42.1, 43.5, 42.8], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [28.1, 26.9, 25.8, 26.5, 27.0, 28.5, 27.5, 26.7], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [14.3, 11.5, 13.5, 10.5, 11.5, 14.2, 13.0, 12.0], color: 'bg-rose-500' }
    ],
    avgGM: [
      { band: 'Group GM >= 42%', values: [46.5, 45.9, 46.1, 47.2, 47.0, 46.2, 46.5, 47.5], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [39.5, 39.0, 39.2, 39.8, 39.5, 38.9, 39.2, 39.6], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [32.5, 32.1, 32.3, 32.8, 32.6, 32.2, 32.4, 32.7], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [24.5, 23.8, 24.1, 24.9, 24.6, 24.0, 24.3, 24.8], color: 'bg-rose-500' }
    ],
    totalAvgGM: [35.7, 35.2, 35.4, 36.1, 35.9, 35.3, 35.6, 36.2],
    avgTR: [
      { band: 'Group GM >= 42%', values: [24.2, 23.8, 24.5, 25.6, 25.1, 24.3, 24.8, 26.0], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [18.5, 18.0, 18.2, 18.9, 18.6, 17.8, 18.1, 18.7], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [11.2, 10.8, 11.0, 11.6, 11.3, 10.9, 11.1, 11.5], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [2.5, 1.8, 2.1, 2.9, 2.6, 2.0, 2.3, 2.8], color: 'bg-rose-500' }
    ],
    totalAvgTR: [14.1, 13.6, 13.9, 14.7, 14.4, 13.7, 14.0, 14.7]
  },
  ponnie: {
    skuTotals: [32, 31, 31, 33, 35, 35, 30, 32],
    skuDistribution: [
      { band: 'Group GM >= 42%', values: [4, 3, 3, 3, 4, 3, 2, 3], color: 'bg-emerald-500', text: 'text-emerald-600', stroke: '#10b981' },
      { band: 'Group GM 35% - 42%', values: [8, 10, 6, 6, 6, 9, 10, 10], color: 'bg-indigo-500', text: 'text-indigo-600', stroke: '#6366f1' },
      { band: 'Group GM 30% - 35%', values: [8, 5, 4, 7, 9, 6, 7, 5], color: 'bg-amber-500', text: 'text-amber-600', stroke: '#f59e0b' },
      { band: 'Group GM < 30%', values: [12, 13, 18, 17, 16, 17, 11, 14], color: 'bg-rose-500', text: 'text-rose-600', stroke: '#f43f5e' }
    ],
    salesContribution: [
      { band: 'Group GM >= 42%', values: [4.5, 10.2, 9.1, 11.2, 9.8, 8.7, 8.5, 9.9], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [36.5, 34.8, 36.0, 37.3, 36.2, 35.0, 37.0, 35.9], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [37.0, 35.8, 36.6, 34.0, 35.5, 37.0, 35.4, 36.1], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [22.0, 19.2, 18.3, 17.5, 18.5, 19.3, 19.1, 18.1], color: 'bg-rose-500' }
    ],
    avgGM: [
      { band: 'Group GM >= 42%', values: [44.0, 43.8, 44.0, 45.0, 44.7, 43.6, 43.9, 44.6], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [37.5, 37.0, 37.3, 37.9, 37.6, 37.1, 37.4, 37.8], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [31.5, 31.0, 31.2, 31.8, 31.5, 31.1, 31.3, 31.6], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [12.1, 11.5, 11.8, 12.5, 12.2, 11.6, 11.9, 12.4], color: 'bg-rose-500' }
    ],
    totalAvgGM: [31.2, 30.8, 31.0, 31.8, 31.5, 30.8, 31.1, 31.6],
    avgTR: [
      { band: 'Group GM >= 42%', values: [18.4, 17.8, 19.2, 20.4, 19.9, 19.5, 19.2, 21.0], color: 'bg-emerald-500' },
      { band: 'Group GM 35% - 42%', values: [11.9, 11.4, 12.2, 13.1, 12.8, 11.0, 12.1, 12.3], color: 'bg-indigo-500' },
      { band: 'Group GM 30% - 35%', values: [5.8, 5.0, 5.4, 6.4, 6.1, 6.5, 6.0, 6.2], color: 'bg-amber-500' },
      { band: 'Group GM < 30%', values: [-8.9, -10.5, -6.3, -5.8, -7.5, -8.0, -5.3, -4.4], color: 'bg-rose-500' }
    ],
    totalAvgTR: [6.8, 5.9, 7.6, 8.5, 7.8, 7.2, 8.0, 8.7]
  }
};

const DEFAULT_PNL_BRAND_YTD = [
  { item: 'Net Sales Value (NSV)', total: {ly: 836, iop: 1009, val: 1057, vsIop: 49, pct: 100}, col1: {ly: 392, iop: 476, val: 509, vsIop: 33, pct: 100}, col2: {ly: 444, iop: 533, val: 549, vsIop: 16, pct: 100} },
  { item: 'Gross Margin (GM)', total: {ly: 287, iop: 327, val: 351, vsIop: 24, pct: 33.2}, col1: {ly: 150, iop: 174, val: 189, vsIop: 15, pct: 37.2}, col2: {ly: 136, iop: 153, val: 162, vsIop: 9, pct: 29.5} },
  { item: 'MKT Branding', total: {ly: -80, iop: -72, val: -67, vsIop: 5, pct: -6.3}, col1: {ly: -36, iop: -30, val: -23, vsIop: 7, pct: -4.4}, col2: {ly: -44, iop: -43, val: -45, vsIop: -2, pct: -8.1} },
  { item: 'Promotions (Promo)', total: {ly: -5, iop: -8, val: -6, vsIop: 2, pct: -0.6}, col1: {ly: -1, iop: -2, val: -1, vsIop: 1, pct: -0.2}, col2: {ly: -4, iop: -6, val: -5, vsIop: 1, pct: -1.0} },
  { item: 'Selling Expenses', total: {ly: -134, iop: -100, val: -96, vsIop: 5, pct: -9.1}, col1: {ly: -66, iop: -47, val: -38, vsIop: 9, pct: -7.6}, col2: {ly: -68, iop: -53, val: -57, vsIop: -4, pct: -10.5} },
  { item: 'Indirect Expenses', total: {ly: -40, iop: -44, val: -42, vsIop: 2, pct: -4.0}, col1: {ly: -19, iop: -21, val: -20, vsIop: 1, pct: -4.0}, col2: {ly: -21, iop: -23, val: -22, vsIop: 1, pct: -4.0} },
  { item: 'Trading Result (TR)', total: {ly: 5, iop: 77, val: 108, vsIop: 32, pct: 10.3}, col1: {ly: 22, iop: 67, val: 98, vsIop: 31, pct: 19.2}, col2: {ly: -16, iop: 10, val: 11, vsIop: 1, pct: 2.0} }
];

const DEFAULT_PNL_BRAND_FY = [
  { item: 'Net Sales Value (NSV)', total: {ly: 2679, iop: 3533, val: 3534, vsIop: 1, pct: 100}, col1: {ly: 1259, iop: 1555, val: 1646, vsIop: 91, pct: 100}, col2: {ly: 1420, iop: 1977, val: 1888, vsIop: -90, pct: 100} },
  { item: 'Gross Margin (GM)', total: {ly: 871, iop: 1196, val: 1202, vsIop: 6, pct: 34.0}, col1: {ly: 467, iop: 567, val: 591, vsIop: 24, pct: 35.9}, col2: {ly: 404, iop: 628, val: 611, vsIop: -18, pct: 32.3} },
  { item: 'MKT Branding', total: {ly: -199, iop: -284, val: -256, vsIop: 28, pct: -7.2}, col1: {ly: -88, iop: -112, val: -108, vsIop: 4, pct: -6.6}, col2: {ly: -111, iop: -172, val: -148, vsIop: 24, pct: -7.8} },
  { item: 'Promotions (Promo)', total: {ly: -17, iop: -40, val: -36, vsIop: 4, pct: -1.0}, col1: {ly: -5, iop: -8, val: -6, vsIop: 2, pct: -0.4}, col2: {ly: -12, iop: -32, val: -30, vsIop: 2, pct: -1.6} },
  { item: 'Selling Expenses', total: {ly: -357, iop: -426, val: -416, vsIop: 10, pct: -11.8}, col1: {ly: -170, iop: -186, val: -183, vsIop: 2, pct: -11.1}, col2: {ly: -187, iop: -240, val: -233, vsIop: 7, pct: -12.3} },
  { item: 'Indirect Expenses', total: {ly: -119, iop: -130, val: -83, vsIop: 47, pct: -2.3}, col1: {ly: -56, iop: -58, val: -37, vsIop: 20, pct: -2.3}, col2: {ly: -62, iop: -72, val: -46, vsIop: 27, pct: -2.4} },
  { item: 'Trading Result (TR)', total: {ly: 109, iop: 232, val: 317, vsIop: 85, pct: 9.0}, col1: {ly: 127, iop: 180, val: 229, vsIop: 49, pct: 13.9}, col2: {ly: -18, iop: 52, val: 88, vsIop: 36, pct: 4.7} }
];

const DEFAULT_PNL_CHANNEL_YTD = [
  { item: 'Net Sales Value (NSV)', total: {iop: 1009, val: 1057, vsIop: 49, pct: 100}, col1: {iop: 184, val: 185, vsIop: 1, pct: 100}, col2: {iop: 825, val: 872, vsIop: 47, pct: 100} },
  { item: 'Gross Margin (GM)', total: {iop: 327, val: 351, vsIop: 24, pct: 33.2}, col1: {iop: 71, val: 72, vsIop: 2, pct: 39.0}, col2: {iop: 256, val: 279, vsIop: 22, pct: 32.0} },
  { item: 'MKT Branding', total: {iop: -72, val: -67, vsIop: 5, pct: -6.3}, col1: {iop: -14, val: -13, vsIop: 1, pct: -7.0}, col2: {iop: -58, val: -54, vsIop: 4, pct: -6.2} },
  { item: 'Promotions (Promo)', total: {iop: -8, val: -6, vsIop: 2, pct: -0.6}, col1: {iop: -8, val: -6, vsIop: 2, pct: -3.5}, col2: {iop: 0, val: 0, vsIop: 0, pct: 0.0} },
  { item: 'Selling Expenses', total: {iop: -100, val: -96, vsIop: 5, pct: -9.1}, col1: {iop: -20, val: -27, vsIop: -7, pct: -14.5}, col2: {iop: -80, val: -69, vsIop: 11, pct: -7.9} },
  { item: 'Indirect Expenses', total: {iop: -44, val: -42, vsIop: 2, pct: -4.0}, col1: {iop: -6, val: -6, vsIop: 0, pct: -3.5}, col2: {iop: -38, val: -36, vsIop: 2, pct: -4.1} },
  { item: 'Trading Result (TR)', total: {iop: 77, val: 108, vsIop: 32, pct: 10.3}, col1: {iop: 12, val: 8, vsIop: -4, pct: 4.5}, col2: {iop: 64, val: 100, vsIop: 36, pct: 11.5} }
];

const DEFAULT_PNL_CHANNEL_FY = [
  { item: 'Net Sales Value (NSV)', total: {iop: 3533, val: 3534, vsIop: 1, pct: 100}, col1: {iop: 670, val: 661, vsIop: -9, pct: 100}, col2: {iop: 2863, val: 2874, vsIop: 11, pct: 100} },
  { item: 'Gross Margin (GM)', total: {iop: 1196, val: 1202, vsIop: 6, pct: 34.0}, col1: {iop: 268, val: 268, vsIop: 1, pct: 40.6}, col2: {iop: 928, val: 933, vsIop: 5, pct: 32.5} },
  { item: 'MKT Branding', total: {iop: -284, val: -256, vsIop: 28, pct: -7.2}, col1: {iop: -56, val: -49, vsIop: 6, pct: -7.5}, col2: {iop: -228, val: -207, vsIop: 22, pct: -7.2} },
  { item: 'Promotions (Promo)', total: {iop: -40, val: -36, vsIop: 4, pct: -1.0}, col1: {iop: -40, val: -36, vsIop: 4, pct: -5.5}, col2: {iop: 0, val: 0, vsIop: 0, pct: 0.0} },
  { item: 'Selling Expenses', total: {iop: -426, val: -416, vsIop: 10, pct: -11.8}, col1: {iop: -94, val: -92, vsIop: 2, pct: -14.0}, col2: {iop: -332, val: -324, vsIop: 8, pct: -11.3} },
  { item: 'Indirect Expenses', total: {iop: -130, val: -83, vsIop: 47, pct: -2.3}, col1: {iop: -22, val: -22, vsIop: 0, pct: -3.3}, col2: {iop: -108, val: -61, vsIop: 47, pct: -2.1} },
  { item: 'Trading Result (TR)', total: {iop: 232, val: 317, vsIop: 85, pct: 9.0}, col1: {iop: 23, val: 33, vsIop: 10, pct: 5.0}, col2: {iop: 209, val: 284, vsIop: 75, pct: 9.9} }
];

const DEFAULT_PNL_SUBCAT_YTD = [
  { item: 'Net Sales Value (NSV)', total: {iop: 1009, val: 1057, vsIop: 49, pct: 100}, col1: {iop: 539, val: 573, vsIop: 34, pct: 100}, col2: {iop: 440, val: 456, vsIop: 17, pct: 100}, col3: {iop: 30, val: 28, vsIop: -3, pct: 100} },
  { item: 'Gross Margin (GM)', total: {iop: 327, val: 351, vsIop: 24, pct: 33.2}, col1: {iop: 193, val: 208, vsIop: 15, pct: 36.3}, col2: {iop: 127, val: 136, vsIop: 10, pct: 29.8}, col3: {iop: 7, val: 6, vsIop: -1, pct: 23.4} },
  { item: 'MKT Branding', total: {iop: -72, val: -67, vsIop: 5, pct: -6.3}, col1: {iop: -35, val: -29, vsIop: 6, pct: -5.0}, col2: {iop: -35, val: -37, vsIop: -1, pct: -8.0}, col3: {iop: -2, val: -2, vsIop: 0, pct: -6.4} },
  { item: 'Promotions (Promo)', total: {iop: -8, val: -6, vsIop: 2, pct: -0.6}, col1: {iop: -2, val: -2, vsIop: 1, pct: -0.3}, col2: {iop: -5, val: -5, vsIop: 1, pct: -1.0}, col3: {iop: -1, val: 0, vsIop: 0, pct: -1.1} },
  { item: 'Selling Expenses', total: {iop: -100, val: -96, vsIop: 5, pct: -9.1}, col1: {iop: -55, val: -48, vsIop: 7, pct: -8.4}, col2: {iop: -42, val: -44, vsIop: -1, pct: -9.6}, col3: {iop: -3, val: -4, vsIop: -1, pct: -13.8} },
  { item: 'Indirect Expenses', total: {iop: -44, val: -42, vsIop: 2, pct: -4.0}, col1: {iop: -24, val: -23, vsIop: 0, pct: -4.1}, col2: {iop: -19, val: -18, vsIop: 1, pct: -3.9}, col3: {iop: -1, val: -1, vsIop: 0, pct: -3.4} },
  { item: 'Trading Result (TR)', total: {iop: 77, val: 108, vsIop: 32, pct: 10.3}, col1: {iop: 69, val: 96, vsIop: 27, pct: 16.8}, col2: {iop: 9, val: 14, vsIop: 5, pct: 3.0}, col3: {iop: -1, val: -1, vsIop: -1, pct: -5.3} }
];

const DEFAULT_PNL_SUBCAT_FY = [
  { item: 'Net Sales Value (NSV)', total: {iop: 3533, val: 3534, vsIop: 1, pct: 100}, col1: {iop: 1989, val: 1957, vsIop: -32, pct: 100}, col2: {iop: 1442, val: 1475, vsIop: 33, pct: 100}, col3: {iop: 102, val: 102, vsIop: 0, pct: 100} },
  { item: 'Gross Margin (GM)', total: {iop: 1196, val: 1202, vsIop: 6, pct: 34.0}, col1: {iop: 716, val: 695, vsIop: -21, pct: 35.5}, col2: {iop: 454, val: 478, vsIop: 24, pct: 32.4}, col3: {iop: 25, val: 28, vsIop: 3, pct: 27.9} },
  { item: 'MKT Branding', total: {iop: -284, val: -256, vsIop: 28, pct: -7.2}, col1: {iop: -151, val: -131, vsIop: 20, pct: -6.7}, col2: {iop: -125, val: -118, vsIop: 7, pct: -8.0}, col3: {iop: -8, val: -7, vsIop: 1, pct: -7.0} },
  { item: 'Promotions (Promo)', total: {iop: -40, val: -36, vsIop: 4, pct: -1.0}, col1: {iop: -16, val: -14, vsIop: 2, pct: -0.7}, col2: {iop: -21, val: -20, vsIop: 1, pct: -1.3}, col3: {iop: -3, val: -3, vsIop: 1, pct: -2.5} },
  { item: 'Selling Expenses', total: {iop: -426, val: -416, vsIop: 10, pct: -11.8}, col1: {iop: -244, val: -230, vsIop: 15, pct: -11.7}, col2: {iop: -168, val: -172, vsIop: -4, pct: -11.7}, col3: {iop: -13, val: -14, vsIop: -1, pct: -13.0} },
  { item: 'Indirect Expenses', total: {iop: -130, val: -83, vsIop: 47, pct: -2.3}, col1: {iop: -73, val: -45, vsIop: 28, pct: -2.3}, col2: {iop: -53, val: -35, vsIop: 18, pct: -2.4}, col3: {iop: -3, val: -3, vsIop: 0, pct: -3.3} },
  { item: 'Trading Result (TR)', total: {iop: 232, val: 317, vsIop: 85, pct: 9.0}, col1: {iop: 202, val: 243, vsIop: 41, pct: 12.4}, col2: {iop: 36, val: 76, vsIop: 40, pct: 5.1}, col3: {iop: -6, val: -2, vsIop: 4, pct: -2.0} }
];

// ==========================================
// DỮ LIỆU SKU PERFORMANCE MỚI THAY THẾ CHO GROUP_MA CŨ
// ==========================================
const DEFAULT_SKU_PERF_DATA = {
  ytd: [
    { brand: 'hcb', sku: 'HCB Xốt Lắc', ly: { nsv: 215.2, gm: 40.1, tr: 18.5 }, iop: { nsv: 275.0, gm: 41.0, tr: 20.5 }, val: { nsv: 287.0, gm: 42.0, tr: 23.0 } },
    { brand: 'hcb', sku: 'HCB Doubling', ly: { nsv: 95.5, gm: 29.5, tr: 8.2 }, iop: { nsv: 120.5, gm: 31.5, tr: 11.0 }, val: { nsv: 113.0, gm: 31.0, tr: 10.0 } },
    { brand: 'hcb', sku: 'HCB Cuốn Cuốn', ly: { nsv: 55.0, gm: 31.0, tr: 11.5 }, iop: { nsv: 70.0, gm: 32.5, tr: 14.0 }, val: { nsv: 66.0, gm: 32.0, tr: 13.0 } },
    { brand: 'hcb', sku: 'HCB Chảo', ly: { nsv: 25.0, gm: 30.0, tr: 12.0 }, iop: { nsv: 30.0, gm: 30.5, tr: 13.5 }, val: { nsv: 31.0, gm: 31.0, tr: 14.0 } },
    { brand: 'hcb', sku: 'HCB Meatball', ly: { nsv: 8.0, gm: 27.0, tr: 1.0 }, iop: { nsv: 10.0, gm: 28.5, tr: 3.0 }, val: { nsv: 11.0, gm: 28.0, tr: 2.0 } },
    
    { brand: 'ponnie', sku: 'Ponnie 35g', ly: { nsv: 105.0, gm: 36.5, tr: 8.0 }, iop: { nsv: 145.0, gm: 38.0, tr: 10.5 }, val: { nsv: 137.0, gm: 37.0, tr: 9.0 } },
    { brand: 'ponnie', sku: 'Ponnie 70g', ly: { nsv: 65.5, gm: 39.0, tr: 10.5 }, iop: { nsv: 85.0, gm: 41.0, tr: 12.5 }, val: { nsv: 77.0, gm: 40.0, tr: 11.0 } },
    { brand: 'ponnie', sku: 'Bin&Bon 19gr ca', ly: { nsv: 60.0, gm: 5.0, tr: -18.0 }, iop: { nsv: 55.0, gm: 4.0, tr: -20.0 }, val: { nsv: 57.0, gm: 3.0, tr: -22.0 } },
    { brand: 'ponnie', sku: 'Ponnie 19g', ly: { nsv: 45.0, gm: 15.0, tr: -8.0 }, iop: { nsv: 52.0, gm: 14.0, tr: -10.0 }, val: { nsv: 50.0, gm: 13.0, tr: -11.0 } },
    { brand: 'ponnie', sku: 'Bin&Bon Heo 35gr', ly: { nsv: 38.0, gm: 27.5, tr: 2.5 }, iop: { nsv: 45.0, gm: 29.0, tr: 4.0 }, val: { nsv: 48.0, gm: 28.0, tr: 3.0 } },
    { brand: 'ponnie', sku: 'Ponnie 120g', ly: { nsv: 35.0, gm: 34.0, tr: 8.5 }, iop: { nsv: 42.0, gm: 36.0, tr: 11.0 }, val: { nsv: 44.0, gm: 35.0, tr: 10.0 } },
    { brand: 'ponnie', sku: 'Ponnie chân gà', ly: { nsv: 20.0, gm: 24.0, tr: -4.0 }, iop: { nsv: 28.0, gm: 26.5, tr: -2.5 }, val: { nsv: 25.0, gm: 25.0, tr: -5.0 } },
  ],
  fy: [
    { brand: 'hcb', sku: 'HCB Xốt Lắc', ly: { nsv: 715.2, gm: 39.1, tr: 17.5 }, iop: { nsv: 895.0, gm: 40.5, tr: 18.5 }, val: { nsv: 867.0, gm: 41.0, tr: 19.0 } },
    { brand: 'hcb', sku: 'HCB Doubling', ly: { nsv: 310.5, gm: 28.5, tr: 5.2 }, iop: { nsv: 360.5, gm: 30.5, tr: 7.0 }, val: { nsv: 344.0, gm: 29.0, tr: 6.0 } },
    { brand: 'hcb', sku: 'HCB Cuốn Cuốn', ly: { nsv: 155.0, gm: 28.0, tr: 6.5 }, iop: { nsv: 210.0, gm: 30.5, tr: 9.0 }, val: { nsv: 194.0, gm: 29.0, tr: 8.0 } },
    { brand: 'hcb', sku: 'HCB Chảo', ly: { nsv: 95.0, gm: 26.5, tr: 4.2 }, iop: { nsv: 101.3, gm: 28.0, tr: 2.2 }, val: { nsv: 97.8, gm: 28.1, tr: 5.6 } },
    { brand: 'hcb', sku: 'HCB Đũa thần 33g', ly: { nsv: 60.0, gm: 37.0, tr: 9.5 }, iop: { nsv: 75.0, gm: 38.5, tr: 12.0 }, val: { nsv: 69.0, gm: 38.0, tr: 11.0 } },
    { brand: 'hcb', sku: 'HCB Túi Lắc', ly: { nsv: 35.0, gm: 41.0, tr: 14.5 }, iop: { nsv: 45.0, gm: 43.0, tr: 17.0 }, val: { nsv: 42.0, gm: 42.0, tr: 16.0 } },
    { brand: 'hcb', sku: 'HCB Meatball', ly: { nsv: 25.0, gm: 28.0, tr: -1.0 }, iop: { nsv: 35.0, gm: 30.0, tr: 1.5 }, val: { nsv: 32.0, gm: 29.0, tr: 0.0 } },
    
    { brand: 'ponnie', sku: 'Ponnie 35g', ly: { nsv: 385.0, gm: 34.5, tr: 7.0 }, iop: { nsv: 480.0, gm: 36.0, tr: 9.5 }, val: { nsv: 448.0, gm: 35.0, tr: 8.0 } },
    { brand: 'ponnie', sku: 'Ponnie 70g', ly: { nsv: 215.5, gm: 39.0, tr: 10.5 }, iop: { nsv: 265.0, gm: 41.0, tr: 12.5 }, val: { nsv: 244.0, gm: 40.0, tr: 11.0 } },
    { brand: 'ponnie', sku: 'Ponnie 120g', ly: { nsv: 160.0, gm: 34.0, tr: 7.5 }, iop: { nsv: 195.0, gm: 36.0, tr: 10.0 }, val: { nsv: 187.0, gm: 35.0, tr: 9.0 } },
    { brand: 'ponnie', sku: 'Bin&Bon Heo 35gr', ly: { nsv: 120.0, gm: 26.0, tr: -0.5 }, iop: { nsv: 155.0, gm: 28.5, tr: 2.5 }, val: { nsv: 145.0, gm: 27.0, tr: 1.0 } },
    { brand: 'ponnie', sku: 'Ponnie 19g', ly: { nsv: 115.0, gm: 23.0, tr: -2.0 }, iop: { nsv: 135.0, gm: 25.0, tr: 0.5 }, val: { nsv: 126.0, gm: 24.0, tr: -1.0 } },
    { brand: 'ponnie', sku: 'Bin&Bon 19gr ca', ly: { nsv: 130.0, gm: 11.0, tr: -14.0 }, iop: { nsv: 120.0, gm: 8.0, tr: -18.0 }, val: { nsv: 125.0, gm: 9.0, tr: -16.0 } },
    { brand: 'ponnie', sku: 'Ponnie hotdog 28g', ly: { nsv: 90.0, gm: 41.0, tr: 11.5 }, iop: { nsv: 115.0, gm: 43.5, tr: 14.5 }, val: { nsv: 104.0, gm: 42.0, tr: 13.0 } },
    { brand: 'ponnie', sku: 'Ponnie chân gà', ly: { nsv: 85.0, gm: 25.5, tr: -2.2 }, iop: { nsv: 144.8, gm: 30.4, tr: 1.8 }, val: { nsv: 95.7, gm: 27.4, tr: -0.9 } },
    { brand: 'ponnie', sku: 'Ponnie da heo', ly: { nsv: 30.0, gm: 31.5, tr: 5.2 }, iop: { nsv: 74.1, gm: 33.7, tr: 6.2 }, val: { nsv: 38.8, gm: 33.6, tr: 7.6 } },
    { brand: 'ponnie', sku: 'Ponnie hotdog 20g', ly: { nsv: 40.0, gm: 28.5, tr: 0.2 }, iop: { nsv: 52.0, gm: 29.5, tr: 1.5 }, val: { nsv: 45.9, gm: 29.2, tr: 1.1 } }
  ]
};

const createEmptyMatData = (periodSuffix) => ({
  summary: [
    { period: 'YTD Jan-Apr', val: 0, rm: 0, pm: 0 },
    { period: 'H1 Jan-Jun', val: 0, rm: 0, pm: 0 },
    { period: 'YTG May-Dec', val: 0, rm: 0, pm: 0 },
    { period: 'Full Year', val: 0, rm: 0, pm: 0 }
  ],
  topSavings: [
    { name: `Saving Raw 1 ${periodSuffix}`, val: 1.2, pct: -4.5 },
    { name: `Saving Raw 2 ${periodSuffix}`, val: 0.8, pct: -3.2 },
    { name: `Saving Package 3 ${periodSuffix}`, val: 0.6, pct: -1.5 },
    { name: `Saving Raw 4 ${periodSuffix}`, val: 0.4, pct: -2.1 },
    { name: `Saving Package 5 ${periodSuffix}`, val: 0.2, pct: -0.8 }
  ],
  topHeadwinds: [
    { name: `Headwind Package 1 ${periodSuffix}`, val: 2.5, pct: 12.4 },
    { name: `Headwind Raw 2 ${periodSuffix}`, val: 1.8, pct: 8.7 },
    { name: `Headwind Raw 3 ${periodSuffix}`, val: 1.4, pct: 5.6 },
    { name: `Headwind Package 4 ${periodSuffix}`, val: 0.9, pct: 3.2 },
    { name: `Headwind Raw 5 ${periodSuffix}`, val: 0.5, pct: 1.9 }
  ]
});

const DEFAULT_MATERIAL_DATA = {
  ly: {
    all: {
      summary: [
        { period: 'YTD Jan-Apr', val: -1.74, rm: -3.89, pm: 2.14 },
        { period: 'H1 Jan-Jun', val: 8.62, rm: -6.10, pm: 14.72 },
        { period: 'YTG May-Dec', val: 34.33, rm: 4.06, pm: 30.27 },
        { period: 'Full Year', val: 32.59, rm: 0.17, pm: 32.42 }
      ],
      topSavings: [
        { name: 'Frozen Minced Chicken', val: 2.87, pct: -13.2 },
        { name: 'Collagen Casing Devro Ø17', val: 1.73, pct: -15.0 },
        { name: 'RS Sugar', val: 0.94, pct: -17.2 },
        { name: 'Dried Pork Skin', val: 0.79, pct: -7.8 },
        { name: 'Seasoned Seaweed', val: 0.52, pct: -1.8 }
      ],
      topHeadwinds: [
        { name: 'Sterilized Cup CB 48 Cups x 3', val: 8.86, pct: 34.5 },
        { name: 'Aluminum Sausage Clip 2.1mm', val: 2.61, pct: 30.2 },
        { name: 'Red PVDC Film HCB Sauce Shake', val: 2.02, pct: 7.8 },
        { name: 'OPP Film Ponnie Pork 35g', val: 1.63, pct: 45.1 },
        { name: 'Retort Pouch Ponnie Chicken Feet', val: 1.46, pct: 25.7 }
      ]
    },
    hcb: createEmptyMatData('HCB LY'),
    ponnie: createEmptyMatData('Ponnie LY')
  },
  iop: {
    all: createEmptyMatData('All IOP'),
    hcb: createEmptyMatData('HCB IOP'),
    ponnie: createEmptyMatData('Ponnie IOP')
  }
};

const DEFAULT_GMIT_PROJECTS = [
  { project: 'Ponnie 120g Spicy', type: 'Raw', iop: 3960, actual: 4404, var: 444, note: '' },
  { project: 'Fish Bin&Bon Pouch Packaging', type: 'Packaging', iop: 2787, actual: 0, var: -2787, note: 'Resin price hike -> Vendor pricing up' },
  { project: 'Cheese Price Reduction Initiative', type: 'Raw', iop: 9100, actual: 9095, var: -5, note: '' },
  { project: 'Bin&Bon Phase 1 Rollout', type: 'Raw (phase 1)', iop: 8763, actual: 1974, var: -6789, note: '' },
  { project: 'Bin&Bon Downsizing', type: 'Rút cây', iop: 0, actual: 5232, var: 5232, note: '' },
  { project: 'Bin&Bon Packaged 19g', type: 'Bin&Bon gói 19', iop: 0, actual: 3956, var: 3956, note: '' },
  { project: 'Bin&Bon Price Adjustments', type: 'Price increase', iop: 0, actual: 5709, var: 5709, note: '' },
  { project: 'Ponnie 19g Optimization', type: 'Rút cây', iop: 0, actual: 5558, var: 5558, note: '' },
  { project: 'Roll Roll (Reduction of 1 Seaweed Sheet)', type: 'Raw', iop: 6075, actual: 0, var: -6075, note: '' },
  { project: 'Price Adjustment Phase 2 (excl. Bin&Bon)', type: 'Price increase', iop: 0, actual: 25291, var: 25291, note: '' },
  { project: 'E-commerce Pricing Restructuring', type: 'Price increase', iop: 0, actual: 2218, var: 2218, note: '+10% GM Ecom MCH starting Apr 26' }
];

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeframe, setTimeframe] = useState('ytd'); 
  const [pnlDimension, setPnlDimension] = useState('brand'); 
  const [gmitUnit, setGmitUnit] = useState('million'); 
  
  const [lineChartBrand, setLineChartBrand] = useState('all');

  const [gmTrendBrand, setGmTrendBrand] = useState('all'); 
  const [gmTrendView, setGmTrendView] = useState('sku');
  const [activeQuarterIndex, setActiveQuarterIndex] = useState(7); 
  
  const [pnlVarianceCompare, setPnlVarianceCompare] = useState('iop'); 
  const [matCompare, setMatCompare] = useState('ly'); 
  const [matBrand, setMatBrand] = useState('all'); 
  
  // Trạng thái cho tab SKUs mới
  const [skuBrandFilter, setSkuBrandFilter] = useState('all');
  const [skuVarCompare, setSkuVarCompare] = useState('iop');
  const [skuSearchQuery, setSkuSearchQuery] = useState('');

  const [sheetJsLoaded, setSheetJsLoaded] = useState(false);
  const [overviewLayout, setOverviewLayout] = useState(['target', 'lineCharts', 'charts']); 
  const [isEditingLayout, setIsEditingLayout] = useState(false);

  // Authentication & Cloud Sync states
  const [user, setUser] = useState(null);
  const [cloudStatus, setCloudStatus] = useState('offline');
  const [lastSaved, setLastSaved] = useState(null);

  // Authorization whitelisting parameters
  const [allowedUsers, setAllowedUsers] = useState([]);
  const [newUploaderInput, setNewUploaderInput] = useState('');
  const [showAccessDeniedModal, setShowAccessDeniedModal] = useState(false);

  // Notification system
  const [confirmDialog, setConfirmDialog] = useState({ show: false, title: '', message: '', onConfirm: null });

  // Access Control states
  const [tabPermissions, setTabPermissions] = useState({
    overview: true, // Everyone can see by default
    details: true,
    pnl: true,
    skus: true,
    material: true,
    gmit: true,
    config: false // By default config is restricted to admins (handled by hasUploadPermission)
  });
  const [isEditingPermissions, setIsEditingPermissions] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  // Main operational datasets in State
  const [kpis, setKpis] = useState(DEFAULT_KPI_DATA);
  const [fyTracking, setFyTracking] = useState(DEFAULT_FY_TRACKING_DATA);
  const [brands, setBrands] = useState(DEFAULT_BRAND_DATA);
  const [monthly, setMonthly] = useState(DEFAULT_MONTHLY_DATA);
  const [gmitProjs, setGmitProjs] = useState(DEFAULT_GMIT_PROJECTS);
  const [pnlDataState, setPnlDataState] = useState({
    brandYtd: DEFAULT_PNL_BRAND_YTD,
    brandFy: DEFAULT_PNL_BRAND_FY,
    channelYtd: DEFAULT_PNL_CHANNEL_YTD,
    channelFy: DEFAULT_PNL_CHANNEL_FY,
    subcatYtd: DEFAULT_PNL_SUBCAT_YTD,
    subcatFy: DEFAULT_PNL_SUBCAT_FY
  });
  const [materials, setMaterials] = useState(DEFAULT_MATERIAL_DATA);
  const [gmTrendData, setGmTrendData] = useState(DEFAULT_GM_TREND_DATA);
  const [lineChartData, setLineChartData] = useState(DEFAULT_LINE_CHART_DATA);
  const [skuPerfData, setSkuPerfData] = useState(DEFAULT_SKU_PERF_DATA);
  
  const [alertMsg, setAlertMsg] = useState(null);

  const triggerAlert = (msg, type = 'success') => {
    setAlertMsg({ message: msg, type });
    setTimeout(() => setAlertMsg(null), 4000);
  };

  const showCustomConfirm = (title, message, onConfirmCallback) => {
    setConfirmDialog({
      show: true,
      title,
      message,
      onConfirm: () => {
        onConfirmCallback();
        setConfirmDialog({ show: false, title: '', message: '', onConfirm: null });
      }
    });
  };

  useEffect(() => {
    setCloudStatus('connecting');
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Cloud Authentication Error:", err);
        setCloudStatus('error');
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      if (usr) {
        setCloudStatus('synced');
      } else {
        setCloudStatus('offline');
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const permissionsRef = doc(db, 'artifacts', appId, 'public', 'data', 'permissions', 'whitelist');
    const unsubscribePermissions = onSnapshot(permissionsRef, 
      (docSnap) => {
        if (docSnap.exists()) {
          setAllowedUsers(docSnap.data().allowedList || []);
        } else {
          const initialOwnerList = [user.uid];
          if (user.email) initialOwnerList.push(user.email);
          setDoc(permissionsRef, {
            allowedList: initialOwnerList,
            initializedAt: new Date().toISOString()
          }).then(() => {
            setAllowedUsers(initialOwnerList);
          }).catch(err => console.error("Could not initialize security whitelist:", err));
        }
      },
      (err) => {
        console.error("Admin Whitelist Sync Error:", err);
      }
    );

    const fetchSavedState = async () => {
      try {
        setCloudStatus('connecting');
        const publicDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'dashboardState', 'main');
        const userDocRef = doc(db, 'artifacts', appId, 'users', user.uid, 'dashboardState', 'main');
        
        let docSnap = await getDoc(publicDocRef);
        if (!docSnap.exists()) {
          docSnap = await getDoc(userDocRef);
        }

        if (docSnap.exists()) {
          const cloudData = docSnap.data();
          if (cloudData.kpis) setKpis(cloudData.kpis);
          if (cloudData.fyTracking) setFyTracking(cloudData.fyTracking);
          if (cloudData.brands) setBrands(cloudData.brands);
          if (cloudData.monthly) setMonthly(cloudData.monthly);
          if (cloudData.gmitProjs) setGmitProjs(cloudData.gmitProjs);
          if (cloudData.pnlDataState) setPnlDataState(cloudData.pnlDataState);
          if (cloudData.materials) setMaterials(cloudData.materials);
          if (cloudData.gmTrendData) setGmTrendData(cloudData.gmTrendData);
          if (cloudData.lineChartData) setLineChartData(cloudData.lineChartData);
          if (cloudData.skuPerfData) setSkuPerfData(cloudData.skuPerfData);
          
          if (cloudData.overviewLayout) {
             let lo = cloudData.overviewLayout.filter(i => i !== 'trend');
             if (!lo.includes('lineCharts')) {
               lo.splice(1, 0, 'lineCharts');
             }
             setOverviewLayout(lo);
          }
          
          if (cloudData.tabPermissions) {
             setTabPermissions(cloudData.tabPermissions);
          }

          if (cloudData.lastSavedTime) {
            setLastSaved(new Date(cloudData.lastSavedTime));
          }
          setCloudStatus('synced');
          triggerAlert("Successfully synchronized the entire dashboard model from Secure Cloud Storage!");
        } else {
          await setDoc(docRef, {
            kpis: DEFAULT_KPI_DATA,
            fyTracking: DEFAULT_FY_TRACKING_DATA,
            brands: DEFAULT_BRAND_DATA,
            monthly: DEFAULT_MONTHLY_DATA,
            gmitProjs: DEFAULT_GMIT_PROJECTS,
            pnlDataState: {
              brandYtd: DEFAULT_PNL_BRAND_YTD,
              brandFy: DEFAULT_PNL_BRAND_FY,
              channelYtd: DEFAULT_PNL_CHANNEL_YTD,
              channelFy: DEFAULT_PNL_CHANNEL_FY,
              subcatYtd: DEFAULT_PNL_SUBCAT_YTD,
              subcatFy: DEFAULT_PNL_SUBCAT_FY
            },
            materials: DEFAULT_MATERIAL_DATA,
            gmTrendData: DEFAULT_GM_TREND_DATA,
            lineChartData: DEFAULT_LINE_CHART_DATA,
            skuPerfData: DEFAULT_SKU_PERF_DATA,
            overviewLayout: ['target', 'lineCharts', 'charts'],
            tabPermissions: {
              overview: true,
              details: true,
              pnl: true,
              skus: true,
              material: true,
              gmit: true,
              config: false
            },
            lastSavedTime: new Date().toISOString()
          });
          setLastSaved(new Date());
          setCloudStatus('synced');
        }
      } catch (err) {
        console.error("Cloud Retrieval Error:", err);
        setCloudStatus('error');
      }
    };

    fetchSavedState();

    return () => {
      unsubscribePermissions();
    };
  }, [user]);

  const hasUploadPermission = () => {
    if (!user) return false;
    return allowedUsers.includes(user.uid) || (user.email && allowedUsers.includes(user.email));
  };

  const handleExcelImportWithPermission = (e) => {
    if (!hasUploadPermission()) {
      setShowAccessDeniedModal(true);
      e.target.value = '';
      return;
    }
    handleExcelImport(e);
  };

  const handleAddNewUploader = async () => {
    if (!newUploaderInput.trim()) return;
    if (!hasUploadPermission()) {
      triggerAlert("You do not have administrative privileges to manage roles.", "error");
      return;
    }
    
    try {
      const updatedList = [...allowedUsers, newUploaderInput.trim()];
      const permissionsRef = doc(db, 'artifacts', appId, 'public', 'data', 'permissions', 'whitelist');
      await setDoc(permissionsRef, { allowedList: updatedList }, { merge: true });
      setNewUploaderInput('');
      triggerAlert("Administrator permissions successfully updated.");
    } catch (err) {
      console.error(err);
      triggerAlert("Failed to update security permissions database.", "error");
    }
  };

  const handleRevokeUploader = async (identifier) => {
    if (!hasUploadPermission()) {
      triggerAlert("You do not have administrative privileges to manage roles.", "error");
      return;
    }
    if (identifier === user?.uid || (user?.email && identifier === user?.email)) {
      triggerAlert("You cannot revoke administrative privileges from yourself.", "error");
      return;
    }

    showCustomConfirm(
      "Revoke access authority?",
      `Are you sure you want to remove ${identifier} from the authorized whitelist?`,
      async () => {
        try {
          const updatedList = allowedUsers.filter(item => item !== identifier);
          const permissionsRef = doc(db, 'artifacts', appId, 'public', 'data', 'permissions', 'whitelist');
          await setDoc(permissionsRef, { allowedList: updatedList }, { merge: true });
          triggerAlert("Administrator access revoked successfully.");
        } catch (err) {
          console.error(err);
          triggerAlert("Failed to write permission modification to Cloud.", "error");
        }
      }
    );
  };

  const saveCurrentStateToCloud = async (customPayload = null) => {
    if (!user) {
      triggerAlert("Cloud link severed. Changes kept locally!", "error");
      return;
    }

    try {
      setCloudStatus('saving');
      const isPublic = hasUploadPermission();
      const docRef = isPublic 
        ? doc(db, 'artifacts', appId, 'public', 'data', 'dashboardState', 'main')
        : doc(db, 'artifacts', appId, 'users', user.uid, 'dashboardState', 'main');
      
      const payload = customPayload || {
        kpis,
        fyTracking,
        brands,
        monthly,
        gmitProjs,
        pnlDataState,
        materials,
        gmTrendData,
        lineChartData,
        skuPerfData,
        overviewLayout,
        tabPermissions,
        lastSavedTime: new Date().toISOString()
      };

      await setDoc(docRef, payload);
      setLastSaved(new Date());
      setCloudStatus('synced');
      triggerAlert(isPublic ? "Dashboard synchronized to Public Cloud!" : "Dashboard synchronized to Private Cloud!");
    } catch (err) {
      console.error("Cloud Saving Error:", err);
      setCloudStatus('error');
      triggerAlert("Cloud communication failure!", "error");
    }
  };

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedBase64 = params.get('share');
      if (sharedBase64) {
        const decodedString = decodeURIComponent(escape(atob(sharedBase64)));
        const data = JSON.parse(decodedString);
        
        if (data.kpis) setKpis(data.kpis);
        if (data.fyTracking) setFyTracking(data.fyTracking);
        if (data.brands) setBrands(data.brands);
        if (data.monthly) setMonthly(data.monthly);
        if (data.gmitProjs) setGmitProjs(data.gmitProjs);
        if (data.pnlDataState) setPnlDataState(data.pnlDataState);
        if (data.materials) setMaterials(data.materials);
        if (data.gmTrendData) setGmTrendData(data.gmTrendData);
        if (data.lineChartData) setLineChartData(data.lineChartData);
        if (data.skuPerfData) setSkuPerfData(data.skuPerfData);
        if (data.tabPermissions) setTabPermissions(data.tabPermissions);
        if (data.overviewLayout) {
             let lo = data.overviewLayout.filter(i => i !== 'trend');
             if (!lo.includes('lineCharts')) {
               lo.splice(1, 0, 'lineCharts');
             }
             setOverviewLayout(lo);
        }
        
        window.history.replaceState({}, document.title, window.location.pathname);
        triggerAlert("Successfully compiled complete dataset from shared query string!");
      }
    } catch (err) {
      console.error("Link Parsing Error:", err);
    }
  }, []);

  useEffect(() => {
    if (window.XLSX) {
      setSheetJsLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
    script.async = true;
    script.onload = () => setSheetJsLoaded(true);
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleGenerateShareUrl = () => {
    try {
      const payload = {
        kpis,
        fyTracking,
        brands,
        monthly,
        gmitProjs,
        pnlDataState,
        materials,
        gmTrendData,
        lineChartData,
        skuPerfData,
        overviewLayout,
        tabPermissions
      };
      const serialized = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      const shareUrl = `${window.location.origin}${window.location.pathname}?share=${serialized}`;
      
      navigator.clipboard.writeText(shareUrl).then(() => {
        triggerAlert("Direct dashboard shareable link copied to clipboard!");
      }).catch(() => {
        const tempInput = document.createElement('input');
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        triggerAlert("Direct share link copied!");
      });
    } catch (err) {
      console.error(err);
      triggerAlert("Could not construct share string!", "error");
    }
  };

  const exportToExcelTemplate = () => {
    if (!window.XLSX) {
      triggerAlert("Excel rendering engine loading, retry in a second!", "error");
      return;
    }

    try {
      const wb = window.XLSX.utils.book_new();

      const kpiRows = [
        ["CORE FINANCIAL METRIC", "CURRENT VALUE", "PLAN TARGET (IOP)", "PRIOR PERIOD VALUE (LY)", "UNIT_TAG"],
        ["Net Sales Value (NSV)", kpis.nsv.value, kpis.nsv.iop, kpis.nsv.ly, kpis.nsv.unit],
        ["Gross Margin (GM)", kpis.gm.value, kpis.gm.iop, kpis.gm.ly, kpis.gm.unit],
        ["Trading Result (TR)", kpis.tr.value, kpis.tr.iop, kpis.tr.ly, kpis.tr.unit],
        [],
        ["BRAND REFERENCE NAME", "STANDARD SYSTEM NAME", "THEME COLOR VALUE (CSS)"],
        ["Brand 1", brands[0]?.name || "HCB", brands[0]?.color || "bg-blue-600"],
        ["Brand 2", brands[1]?.name || "PONNIE", brands[1]?.color || "bg-orange-500"],
        [],
        ["ANNUAL PERFORMANCE PACING STATUS", "YTD PROGRESS ACHIEVED", "FULL YEAR TARGET TARGETS"],
        ["Net Sales Goal (NSV)", fyTracking.nsv.current, fyTracking.nsv.target],
        ["Trading Profits Goal (TR)", fyTracking.tr.current, fyTracking.tr.target],
        [],
        ["MONTHLY REVENUE TRENDS (Bn VND)", "MONTH_INDEX", "HCB_SALES", "PONNIE_SALES"]
      ];
      monthly.forEach((m, i) => {
        kpiRows.push([`Monthly_${i}`, m.month, m.hcb, m.ponnie]);
      });

      const wsKPIs = window.XLSX.utils.aoa_to_sheet(kpiRows);
      window.XLSX.utils.book_append_sheet(wb, wsKPIs, "KPIs_Brands_Progress");

      const gmitHeader = [["GMIT INITIATIVE PROJ", "INITIATIVE TYPE", "IOP PLAN BUDGET (M VND)", "ACTUAL SAVINGS REALIZED (M VND)", "PROJECT REMARKS / STATUS"]];
      const gmitRows = gmitProjs.map(p => [p.project, p.type, p.iop || 0, p.actual || 0, p.note || '']);
      const wsGMIT = window.XLSX.utils.aoa_to_sheet([...gmitHeader, ...gmitRows]);
      window.XLSX.utils.book_append_sheet(wb, wsGMIT, "GMIT_Projects");

      const pnlRows = [
        [
          "DETAILED SEGMENTED PNL SHEET", 
          "PL METRIC INDICATOR", 
          "TOTAL_LY", "TOTAL_IOP", "TOTAL_VAL", "TOTAL_VS_IOP", "TOTAL_PCT",
          "COL1_LY", "COL1_IOP", "COL1_VAL", "COL1_VS_IOP", "COL1_PCT",
          "COL2_LY", "COL2_IOP", "COL2_VAL", "COL2_VS_IOP", "COL2_PCT",
          "COL3_LY", "COL3_IOP", "COL3_VAL", "COL3_VS_IOP", "COL3_PCT"
        ]
      ];
      
      const appendPnlDataToRows = (pnlArr, sheetName) => {
        pnlArr.forEach(row => {
          pnlRows.push([
            sheetName, 
            row.item, 
            row.total?.ly !== undefined ? row.total.ly : "", 
            row.total?.iop !== undefined ? row.total.iop : "", 
            row.total?.val !== undefined ? row.total.val : 0, 
            row.total?.vsIop !== undefined ? row.total.vsIop : "", 
            row.total?.pct !== undefined ? row.total.pct : 0, 
            row.col1?.ly !== undefined ? row.col1.ly : "", 
            row.col1?.iop !== undefined ? row.col1.iop : "", 
            row.col1?.val !== undefined ? row.col1.val : 0, 
            row.col1?.vsIop !== undefined ? row.col1.vsIop : "", 
            row.col1?.pct !== undefined ? row.col1.pct : 0, 
            row.col2?.ly !== undefined ? row.col2.ly : "", 
            row.col2?.iop !== undefined ? row.col2.iop : "", 
            row.col2?.val !== undefined ? row.col2.val : 0, 
            row.col2?.vsIop !== undefined ? row.col2.vsIop : "", 
            row.col2?.pct !== undefined ? row.col2.pct : 0,
            row.col3 ? (row.col3.ly !== undefined ? row.col3.ly : "") : "",
            row.col3 ? (row.col3.iop !== undefined ? row.col3.iop : "") : "",
            row.col3 ? (row.col3.val !== undefined ? row.col3.val : 0) : "",
            row.col3 ? (row.col3.vsIop !== undefined ? row.col3.vsIop : "") : "",
            row.col3 ? (row.col3.pct !== undefined ? row.col3.pct : 0) : ""
          ]);
        });
      };
      appendPnlDataToRows(pnlDataState.brandYtd, "brandYtd");
      appendPnlDataToRows(pnlDataState.brandFy, "brandFy");
      appendPnlDataToRows(pnlDataState.channelYtd, "channelYtd");
      appendPnlDataToRows(pnlDataState.channelFy, "channelFy");
      appendPnlDataToRows(pnlDataState.subcatYtd, "subcatYtd");
      appendPnlDataToRows(pnlDataState.subcatFy, "subcatFy");

      const wsPnL = window.XLSX.utils.aoa_to_sheet(pnlRows);
      window.XLSX.utils.book_append_sheet(wb, wsPnL, "PnL_Sheets_Data");

      const skuRows = [["TIMEFRAME", "BRAND", "SKU_NAME", "LY_NSV", "LY_GM", "LY_TR", "IOP_NSV", "IOP_GM", "IOP_TR", "ACTUAL_NSV", "ACTUAL_GM", "ACTUAL_TR"]];
      ['ytd', 'fy'].forEach(tf => {
        skuPerfData[tf].forEach(item => {
           skuRows.push([
             tf.toUpperCase(), 
             item.brand.toUpperCase(), 
             item.sku, 
             item.ly.nsv, item.ly.gm, item.ly.tr,
             item.iop.nsv, item.iop.gm, item.iop.tr,
             item.val.nsv, item.val.gm, item.val.tr
           ]);
        });
      });
      const wsSKUs = window.XLSX.utils.aoa_to_sheet(skuRows);
      window.XLSX.utils.book_append_sheet(wb, wsSKUs, "SKUs_Performance");

      const matSumRows = [["BENCHMARK_TARGET", "BRAND", "PERIOD_TIME", "TOTAL_FIN_IMPACT", "RAW_MATERIAL_SHARE", "PACKAGING_MATERIAL_SHARE"]];
      ['ly', 'iop'].forEach(comp => {
        ['all', 'hcb', 'ponnie'].forEach(br => {
           materials[comp][br].summary.forEach(item => {
             matSumRows.push([comp.toUpperCase(), br.toUpperCase(), item.period, item.val, item.rm, item.pm]);
           });
        });
      });
      const wsMatSum = window.XLSX.utils.aoa_to_sheet(matSumRows);
      window.XLSX.utils.book_append_sheet(wb, wsMatSum, "Materials_Summary");

      const matDetailRows = [
        ["BENCHMARK_TARGET", "BRAND", "VARIANCE_TYPE", "RANK", "ITEM_NAME", "VALUE_BN", "PERCENT"]
      ];
      ['ly', 'iop'].forEach(comp => {
        ['all', 'hcb', 'ponnie'].forEach(br => {
          const detail = materials[comp][br];
          detail.topSavings.forEach((item, index) => {
            matDetailRows.push([comp.toUpperCase(), br.toUpperCase(), "SAVINGS", index + 1, item.name, item.val, item.pct]);
          });
          detail.topHeadwinds.forEach((item, index) => {
            matDetailRows.push([comp.toUpperCase(), br.toUpperCase(), "HEADWINDS", index + 1, item.name, item.val, item.pct]);
          });
        });
      });
      const wsMatDetail = window.XLSX.utils.aoa_to_sheet(matDetailRows);
      window.XLSX.utils.book_append_sheet(wb, wsMatDetail, "Materials_Variance_Details");

      const trendRows = [["BRAND", "METRIC_TYPE", "BAND_NAME", "Q1.25", "Q2.25", "Q3.25", "Q4.25", "Q1.26", "Q2.26", "Q3.26", "Q4.26"]];
      ['all', 'hcb', 'ponnie'].forEach(br => {
        const bd = gmTrendData[br];
        trendRows.push([br.toUpperCase(), "SKU_TOTAL", "All Bands Total", ...bd.skuTotals]);
        bd.skuDistribution.forEach(item => {
          trendRows.push([br.toUpperCase(), "SKU_DISTRIBUTION", item.band, ...item.values]);
        });
        bd.salesContribution.forEach(item => {
          trendRows.push([br.toUpperCase(), "SALES_CONTRIBUTION", item.band, ...item.values]);
        });
        bd.avgGM.forEach(item => {
          trendRows.push([br.toUpperCase(), "AVG_GM", item.band, ...item.values]);
        });
        if (bd.totalAvgGM) {
          trendRows.push([br.toUpperCase(), "AVG_GM", "Total Average GM", ...bd.totalAvgGM]);
        }
        
        bd.avgTR.forEach(item => {
          trendRows.push([br.toUpperCase(), "AVG_TR", item.band, ...item.values]);
        });
        if (bd.totalAvgTR) {
          trendRows.push([br.toUpperCase(), "AVG_TR", "Total Average TR", ...bd.totalAvgTR]);
        }
      });
      const wsTrend = window.XLSX.utils.aoa_to_sheet(trendRows);
      window.XLSX.utils.book_append_sheet(wb, wsTrend, "GM_TR_Trend_Analysis");
      
      const lcRows = [["BRAND", "MONTH", "MUF_NSV", "IOP_NSV", "LY_NSV", "MUF_GM", "IOP_GM", "LY_GM"]];
      ['all', 'hcb', 'ponnie'].forEach(br => {
        lineChartData[br].forEach(d => {
          lcRows.push([br.toUpperCase(), d.month, d.muf_nsv, d.iop_nsv, d.ly_nsv, d.muf_gm, d.iop_gm, d.ly_gm]);
        });
      });
      const wsLC = window.XLSX.utils.aoa_to_sheet(lcRows);
      window.XLSX.utils.book_append_sheet(wb, wsLC, "Revenue_Margin_Line_Charts");

      window.XLSX.writeFile(wb, "Processed_Meat_Complete_Financial_Model.xlsx");
      triggerAlert("Fully translated dynamic Excel workbook templates exported successfully!");
    } catch (err) {
      console.error(err);
      triggerAlert("Error compiling Excel file structure!", "error");
    }
  };

  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!window.XLSX) {
      triggerAlert("Excel parsing scripts not initialized!", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const data = new Uint8Array(evt.target.result);
        const workbook = window.XLSX.read(data, { type: 'array' });

        let kpisUpdated = { ...kpis };
        let brandsUpdated = [...brands];
        let fyTrackingUpdated = { ...fyTracking };
        let monthlyUpdated = [...monthly];
        let gmitProjsUpdated = [];
        let pnlDataUpdated = { ...pnlDataState };
        let matUpdated = JSON.parse(JSON.stringify(materials));
        let gmTrendUpdated = JSON.parse(JSON.stringify(gmTrendData));
        let lineChartDataUpdated = JSON.parse(JSON.stringify(lineChartData));
        let skuPerfDataUpdated = JSON.parse(JSON.stringify(skuPerfData));

        if (workbook.Sheets["KPIs_Brands_Progress"]) {
          const arr = window.XLSX.utils.sheet_to_json(workbook.Sheets["KPIs_Brands_Progress"], { header: 1 });
          
          if (arr[1]) {
            kpisUpdated.nsv = { value: parseFloat(arr[1][1]) || 0, iop: parseFloat(arr[1][2]) || 0, ly: parseFloat(arr[1][3]) || 0, unit: String(arr[1][4] || 'Bn') };
          }
          if (arr[2]) {
            kpisUpdated.gm = { value: parseFloat(arr[2][1]) || 0, iop: parseFloat(arr[2][2]) || 0, ly: parseFloat(arr[2][3]) || 0, unit: String(arr[2][4] || '%') };
          }
          if (arr[3]) {
            kpisUpdated.tr = { value: parseFloat(arr[3][1]) || 0, iop: parseFloat(arr[3][2]) || 0, ly: parseFloat(arr[3][3]) || 0, unit: String(arr[3][4] || '%') };
          }

          if (arr[6] && brandsUpdated[0]) {
            brandsUpdated[0].name = String(arr[6][1] || 'HCB').toUpperCase();
          }
          if (arr[7] && brandsUpdated[1]) {
            brandsUpdated[1].name = String(arr[7][1] || 'PONNIE').toUpperCase();
          }

          if (arr[10]) {
            fyTrackingUpdated.nsv.current = parseFloat(arr[10][1]) || kpisUpdated.nsv.value;
            fyTrackingUpdated.nsv.target = parseFloat(arr[10][2]) || 3532.8;
            fyTrackingUpdated.nsv.pct = Math.round((fyTrackingUpdated.nsv.current / fyTrackingUpdated.nsv.target) * 1000) / 10;
          }
          if (arr[11]) {
            fyTrackingUpdated.tr.current = parseFloat(arr[11][1]) || 108.5;
            fyTrackingUpdated.tr.target = parseFloat(arr[11][2]) || 232.0;
            fyTrackingUpdated.tr.pct = Math.round((fyTrackingUpdated.tr.current / fyTrackingUpdated.tr.target) * 1000) / 10;
          }

          let parsedMonthly = [];
          arr.forEach((row) => {
            if (row[0] && String(row[0]).startsWith("Monthly_")) {
              parsedMonthly.push({
                month: String(row[1] || ''),
                hcb: parseFloat(row[2]) || 0,
                ponnie: parseFloat(row[3]) || 0
              });
            }
          });
          if (parsedMonthly.length > 0) {
            monthlyUpdated = parsedMonthly;
          }
        }

        if (workbook.Sheets["GMIT_Projects"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["GMIT_Projects"]);
          rows.forEach((row) => {
            const project = row["GMIT INITIATIVE PROJ"] || row["project"];
            if (project) {
              const iop = parseFloat(row["IOP PLAN BUDGET (M VND)"] || row["iop"]) || 0;
              const actual = parseFloat(row["ACTUAL SAVINGS REALIZED (M VND)"] || row["actual"]) || 0;
              gmitProjsUpdated.push({
                project: String(project),
                type: String(row["INITIATIVE TYPE"] || row["type"] || "Raw"),
                iop: iop || null,
                actual: actual || null,
                var: (actual || 0) - (iop || 0),
                note: String(row["PROJECT REMARKS / STATUS"] || row["note"] || "")
              });
            }
          });
        } else {
          gmitProjsUpdated = gmitProjs;
        }

        if (workbook.Sheets["PnL_Sheets_Data"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["PnL_Sheets_Data"]);
          const tempPnL = {
            brandYtd: [], brandFy: [], channelYtd: [], channelFy: [], subcatYtd: [], subcatFy: []
          };

          rows.forEach((row) => {
            const sheetKey = row["DETAILED SEGMENTED PNL SHEET"] || row["sheet"];
            const item = row["PL METRIC INDICATOR"] || row["item"];
            
            if (sheetKey && item && tempPnL[sheetKey]) {
              const pnlRowObj = {
                item: String(item),
                total: {
                  ly: parseFloat(row["TOTAL_LY"]),
                  iop: parseFloat(row["TOTAL_IOP"]),
                  val: parseFloat(row["TOTAL_VAL"] !== undefined ? row["TOTAL_VAL"] : row["COMBINED TOTAL PM VAL"]) || 0,
                  vsIop: parseFloat(row["TOTAL_VS_IOP"]),
                  pct: parseFloat(row["TOTAL_PCT"] !== undefined ? row["TOTAL_PCT"] : row["COMBINED TOTAL RATIO (%)"]) || 0
                },
                col1: {
                  ly: parseFloat(row["COL1_LY"]),
                  iop: parseFloat(row["COL1_IOP"]),
                  val: parseFloat(row["COL1_VAL"] !== undefined ? row["COL1_VAL"] : row["GROUP COLUMN 1 VALUE"]) || 0,
                  vsIop: parseFloat(row["COL1_VS_IOP"]),
                  pct: parseFloat(row["COL1_PCT"] !== undefined ? row["COL1_PCT"] : row["GROUP COLUMN 1 RATIO (%)"]) || 0
                },
                col2: {
                  ly: parseFloat(row["COL2_LY"]),
                  iop: parseFloat(row["COL2_IOP"]),
                  val: parseFloat(row["COL2_VAL"] !== undefined ? row["COL2_VAL"] : row["GROUP COLUMN 2 VALUE"]) || 0,
                  vsIop: parseFloat(row["COL2_VS_IOP"]),
                  pct: parseFloat(row["COL2_PCT"] !== undefined ? row["COL2_PCT"] : row["GROUP COLUMN 2 RATIO (%)"]) || 0
                }
              };

              ['total', 'col1', 'col2'].forEach(col => {
                 if (isNaN(pnlRowObj[col].ly)) delete pnlRowObj[col].ly;
                 if (isNaN(pnlRowObj[col].iop)) delete pnlRowObj[col].iop;
                 if (isNaN(pnlRowObj[col].vsIop)) delete pnlRowObj[col].vsIop;
              });

              const defaultSheet = pnlDataState[sheetKey] || [];
              const defaultItemRow = defaultSheet.find(d => d.item === pnlRowObj.item);
              
              if (defaultItemRow) {
                 if (pnlRowObj.total.ly === undefined && defaultItemRow.total.ly !== undefined) pnlRowObj.total.ly = defaultItemRow.total.ly;
                 if (pnlRowObj.total.iop === undefined && defaultItemRow.total.iop !== undefined) pnlRowObj.total.iop = defaultItemRow.total.iop;
                 if (pnlRowObj.total.vsIop === undefined && defaultItemRow.total.vsIop !== undefined) pnlRowObj.total.vsIop = defaultItemRow.total.vsIop;

                 if (pnlRowObj.col1.ly === undefined && defaultItemRow.col1.ly !== undefined) pnlRowObj.col1.ly = defaultItemRow.col1.ly;
                 if (pnlRowObj.col1.iop === undefined && defaultItemRow.col1.iop !== undefined) pnlRowObj.col1.iop = defaultItemRow.col1.iop;
                 if (pnlRowObj.col1.vsIop === undefined && defaultItemRow.col1.vsIop !== undefined) pnlRowObj.col1.vsIop = defaultItemRow.col1.vsIop;

                 if (pnlRowObj.col2.ly === undefined && defaultItemRow.col2.ly !== undefined) pnlRowObj.col2.ly = defaultItemRow.col2.ly;
                 if (pnlRowObj.col2.iop === undefined && defaultItemRow.col2.iop !== undefined) pnlRowObj.col2.iop = defaultItemRow.col2.iop;
                 if (pnlRowObj.col2.vsIop === undefined && defaultItemRow.col2.vsIop !== undefined) pnlRowObj.col2.vsIop = defaultItemRow.col2.vsIop;
              }

              if (sheetKey.startsWith("subcat")) {
                pnlRowObj.col3 = {
                  ly: parseFloat(row["COL3_LY"]),
                  iop: parseFloat(row["COL3_IOP"]),
                  val: parseFloat(row["COL3_VAL"] !== undefined ? row["COL3_VAL"] : (row["GROUP COLUMN 3 VALUE"] || 0)) || 0,
                  vsIop: parseFloat(row["COL3_VS_IOP"]),
                  pct: parseFloat(row["COL3_PCT"] !== undefined ? row["COL3_PCT"] : (row["GROUP COLUMN 3 RATIO (%)"] || 0)) || 0
                };

                if (isNaN(pnlRowObj.col3.ly)) delete pnlRowObj.col3.ly;
                if (isNaN(pnlRowObj.col3.iop)) delete pnlRowObj.col3.iop;
                if (isNaN(pnlRowObj.col3.vsIop)) delete pnlRowObj.col3.vsIop;
                
                if (defaultItemRow && defaultItemRow.col3) {
                   if (pnlRowObj.col3.ly === undefined && defaultItemRow.col3.ly !== undefined) pnlRowObj.col3.ly = defaultItemRow.col3.ly;
                   if (pnlRowObj.col3.iop === undefined && defaultItemRow.col3.iop !== undefined) pnlRowObj.col3.iop = defaultItemRow.col3.iop;
                   if (pnlRowObj.col3.vsIop === undefined && defaultItemRow.col3.vsIop !== undefined) pnlRowObj.col3.vsIop = defaultItemRow.col3.vsIop;
                }
              }

              tempPnL[sheetKey].push(pnlRowObj);
            }
          });

          Object.keys(tempPnL).forEach(key => {
            if (tempPnL[key].length > 0) {
              pnlDataUpdated[key] = tempPnL[key];
            }
          });
        }

        if (workbook.Sheets["SKUs_Performance"]) {
           const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["SKUs_Performance"]);
           let tempSKUs = { ytd: [], fy: [] };
           rows.forEach(r => {
             const tf = (r["TIMEFRAME"] || '').toLowerCase();
             const br = (r["BRAND"] || '').toLowerCase();
             if ((tf==='ytd'||tf==='fy') && (br==='hcb'||br==='ponnie')) {
               tempSKUs[tf].push({
                 brand: br,
                 sku: String(r["SKU_NAME"] || ''),
                 ly: {
                   nsv: parseFloat(r["LY_NSV"]) || 0,
                   gm: parseFloat(r["LY_GM"]) || 0,
                   tr: parseFloat(r["LY_TR"]) || 0,
                 },
                 iop: {
                   nsv: parseFloat(r["IOP_NSV"]) || 0,
                   gm: parseFloat(r["IOP_GM"]) || 0,
                   tr: parseFloat(r["IOP_TR"]) || 0,
                 },
                 val: {
                   nsv: parseFloat(r["ACTUAL_NSV"]) || 0,
                   gm: parseFloat(r["ACTUAL_GM"]) || 0,
                   tr: parseFloat(r["ACTUAL_TR"]) || 0,
                 }
               });
             }
           });
           skuPerfDataUpdated = tempSKUs;
        }

        if (workbook.Sheets["Materials_Summary"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["Materials_Summary"]);
          rows.forEach((r) => {
            const comp = String(r["BENCHMARK_TARGET"] || '').toLowerCase();
            const br = String(r["BRAND"] || '').toLowerCase();
            const period = String(r["PERIOD_TIME"] || '');
            if ((comp === 'ly' || comp === 'iop') && ['all', 'hcb', 'ponnie'].includes(br)) {
              const summaryArray = matUpdated[comp][br].summary;
              const itemToUpdate = summaryArray.find(i => i.period === period);
              if (itemToUpdate) {
                itemToUpdate.val = parseFloat(r["TOTAL_FIN_IMPACT"]) || 0;
                itemToUpdate.rm = parseFloat(r["RAW_MATERIAL_SHARE"]) || 0;
                itemToUpdate.pm = parseFloat(r["PACKAGING_MATERIAL_SHARE"]) || 0;
              }
            }
          });
        }

        if (workbook.Sheets["Materials_Variance_Details"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["Materials_Variance_Details"]);
          
          ['ly', 'iop'].forEach(comp => {
            ['all', 'hcb', 'ponnie'].forEach(br => {
              matUpdated[comp][br].topSavings = [];
              matUpdated[comp][br].topHeadwinds = [];
            });
          });

          rows.forEach((r) => {
            const comp = String(r["BENCHMARK_TARGET"] || '').toLowerCase();
            const br = String(r["BRAND"] || '').toLowerCase();
            const type = String(r["VARIANCE_TYPE"] || '').toUpperCase();
            const name = String(r["ITEM_NAME"] || '');
            const val = parseFloat(r["VALUE_BN"]) || 0;
            const pct = parseFloat(r["PERCENT"]) || 0;

            if ((comp === 'ly' || comp === 'iop') && ['all', 'hcb', 'ponnie'].includes(br)) {
              if (type === "SAVINGS") {
                matUpdated[comp][br].topSavings.push({ name, val, pct });
              } else if (type === "HEADWINDS") {
                matUpdated[comp][br].topHeadwinds.push({ name, val, pct });
              }
            }
          });

          ['ly', 'iop'].forEach(comp => {
            ['all', 'hcb', 'ponnie'].forEach(br => {
              while (matUpdated[comp][br].topSavings.length < 5) {
                matUpdated[comp][br].topSavings.push({ name: '', val: 0, pct: 0 });
              }
              while (matUpdated[comp][br].topHeadwinds.length < 5) {
                matUpdated[comp][br].topHeadwinds.push({ name: '', val: 0, pct: 0 });
              }
            });
          });
        }

        if (workbook.Sheets["GM_TR_Trend_Analysis"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["GM_TR_Trend_Analysis"]);
          rows.forEach(r => {
            const br = String(r["BRAND"] || '').toLowerCase();
            const metric = String(r["METRIC_TYPE"] || '').toUpperCase();
            const bandName = String(r["BAND_NAME"] || '');
            
            if (['all', 'hcb', 'ponnie'].includes(br)) {
              const quartersVals = [
                parseFloat(r["Q1.25"]) || 0,
                parseFloat(r["Q2.25"]) || 0,
                parseFloat(r["Q3.25"]) || 0,
                parseFloat(r["Q4.25"]) || 0,
                parseFloat(r["Q1.26"]) || 0,
                parseFloat(r["Q2.26"]) || 0,
                parseFloat(r["Q3.26"]) || 0,
                parseFloat(r["Q4.26"]) || 0
              ];
              
              if (metric === "SKU_TOTAL") {
                gmTrendUpdated[br].skuTotals = quartersVals;
              } else if (metric === "SKU_DISTRIBUTION") {
                const targetBand = gmTrendUpdated[br].skuDistribution.find(b => b.band === bandName);
                if (targetBand) targetBand.values = quartersVals;
              } else if (metric === "SALES_CONTRIBUTION") {
                const targetBand = gmTrendUpdated[br].salesContribution.find(b => b.band === bandName);
                if (targetBand) targetBand.values = quartersVals;
              } else if (metric === "AVG_GM") {
                if (bandName === "Total Average GM") {
                  gmTrendUpdated[br].totalAvgGM = quartersVals;
                } else {
                  const targetBand = gmTrendUpdated[br].avgGM.find(b => b.band === bandName);
                  if (targetBand) targetBand.values = quartersVals;
                }
              } else if (metric === "AVG_TR") {
                 if (bandName === "Total Average TR") {
                  gmTrendUpdated[br].totalAvgTR = quartersVals;
                } else {
                  const targetBand = gmTrendUpdated[br].avgTR.find(b => b.band === bandName);
                  if (targetBand) targetBand.values = quartersVals;
                }
              }
            }
          });
        }
        
        if (workbook.Sheets["Revenue_Margin_Line_Charts"]) {
          const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets["Revenue_Margin_Line_Charts"]);
          let tempLC = { all: [], hcb: [], ponnie: [] };
          rows.forEach(r => {
             const br = String(r["BRAND"] || '').toLowerCase();
             if (['all', 'hcb', 'ponnie'].includes(br)) {
               tempLC[br].push({
                 month: String(r["MONTH"] || ''),
                 muf_nsv: parseFloat(r["MUF_NSV"]) || 0,
                 iop_nsv: parseFloat(r["IOP_NSV"]) || 0,
                 ly_nsv: parseFloat(r["LY_NSV"]) || 0,
                 muf_gm: parseFloat(r["MUF_GM"]) || 0,
                 iop_gm: parseFloat(r["IOP_GM"]) || 0,
                 ly_gm: parseFloat(r["LY_GM"]) || 0,
               });
             }
          });
          lineChartDataUpdated = tempLC;
        }

        setKpis(kpisUpdated);
        setBrands(brandsUpdated);
        setFyTracking(fyTrackingUpdated);
        setMonthly(monthlyUpdated);
        setGmitProjs(gmitProjsUpdated);
        setPnlDataState(pnlDataUpdated);
        setMaterials(matUpdated);
        setGmTrendData(gmTrendUpdated);
        setLineChartData(lineChartDataUpdated);
        setSkuPerfData(skuPerfDataUpdated);

        const newPayload = {
          kpis: kpisUpdated,
          fyTracking: fyTrackingUpdated,
          brands: brandsUpdated,
          monthly: monthlyUpdated,
          gmitProjs: gmitProjsUpdated,
          pnlDataState: pnlDataUpdated,
          materials: matUpdated,
          gmTrendData: gmTrendUpdated,
          lineChartData: lineChartDataUpdated,
          skuPerfData: skuPerfDataUpdated,
          tabPermissions: tabPermissions,
          lastSavedTime: new Date().toISOString()
        };
        await saveCurrentStateToCloud(newPayload);

        triggerAlert("Model updated! Synchronized comprehensive data sheets successfully.");
      } catch (err) {
        console.error(err);
        triggerAlert("Error decoding data file. Please verify schema properties!", "error");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleMoveBlock = (index, direction) => {
    const newLayout = [...overviewLayout];
    if (direction === 'up' && index > 0) {
      [newLayout[index - 1], newLayout[index]] = [newLayout[index], newLayout[index - 1]];
    } else if (direction === 'down' && index < newLayout.length - 1) {
      [newLayout[index + 1], newLayout[index]] = [newLayout[index], newLayout[index + 1]];
    }
    setOverviewLayout(newLayout);
  };

  const computedGmitTotals = gmitProjs.reduce((acc, proj) => {
    acc.iop += proj.iop || 0;
    acc.actual += proj.actual || 0;
    acc.var += proj.var || 0;
    return acc;
  }, { iop: 0, actual: 0, var: 0 });

  const formatGmitVal = (val) => {
    if (val === null || val === undefined) return '-';
    if (gmitUnit === 'billion') {
      return (val / 1000).toFixed(3) + ' Bn';
    }
    return val.toLocaleString('en-US') + ' M';
  };

  const FormatDiff = ({ value, unit = '' }) => {
    const isPositive = value > 0;
    return (
      <span className={`flex items-center text-sm font-semibold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
        {isPositive ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
        {Math.abs(value).toFixed(1)}{unit}
      </span>
    );
  };

  const getPnlData = () => {
    if (timeframe === 'ytd') {
      if (pnlDimension === 'brand') return { headers: [brands[0]?.name || 'HCB', brands[1]?.name || 'PONNIE'], data: pnlDataState.brandYtd };
      if (pnlDimension === 'channel') return { headers: ['MT', 'GT'], data: pnlDataState.channelYtd };
      if (pnlDimension === 'subcat') return { headers: ['SNACK', 'XXTT', 'MAIN MEAL'], data: pnlDataState.subcatYtd };
    } else {
      if (pnlDimension === 'brand') return { headers: [brands[0]?.name || 'HCB', brands[1]?.name || 'PONNIE'], data: pnlDataState.brandFy };
      if (pnlDimension === 'channel') return { headers: ['MT', 'GT'], data: pnlDataState.channelFy };
      if (pnlDimension === 'subcat') return { headers: ['SNACK', 'XXTT', 'MAIN MEAL'], data: pnlDataState.subcatFy };
    }
    return { headers: [brands[0]?.name || 'HCB', brands[1]?.name || 'PONNIE'], data: pnlDataState.brandYtd };
  };

  const { headers: pnlHeaders, data: pnlData } = getPnlData();
  
  // Xử lý dữ liệu cho SKU Portfolio Tab
  const getFilteredSkuData = () => {
    let baseData = skuPerfData[timeframe] || [];
    
    if (skuBrandFilter !== 'all') {
      baseData = baseData.filter(item => item.brand === skuBrandFilter);
    }
    
    if (skuSearchQuery.trim()) {
      const q = skuSearchQuery.toLowerCase();
      baseData = baseData.filter(item => item.sku.toLowerCase().includes(q));
    }
    
    return [...baseData].sort((a, b) => b.val.nsv - a.val.nsv); // Sort theo MUF NSV giảm dần
  };
  
  const currentMatData = materials[matCompare]?.[matBrand] || materials.ly.all;
  const maxSavingVal = Math.max(...(currentMatData.topSavings?.map(i => i.val) || [0]), 1);
  const maxHeadwindVal = Math.max(...(currentMatData.topHeadwinds?.map(i => i.val) || [0]), 1);

  const activeTrendData = gmTrendData[gmTrendBrand];
  const gmQuarters = gmTrendData.quarters;
  const activeQuarter = gmQuarters[activeQuarterIndex];

  const getTrendDataset = () => {
    if (gmTrendView === 'sku') return activeTrendData.skuDistribution;
    if (gmTrendView === 'sales') return activeTrendData.salesContribution;
    if (gmTrendView === 'avg-gm') return activeTrendData.avgGM;
    if (gmTrendView === 'avg-tr') return activeTrendData.avgTR;
    return activeTrendData.skuDistribution;
  };

  const activeDataset = getTrendDataset();

  const renderPnlCell = (colData, isTotal, isLastCol, rowItem = '', nsvColData = null) => {
    if (!colData) return null;
    
    const isNSV = rowItem.includes('NSV');
    const isGM = rowItem.includes('GM');
    const isTR = rowItem.includes('TR');
    
    const baselineValue = pnlVarianceCompare === 'iop' ? colData.iop : colData.ly;
    const actualValue = colData.val;
    const vsValue = actualValue !== undefined && baselineValue !== undefined ? actualValue - baselineValue : undefined;

    const isFavorable = vsValue > 0;
    const isUnfavorable = vsValue < 0;
    
    const vsColor = isFavorable ? 'text-emerald-600' : (isUnfavorable ? 'text-rose-600' : 'text-slate-400');
    const cellBg = 'bg-transparent'; 
    const borderClass = !isLastCol ? 'border-r-2 border-slate-200/50' : '';
    
    let valColor = colData.val < 0 ? 'text-rose-600' : 'text-slate-800';
    if (isNSV) valColor = 'text-emerald-900 font-extrabold';
    if (isGM) valColor = 'text-blue-900 font-extrabold';
    if (isTR) valColor = 'text-indigo-900 font-extrabold';

    let lyPct = null;
    let iopPct = null;
    if (nsvColData) {
      if (isNSV) {
        if (colData.ly !== undefined) lyPct = '100.0';
        if (colData.iop !== undefined) iopPct = '100.0';
      } else {
        if (colData.ly !== undefined && nsvColData.ly) lyPct = ((colData.ly / nsvColData.ly) * 100).toFixed(1);
        if (colData.iop !== undefined && nsvColData.iop) iopPct = ((colData.iop / nsvColData.iop) * 100).toFixed(1);
      }
    }

    const pctColor = isTR ? 'text-indigo-500' : (isGM ? 'text-blue-500' : 'text-slate-400');

    let varPctDisplay = null;
    if (isNSV && baselineValue && baselineValue !== 0 && vsValue !== undefined) {
      const varPct = (vsValue / Math.abs(baselineValue)) * 100;
      varPctDisplay = (
        <div className={`text-[10px] font-semibold mt-0.5 ${varPct > 0 ? 'text-emerald-500' : (varPct < 0 ? 'text-rose-500' : 'text-slate-400')}`}>
          {varPct > 0 ? '+' : ''}{varPct.toFixed(1)}%
        </div>
      );
    } else if ((isGM || isTR) && colData.pct !== undefined) {
        const baselinePct = pnlVarianceCompare === 'iop' ? iopPct : lyPct;
        if (baselinePct !== null) {
          const baselinePctNum = parseFloat(baselinePct);
          const actualPctNum = colData.pct;
          const ptDiff = actualPctNum - baselinePctNum;
          
          varPctDisplay = (
            <div className={`text-[10px] font-semibold mt-0.5 ${ptDiff > 0 ? 'text-emerald-500' : (ptDiff < 0 ? 'text-rose-500' : 'text-slate-400')}`}>
               {ptDiff > 0 ? '+' : ''}{ptDiff.toFixed(1)} bps
            </div>
          );
        }
    }

    return (
      <React.Fragment>
        <td className={`px-2 py-3.5 text-right ${cellBg}`}>
          <div className="text-xs text-slate-500 font-medium">
            {colData.ly !== undefined ? colData.ly : '-'}
          </div>
          {lyPct !== null && (
            <div className={`text-[10px] font-semibold mt-0.5 ${pctColor}`}>
              {lyPct}%
            </div>
          )}
        </td>
        <td className={`px-2 py-3.5 text-right ${cellBg}`}>
          <div className="text-xs text-slate-500 font-medium">
            {colData.iop !== undefined ? colData.iop : '-'}
          </div>
          {iopPct !== null && (
            <div className={`text-[10px] font-semibold mt-0.5 ${pctColor}`}>
              {iopPct}%
            </div>
          )}
        </td>
        <td className={`px-2 py-3.5 text-right ${cellBg}`}>
          <div className={`text-sm font-black ${valColor}`}>
            {colData.val !== undefined ? colData.val : 0}
          </div>
          {colData.pct !== undefined && (
            <div className={`text-[10px] font-bold mt-0.5 ${isTR ? 'text-indigo-600' : (isGM ? 'text-blue-600' : 'text-slate-400')}`}>
              {colData.pct}%
            </div>
          )}
        </td>
        <td className={`px-2 py-3.5 text-right text-xs font-bold ${vsColor} ${cellBg} ${borderClass}`}>
          <div className="flex items-center justify-end gap-0.5">
            {vsValue !== undefined ? (
              <>
                {isFavorable && <ArrowUp className="w-3 h-3" />}
                {isUnfavorable && <ArrowDown className="w-3 h-3" />}
                {Math.abs(vsValue).toFixed(1)}
              </>
            ) : '-'}
          </div>
          {varPctDisplay}
        </td>
      </React.Fragment>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap');
        *, .font-sans, .font-mono { font-family: 'Plus Jakarta Sans', sans-serif !important; }
      `}} />

      {/* MODAL PHÂN QUYỀN VIEW TAB */}
      {showPermissionModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 text-left relative overflow-hidden">
             <div className="absolute top-0 inset-x-0 h-1.5 bg-indigo-500"></div>
             <button 
              onClick={() => setShowPermissionModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-950 font-sans">Quản Lý Quyền Hiển Thị Tab</h3>
                <p className="text-slate-500 text-xs mt-1">Cấu hình các tab được phép hiển thị cho người dùng phổ thông (Non-Admin).</p>
              </div>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
               {[
                  { id: 'overview', label: 'Summary' },
                  { id: 'details', label: 'Brand Performance' },
                  { id: 'pnl', label: 'Multi-Dimensional P&L' },
                  { id: 'skus', label: 'SKU Portfolio' },
                  { id: 'material', label: 'Material Cost Impact' },
                  { id: 'gmit', label: 'GMIT Projects' }
               ].map(tab => (
                 <div key={tab.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors">
                    <div>
                      <div className="font-bold text-slate-800 text-sm">{tab.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5 font-mono">Tab ID: {tab.id}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={tabPermissions[tab.id]}
                        onChange={() => setTabPermissions(prev => ({...prev, [tab.id]: !prev[tab.id]}))}
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                 </div>
               ))}
               
               <div className="flex items-center justify-between p-4 bg-rose-50 border border-rose-200 rounded-xl opacity-75 cursor-not-allowed">
                  <div>
                    <div className="font-bold text-slate-800 text-sm">⚙️ Settings (Admin Only)</div>
                    <div className="text-xs text-slate-500 mt-0.5">Tab này mặc định chỉ dành cho Admin.</div>
                  </div>
                  <Lock className="w-5 h-5 text-rose-500" />
               </div>
            </div>

            <div className="mt-6 flex gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setShowPermissionModal(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-all"
              >
                Đóng
              </button>
              <button
                onClick={() => {
                  saveCurrentStateToCloud();
                  setShowPermissionModal(false);
                  triggerAlert("Đã cập nhật quyền hiển thị Tab!");
                }}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-all shadow-md"
              >
                Lưu cấu hình
              </button>
            </div>
          </div>
        </div>
      )}

      {alertMsg && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center p-4 rounded-xl shadow-2xl border transition-all duration-300 transform translate-y-0 ${
          alertMsg.type === 'error' 
            ? 'bg-rose-50 border-rose-200 text-rose-800' 
            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}>
          <CheckCircle className="w-5 h-5 mr-3" />
          <span className="font-semibold text-sm">{alertMsg.message}</span>
        </div>
      )}

      {showAccessDeniedModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-rose-500"></div>
            <button 
              onClick={() => setShowAccessDeniedModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mx-auto w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-4">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-950">Quyền Tải Lên Bị Khóa</h3>
            <p className="text-slate-500 text-xs mt-2 leading-relaxed">
              Phiên của bạn hiện đang bị giới hạn ở chế độ **Chỉ xem (Read-Only)**.
              Chỉ những nhân sự được ủy quyền trong danh sách mới có thể đẩy dữ liệu Excel mới.
            </p>
            <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-mono text-slate-500 select-all truncate">
              ID: {user?.uid || 'Phiên chưa xác định'}
            </div>
            <button
              onClick={() => setShowAccessDeniedModal(false)}
              className="mt-6 w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              Đã hiểu và Đóng
            </button>
          </div>
        </div>
      )}

      {confirmDialog.show && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-indigo-600"></div>
            <h3 className="text-lg font-bold text-slate-950">{confirmDialog.title}</h3>
            <p className="text-slate-500 text-xs mt-2 leading-relaxed">{confirmDialog.message}</p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmDialog({ show: false, title: '', message: '', onConfirm: null })}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all"
              >
                Hủy
              </button>
              <button
                onClick={confirmDialog.onConfirm}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corporate Dashboard Header Bar */}
      <div className="bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col xl:flex-row justify-between items-center gap-4 border-b border-slate-800">
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-lg">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight animate-in slide-in-from-left duration-500">PROCESSED MEAT CATEGORY FINANCIAL PORTAL</h1>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full">
                  Dynamic Excel Sync Enabled
                </span>
              </div>
              <p className="text-slate-400 text-xs flex items-center gap-2 mt-1 font-sans">
                <Calendar className="w-4 h-4 text-indigo-400 animate-bounce" />
                YTD Performance Analysis April 2026 | Brands: HCB &amp; PONNIE (All GT + MT Channels)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 bg-slate-800/80 p-3 rounded-xl border border-slate-700 max-w-full">
            <div className="flex items-center gap-2">
              {cloudStatus === 'synced' && <Cloud className="w-5 h-5 text-emerald-400 animate-pulse" />}
              {cloudStatus === 'saving' && <CloudLightning className="w-5 h-5 text-indigo-400 animate-spin" />}
              {cloudStatus === 'connecting' && <CloudLightning className="w-5 h-5 text-amber-400 animate-bounce" />}
              {cloudStatus === 'error' && <CloudOff className="w-5 h-5 text-rose-400" />}
              {cloudStatus === 'offline' && <CloudOff className="w-5 h-5 text-slate-500" />}
              
              <div className="text-left font-sans">
                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Secure Database</div>
                <div className="text-xs font-bold text-slate-200">
                  {cloudStatus === 'synced' && (lastSaved ? `Synced: ${lastSaved.toLocaleTimeString()}` : 'Connected')}
                  {cloudStatus === 'saving' && 'Saving...'}
                  {cloudStatus === 'connecting' && 'Connecting...'}
                  {cloudStatus === 'error' && 'Sync Error'}
                  {cloudStatus === 'offline' && 'Offline'}
                </div>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-700 hidden md:block"></div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => saveCurrentStateToCloud()}
                disabled={cloudStatus === 'saving' || !user}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all"
                title="Lưu các thay đổi lên máy chủ Cloud an toàn"
              >
                <Save className="w-3 h-3" />
                Lưu Cloud
              </button>

              <button
                onClick={handleGenerateShareUrl}
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all border border-slate-600"
                title="Tạo link chia sẻ Dashboard"
              >
                <LinkIcon className="w-3 h-3" />
                Chia sẻ
              </button>
            </div>
          </div>
        </div>

        {/* Global Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex justify-center xl:justify-start">
          <div className="flex flex-wrap bg-slate-850 rounded-lg p-1 border border-slate-800 justify-center">
            {[
              { id: 'overview', label: 'Summary' },
              { id: 'details', label: 'Brand Performance' },
              { id: 'pnl', label: 'Multi-Dimensional P&L' },
              { id: 'skus', label: 'SKU Portfolio' },
              { id: 'material', label: 'Material Cost Impact' },
              { id: 'gmit', label: 'GMIT Projects' },
              { id: 'config', label: '⚙️ Settings', adminOnly: true }
            ].map((tab) => {
              const isAdmin = hasUploadPermission();
              const isAllowed = isAdmin || tabPermissions[tab.id];
              const isConfigTab = tab.id === 'config';
              
              if (!isAllowed && !isConfigTab && !isAdmin) return null; // Hide restricted tabs for non-admins
              if (isConfigTab && !isAdmin) return null; // Hide config for non-admins

              return (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 md:px-4 rounded-md text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'} ${!isAllowed && isAdmin && !isConfigTab ? 'opacity-50 line-through decoration-rose-500' : ''}`}
                  title={!isAllowed && isAdmin && !isConfigTab ? 'Tab này đang bị ẩn với người dùng thường' : ''}
                >
                  {tab.label}
                  {!isAllowed && isAdmin && !isConfigTab && <Lock className="w-3 h-3 text-rose-400 ml-1" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8 space-y-6">
        
        {/* TOP LEVEL KPI TICKER CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden transition-all hover:shadow-md">
            <div className="absolute top-0 right-0 p-4 opacity-5"><DollarSign className="w-24 h-24" /></div>
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1 font-sans">Actual Revenue (YTD NSV)</h3>
            <div className="text-4xl font-black text-slate-900 mb-4 font-mono">{kpis.nsv.value} <span className="text-lg text-slate-500 font-normal">{kpis.nsv.unit} VND</span></div>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4">
              <div>
                <span className="text-xs text-slate-400">vs Plan (IOP)</span>
                <FormatDiff value={kpis.nsv.iop} unit=" Bn" />
              </div>
              <div>
                <span className="text-xs text-slate-400">vs Last Year (LY)</span>
                <FormatDiff value={kpis.nsv.ly} unit=" Bn" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden transition-all hover:shadow-md">
            <div className="absolute top-0 right-0 p-4 opacity-5"><Percent className="w-24 h-24" /></div>
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1 font-sans">Gross Margin Rate (GM%)</h3>
            <div className="text-4xl font-black text-slate-900 mb-4 font-mono">{kpis.gm.value}%</div>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4">
              <div>
                <span className="text-xs text-slate-400">vs Plan (IOP)</span>
                <FormatDiff value={kpis.gm.iop} unit="%" />
              </div>
              <div>
                <span className="text-xs text-slate-400">vs Last Year (LY)</span>
                <FormatDiff value={kpis.gm.ly} unit="%" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden transition-all hover:shadow-md">
            <div className="absolute top-0 right-0 p-4 opacity-5"><TrendingUp className="w-24 h-24" /></div>
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1 font-sans">Trading Result Rate (TR%)</h3>
            <div className="text-4xl font-black text-slate-900 mb-4 font-mono">{kpis.tr.value}%</div>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4">
              <div>
                <span className="text-xs text-slate-400">vs Plan (IOP)</span>
                <FormatDiff value={kpis.tr.iop} unit="%" />
              </div>
              <div>
                <span className="text-xs text-slate-400">vs Last Year (LY)</span>
                <FormatDiff value={kpis.tr.ly} unit="%" />
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            <div className="flex justify-end mb-2">
              <button 
                onClick={() => {
                  setIsEditingLayout(!isEditingLayout);
                  if (isEditingLayout) {
                    saveCurrentStateToCloud();
                    triggerAlert("Đã lưu cấu hình bố cục mới!");
                  }
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${isEditingLayout ? 'bg-emerald-500 text-white hover:bg-emerald-600 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-50' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-indigo-600'}`}
              >
                <Settings2 className={`w-4 h-4 ${isEditingLayout ? 'animate-spin-slow' : ''}`} />
                {isEditingLayout ? 'Lưu Bố Cục Này' : 'Tùy Chỉnh Bố Cục Kéo Thả'}
              </button>
            </div>

            {overviewLayout.map((blockId, index) => (
              <div key={blockId} className="relative group/layout">
                {isEditingLayout && (
                  <div className="absolute -left-3 md:-left-12 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20 opacity-90 transition-opacity">
                    <button 
                      disabled={index === 0} 
                      onClick={() => handleMoveBlock(index, 'up')} 
                      className="text-slate-400 hover:text-indigo-600 hover:scale-110 disabled:opacity-20 disabled:hover:scale-100 transition-all bg-white rounded-full shadow-sm"
                    >
                      <ArrowUpCircle className="w-8 h-8 md:w-10 md:h-10" />
                    </button>
                    <button 
                      disabled={index === overviewLayout.length - 1} 
                      onClick={() => handleMoveBlock(index, 'down')} 
                      className="text-slate-400 hover:text-indigo-600 hover:scale-110 disabled:opacity-20 disabled:hover:scale-100 transition-all bg-white rounded-full shadow-sm"
                    >
                      <ArrowDownCircle className="w-8 h-8 md:w-10 md:h-10" />
                    </button>
                  </div>
                )}

                <div className={`transition-all duration-300 ${isEditingLayout ? 'ml-6 md:ml-0 ring-4 ring-indigo-500/20 rounded-2xl bg-indigo-50/10 p-1 scale-[0.99] opacity-80' : ''}`}>
                  
                  {/* BLOCK: TARGET */}
                  {blockId === 'target' && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center font-sans">
                        <Target className="w-5 h-5 mr-2 text-indigo-500" />
                        Full Year Target Achievement Progress
                        <span className="ml-auto text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full font-sans">
                          Time Elapsed Progress: 33.3% (4/12 Months Completed)
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <div className="flex justify-between text-sm font-semibold mb-2 font-sans">
                            <span className="text-slate-700">Net Sales Value Goal (YTD NSV)</span>
                            <span className="text-indigo-600">{fyTracking.nsv.pct}%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-3 mb-2 shadow-inner">
                            <div className="bg-indigo-600 h-full rounded-full animate-pulse" style={{ width: `${fyTracking.nsv.pct}%` }}></div>
                          </div>
                          <div className="flex justify-between text-xs text-slate-500 font-sans">
                            <span>Actual (MUF): {fyTracking.nsv.current} Bn</span>
                            <span>Plan (IOP): {fyTracking.nsv.target} Bn</span>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm font-semibold mb-2 font-sans">
                            <span className="text-slate-700">Trading Profit Margins (YTD TR)</span>
                            <span className="text-emerald-600">{fyTracking.tr.pct}%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-3 mb-2 shadow-inner">
                            <div className="bg-emerald-500 h-full rounded-full animate-pulse" style={{ width: `${fyTracking.tr.pct}%` }}></div>
                          </div>
                          <div className="flex justify-between text-xs text-slate-500 font-sans">
                            <span>Actual (MUF): {fyTracking.tr.current} Bn</span>
                            <span>Plan (IOP): {fyTracking.tr.target} Bn</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BLOCK: LINE CHARTS */}
                  {blockId === 'lineCharts' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col space-y-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                      
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4 relative z-10">
                        <div>
                          <h3 className="text-xl font-extrabold text-slate-900 flex items-center font-sans tracking-tight">
                            <LineChart className="w-6 h-6 mr-2 text-indigo-600" /> 
                            Revenue &amp; Margin Performance Trends
                          </h3>
                          <p className="text-xs text-slate-500 font-medium mt-1">Xu hướng Doanh thu (NSV) và Biên lợi nhuận (GM%) theo tháng</p>
                        </div>

                        <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200 font-sans shadow-inner">
                          <button 
                            onClick={() => setLineChartBrand('all')} 
                            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${lineChartBrand === 'all' ? 'bg-white shadow-md text-indigo-700 scale-105' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
                          >
                            Toàn ngành (All)
                          </button>
                          <button 
                            onClick={() => setLineChartBrand('hcb')} 
                            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${lineChartBrand === 'hcb' ? 'bg-blue-600 shadow-md text-white scale-105' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
                          >
                            HCB
                          </button>
                          <button 
                            onClick={() => setLineChartBrand('ponnie')} 
                            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${lineChartBrand === 'ponnie' ? 'bg-orange-500 shadow-md text-white scale-105' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
                          >
                            Ponnie
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 relative z-10">
                        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                            <h4 className="text-base font-extrabold text-slate-800 font-sans">Net Sales Value (NSV) - Tỷ đồng</h4>
                            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-500 font-sans bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#4338ca] rounded-full"></span>Actual (MUF)</span>
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#818cf8] rounded-full block border-b-2 border-dotted border-white"></span>Plan (IOP)</span>
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#cbd5e1] rounded-full"></span>Last Year (LY)</span>
                            </div>
                          </div>
                          <div className="h-[380px] w-full">
                            <SvgLineChart data={lineChartData[lineChartBrand] || []} type="nsv" />
                          </div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                            <h4 className="text-base font-extrabold text-slate-800 font-sans">Gross Margin Rate (GM%)</h4>
                            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-500 font-sans bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#c2410c] rounded-full"></span>Actual (MUF)</span>
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#fb923c] rounded-full block border-b-2 border-dotted border-white"></span>Plan (IOP)</span>
                              <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-[#cbd5e1] rounded-full"></span>Last Year (LY)</span>
                            </div>
                          </div>
                          <div className="h-[380px] w-full">
                            <SvgLineChart data={lineChartData[lineChartBrand] || []} type="gm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BLOCK: CHARTS */}
                  {blockId === 'charts' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center font-sans">
                          <PieChart className="w-5 h-5 mr-2 text-indigo-500" /> Sales Channel Distribution (YTD)
                        </h3>
                        <div className="relative h-10 w-full bg-slate-100 rounded-lg overflow-hidden flex mb-6 shadow-inner font-sans">
                          <div style={{ width: '82.5%' }} className="bg-indigo-600 h-full flex items-center justify-center text-white text-xs font-black">GT: 82.5%</div>
                          <div style={{ width: '17.5%' }} className="bg-sky-400 h-full flex items-center justify-center text-white text-xs font-black">MT: 17.5%</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 font-sans">
                          <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                            <div className="text-indigo-800 font-bold text-sm mb-2">GT</div>
                            <div className="text-2xl font-black text-slate-900">872.2 <span className="text-xs font-normal text-slate-400">Bn</span></div>
                            <div className="flex justify-between text-xs mt-3 border-t border-indigo-100 pt-2 text-slate-500">
                              <span>GM%: <b className="text-slate-700">32.0%</b></span>
                              <span>TR%: <b className="text-indigo-700">11.5%</b></span>
                            </div>
                          </div>
                          <div className="bg-sky-50/50 p-4 rounded-xl border border-sky-100">
                            <div className="text-sky-800 font-bold text-sm mb-2">MT</div>
                            <div className="text-2xl font-black text-slate-900">185.0 <span className="text-xs font-normal text-slate-400">Bn</span></div>
                            <div className="flex justify-between text-xs mt-3 border-t border-sky-100 pt-2 text-slate-500">
                              <span>GM%: <b className="text-slate-700">39.0%</b></span>
                              <span>TR%: <b className="text-sky-700">4.5%</b></span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center font-sans">
                          <Layers className="w-5 h-5 mr-2 text-indigo-500" /> Subcategory Segment Distribution (YTD)
                        </h3>
                        <div className="space-y-4 font-sans">
                          {[
                            { name: 'SNACK', val: 573, pct: 54.2, color: 'bg-indigo-600', gm: '36.3%', tr: '16.8%' },
                            { name: 'XXTT', val: 456, pct: 43.1, color: 'bg-indigo-400', gm: '29.8%', tr: '3.0%' },
                            { name: 'MAIN MEAL', val: 28, pct: 2.7, color: 'bg-slate-300', gm: '23.4%', tr: '-5.3%' }
                          ].map((subcat) => (
                            <div key={subcat.name} className="space-y-1">
                              <div className="flex justify-between text-xs font-bold text-slate-600">
                                <span>{subcat.name}</span>
                                <span>{subcat.val} Bn ({subcat.pct}%)</span>
                              </div>
                              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                                <div className={`${subcat.color} h-full`} style={{ width: `${subcat.pct}%` }}></div>
                              </div>
                              <div className="flex justify-between text-[11px] text-slate-400">
                                <span>Gross Margin: {subcat.gm}</span>
                                <span>TR Margin: <b className={subcat.tr.startsWith('-') ? 'text-rose-500' : 'text-emerald-500'}>{subcat.tr}</b></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'details' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {brands.map((brand) => (
                <div key={brand.name} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden font-sans">
                  <div className={`${brand.color} p-4 text-white flex justify-between items-center`}>
                    <h3 className="text-lg font-bold tracking-wider flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5" />
                      {brand.name} BRAND PERFORMANCE
                    </h3>
                    <span className="text-xs font-semibold bg-white/20 px-2 py-0.5 rounded font-mono">YTD</span>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Net Sales Value (YTD NSV)</div>
                        <div className="text-3xl font-black text-slate-900 mt-1 font-mono">{brand.nsv} <span className="text-sm font-normal text-slate-400">Bn</span></div>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-xs text-slate-400 block mb-1 font-sans">vs Plan (IOP)</span>
                        <FormatDiff value={brand.nsvIOP} unit=" Bn" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                      <div className={`border-r ${brand.textBorder} pr-4`}>
                        <div className="text-xs text-slate-400 font-bold">Gross Margin Rate (GM%)</div>
                        <div className="text-2xl font-black text-slate-800 mt-1 font-mono">{brand.gm}%</div>
                      </div>
                      <div className="pl-2">
                        <div className="text-xs text-slate-400 font-bold">Trading Result Margin (TR%)</div>
                        <div className={`text-2xl font-black ${brand.textBrand} mt-1 font-mono`}>{brand.tr}%</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <LineChart className="w-5 h-5 text-indigo-600 animate-pulse" />
                    Gross Margin &amp; Trading Result Trend Analysis
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">
                    Consolidated View: Track Brand segment distribution, average GM%, average TR%, and SKU volumes across quarters.
                  </p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button 
                      onClick={() => setGmTrendBrand('all')} 
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${gmTrendBrand === 'all' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}`}
                    >
                      All Brands
                    </button>
                    <button 
                      onClick={() => setGmTrendBrand('hcb')} 
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${gmTrendBrand === 'hcb' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'}`}
                    >
                      HCB
                    </button>
                    <button 
                      onClick={() => setGmTrendBrand('ponnie')} 
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${gmTrendBrand === 'ponnie' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-600'}`}
                    >
                      PONNIE
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 font-sans">
                    <button 
                      onClick={() => setGmTrendView('sku')} 
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${gmTrendView === 'sku' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      SKU Count
                    </button>
                    <button 
                      onClick={() => setGmTrendView('sales')} 
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${gmTrendView === 'sales' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      % Sale Cont.
                    </button>
                    <button 
                      onClick={() => setGmTrendView('avg-gm')} 
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${gmTrendView === 'avg-gm' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Avg. GM%
                    </button>
                    <button 
                      onClick={() => setGmTrendView('avg-tr')} 
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${gmTrendView === 'avg-tr' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Avg. TR%
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8 font-sans">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Active Quarter</span>
                    <span className="text-2xl font-black text-slate-800 block mt-1">{activeQuarter}</span>
                  </div>
                  <div className="mt-4 border-t border-slate-200 pt-3 flex justify-between items-center text-xs">
                    <span className="text-slate-500">Total Active SKUs ({gmTrendBrand.toUpperCase()}):</span>
                    <span className="font-extrabold text-slate-800">{activeTrendData.skuTotals[activeQuarterIndex]}</span>
                  </div>
                </div>

                <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-100 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Premium (GM ≥42%)</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    </div>
                    <span className="text-2xl font-black text-emerald-800 block mt-1 font-mono">
                      {gmTrendView === 'sku' && `${activeTrendData.skuDistribution[0].values[activeQuarterIndex]} SKU`}
                      {gmTrendView === 'sales' && `${activeTrendData.salesContribution[0].values[activeQuarterIndex]}% Sales`}
                      {gmTrendView === 'avg-gm' && `${activeTrendData.avgGM[0].values[activeQuarterIndex]}% GM`}
                      {gmTrendView === 'avg-tr' && `${activeTrendData.avgTR[0].values[activeQuarterIndex]}% TR`}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-600 mt-2 font-medium">Premium high margin core product segment</span>
                </div>

                <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest">Core (GM 35%-42%)</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                    </div>
                    <span className="text-2xl font-black text-indigo-800 block mt-1 font-mono">
                      {gmTrendView === 'sku' && `${activeTrendData.skuDistribution[1].values[activeQuarterIndex]} SKU`}
                      {gmTrendView === 'sales' && `${activeTrendData.salesContribution[1].values[activeQuarterIndex]}% Sales`}
                      {gmTrendView === 'avg-gm' && `${activeTrendData.avgGM[1].values[activeQuarterIndex]}% GM`}
                      {gmTrendView === 'avg-tr' && `${activeTrendData.avgTR[1].values[activeQuarterIndex]}% TR`}
                    </span>
                  </div>
                  <span className="text-[11px] text-indigo-600 mt-2 font-medium">Stable volume contributors to YTD NSV</span>
                </div>

                <div className="bg-rose-50/40 p-4 rounded-xl border border-rose-100 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest">Low Margin (GM &lt;30%)</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    </div>
                    <span className="text-2xl font-black text-rose-800 block mt-1 font-mono">
                      {gmTrendView === 'sku' && `${activeTrendData.skuDistribution[3].values[activeQuarterIndex]} SKU`}
                      {gmTrendView === 'sales' && `${activeTrendData.salesContribution[3].values[activeQuarterIndex]}% Sales`}
                      {gmTrendView === 'avg-gm' && `${activeTrendData.avgGM[3].values[activeQuarterIndex]}% GM`}
                      {gmTrendView === 'avg-tr' && `${activeTrendData.avgTR[3].values[activeQuarterIndex]}% TR`}
                    </span>
                  </div>
                  <span className="text-[11px] text-rose-600 mt-2 font-medium">Low margin segment requiring cost structure review</span>
                </div>
              </div>

              <div className="border border-slate-100 bg-slate-50/30 p-6 rounded-xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                  <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider font-sans">
                    {gmTrendView === 'sku' && 'Historical Chart: SKU Category Segmentation Count'}
                    {gmTrendView === 'sales' && 'Historical Chart: Brand Sales Contribution (% Revenue)'}
                    {gmTrendView === 'avg-gm' && 'Historical Chart: Actual Group Average GM% Performance'}
                    {gmTrendView === 'avg-tr' && 'Historical Chart: Average Group TR% Margin Contribution'}
                    <span className="text-indigo-600 ml-1">({gmTrendBrand.toUpperCase()})</span>
                  </span>
                  
                  <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-500 font-sans">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-emerald-500 block"></span> GM ≥ 42%
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-indigo-500 block"></span> 35% - 42%
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-amber-500 block"></span> 30% - 35%
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-rose-500 block"></span> &lt; 30%
                    </div>
                  </div>
                </div>

                <div className="h-72 flex items-end justify-between gap-3 mt-6 border-b border-slate-200 pb-2 relative">
                  
                  {(gmTrendView === 'sales' || gmTrendView === 'avg-gm') && (
                    <>
                      <div className="absolute inset-x-0 bottom-[38%] border-t border-dashed border-amber-500/50 z-0">
                        <span className="absolute right-2 -top-2 text-[8px] font-bold text-amber-600 bg-white/80 px-1 font-sans">Minimum Core Margin 38%</span>
                      </div>
                      <div className="absolute inset-x-0 bottom-[42%] border-t border-dashed border-emerald-500/50 z-0">
                        <span className="absolute right-2 -top-2 text-[8px] font-bold text-emerald-600 bg-white/80 px-1 font-sans">Optimized Target Margin 42%</span>
                      </div>
                    </>
                  )}

                  {gmQuarters.map((quarter, qIdx) => {
                    const isSelected = qIdx === activeQuarterIndex;
                    const totalInQuarter = activeDataset.reduce((sum, item) => sum + Math.max(0, item.values[qIdx]), 0);

                    return (
                      <div 
                        key={quarter} 
                        className={`flex-1 flex flex-col justify-end items-center h-full group cursor-pointer transition-all ${isSelected ? 'scale-102 font-black' : 'opacity-85'}`}
                        onClick={() => setActiveQuarterIndex(qIdx)}
                      >
                        <div className={`w-full rounded-md overflow-hidden flex flex-col justify-end shadow-sm border ${isSelected ? 'ring-2 ring-indigo-500 border-indigo-500 shadow-md' : 'border-slate-200'}`} style={{ height: '85%' }}>
                          {activeDataset.map((group, gIdx) => {
                            const val = group.values[qIdx];
                            
                            let heightPct = 0;
                            if (gmTrendView === 'sku' || gmTrendView === 'sales') {
                              heightPct = totalInQuarter > 0 ? (val / totalInQuarter) * 100 : 0;
                            } else {
                              heightPct = Math.max(5, Math.min(100, Math.abs(val) * 1.8));
                            }

                            const isNegative = val < 0;

                            return (
                              <div 
                                key={gIdx} 
                                style={{ height: `${heightPct}%` }}
                                className={`${isNegative ? 'bg-rose-600 animate-pulse' : group.color} transition-all duration-300 relative group/segment border-b border-white/10`}
                                title={`${group.band}: ${val}`}
                              >
                                <div className="absolute hidden group-hover/segment:block bg-slate-950 text-white font-mono text-[10px] px-2 py-1 rounded shadow-lg -top-10 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap">
                                  {group.band}: <span className="font-bold text-yellow-300">{val} {gmTrendView === 'sku' ? 'SKUs' : '%'}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        <span className={`text-[10px] mt-2.5 px-1.5 py-0.5 rounded-full font-sans ${isSelected ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 group-hover:bg-slate-150'}`}>
                          {quarter}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-bold font-sans">
                    <tr>
                      <th className="px-4 py-3 w-1/4">Quarterly Performance Ledger Indices ({gmTrendBrand.toUpperCase()})</th>
                      {gmQuarters.map((quarter, qIdx) => (
                        <th key={quarter} className={`px-3 py-3 text-right font-mono ${qIdx === activeQuarterIndex ? 'bg-indigo-50/50 text-indigo-700 font-extrabold' : ''}`}>
                          {quarter}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150">
                    
                    <tr className="bg-slate-100/80 border-y border-slate-200 font-bold font-sans">
                      <td colSpan={9} className="px-4 py-2.5 text-indigo-800 text-[11px] uppercase tracking-wider">1. SKU Category Segmentation Count</td>
                    </tr>
                    {activeTrendData.skuDistribution.map((row) => (
                      <tr key={'sku-' + row.band} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 pl-6 flex items-center gap-2 font-sans">
                          <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                          {row.band}
                        </td>
                        {row.values.map((val, qIdx) => (
                          <td key={qIdx} className={`px-3 py-2.5 text-right font-mono ${qIdx === activeQuarterIndex ? 'bg-indigo-50/30 font-bold' : 'text-slate-600'}`}>
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="font-bold border-b border-slate-200 font-sans">
                      <td className="px-4 py-2.5 pl-6 text-slate-700">Total Active SKUs operating</td>
                      {activeTrendData.skuTotals.map((tot, qIdx) => (
                        <td key={qIdx} className={`px-3 py-2.5 text-right font-mono ${qIdx === activeQuarterIndex ? 'bg-indigo-50/40 text-indigo-800 font-black' : 'text-slate-700'}`}>
                          {tot}
                        </td>
                      ))}
                    </tr>

                    <tr className="border-none"><td colSpan={9} className="h-6"></td></tr>
                    <tr className="bg-slate-100/80 border-y border-slate-200 font-bold font-sans">
                      <td colSpan={9} className="px-4 py-2.5 text-indigo-800 text-[11px] uppercase tracking-wider">2. Revenue Contribution Rate (% Sale cont.)</td>
                    </tr>
                    {activeTrendData.salesContribution.map((row) => (
                      <tr key={'sales-' + row.band} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 pl-6 flex items-center gap-2 font-sans">
                          <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                          {row.band}
                        </td>
                        {row.values.map((val, qIdx) => (
                          <td key={qIdx} className={`px-3 py-2.5 text-right font-mono ${qIdx === activeQuarterIndex ? 'bg-indigo-50/30 font-bold' : 'text-slate-600'}`}>
                            {val.toFixed(1)}%
                          </td>
                        ))}
                      </tr>
                    ))}

                    <tr className="border-none"><td colSpan={9} className="h-6"></td></tr>
                    <tr className="bg-slate-100/80 border-y border-slate-200 font-bold font-sans">
                      <td colSpan={9} className="px-4 py-2.5 text-indigo-800 text-[11px] uppercase tracking-wider">3. Group GM% </td>
                    </tr>
                    {activeTrendData.avgGM.map((row) => (
                      <tr key={'avg-gm-' + row.band} className="hover:bg-slate-50 bg-emerald-50/5">
                        <td className="px-4 py-2.5 pl-6 flex items-center gap-2 font-medium font-sans">
                          <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                          {row.band}
                        </td>
                        {row.values.map((val, qIdx) => (
                          <td key={qIdx} className={`px-3 py-2.5 text-right font-mono text-emerald-700 font-semibold ${qIdx === activeQuarterIndex ? 'bg-indigo-50/30 font-bold' : ''}`}>
                            {val.toFixed(1)}%
                          </td>
                        ))}
                      </tr>
                    ))}
                    {activeTrendData.totalAvgGM && (
                      <tr className="font-black border-t-2 border-b-2 border-slate-300 bg-slate-200/50 font-sans">
                        <td className="px-4 py-3 pl-6 text-slate-800 uppercase text-[11px] tracking-wider">Total Average GM%</td>
                        {activeTrendData.totalAvgGM.map((val, qIdx) => (
                          <td key={qIdx} className={`px-3 py-3 text-right font-mono text-emerald-900 ${qIdx === activeQuarterIndex ? 'bg-indigo-100 text-indigo-900 text-sm' : ''}`}>
                            {val.toFixed(1)}%
                          </td>
                        ))}
                      </tr>
                    )}

                    <tr className="border-none"><td colSpan={9} className="h-6"></td></tr>
                    <tr className="bg-slate-100/80 border-y border-slate-200 font-bold font-sans mt-4">
                      <td colSpan={9} className="px-4 py-2.5 text-indigo-800 text-[11px] uppercase tracking-wider">4. Group TR% </td>
                    </tr>
                    {activeTrendData.avgTR.map((row) => (
                      <tr key={'avg-tr-' + row.band} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 pl-6 flex items-center gap-2 font-medium font-sans">
                          <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                          {row.band}
                        </td>
                        {row.values.map((val, qIdx) => {
                          const isNeg = val < 0;
                          return (
                            <td key={qIdx} className={`px-3 py-2.5 text-right font-mono font-semibold ${isNeg ? 'text-rose-600' : 'text-indigo-600'} ${qIdx === activeQuarterIndex ? 'bg-indigo-50/30 font-bold' : ''}`}>
                              {val.toFixed(1)}%
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    {activeTrendData.totalAvgTR && (
                      <tr className="font-black border-t-2 border-b-2 border-slate-300 bg-slate-200/50 font-sans">
                        <td className="px-4 py-3 pl-6 text-slate-800 uppercase text-[11px] tracking-wider">Total Average TR%</td>
                        {activeTrendData.totalAvgTR.map((val, qIdx) => (
                          <td key={qIdx} className={`px-3 py-3 text-right font-mono text-indigo-900 ${qIdx === activeQuarterIndex ? 'bg-indigo-100 text-indigo-900 text-sm' : ''}`}>
                            {val.toFixed(1)}%
                          </td>
                        ))}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pnl' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 font-sans">
                <button onClick={() => setTimeframe('ytd')} className={`px-4 py-2 rounded-md text-xs md:text-sm font-bold transition-all ${timeframe === 'ytd' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}>YTD</button>
                <button onClick={() => setTimeframe('fy')} className={`px-4 py-2 rounded-md text-xs md:text-sm font-bold transition-all ${timeframe === 'fy' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}>FY</button>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2 font-sans bg-indigo-50/50 p-1.5 rounded-xl border border-indigo-100">
                  <span className="text-[11px] font-bold text-indigo-700 uppercase px-2">Variance vs:</span>
                  <div className="flex bg-white rounded-lg p-0.5 border border-slate-200 shadow-sm">
                    <button 
                      onClick={() => setPnlVarianceCompare('iop')} 
                      className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${pnlVarianceCompare === 'iop' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Plan (IOP)
                    </button>
                    <button 
                      onClick={() => setPnlVarianceCompare('ly')} 
                      className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${pnlVarianceCompare === 'ly' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Last Year (LY)
                    </button>
                  </div>
                </div>

                <div className="h-8 w-px bg-slate-200 hidden md:block"></div>

                <div className="flex items-center space-x-2 font-sans">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Pivot Dimension:</span>
                  <button onClick={() => setPnlDimension('brand')} className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold border ${pnlDimension === 'brand' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600'}`}>Brand</button>
                  <button onClick={() => setPnlDimension('channel')} className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold border ${pnlDimension === 'channel' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600'}`}>Channels</button>
                  <button onClick={() => setPnlDimension('subcat')} className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold border ${pnlDimension === 'subcat' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600'}`}>Subcategory</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 flex items-center uppercase font-sans">
                  <Table className="w-5 h-5 mr-2 text-indigo-500" /> Segmented P&L Statement (Bn VND) - {timeframe === 'ytd' ? 'YTD Cumulative' : 'Full Year Forecast'}
                </h3>
              </div>
              <div className="overflow-x-auto relative">
                <table className="w-full text-sm text-left min-w-[1100px] border-collapse font-sans">
                  <thead className="text-xs font-sans">
                    <tr className="bg-slate-100 text-slate-700 font-black tracking-wider uppercase border-y border-slate-200">
                      <th rowSpan={2} className="px-4 py-3 w-[220px] align-bottom border-r-2 border-slate-200 sticky left-0 z-20 bg-slate-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                        P&L Line Items
                      </th>
                      <th colSpan={4} className="px-4 py-3 text-center bg-slate-200/60 border-r-2 border-slate-200 text-indigo-900">
                        Consolidated Total
                      </th>
                      {pnlHeaders.map((head, i) => (
                         <th key={i} colSpan={4} className={`px-4 py-3 text-center bg-white ${i < pnlHeaders.length - 1 ? 'border-r-2 border-slate-200' : ''}`}>
                           {head}
                         </th>
                      ))}
                    </tr>
                    <tr className="bg-white text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200">
                      <th className="px-2 py-2.5 text-right bg-slate-100/30">LY</th>
                      <th className="px-2 py-2.5 text-right bg-slate-100/30">IOP</th>
                      <th className="px-2 py-2.5 text-right bg-slate-100/30 text-indigo-800 border-b-2 border-indigo-500">MUF</th>
                      <th className="px-2 py-2.5 text-right bg-indigo-50/50 text-indigo-700 border-b-2 border-indigo-300 border-r-2">Var vs {pnlVarianceCompare.toUpperCase()}</th>

                      {pnlHeaders.map((_, i) => (
                        <React.Fragment key={`subhead-${i}`}>
                          <th className="px-2 py-2.5 text-right hover:bg-slate-50 transition-colors">LY</th>
                          <th className="px-2 py-2.5 text-right hover:bg-slate-50 transition-colors">IOP</th>
                          <th className="px-2 py-2.5 text-right text-slate-800 border-b-2 border-indigo-500">MUF</th>
                          <th className={`px-2 py-2.5 text-right bg-indigo-50/30 text-indigo-700 border-b-2 border-indigo-200 transition-colors ${i < pnlHeaders.length - 1 ? 'border-r-2 border-slate-200' : ''}`}>Var vs {pnlVarianceCompare.toUpperCase()}</th>
                        </React.Fragment>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 group/tbody">
                    {pnlData.map((row, idx) => {
                      const nsvRow = pnlData.find(r => r.item.includes('NSV')) || pnlData[0];
                      
                      const isNSV = row.item.includes('NSV');
                      const isGM = row.item.includes('GM');
                      const isTR = row.item.includes('TR');
                      const isExpense = ['MKT Branding', 'Promotions (Promo)', 'Selling Expenses', 'Indirect Expenses'].includes(row.item);
                      
                      let rowClasses = "hover:bg-slate-50/80 transition-colors ";
                      let titleClasses = "px-4 py-3 font-sans text-xs border-r-2 border-slate-200 sticky left-0 z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] flex items-center ";
                      
                      if (isNSV) {
                        rowClasses += "bg-emerald-50/40 border-b border-emerald-100";
                        titleClasses += "font-black text-emerald-900 bg-emerald-50/90";
                      } else if (isGM) {
                        rowClasses += "bg-blue-50/60 border-y-2 border-blue-100";
                        titleClasses += "font-black text-blue-900 bg-blue-50/90 border-y border-blue-100";
                      } else if (isTR) {
                        rowClasses += "bg-indigo-50/80 border-t-2 border-indigo-200";
                        titleClasses += "font-black text-indigo-900 bg-indigo-50 border-t-2 border-indigo-200";
                      } else {
                        rowClasses += "bg-white";
                        titleClasses += "font-semibold text-slate-600 bg-white";
                        if (isExpense) titleClasses += " pl-8 opacity-80"; 
                      }

                      return (
                        <tr key={idx} className={rowClasses}>
                          <td className={titleClasses}>
                            {isExpense && <span className="w-1 h-1 bg-slate-300 rounded-full mr-2"></span>}
                            {row.item}
                          </td>
                          {renderPnlCell(row.total, true, false, row.item, nsvRow.total)}
                          {renderPnlCell(row.col1, false, pnlHeaders.length === 1, row.item, nsvRow.col1)}
                          {renderPnlCell(row.col2, false, pnlHeaders.length === 2, row.item, nsvRow.col2)}
                          {row.col3 && renderPnlCell(row.col3, false, pnlHeaders.length === 3, row.item, nsvRow.col3)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB SKU PORTFOLIO MỚI */}
        {activeTab === 'skus' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header Control Panel */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-5">
              
              <div className="flex items-center gap-3 w-full xl:w-auto">
                <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600 shadow-sm border border-indigo-100 hidden sm:block">
                  <ListTree className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="text-lg font-extrabold text-slate-800 font-sans tracking-tight">SKU Master Performance</h3>
                   <p className="text-xs text-slate-500 mt-0.5 font-medium">Bảng theo dõi chi tiết NSV, GM% & TR% theo LY, IOP và Actual.</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full xl:w-auto font-sans">
                {/* Search Box */}
                <div className="relative flex-grow md:flex-grow-0 md:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm tên SKU..."
                    value={skuSearchQuery}
                    onChange={(e) => setSkuSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  />
                </div>

                <div className="flex items-center gap-3">
                  {/* Brand Filter */}
                  <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 shadow-inner">
                    <button onClick={() => setSkuBrandFilter('all')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${skuBrandFilter === 'all' ? 'bg-white shadow text-indigo-700' : 'text-slate-500 hover:text-slate-800'}`}>All</button>
                    <button onClick={() => setSkuBrandFilter('hcb')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${skuBrandFilter === 'hcb' ? 'bg-blue-600 shadow text-white' : 'text-slate-500 hover:text-slate-800'}`}>HCB</button>
                    <button onClick={() => setSkuBrandFilter('ponnie')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${skuBrandFilter === 'ponnie' ? 'bg-orange-500 shadow text-white' : 'text-slate-500 hover:text-slate-800'}`}>PONNIE</button>
                  </div>

                  {/* Variance Compare */}
                  <div className="flex items-center gap-2 bg-indigo-50/50 p-1.5 rounded-lg border border-indigo-100">
                    <span className="text-[10px] font-bold text-indigo-700 uppercase pl-1 hidden sm:block">Var vs:</span>
                    <div className="flex bg-white rounded-md p-0.5 border border-slate-200 shadow-sm">
                      <button onClick={() => setSkuVarCompare('iop')} className={`px-3 py-1 rounded text-[11px] font-bold transition-all ${skuVarCompare === 'iop' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>IOP</button>
                      <button onClick={() => setSkuVarCompare('ly')} className={`px-3 py-1 rounded text-[11px] font-bold transition-all ${skuVarCompare === 'ly' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>LY</button>
                    </div>
                  </div>

                  {/* Timeframe */}
                  <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                    <button onClick={() => setTimeframe('ytd')} className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${timeframe === 'ytd' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}>YTD</button>
                    <button onClick={() => setTimeframe('fy')} className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${timeframe === 'fy' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}>FY</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bảng SKU Performance Đầy Đủ */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden font-sans">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[1200px] border-collapse">
                  <thead className="text-xs">
                    <tr className="bg-slate-100 text-slate-700 font-extrabold tracking-wider uppercase border-b border-slate-200">
                      <th rowSpan={2} className="px-5 py-3 w-[260px] align-bottom border-r-2 border-slate-200 sticky left-0 z-20 bg-slate-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                        Thông Tin SKU
                      </th>
                      <th colSpan={4} className="px-4 py-3 text-center bg-emerald-50/60 text-emerald-900 border-r-2 border-emerald-100">
                        Net Sales Value (Bn)
                      </th>
                      <th colSpan={4} className="px-4 py-3 text-center bg-blue-50/60 text-blue-900 border-r-2 border-blue-100">
                        Gross Margin (GM%)
                      </th>
                      <th colSpan={4} className="px-4 py-3 text-center bg-indigo-50/60 text-indigo-900">
                        Trading Result (TR%)
                      </th>
                    </tr>
                    <tr className="bg-white text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200 shadow-sm">
                      {/* NSV Headers */}
                      <th className="px-3 py-2 text-right bg-emerald-50/30">LY</th>
                      <th className="px-3 py-2 text-right bg-emerald-50/30">IOP</th>
                      <th className="px-3 py-2 text-right text-emerald-800 border-b-2 border-emerald-500 bg-emerald-50/50">MUF</th>
                      <th className="px-3 py-2 text-right text-emerald-700 bg-emerald-100/30 border-r-2 border-emerald-100">Var vs {skuVarCompare.toUpperCase()}</th>
                      {/* GM Headers */}
                      <th className="px-3 py-2 text-right bg-blue-50/30">LY</th>
                      <th className="px-3 py-2 text-right bg-blue-50/30">IOP</th>
                      <th className="px-3 py-2 text-right text-blue-800 border-b-2 border-blue-500 bg-blue-50/50">MUF</th>
                      <th className="px-3 py-2 text-right text-blue-700 bg-blue-100/30 border-r-2 border-blue-100">Var vs {skuVarCompare.toUpperCase()}</th>
                      {/* TR Headers */}
                      <th className="px-3 py-2 text-right bg-indigo-50/30">LY</th>
                      <th className="px-3 py-2 text-right bg-indigo-50/30">IOP</th>
                      <th className="px-3 py-2 text-right text-indigo-800 border-b-2 border-indigo-500 bg-indigo-50/50">MUF</th>
                      <th className="px-3 py-2 text-right text-indigo-700 bg-indigo-100/30">Var vs {skuVarCompare.toUpperCase()}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {getFilteredSkuData().length === 0 ? (
                      <tr>
                         <td colSpan={13} className="px-6 py-12 text-center text-slate-400 font-sans font-medium">
                            Không tìm thấy SKU nào phù hợp với bộ lọc.
                         </td>
                      </tr>
                    ) : (
                      getFilteredSkuData().map((row, idx) => {
                        // Tính toán Variance
                        const baseline = skuVarCompare === 'iop' ? row.iop : row.ly;
                        
                        const nsvVar = row.val.nsv - baseline.nsv;
                        const nsvVarPct = baseline.nsv !== 0 ? (nsvVar / baseline.nsv) * 100 : 0;
                        const isNsvFav = nsvVar > 0;
                        
                        const gmVar = row.val.gm - baseline.gm;
                        const isGmFav = gmVar > 0;
                        
                        const trVar = row.val.tr - baseline.tr;
                        const isTrFav = trVar > 0;

                        return (
                          <tr key={`${row.brand}-${row.sku}-${idx}`} className="hover:bg-slate-50 transition-colors group">
                            {/* SKU Column */}
                            <td className="px-5 py-3.5 border-r-2 border-slate-100 sticky left-0 z-10 bg-white group-hover:bg-slate-50 font-sans shadow-[2px_0_5px_-2px_rgba(0,0,0,0.02)]">
                              <div className="flex items-center gap-2.5">
                                <span className={`w-2 h-6 rounded-full ${row.brand === 'hcb' ? 'bg-blue-500' : 'bg-orange-500'}`}></span>
                                <div>
                                  <div className="font-extrabold text-slate-800 truncate max-w-[200px]" title={row.sku}>{row.sku}</div>
                                  <div className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">{row.brand}</div>
                                </div>
                              </div>
                            </td>

                            {/* NSV Cells */}
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-emerald-50/10">{row.ly.nsv.toFixed(1)}</td>
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-emerald-50/10">{row.iop.nsv.toFixed(1)}</td>
                            <td className="px-3 py-3 text-right font-black text-emerald-900 bg-emerald-50/30">{row.val.nsv.toFixed(1)}</td>
                            <td className={`px-3 py-3 text-right font-bold border-r-2 border-emerald-50 bg-emerald-50/20 ${isNsvFav ? 'text-emerald-600' : (nsvVar < 0 ? 'text-rose-600' : 'text-slate-400')}`}>
                              <div className="flex flex-col items-end">
                                <span className="flex items-center gap-0.5">
                                  {isNsvFav ? '+' : ''}{nsvVar.toFixed(1)}
                                </span>
                                <span className={`text-[9px] ${isNsvFav ? 'text-emerald-500' : (nsvVar < 0 ? 'text-rose-500' : '')}`}>
                                  {isNsvFav ? '+' : ''}{nsvVarPct.toFixed(1)}%
                                </span>
                              </div>
                            </td>

                            {/* GM Cells */}
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-blue-50/10">{row.ly.gm.toFixed(1)}%</td>
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-blue-50/10">{row.iop.gm.toFixed(1)}%</td>
                            <td className="px-3 py-3 text-right font-black text-blue-900 bg-blue-50/30">{row.val.gm.toFixed(1)}%</td>
                            <td className={`px-3 py-3 text-right font-bold border-r-2 border-blue-50 bg-blue-50/20 ${isGmFav ? 'text-emerald-600' : (gmVar < 0 ? 'text-rose-600' : 'text-slate-400')}`}>
                                <span className="flex items-center justify-end gap-0.5">
                                  {isGmFav ? <ArrowUp className="w-3 h-3" /> : (gmVar < 0 ? <ArrowDown className="w-3 h-3" /> : '')}
                                  {Math.abs(gmVar).toFixed(1)} pt
                                </span>
                            </td>

                            {/* TR Cells */}
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-indigo-50/10">{row.ly.tr.toFixed(1)}%</td>
                            <td className="px-3 py-3 text-right text-slate-500 font-medium bg-indigo-50/10">{row.iop.tr.toFixed(1)}%</td>
                            <td className="px-3 py-3 text-right font-black text-indigo-900 bg-indigo-50/30">{row.val.tr.toFixed(1)}%</td>
                            <td className={`px-3 py-3 text-right font-bold bg-indigo-50/20 ${isTrFav ? 'text-emerald-600' : (trVar < 0 ? 'text-rose-600' : 'text-slate-400')}`}>
                                <span className="flex items-center justify-end gap-0.5">
                                  {isTrFav ? <ArrowUp className="w-3 h-3" /> : (trVar < 0 ? <ArrowDown className="w-3 h-3" /> : '')}
                                  {Math.abs(trVar).toFixed(1)} pt
                                </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            
          </div>
        )}

        {activeTab === 'material' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold font-sans">
                <Filter className="w-5 h-5 text-indigo-500" />
                Filter Data View:
              </div>
              
              <div className="flex flex-wrap items-center gap-4 font-sans">
                <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                  <button 
                    onClick={() => setMatBrand('all')} 
                    className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${matBrand === 'all' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
                  >Combined Category</button>
                  <button 
                    onClick={() => setMatBrand('hcb')} 
                    className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${matBrand === 'hcb' ? 'bg-blue-600 shadow-sm text-white' : 'text-slate-500 hover:text-slate-700'}`}
                  >HCB</button>
                  <button 
                    onClick={() => setMatBrand('ponnie')} 
                    className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${matBrand === 'ponnie' ? 'bg-orange-500 shadow-sm text-white' : 'text-slate-500 hover:text-slate-700'}`}
                  >PONNIE</button>
                </div>
                
                <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                  <button 
                    onClick={() => setMatCompare('ly')} 
                    className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${matCompare === 'ly' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
                  >vs Last Year (LY)</button>
                  <button 
                    onClick={() => setMatCompare('iop')} 
                    className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${matCompare === 'iop' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
                  >vs Plan (IOP)</button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {currentMatData.summary.map((item) => {
                const isSaving = item.val < 0;
                const isNeutral = item.val === 0;
                const borderColor = isSaving ? 'border-emerald-200' : (isNeutral ? 'border-slate-200' : 'border-rose-200');
                const textColor = isSaving ? 'text-emerald-600' : (isNeutral ? 'text-slate-600' : 'text-rose-600');
                return (
                  <div key={item.period} className={`bg-white rounded-xl shadow-sm border-2 ${borderColor} p-5 relative overflow-hidden transition-all hover:scale-102`}>
                    <div className="text-xs font-extrabold text-slate-400 uppercase mb-2 tracking-wider font-sans">{item.period}</div>
                    <div className={`text-3xl font-black ${textColor} flex items-center font-mono`}>
                      {isSaving || isNeutral ? '' : '+'}{item.val} 
                      <span className="text-xs font-bold text-slate-400 ml-1 font-sans">Bn</span>
                      {isSaving ? (
                        <TrendingDown className="w-6 h-6 ml-auto text-emerald-500 animate-pulse" />
                      ) : isNeutral ? (
                        <Activity className="w-6 h-6 ml-auto text-slate-400" />
                      ) : (
                        <TrendingUp className="w-6 h-6 ml-auto text-rose-500" />
                      )}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-1 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium font-sans">Raw Material (RM):</span>
                        <span className={`font-bold ${item.rm < 0 ? 'text-emerald-600' : (item.rm > 0 ? 'text-rose-600' : 'text-slate-500')}`}>
                          {item.rm > 0 ? '+' : ''}{item.rm}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium font-sans">Packaging (PM):</span>
                        <span className={`font-bold ${item.pm < 0 ? 'text-emerald-600' : (item.pm > 0 ? 'text-rose-600' : 'text-slate-500')}`}>
                          {item.pm > 0 ? '+' : ''}{item.pm}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-4 border-b border-slate-100 gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center font-sans">
                    <PackageMinus className="w-6 h-6 mr-3 text-indigo-500" />
                    Procurement Material Price Variance (Price Impact)
                  </h3>
                  <p className="text-sm text-slate-400 mt-1 font-sans">Deep dive analysis into actual procurement variance gains across corporate supply lines.</p>
                </div>
                <div className="flex items-center gap-2 font-sans">
                  <div className={`text-xs font-bold text-white uppercase tracking-wider px-3 py-1.5 rounded-full ${matBrand === 'all' ? 'bg-slate-700' : matBrand === 'hcb' ? 'bg-blue-600' : 'bg-orange-500'}`}>
                    {matBrand === 'all' ? 'ALL BRANDS COMBINED' : matBrand.toUpperCase()}
                  </div>
                  <div className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-full font-mono">
                    COMPARED vs {matCompare.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 font-sans">
                <div>
                  <h4 className="text-emerald-600 font-bold text-sm mb-6 flex items-center uppercase tracking-widest border-b border-emerald-100 pb-2">
                    <ArrowDown className="w-5 h-5 mr-2 bg-emerald-50 rounded-full p-0.5" /> 
                    Top Savings (Favourable - Cost Reduction)
                  </h4>
                  <div className="space-y-6 font-mono">
                    {(() => {
                      const activeSavings = currentMatData.topSavings?.filter(i => i.name) || [];
                      if (activeSavings.length === 0) {
                        return (
                          <div className="text-slate-500 text-sm py-6 px-4 bg-slate-50 border border-dashed border-slate-200 rounded-lg flex items-center gap-2 font-sans">
                            <Settings className="w-4 h-4 text-slate-400" />
                            Please configure custom material records in the ⚙️ Settings panel.
                          </div>
                        );
                      }
                      return activeSavings.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-semibold text-slate-700 font-sans">
                              {idx + 1}. {item.name} 
                              <span className="text-emerald-500 font-medium ml-1">({item.pct}%)</span>
                            </span>
                            <span className="font-bold text-emerald-600">-{item.val} Bn</span>
                          </div>
                          <div className="w-full bg-slate-100 h-6 rounded overflow-hidden shadow-inner">
                            <div 
                              className="bg-emerald-500 h-full rounded transition-all duration-1000 ease-out" 
                              style={{ width: `${(item.val / maxSavingVal) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>

                <div>
                  <h4 className="text-rose-600 font-bold text-sm mb-6 flex items-center uppercase tracking-widest border-b border-rose-100 pb-2">
                    <ArrowUp className="w-5 h-5 mr-2 bg-rose-50 rounded-full p-0.5" /> 
                    Top Headwinds (Unfavourable - Cost Expansion)
                  </h4>
                  <div className="space-y-6 font-mono">
                    {(() => {
                      const activeHeadwinds = currentMatData.topHeadwinds?.filter(i => i.name) || [];
                      if (activeHeadwinds.length === 0) {
                        return (
                          <div className="text-slate-500 text-sm py-6 px-4 bg-slate-50 border border-dashed border-slate-200 rounded-lg flex items-center gap-2 font-sans">
                            <Settings className="w-4 h-4 text-slate-400" />
                            Please configure custom material records in the ⚙️ Settings panel.
                          </div>
                        );
                      }
                      return activeHeadwinds.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-semibold text-slate-700 font-sans">
                              {idx + 1}. {item.name} 
                              <span className="text-rose-500 font-medium ml-1 font-mono">(+{item.pct}%)</span>
                            </span>
                            <span className="font-bold text-rose-600">+{item.val} Bn</span>
                          </div>
                          <div className="w-full bg-slate-100 h-6 rounded overflow-hidden shadow-inner">
                            <div 
                              className="bg-rose-500 h-full rounded transition-all duration-1000 ease-out" 
                              style={{ width: `${(item.val / maxHeadwindVal) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gmit' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 font-sans">Profitability Optimization Initiatives (GMIT Projects)</h3>
                  <p className="text-xs text-slate-400 font-sans">YTD Performance Tracker | Improving raw materials &amp; packaging cost efficiency</p>
                </div>
              </div>
              <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 font-sans">
                <button 
                  onClick={() => setGmitUnit('million')} 
                  className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${gmitUnit === 'million' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500'}`}
                >
                  Millions (VND)
                </button>
                <button 
                  onClick={() => setGmitUnit('billion')} 
                  className={`px-4 py-2 rounded-md text-xs font-bold transition-all ${gmitUnit === 'billion' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500'}`}
                >
                  Billions (VND)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 font-sans">Plan (IOP)</span>
                <div className="text-3xl font-black text-slate-800">{formatGmitVal(computedGmitTotals.iop)}</div>
                <div className="text-xs text-indigo-500 mt-2 font-sans">Target projection saving goals set at project launch</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 font-sans">Actual (MUF)</span>
                <div className="text-3xl font-black text-slate-800">{formatGmitVal(computedGmitTotals.actual)}</div>
                <div className="text-xs text-indigo-500 mt-2 font-sans">Cumulative verified savings recorded YTD</div>
              </div>
              <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden border-r-4 ${computedGmitTotals.var >= 0 ? 'border-r-emerald-500' : 'border-r-rose-500'}`}>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 font-sans">Performance Variance (VAR)</span>
                <div className={`text-3xl font-black ${computedGmitTotals.var >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {computedGmitTotals.var >= 0 ? '+' : ''}{formatGmitVal(computedGmitTotals.var)}
                </div>
                <div className={`text-xs ${computedGmitTotals.var >= 0 ? 'text-emerald-500' : 'text-rose-500'} mt-2 font-sans`}>
                  {computedGmitTotals.var >= 0 ? 'Exceeding' : 'Trailing'} target expectations
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden font-sans">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-bold">
                    <tr>
                      <th className="px-6 py-4">Initiative Name</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4 text-right">Plan (IOP)</th>
                      <th className="px-6 py-4 text-right">Actual (MUF)</th>
                      <th className="px-6 py-4 text-right">Variance</th>
                      <th className="px-6 py-4 w-1/3">Notes / Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {gmitProjs.map((proj, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 font-bold text-slate-800 font-sans">{proj.project}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${proj.type.includes('Raw') ? 'bg-orange-100 text-orange-700' : (proj.type.includes('Pack') ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600')}`}>
                            {proj.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-slate-600">{formatGmitVal(proj.iop)}</td>
                        <td className="px-6 py-4 text-right font-bold text-slate-800">{formatGmitVal(proj.actual)}</td>
                        <td className={`px-6 py-4 text-right font-bold ${proj.var >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {proj.var >= 0 ? '+' : ''}{formatGmitVal(proj.var)}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500 font-sans">{proj.note || <span className="text-slate-300 italic">No remarks</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'config' && (
          <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center font-sans">
                <Settings className="w-5 h-5 mr-2 text-indigo-500" /> System Data Management
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100">
                  <h4 className="font-bold text-indigo-900 mb-2 font-sans flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download Standard Template
                  </h4>
                  <p className="text-xs text-indigo-700/80 mb-4 font-sans leading-relaxed">
                    Export current dataset into an Excel template. Fill data according to required formatting sheets.
                  </p>
                  <button 
                    onClick={exportToExcelTemplate}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-sm transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" /> Export Data Template
                  </button>
                </div>

                <div className="p-5 bg-emerald-50/50 rounded-xl border border-emerald-100 relative">
                  <h4 className="font-bold text-emerald-900 mb-2 font-sans flex items-center gap-2">
                    <Upload className="w-4 h-4" /> Upload & Sync Data
                  </h4>
                  <p className="text-xs text-emerald-700/80 mb-4 font-sans leading-relaxed">
                    Import your filled Excel template to override and sync current dashboard numbers instantly.
                  </p>
                  <label className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" /> Select File & Upload
                    <input type="file" accept=".xlsx, .xls" onChange={handleExcelImportWithPermission} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center font-sans">
                <ShieldAlert className="w-5 h-5 mr-2 text-indigo-500" /> Admin Access Whitelist
              </h3>
              <p className="text-xs text-slate-500 mb-6 font-sans">Only registered UID or Emails can upload files or modify Cloud data state. Read-only for everyone else.</p>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 items-end mb-6 border-b border-slate-100 pb-6">
                  <div className="flex-1 w-full">
                     <label className="block text-xs font-bold text-slate-600 mb-2">Quản lý quyền xem Tab cho User</label>
                     <p className="text-xs text-slate-500 mb-3">Chặn/Cho phép người dùng xem các báo cáo phân tích sâu.</p>
                     <button 
                        onClick={() => setShowPermissionModal(true)}
                        className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-4 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                     >
                       <Lock className="w-4 h-4" /> Thiết lập Quyền Xem Tab
                     </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <input 
                    type="text" 
                    value={newUploaderInput}
                    onChange={(e) => setNewUploaderInput(e.target.value)}
                    placeholder="Nhập UID hoặc Email để cấp quyền..."
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono"
                  />
                  <button 
                    onClick={handleAddNewUploader}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-sm transition-all flex items-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" /> Cấp Quyền
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden mt-4">
                  <table className="w-full text-left text-sm font-mono">
                    <thead className="bg-slate-100 text-slate-600 font-bold font-sans">
                      <tr>
                        <th className="px-4 py-3">User ID / Email Whitelisted</th>
                        <th className="px-4 py-3 w-32 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {allowedUsers.length === 0 ? (
                         <tr><td colSpan="2" className="px-4 py-6 text-center text-slate-400 font-sans text-xs">No admins configured yet.</td></tr>
                      ) : (
                        allowedUsers.map((identifier, i) => (
                          <tr key={i} className="hover:bg-white transition-colors">
                            <td className="px-4 py-3 text-slate-700">{identifier}</td>
                            <td className="px-4 py-3 text-center">
                              <button 
                                onClick={() => handleRevokeUploader(identifier)}
                                className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-md transition-all"
                                title="Thu hồi quyền"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;