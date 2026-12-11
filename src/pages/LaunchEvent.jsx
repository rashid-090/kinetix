import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import kinetixMark from "../assets/kinetix-logo-meta.png";

/* World land mask: 180x90 bitmap, 2-degree cells (Natural Earth 110m) */
const WORLD_MASK =
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAfAP8HAAAAAAAAAAAAAAAAAAAAAADo//z//wcAAAAAAAACAAAAAAAAAAAAhvvw//8PAPABAAAAwAMAAAAAAAAAwADkw////wEABAAAAABgAAAAAAAAAADAUT8A/v8PAAAAAAwA/j8AuAEAAAAAcBHtDcD/fwAAAAAwAPz/fwMAABCAAQD5w/wD8P8FAAAcAIL7//9//xOAAP/ff0668QD/HwAA+A8At///////v3/w/////x8++B8AAOD/1//7////////jP////+/+AE/gAcAn9f//////////w/w/////wEs4AEAAHz+////////////gL////8HeAAcAADg5///////////9ADgAf7/f4AnAAAAAH78////////H0QAAAiA//8f8AcAAIBB4////////38ADwAQAOD//5//AQAAHAT/////////A3AAAAAA/v//+T8AAGDz//////////8DAQAAAMD/////AwAAsP//////////LwAAAAAA6P///2IAAAD+//////////8CAAAAAAD///8/CAAA4P//////////JwAAAAAA8P///wYAAAD+/unz/////z8AAAAAAAD///8HAAAA/pgPPP//////MQAAAAAA8P//PwAAAMBD9v7n/////wcBAAAAAAD///8AAAAAPkD7f/7///8hEAAAAAAA4P//DwAAAIDhAv/n////f8YAAAAAAAD8//8AAAAA+AdE//////8jDwAAAAAAgP//AwAAAMD/APD/////PxgAAAAAAADw/x8AAAAA/n/v//////8HAAAAAAAAAPwDAgAAAOD////7////fwAAAAAAAACgHyAAAACA//9/f/7///8DAAAAAAAAAPQBAAAAAPj//+cv+P//PwAAAAAAAAAAHjAAAADA/////g/+//8EAAAAAAAAAOBhCAAAAP7//99/4D//AAAAAAAAAAAAPAMEAADA////+Qf84BcAAAAAAAAAAAA/AAAAAPz//58fgAf+QAAAAAAAAAAAAA8AAADg////ewA4gA8EAAAAAAAAAADAAAAAAPz//38BgAP4QQAAAAAAAAAAAAgPAADA////zwAwgAwQAAAAAAAAAAAA9Q8AAPj///8HAAVIAAAAAAAAAAAAAID/AQAA////fwBAAAAQAAAAAAAAAAAA+P8AAGDh//8DAAA0GAAAAAAAAAAAAID/HwAAAPj/HwAAgMIBAAAAAAAAAAAA/P8BAACA//8AAAAYXgAAAAAAAAAAAMD/fwAAAPz/BwAAAOOBAQAAAAAAAAAA/P8/AACA/z8AAABgbtQBAAAAAAAAAOD//w8AAPD/AwAAAAQIeAAAAAAAAAAA/P//AQAA/z8AAACAA4APAQAAAAAAAID//w8AAPD/AwAAAAARsEAAAAAAAAAA+P9/AAAA/j8AAAAAAAAAAAAAAAAAAAD//wcAAPD/QwAAAACAIwAAAAAAAAAA8P9/AAAA/z8EAAAAAD8GIAAAAAAAAAD8/wMAAPD/cQAAAAD4ZwAAAAAAAAAAgP8/AAAA/w8HAAAAgP8HAAAAAAAAAAD4/wMAAOD/MAAAAAD//wEBAAAAAAAAgP8PAAAA/g8DAAAA+P8fAAAAAAAAAAD4PwAAAOB/EAAAAID//wMAAAAAAAAAgP8DAAAA/AMAAAAA+P9/AAAAAAAAAAD8HwAAAMA/AAAAAID//wcAAAAAAAAAwP8BAAAA+AEAAAAA8P9/AAAAAAAAAAD8DwAAAIAPAAAAAAAP/gMAAAAAAAAAwB8AAAAAAAAAAAAAEIAfAAEAAAAAAAD+AwAAAAAAAAAAAAAA8AEgAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAYAAAAAAABeAAAAAAAAAAAAAAAAwAAwAAAAAAAAwAMAAAAAAAAAAAAAAAAIgAEAAAAAAAAeAAAAAAAAAAAAAAAAAAAMAAAAAAAA4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAABAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAB4AEDwn/8HAAAAAAAAAAAwAAAAAACA/P/h/////w8AAAAAAAAAwAcAAAD4////z///////PwAAAAAAHALwAACA//////////////8HAADw/y///wMAAP7/////////////HwAA+P///38AAID///////////////8AAPL/////BwAO////////////////DwAA8P////8HEPD//////////////z8AAOD/////////////////////////H/AfwP//////////////////////////////////////////////////////////////////////////////////////";

const createGlobe = () => {
  const bin = atob(WORLD_MASK);
  const mb = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) mb[i] = bin.charCodeAt(i);
  const isLand = (lat, lon) => {
    const i = ((Math.floor((lon + 180) / 2) % 180) + 180) % 180;
    const j = Math.min(89, Math.max(0, Math.floor((90 - lat) / 2)));
    const k = j * 180 + i;
    return (mb[k >> 3] >> (k & 7)) & 1;
  };
  return { isLand };
};

const CITIES = {
  NA: [
    [40.71, -74.01], [34.05, -118.24], [41.88, -87.63], [43.65, -79.38],
    [19.43, -99.13], [37.77, -122.42], [49.28, -123.12], [25.76, -80.19],
    [45.5, -73.57], [29.76, -95.37], [47.61, -122.33], [33.75, -84.39],
    [39.74, -104.99], [33.45, -112.07], [32.78, -96.8], [42.36, -71.06],
    [39.95, -75.17], [38.91, -77.04], [42.33, -83.05], [44.98, -93.27],
    [36.17, -115.14], [51.05, -114.07], [20.66, -103.35], [25.69, -100.32],
    [23.11, -82.37], [8.98, -79.52],
  ],
  SA: [
    [-23.55, -46.63], [-34.6, -58.38], [-12.05, -77.04], [4.71, -74.07],
    [-33.45, -70.67], [-22.91, -43.17], [10.48, -66.9], [-0.18, -78.47],
    [-34.9, -56.16], [-8.05, -34.88], [-15.79, -47.88], [-12.97, -38.5],
    [-3.73, -38.53], [6.24, -75.58], [-2.19, -79.89], [-16.49, -68.12],
    [-25.26, -57.58], [-19.92, -43.94],
  ],
  EU: [
    [51.51, -0.13], [48.86, 2.35], [52.52, 13.4], [40.42, -3.7],
    [41.9, 12.5], [54.69, 25.28], [52.23, 21.01], [52.37, 4.9],
    [59.33, 18.07], [50.45, 30.52], [41.01, 28.98], [38.72, -9.14],
    [53.35, -6.26], [59.91, 10.75], [55.68, 12.57], [50.08, 14.44],
    [48.21, 16.37], [47.5, 19.04], [41.39, 2.17], [45.46, 9.19],
    [37.98, 23.73], [60.17, 24.94], [56.95, 24.11], [48.14, 11.58],
    [50.85, 4.35], [47.38, 8.54], [44.43, 26.1], [53.55, 9.99],
    [50.11, 8.68], [45.76, 4.84], [43.3, 5.37], [53.48, -2.24],
    [55.95, -3.19], [41.15, -8.61], [37.39, -5.98], [40.85, 14.27],
    [50.06, 19.94], [42.7, 23.32], [44.79, 20.45], [59.44, 24.75],
    [57.71, 11.97],
  ],
  AF: [
    [30.04, 31.24], [6.52, 3.38], [-1.29, 36.82], [-26.2, 28.05],
    [33.57, -7.59], [9.03, 38.74], [-4.32, 15.31], [14.72, -17.47],
    [5.6, -0.19], [36.75, 3.06], [-6.79, 39.21], [-33.92, 18.42],
    [5.36, -4.01], [0.35, 32.58], [-8.84, 13.23], [15.5, 32.56],
    [36.81, 10.18], [-29.86, 31.03], [12.0, 8.52], [-15.39, 28.32],
    [-17.83, 31.05], [31.63, -7.98],
  ],
  AS: [
    [11.26, 75.78], // Kozhikode, Kerala
    [35.68, 139.69], [39.9, 116.41], [31.23, 121.47], [19.08, 72.88],
    [28.61, 77.21], [1.35, 103.82], [37.57, 126.98], [25.2, 55.27],
    [-6.21, 106.85], [13.76, 100.5], [12.97, 77.59], [13.08, 80.27],
    [22.57, 88.36], [17.39, 78.49], [23.02, 72.57], [18.52, 73.86],
    [26.91, 75.79], [26.85, 80.95], [22.32, 114.17], [24.71, 46.68],
    [24.86, 67.01], [23.81, 90.41], [14.6, 120.98], [34.69, 135.5],
    [25.29, 51.53], [24.45, 54.38], [23.59, 58.41], [21.49, 39.19],
    [32.09, 34.78], [31.95, 35.93], [39.93, 32.86], [31.55, 74.34],
    [27.72, 85.32], [6.93, 79.86], [21.17, 72.83], [21.15, 79.09],
    [9.93, 76.27], [41.3, 69.24],
  ],
  OC: [
    [-33.87, 151.21], [-37.81, 144.96], [-36.85, 174.76],
    [-31.95, 115.86], [-27.47, 153.03], [-34.93, 138.6], [-41.29, 174.78],
  ],
};

const BIG_CITIES = new Set([
  "11.26,75.78",
  "40.71,-74.01", "34.05,-118.24", "41.88,-87.63", "43.65,-79.38", "19.43,-99.13",
  "37.77,-122.42", "29.76,-95.37", "32.78,-96.8", "25.76,-80.19", "33.75,-84.39",
  "38.91,-77.04", "42.36,-71.06", "39.95,-75.17", "45.5,-73.57", "20.66,-103.35",
  "25.69,-100.32", "-23.55,-46.63", "-34.6,-58.38", "-12.05,-77.04", "4.71,-74.07",
  "-33.45,-70.67", "-22.91,-43.17", "-19.92,-43.94", "10.48,-66.9", "-15.79,-47.88",
  "6.24,-75.58", "51.51,-0.13", "48.86,2.35", "52.52,13.4", "40.42,-3.7",
  "41.9,12.5", "41.01,28.98", "41.39,2.17", "45.46,9.19", "52.23,21.01",
  "50.45,30.52", "48.21,16.37", "47.5,19.04", "53.55,9.99", "37.98,23.73",
  "52.37,4.9", "50.85,4.35", "38.72,-9.14", "48.14,11.58", "59.33,18.07",
  "44.43,26.1", "50.08,14.44", "30.04,31.24", "6.52,3.38", "-4.32,15.31",
  "-26.2,28.05", "-1.29,36.82", "-8.84,13.23", "5.36,-4.01", "-6.79,39.21",
  "15.5,32.56", "9.03,38.74", "33.57,-7.59", "5.6,-0.19", "-33.92,18.42",
  "36.75,3.06", "12,8.52", "35.68,139.69", "28.61,77.21", "31.23,121.47",
  "19.08,72.88", "39.9,116.41", "23.81,90.41", "24.86,67.01", "22.57,88.36",
  "13.76,100.5", "-6.21,106.85", "37.57,126.98", "14.6,120.98", "13.08,80.27",
  "12.97,77.59", "17.39,78.49", "31.55,74.34", "23.02,72.57", "22.32,114.17",
  "24.71,46.68", "1.35,103.82", "18.52,73.86", "25.2,55.27", "34.69,135.5",
  "21.49,39.19", "39.93,32.86", "21.17,72.83", "26.91,75.79", "26.85,80.95",
  "-33.87,151.21", "-37.81,144.96",
]);

const EXTRA_CITIES = [
  [47.61, -122.33], [33.45, -112.07], [39.74, -104.99], [42.33, -83.05],
  [44.98, -93.27], [32.72, -117.16], [27.95, -82.46], [38.63, -90.2],
  [35.23, -80.84], [28.54, -81.38], [36.17, -115.14], [49.28, -123.12],
  [51.05, -114.07], [45.42, -75.7], [19.04, -98.21], [32.51, -117.04],
  [23.11, -82.37], [14.63, -90.51], [18.49, -69.93], [8.98, -79.52],
  [18.47, -66.11], [30.27, -97.74], [29.42, -98.49], [45.52, -122.68],
  [-8.05, -34.88], [-12.97, -38.5], [-3.73, -38.53], [-30.03, -51.23],
  [-25.43, -49.27], [-3.12, -60.02], [-1.46, -48.5], [-2.19, -79.89],
  [-0.18, -78.47], [3.45, -76.53], [-34.9, -56.16], [-25.26, -57.58],
  [-16.49, -68.12], [-17.78, -63.18], [-31.42, -64.18], [10.65, -71.64],
  [10.96, -74.8], [53.48, -2.24], [52.49, -1.89], [55.86, -4.25],
  [53.35, -6.26], [45.76, 4.84], [43.3, 5.37], [50.11, 8.68],
  [50.94, 6.96], [48.78, 9.18], [40.85, 14.27], [45.07, 7.69],
  [39.47, -0.38], [37.39, -5.98], [41.15, -8.61], [55.68, 12.57],
  [59.91, 10.75], [60.17, 24.94], [47.38, 8.54], [42.7, 23.32],
  [44.79, 20.45], [50.06, 19.94], [49.99, 36.23], [51.92, 4.48],
  [40.64, 22.94], [38.42, 27.14], [31.2, 29.92], [7.38, 3.95],
  [9.08, 7.4], [14.72, -17.47], [0.35, 32.58], [36.81, 10.18],
  [-29.86, 31.03], [-25.75, 28.19], [-15.39, 28.32], [-17.83, 31.05],
  [-4.04, 39.67], [4.05, 9.77], [3.85, 11.5], [6.69, -1.62],
  [12.64, -8.0], [12.37, -1.52], [-18.88, 47.51], [2.05, 45.32],
  [-25.97, 32.57], [-11.66, 27.48], [34.02, -6.84], [9.64, -13.58],
  [29.56, 106.55], [23.13, 113.26], [22.54, 114.06], [30.57, 104.07],
  [39.34, 117.36], [30.59, 114.31], [34.34, 108.94], [30.27, 120.16],
  [32.06, 118.8], [25.03, 121.57], [10.82, 106.63], [21.03, 105.85],
  [3.14, 101.69], [16.84, 96.17], [35.18, 129.08], [35.18, 136.91],
  [22.36, 91.78], [27.72, 85.32], [6.93, 79.86], [31.42, 73.08],
  [33.68, 73.05], [29.38, 47.99], [25.29, 51.53], [24.45, 54.38],
  [23.59, 58.41], [32.09, 34.78], [31.95, 35.93], [40.41, 49.87],
  [41.72, 44.79], [40.18, 44.51], [43.24, 76.89], [41.3, 69.24],
  [47.89, 106.91], [43.06, 141.35], [33.59, 130.4], [3.6, 98.67],
  [-7.25, 112.75], [-6.92, 107.62], [10.32, 123.89], [11.56, 104.92],
  [22.72, 75.86], [21.15, 79.09], [25.59, 85.14], [23.26, 77.41],
  [9.93, 76.27], [17.69, 83.22], [11.02, 76.96], [26.45, 80.33],
  [-31.95, 115.86], [-27.47, 153.03], [-36.85, 174.76], [-34.93, 138.6],
];

const D_ALWAYS = new Set(["11.26,75.78", "54.69,25.28", "52.52,13.4", "59.91,10.75"]);

const noLabel = (lat, lon) =>
  (lat >= 55 && lon >= 28) ||
  (lat >= 50 && lon >= 37) ||
  (lat >= 45 && lon >= 36.5 && lon <= 50) ||
  (lat >= 43.3 && lat < 45 && lon >= 37.5 && lon <= 41.5 && !(lat < 43.6 && lon > 40)) ||
  (lat >= 54.3 && lat <= 55.3 && lon >= 19.6 && lon <= 22.9) ||
  (lat >= 42.5 && lon >= 130.6 && lon <= 135.5) ||
  (lat >= 45.6 && lon >= 135.5) ||
  (lat >= 51.3 && lat <= 55.8 && lon >= 23.5 && lon <= 32.8 && !(lat > 53.9 && lon < 26.6)) ||
  (lat >= 25.3 && lat <= 39.8 && lon >= 44 && lon <= 63.3 && !(lat < 26.6 && lon > 51 && lon < 57) && !(lat < 31 && lon < 48.5)) ||
  (lat >= 29 && lat <= 37.4 && lon >= 38.8 && lon <= 48.6 && !(lat < 30.1 && lon > 46.5)) ||
  (lat >= 29.4 && lat <= 38.5 && lon >= 60.5 && lon <= 71.3) ||
  (lat >= 36.5 && lat <= 38.5 && lon > 71.3 && lon <= 74.9) ||
  (lat >= 37.7 && lat <= 43.1 && lon >= 124.2 && lon <= 130.8);

const mixColor = (a, b, t) =>
  `rgb(${(a[0] + (b[0] - a[0]) * t) | 0},${(a[1] + (b[1] - a[1]) * t) | 0},${(a[2] + (b[2] - a[2]) * t) | 0})`;

export default function LaunchEvent() {
  const containerRef = useRef(null);
  const mapCanvasRef = useRef(null);
  const logoCanvasRef = useRef(null);
  const titlesRef = useRef(null);
  const statusRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const main = containerRef.current;
    const mc2 = mapCanvasRef.current;
    const cv = logoCanvasRef.current;
    const head = statusRef.current;
    if (!main || !mc2 || !cv || !head) return;

    let disposed = false;
    const globe = createGlobe();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const S = 240;
    const GAP = 7;
    const G0 = (S - GAP * Math.floor(S / GAP)) / 2 + GAP / 2;
    const H_GRID = { S, gap: GAP, g0: G0 };

    const dprLogo = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = S * dprLogo;
    cv.height = S * dprLogo;
    const ctx = cv.getContext("2d");
    const m2 = mc2.getContext("2d");

    /* Logo dot-grid state */
    let logoPts = [];
    let logoCells = new Set();

    const reach = 60;
    const R_LOGO = 2.5;
    /* Brand-aligned hover glow colors: Royal Blue (#014aad) & Kinetix Red (#dc3228) */
    const BLUE = [1, 74, 173];
    const RED = [220, 50, 40];
    const REST_DARK = [47, 51, 61];
    const logoMouse = { x: -9999, y: -9999 };

    const drawLogo = () => {
      ctx.setTransform(dprLogo, 0, 0, dprLogo, 0, 0);
      ctx.clearRect(0, 0, S, S);
      const lit = [];
      const cr = reach * 1.45;
      ctx.fillStyle = "#2F333D";
      ctx.beginPath();
      for (const p of logoPts) {
        const d = Math.hypot(p.x - logoMouse.x, p.y - logoMouse.y);
        if (d < cr) {
          lit.push(p, d / cr);
          continue;
        }
        ctx.moveTo(p.x + R_LOGO, p.y);
        ctx.arc(p.x, p.y, R_LOGO, 0, Math.PI * 2);
      }
      ctx.fill();
      for (let i = 0; i < lit.length; i += 2) {
        const p = lit[i];
        const t = lit[i + 1];
        const primary = p.brand === "red" ? RED : BLUE;
        const secondary = p.brand === "red" ? BLUE : RED;
        ctx.fillStyle =
          t < 0.45
            ? mixColor(primary, secondary, t / 0.45)
            : t < 0.78
              ? mixColor(secondary, primary, (t - 0.45) / 0.33)
              : mixColor(primary, REST_DARK, (t - 0.78) / 0.22);
        ctx.beginPath();
        ctx.arc(p.x, p.y, R_LOGO, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    /* ================= World Map Animation ================= */
    const MAP_COLOR = "#D6DEFF";
    const LAT0 = 80;
    const LAT1 = -58;
    const TOP_SCATTER = 9;
    const LON_SHIFT = 25;
    const KEEP_GAP = 48;
    const DOT_GAP = 26;
    const MONO = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

    let mapPts = [];
    let W = 0;
    let H = 0;
    let dprMap = 1;
    let k = 1;
    let R_MAP = 2.5;
    let mapRunning = false;
    let mapRaf = 0;
    let mapTimer = 0;
    let mapLast = 0;
    let lastDraw = 0;
    let dirty = false;
    let keep = [];
    const ANN = [];
    let proj2 = null;
    const mapMouse = { x: -9999, y: -9999 };

    const ORIGINS = [
      [11.26, 75.78], // Kozhikode, Kerala
      [40.71, -74.01], // New York
      [-23.55, -46.63], // São Paulo
    ];
    const W_DELAY = 900;
    const W_SPREAD = 2100;
    const W_JIT = 380;
    const W_HOLD = 5000;
    const W_GAP = 5200;
    const MELT = 18;
    const W_SHRINK = 650;
    const MAX_LABELS = 60;
    const LW = 168;
    const D_KEEP = 0.89;

    let wv = null;
    let wIdx = 0;
    let wT = null;
    let wV = null;
    let plan = [];
    let cycleCache = [];
    let dotCache = null;
    let dotCacheKey = -1;
    let blankDrawn = false;
    let tgCache = null;
    let tgKey = "";

    const hash = (a, b) => {
      const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };

    const clearKeep = (x, y, w, h) =>
      keep.every((z) => x + w < z.l || x > z.r || y + h < z.t || y > z.b);

    const fmtCoord = (lat, lon) =>
      `${Math.abs(lat).toFixed(2)}\u00b0${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(2)}\u00b0${lon >= 0 ? "E" : "W"}`;

    const drawTag = (x, y, text) => {
      m2.font = MONO;
      const tw = m2.measureText(text).width;
      m2.fillStyle = "#EDF2FF";
      m2.beginPath();
      if (m2.roundRect) m2.roundRect(x, y, tw + 10, 17, 8.5);
      else m2.rect(x, y, tw + 10, 17);
      m2.fill();
      m2.fillStyle = "#014aad";
      m2.fillText(text, x + 5, y + 12);
    };

    const labelBox = (p, side) =>
      side > 0
        ? { x: p.hx - 4, y: p.hy - 12, w: LW, h: 24 }
        : { x: p.hx - LW + 4, y: p.hy - 12, w: LW, h: 24 };

    const cityDot = (lat, lon) => {
      if (!proj2 || lat > LAT0 || lat < LAT1) return null;
      let x = proj2.mx + ((lon + 180) / 360) * proj2.Wm;
      const y = proj2.my + ((LAT0 - lat) / (LAT0 - LAT1)) * proj2.Hm;
      if (x > W) x -= proj2.Wm;
      else if (x < 0) x += proj2.Wm;
      let best = null;
      let bd = (proj2.gap * 2.5) ** 2;
      for (const q of mapPts) {
        const d = (q.hx - x) ** 2 + (q.hy - y) ** 2;
        if (d < bd) {
          bd = d;
          best = q;
        }
      }
      return best;
    };

    const buildMap = () => {
      W = mc2.clientWidth;
      H = mc2.clientHeight;
      if (!W || !H) return false;
      dprMap = Math.min(window.devicePixelRatio || 1, 2);
      mc2.width = Math.round(W * dprMap);
      mc2.height = Math.round(H * dprMap);
      const mr = mc2.getBoundingClientRect();
      const lr = cv.getBoundingClientRect();
      if (!lr.width) return false;
      k = lr.width / H_GRID.S;
      const gap = H_GRID.gap * k;
      R_MAP = 2.5 * k;
      const ox = lr.left - mr.left + H_GRID.g0 * k;
      const oy = lr.top - mr.top + H_GRID.g0 * k;
      const Wm = Math.max(W * 1.04, H * 2.2);
      const Hm = (Wm * (LAT0 - LAT1)) / 360;
      const mx = (W - Wm) / 2 + (LON_SHIFT / 360) * Wm;
      const my = (H - Hm) / 2;
      proj2 = { mx, my, Wm, Hm, gap };
      mapPts = [];
      const i0 = Math.ceil(-ox / gap) - 1;
      const i1 = Math.floor((W - ox) / gap);
      const j0 = Math.ceil(-oy / gap);
      const j1 = Math.floor((H - oy) / gap);

      for (let j = j0; j <= j1; j++) {
        const y = oy + j * gap;
        const lat = LAT0 - ((y - my) / Hm) * (LAT0 - LAT1);
        if (lat > Math.min(89.9, LAT0 + TOP_SCATTER) || lat < LAT1) continue;
        for (let i = i0; i <= i1; i++) {
          if (logoCells.has(`${i},${j}`)) continue;
          const x = ox + i * gap;
          const lon = (((-180 + ((x - mx) / Wm) * 360) % 360) + 540) % 360 - 180;
          const g =
            0.65 * hash(Math.floor(i / 6), Math.floor(j / 6)) +
            0.35 * hash(Math.floor(i / 3) + 101, Math.floor(j / 3) + 37);
          const n = Math.random();
          const top = Math.min(1, Math.max(0, (lat - LAT0) / TOP_SCATTER));
          if (top > 0 && 0.5 * n + 0.5 * g < top * 0.95) continue;
          if (globe.isLand(lat, lon)) {
            mapPts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, lat, lon, n, g, i, j });
          }
        }
      }

      keep = [cv, titlesRef.current]
        .filter(Boolean)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            l: r.left - mr.left - KEEP_GAP,
            t: r.top - mr.top - KEEP_GAP,
            r: r.right - mr.left + KEEP_GAP,
            b: r.bottom - mr.top + KEEP_GAP,
          };
        });
      /* Keep labels clear of the fixed top site header */
      keep.push({ l: -1e4, t: -1e4, r: 1e4, b: 120 });
      /* Keep labels out of the column directly above the logo */
      keep.push({
        l: lr.left - mr.left - 70,
        t: -1e4,
        r: lr.right - mr.left + 70,
        b: lr.top - mr.top,
      });

      mapPts.forEach((p, idx) => {
        p.idx = idx;
        p.depth = -1;
        p.kd = false;
      });

      if (still && titlesRef.current) {
        const r = titlesRef.current.getBoundingClientRect();
        const z = {
          l: r.left - mr.left,
          t: r.top - mr.top,
          r: r.right - mr.left,
          b: r.bottom - mr.top,
          gp: DOT_GAP,
        };
        for (const p of mapPts) {
          const f = 0.1 + 1.2 * (0.5 * p.n + 0.5 * p.g);
          const dx = Math.max(z.l - p.hx, 0, p.hx - z.r);
          const dy = Math.max(z.t - p.hy, 0, p.hy - z.b);
          const t2 = z.gp * f;
          p.kd = dx * dx + dy * dy < t2 * t2 || (dx === 0 && dy === 0);
        }
      }

      /* Coastal distance BFS for melting exit */
      const at = new Map();
      for (const p of mapPts) at.set(`${p.i},${p.j}`, p);
      const q = [];
      for (const p of mapPts) {
        if (
          !at.has(`${p.i + 1},${p.j}`) ||
          !at.has(`${p.i - 1},${p.j}`) ||
          !at.has(`${p.i},${p.j + 1}`) ||
          !at.has(`${p.i},${p.j - 1}`)
        ) {
          p.depth = 0;
          q.push(p);
        }
      }
      for (let h = 0; h < q.length; h++) {
        const p = q[h];
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const n2 = at.get(`${p.i + di},${p.j + dj}`);
          if (n2 && n2.depth < 0) {
            n2.depth = p.depth + 1;
            q.push(n2);
          }
        }
      }
      for (const p of mapPts) if (p.depth < 0) p.depth = 0;

      ANN.length = 0;
      tgCache = null;
      return true;
    };

    const waveReset = () => {
      wv = { phase: "wait", t0: performance.now() + W_DELAY };
      wIdx = 0;
      plan = [];
      ANN.length = 0;
      cycleCache = [];
      dotCacheKey = -1;
      blankDrawn = false;
    };

    const hitBox = (lb, o) =>
      lb.x < o.x + o.w && lb.x + lb.w > o.x && lb.y < o.y + o.h && lb.y + lb.h > o.y;

    const inView = (lb) =>
      lb.x >= 6 &&
      lb.y >= 116 &&
      lb.x + lb.w <= W - 6 &&
      lb.y + lb.h <= H - 6 &&
      clearKeep(lb.x, lb.y, lb.w, lb.h);

    const placeLabel = (L, now, hideAt) => {
      const p = L.p;
      if (ANN.length >= MAX_LABELS || noLabel(L.lat, L.lon)) return;
      const ex = (p.hx - W / 2) / (W * 0.42);
      const ey = (p.hy - H / 2) / (H * (p.hy > H / 2 ? 0.28 : 0.38));
      if (ex * ex + ey * ey > 1) return;
      const free = (lb) =>
        inView(lb) && !ANN.some((a) => hitBox(lb, labelBox(a.p, a.side)));
      const side = free(labelBox(p, 1)) ? 1 : free(labelBox(p, -1)) ? -1 : 0;
      if (!side) return;
      if (
        ANN.some(
          (a) =>
            (Math.abs(a.p.hx - p.hx) < 34 && Math.abs(a.p.hy - p.hy) < 170) ||
            (Math.abs(a.p.hy - p.hy) < 6 && Math.abs(a.p.hx - p.hx) < 120)
        )
      ) {
        return;
      }
      const lifeLeft = hideAt + wV[p.idx] - now;
      if (lifeLeft < 600) return;
      ANN.push({ p, lat: L.lat, lon: L.lon, side, born: now, life: lifeLeft });
    };

    const buildVariant = (vi) => {
      const [la, lo] = ORIGINS[vi];
      let o = cityDot(la, lo);
      const labelOrigin = !!o;
      if (!labelOrigin) {
        const cx0 = proj2.mx + ((lo + 180) / 360) * proj2.Wm;
        const cy0 = proj2.my + ((LAT0 - la) / (LAT0 - LAT1)) * proj2.Hm;
        let bd = Infinity;
        o = null;
        for (const q of mapPts) {
          const d = (q.hx - cx0) ** 2 + (q.hy - cy0) ** 2;
          if (d < bd) {
            bd = d;
            o = q;
          }
        }
      }
      if (!o) return null;
      let maxD = 1;
      for (const p of mapPts) maxD = Math.max(maxD, Math.hypot(p.hx - o.hx, p.hy - o.hy));
      const vT = new Float32Array(mapPts.length);
      for (const p of mapPts) {
        vT[p.idx] = (Math.hypot(p.hx - o.hx, p.hy - o.hy) / maxD) * W_SPREAD + p.g * W_JIT;
      }
      const vV = new Float32Array(mapPts.length);
      let vMax = 0;
      const ccx = W - o.hx;
      const ccy = H - o.hy;
      let cMax = 1;
      for (const p of mapPts) cMax = Math.max(cMax, Math.hypot(p.hx - ccx, p.hy - ccy));
      const meltStart = W_SPREAD + W_JIT + W_HOLD;
      for (const p of mapPts) {
        const rD = Math.hypot(p.hx - ccx, p.hy - ccy) / cMax;
        let v = (1 - rD) * W_SHRINK + p.g * 80 + p.n * 30 + Math.min(p.depth, 6) * MELT;
        v = Math.max(v, vT[p.idx] - meltStart + 450);
        vV[p.idx] = v;
        if (v > vMax) vMax = v;
      }

      const tpl = labelOrigin ? [{ p: o, lat: la, lon: lo, rel: 0 }] : [];
      const planned = new Set([`${la},${lo}`]);
      const consider = (cla, clo, needBig) => {
        const key = `${cla},${clo}`;
        if (
          planned.has(key) ||
          (needBig && !BIG_CITIES.has(key) && !D_ALWAYS.has(key)) ||
          Math.random() > D_KEEP
        ) {
          return;
        }
        planned.add(key);
        const q = cityDot(cla, clo);
        if (!q) return;
        tpl.push({ p: q, lat: cla, lon: clo, rel: vT[q.idx] + 100 + Math.random() * 200 });
      };
      for (const c in CITIES) {
        for (const [cla, clo] of CITIES[c]) consider(cla, clo, true);
      }
      for (const [cla, clo] of EXTRA_CITIES) consider(cla, clo, false);
      tpl.sort((a, b) => a.rel - b.rel);
      return { wT: vT, wV: vV, vMax, meltStart, tpl };
    };

    const startCycle = (now) => {
      const vi = wIdx++ % ORIGINS.length;
      const c = cycleCache[vi] || (cycleCache[vi] = buildVariant(vi));
      if (!c) return;
      wT = c.wT;
      wV = c.wV;
      const hideAt = now + c.meltStart;
      wv = { phase: "run", t0: now, hideAt, end: hideAt + c.vMax + 250 };
      plan = c.tpl.map((x) => ({ p: x.p, lat: x.lat, lon: x.lon, at: now + x.rel }));
    };

    const waveTick = (now) => {
      if (!proj2) {
        if (!buildMap()) return;
        waveReset();
      }
      if (!wv) waveReset();
      if (wv.phase === "wait") {
        if (now >= wv.t0) startCycle(now);
        return;
      }
      while (plan.length && plan[0].at <= now) {
        const L = plan.shift();
        placeLabel(L, now, wv.hideAt);
      }
      if (now >= wv.end) {
        wv = { phase: "wait", t0: now + W_GAP };
        plan = [];
      }
    };

    /* 16 smooth steps from #D6DEFF to #F1F4FF around the center logo & headings */
    const TXT_FADE = Array.from({ length: 16 }, (_, i) => {
      const t = i / 15;
      return `rgb(${Math.round(214 + 27 * t)},${Math.round(222 + 22 * t)},255)`;
    });

    const textGlow = () => {
      const key = `${W}x${H}`;
      if (tgCache && tgKey === key) return tgCache;
      const mr = mc2.getBoundingClientRect();
      const a1 = head.getBoundingClientRect();
      const b1 = subtitleRef.current ? subtitleRef.current.getBoundingClientRect() : a1;
      const l = Math.min(a1.left, b1.left) - mr.left;
      const r = Math.max(a1.right, b1.right) - mr.left;
      const t = a1.top - mr.top;
      const b = b1.bottom - mr.top;
      const lg = cv.getBoundingClientRect();
      tgCache = {
        cx: (l + r) / 2,
        cy: (t + b) / 2,
        rx: (r - l) / 2 + 170,
        ry: (b - t) / 2 + 120,
        hx: (lg.left + lg.right) / 2 - mr.left,
        hy: (lg.top + lg.bottom) / 2 - mr.top,
        hrx: lg.width / 2 + 130,
        hry: lg.height / 2 + 90,
      };
      tgKey = key;
      return tgCache;
    };

    const glowPaths = () => Array.from({ length: TXT_FADE.length }, () => new Path2D());

    const glowAdd = (paths, x, y) => {
      const g = textGlow();
      const L = TXT_FADE.length;
      const ex = (x - g.cx) / g.rx;
      const ey = (y - g.cy) / g.ry;
      const hx = (x - g.hx) / g.hrx;
      const hy = (y - g.hy) / g.hry;
      const t = Math.max(0, 1 - Math.sqrt(ex * ex + ey * ey), 1 - Math.sqrt(hx * hx + hy * hy));
      const sm = t * t * (3 - 2 * t);
      const b = Math.min(L - 1, Math.round(sm * (L - 1)));
      paths[b].moveTo(x + R_MAP, y);
      paths[b].arc(x, y, R_MAP, 0, Math.PI * 2);
    };

    const glowFill = (targetCtx, paths) => {
      for (let b = 0; b < paths.length; b++) {
        targetCtx.fillStyle = TXT_FADE[b];
        targetCtx.fill(paths[b]);
      }
    };

    const drawMap = (now) => {
      const empty = !still && (!wv || wv.phase === "wait") && !ANN.length;
      if (empty && blankDrawn) return;
      blankDrawn = empty;
      m2.setTransform(dprMap, 0, 0, dprMap, 0, 0);
      m2.clearRect(0, 0, W, H);
      const path = new Path2D();

      if (still) {
        for (const p of mapPts) {
          if (!p.kd) {
            path.moveTo(p.x + R_MAP, p.y);
            path.arc(p.x, p.y, R_MAP, 0, Math.PI * 2);
          }
        }
      } else if (wv && wv.phase === "run" && wT) {
        const t = now - wv.t0;
        if (!dirty && t >= W_SPREAD + W_JIT && now < wv.hideAt) {
          if (dotCacheKey !== wv.t0) {
            if (!dotCache) dotCache = document.createElement("canvas");
            dotCache.width = mc2.width;
            dotCache.height = mc2.height;
            const dc = dotCache.getContext("2d");
            dc.setTransform(dprMap, 0, 0, dprMap, 0, 0);
            const gp2 = glowPaths();
            for (const p of mapPts) glowAdd(gp2, p.hx, p.hy);
            glowFill(dc, gp2);
            dotCacheKey = wv.t0;
          }
          m2.setTransform(1, 0, 0, 1, 0, 0);
          m2.drawImage(dotCache, 0, 0);
          m2.setTransform(dprMap, 0, 0, dprMap, 0, 0);
        } else {
          const gp2 = glowPaths();
          for (const p of mapPts) {
            const tr = wT[p.idx];
            if (t < tr || now > wv.hideAt + wV[p.idx]) continue;
            glowAdd(gp2, p.x, p.y);
          }
          glowFill(m2, gp2);
        }
      }

      m2.fillStyle = MAP_COLOR;
      m2.fill(path);

      for (let i = ANN.length - 1; i >= 0; i--) {
        const a = ANN[i];
        const age = now - a.born;
        if (age > a.life + 1150) {
          ANN.splice(i, 1);
          continue;
        }
        if (age > a.life) continue;
        const fin = Math.min(1, age / 220);
        let idle = 1;
        if (age > 400 && a.life - age > 400) {
          if (!a.nb) a.nb = a.born + 900 + Math.random() * 2600;
          if (now > a.nb + 260) a.nb = now + 1400 + Math.random() * 3200;
          else if (now >= a.nb) idle = Math.floor((now - a.nb) / 65) % 2 ? 0.35 : 1;
        }
        const flick =
          idle *
          (age < 260 ? (Math.floor(age / 65) % 2 ? 0.35 : 1) : 1) *
          (a.life - age < 260 ? (Math.floor((a.life - age) / 65) % 2 ? 1 : 0.35) : 1);
        m2.globalAlpha = fin * flick;
        m2.fillStyle = i % 3 === 0 ? "#dc3228" : "#014aad";
        m2.beginPath();
        m2.arc(a.p.x, a.p.y, R_MAP + 1, 0, Math.PI * 2);
        m2.fill();

        const txt = fmtCoord(a.lat, a.lon);
        m2.font = MONO;
        const tw = m2.measureText(txt).width + 10;
        drawTag(
          a.side > 0 ? Math.round(a.p.x) + 9 : Math.round(a.p.x) - 9 - Math.round(tw),
          Math.round(a.p.y) - 8,
          txt
        );
        m2.globalAlpha = 1;
      }
    };

    const mapPhysics = (n) => {
      const mapReach = 60 * k;
      let moving = false;
      for (let s2 = 0; s2 < n; s2++) {
        moving = false;
        for (const p of mapPts) {
          const dx = p.x - mapMouse.x;
          const dy = p.y - mapMouse.y;
          if (Math.abs(dx) < mapReach && Math.abs(dy) < mapReach) {
            const d = Math.hypot(dx, dy);
            if (d < mapReach && d > 0.01) {
              const f = (1 - d / mapReach) * 1.3 * k;
              p.vx += (dx / d) * f;
              p.vy += (dy / d) * f;
            }
          }
          if (p.vx !== 0 || p.vy !== 0 || p.x !== p.hx || p.y !== p.hy) {
            p.vx += (p.hx - p.x) * 0.045;
            p.vy += (p.hy - p.y) * 0.045;
            p.vx *= 0.84;
            p.vy *= 0.84;
            p.x += p.vx;
            p.y += p.vy;
            if (
              Math.abs(p.vx) + Math.abs(p.vy) < 0.004 &&
              Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) < 0.02
            ) {
              p.x = p.hx;
              p.y = p.hy;
              p.vx = 0;
              p.vy = 0;
            } else {
              moving = true;
            }
          }
        }
      }
      return moving;
    };

    const mapStep = (now) => {
      if (disposed || document.hidden) {
        mapRunning = false;
        return;
      }
      const dt = mapLast ? Math.min(100, now - mapLast) : 16.7;
      mapLast = now;
      if (dirty) dirty = mapPhysics(Math.max(1, Math.min(8, Math.round((dt / 16.7) * 2))));
      waveTick(now);
      if (dirty || now - lastDraw >= 33) {
        drawMap(now);
        lastDraw = now;
      }
      if (!dirty && wv && wv.phase === "wait" && !ANN.length) {
        mapRunning = false;
        mapLast = 0;
        mapTimer = window.setTimeout(wakeMap, Math.max(0, wv.t0 - performance.now()) + 20);
        return;
      }
      mapRaf = requestAnimationFrame(mapStep);
    };

    const wakeMap = () => {
      if (disposed) return;
      dirty = true;
      if (still) {
        drawMap(performance.now());
        return;
      }
      if (!mapRunning && !document.hidden) {
        mapRunning = true;
        mapLast = 0;
        mapRaf = requestAnimationFrame(mapStep);
      }
    };

    const refreshMap = () => {
      if (disposed || !buildMap()) return;
      waveReset();
      drawMap(performance.now());
      wakeMap();
    };

    /* ================= Logo Physics & Headline Spotlight ================= */
    let cRect = cv.getBoundingClientRect();
    let mRect = main.getBoundingClientRect();
    let hW = head.offsetWidth;
    let hH = head.offsetHeight;

    const measure = () => {
      cRect = cv.getBoundingClientRect();
      mRect = main.getBoundingClientRect();
      hW = head.offsetWidth;
      hH = head.offsetHeight;
    };

    let hx = hW * 0.85;
    let hy = hH / 2;
    let tx = hx;
    const setHead = () => {
      head.style.setProperty("--mx", `${hx.toFixed(1)}px`);
      head.style.setProperty("--my", `${hy.toFixed(1)}px`);
    };
    setHead();

    let logoRunning = false;
    let logoRaf = 0;
    let logoLast = 0;
    const SPEED = 2;

    const logoStep = (now) => {
      if (disposed) {
        logoRunning = false;
        return;
      }
      let moving = false;
      const dt = logoLast ? Math.min(100, now - logoLast) : 16.7;
      logoLast = now;
      const n = Math.max(1, Math.min(8, Math.round((dt / 16.7) * SPEED)));
      for (let s = 0; s < n; s++) {
        moving = false;
        for (const p of logoPts) {
          const dx = p.x - logoMouse.x;
          const dy = p.y - logoMouse.y;
          const d = Math.hypot(dx, dy);
          if (d < reach && d > 0.01) {
            const f = (1 - d / reach) * 1.3;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          p.vx += (p.hx - p.x) * 0.045;
          p.vy += (p.hy - p.y) * 0.045;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
          if (!moving && Math.abs(p.vx) + Math.abs(p.vy) > 0.02) moving = true;
        }
      }
      drawLogo();
      if (Math.abs(tx - hx) > 0.3) {
        hx += (tx - hx) * Math.min(1, 0.12 * n);
        setHead();
        moving = true;
      }
      if (moving && !document.hidden) {
        logoRaf = requestAnimationFrame(logoStep);
      } else {
        logoRunning = false;
        logoLast = 0;
      }
    };

    const wakeLogo = () => {
      if (disposed || still) return;
      if (!logoRunning && !document.hidden) {
        logoRunning = true;
        logoRaf = requestAnimationFrame(logoStep);
      }
    };

    /* Sample the Kinetix "K" emblem onto the S x S dot grid */
    const markImg = new Image();
    markImg.src = kinetixMark;
    markImg.onload = () => {
      if (disposed) return;
      const off = document.createElement("canvas");
      off.width = S;
      off.height = S;
      const oc = off.getContext("2d");
      oc.fillStyle = "#ffffff";
      oc.fillRect(0, 0, S, S);
      const pad = S * 0.08;
      oc.drawImage(markImg, pad, pad, S - pad * 2, S - pad * 2);
      const data = oc.getImageData(0, 0, S, S).data;

      const sampled = [];
      const cells = new Set();
      for (let j = 0, y = G0; y < S; j++, y += GAP) {
        for (let i = 0, x = G0; x < S; i++, x += GAP) {
          const idx = (Math.floor(y) * S + Math.floor(x)) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          /* Non-white pixels belong to the Kinetix K emblem */
          if (r < 235 || g < 235 || b < 235) {
            const brand = r > b ? "red" : "blue";
            sampled.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, brand });
            cells.add(`${i},${j}`);
          }
        }
      }
      logoPts = sampled;
      logoCells = cells;
      drawLogo();
      refreshMap();
    };

    /* ================= Event Listeners ================= */
    const onPointerMove = (e) => {
      measure();
      const r = mc2.getBoundingClientRect();
      mapMouse.x = e.clientX - r.left;
      mapMouse.y = e.clientY - r.top;
      wakeMap();

      if (!still && cRect.width) {
        logoMouse.x = ((e.clientX - cRect.left) * S) / cRect.width;
        logoMouse.y = ((e.clientY - cRect.top) * S) / cRect.height;
        const frac = Math.min(1, Math.max(0, (e.clientX - mRect.left) / mRect.width));
        tx = frac * hW;
        wakeLogo();
      }
    };

    const onPointerLeave = () => {
      mapMouse.x = mapMouse.y = -9999;
      logoMouse.x = logoMouse.y = -9999;
      wakeMap();
      wakeLogo();
    };

    const onPointerDown = (e) => {
      if (still || e.button > 0 || e.target.closest("a,button")) return;
      measure();

      /* Ripple shockwave across world map */
      const r = mc2.getBoundingClientRect();
      const mqx = e.clientX - r.left;
      const mqy = e.clientY - r.top;
      const rad = H_GRID.S * 0.9 * k;
      for (const p of mapPts) {
        const dx = p.x - mqx;
        const dy = p.y - mqy;
        if (Math.abs(dx) > rad || Math.abs(dy) > rad) continue;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / rad) * 22 * k;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
      wakeMap();

      /* Burst Kinetix K dots if tapped near/on logo */
      if (cRect.width) {
        const qx = ((e.clientX - cRect.left) * S) / cRect.width;
        const qy = ((e.clientY - cRect.top) * S) / cRect.height;
        if (qx >= -20 && qy >= -20 && qx <= S + 20 && qy <= S + 20) {
          for (const p of logoPts) {
            const dx = p.x - qx;
            const dy = p.y - qy;
            const d = Math.hypot(dx, dy) || 1;
            const f = Math.max(0, 1 - d / (S * 0.9)) * 22;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          wakeLogo();
        }
      }
    };

    const onResize = () => {
      measure();
      refreshMap();
    };

    const onScroll = () => {
      measure();
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(logoRaf);
        cancelAnimationFrame(mapRaf);
        logoRunning = false;
        mapRunning = false;
        logoLast = 0;
        mapLast = 0;
      } else {
        wakeMap();
        wakeLogo();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        measure();
        hx = tx = hW * 0.85;
        hy = hH / 2;
        setHead();
        refreshMap();
      });
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(logoRaf);
      cancelAnimationFrame(mapRaf);
      clearTimeout(mapTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(ellipse 50% 55% at 50% 50%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%), radial-gradient(ellipse farthest-corner at 50% 50%, rgba(1,74,173,0) 0%, rgba(1,74,173,0) 30%, rgba(1,74,173,0.06) 55%, rgba(1,74,173,0.13) 80%, rgba(1,74,173,0.20) 100%), #FBFBFF",
      }}
    >
      {/* Subtle dark top backdrop so the fixed white site header stays legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-28 lg:h-36 bg-gradient-to-b from-[#0a191f]/90 via-[#0a191f]/70 to-transparent z-20"
      />

      {/* Animated world map on aligned dot grid */}
      <canvas
        ref={mapCanvasRef}
        aria-hidden="true"
        className="block absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Center Content Stack */}
      <div className="relative z-10 w-full max-w-[760px] flex flex-col items-center gap-10 sm:gap-14 text-center">
        <canvas
          ref={logoCanvasRef}
          role="img"
          aria-label="Kinetix Learning"
          className="w-[min(240px,62vw)] aspect-square h-auto block touch-manipulation cursor-pointer"
        />

        <div ref={titlesRef} className="flex flex-col items-center gap-3">
          <h1
            ref={statusRef}
            className="m-0 text-[44px] md:text-[70px] leading-[1.15] font-medium tracking-[-0.02em] text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "radial-gradient(circle 95px at var(--mx, 85%) var(--my, 50%), rgb(220, 50, 40) 0%, rgba(220, 50, 40, 0) 100%), linear-gradient(90deg, #014aad 0%, #014aad 18%, #1e3a8a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Coming soon
          </h1>

        
        </div>
      </div>
    </section>
  );
}
