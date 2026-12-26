// 热泵集成模块设计计算校核表 —— 声明式建表 spec
// 7 个工作表：00 汇总判定 / 01 流道口径 / 02 管流压降 / 03 壁厚与耐压 / 04 O圈密封槽 / 05 螺栓预紧 / 06 公差链与热膨胀

const baseStyles = {
  title: { bold: true, size: 14, color: "#1F3864", align: "left", valign: "center" },
  note: { color: "#595959", wrap: true, valign: "top", size: 10 },
  legend: { color: "#1F3864", size: 10 },
  sec: { bold: true, fill: "#D9E2F3", color: "#1F3864", size: 11 },
  th: { bold: true, fill: "#4472C4", color: "#FFFFFF", align: "center", valign: "center", wrap: true, border: "thin", size: 10 },
  inp: { fill: "#FFF2CC", border: "thin", align: "right" },
  pctin: { fill: "#FFF2CC", border: "thin", align: "right", format: "0.0%" },
  txt: { fill: "#FFF2CC", border: "thin", align: "left", wrap: true, size: 10 },
  td: { border: "thin", align: "left", wrap: true, size: 10, color: "#404040" },
  tdb: { border: "thin", align: "left", wrap: true, size: 10 },
  c0: { fill: "#F2F2F2", border: "thin", align: "right", format: "#,##0" },
  c1: { fill: "#F2F2F2", border: "thin", align: "right", format: "0.0" },
  c2: { fill: "#F2F2F2", border: "thin", align: "right", format: "0.00" },
  c3: { fill: "#F2F2F2", border: "thin", align: "right", format: "0.000" },
  c4: { fill: "#F2F2F2", border: "thin", align: "right", format: "0.0000" },
  pct: { fill: "#F2F2F2", border: "thin", align: "right", format: "0.0%" },
  jud: { fill: "#F2F2F2", border: "thin", align: "center", bold: true },
  cnt: { fill: "#F2F2F2", border: "thin", align: "center" },
  sumlbl: { bold: true, fill: "#D9E2F3", color: "#1F3864", border: "thin", align: "left", valign: "center" },
  summ: { bold: true, fill: "#D9E2F3", border: "thin", align: "right", format: "0.000" },
  summ2: { bold: true, fill: "#D9E2F3", border: "thin", align: "center" },
  res: { bold: true, fill: "#2F5597", color: "#FFFFFF", border: "thin", align: "center", wrap: true },
  resn: { bold: true, fill: "#D9E2F3", border: "thin", align: "center" }
};

// 判定列条件格式：OK 绿 / FAIL 红 / 待定 黄
const judgeCF = (range) => ([
  { range, op: "==", value: "OK", style: { fill: "#C6EFCE", color: "#006100", bold: true } },
  { range, op: "==", value: "FAIL", style: { fill: "#FFC7CE", color: "#9C0006", bold: true } },
  { range, op: "==", value: "待定", style: { fill: "#FFEB9C", color: "#9C6500", bold: true } }
]);

/* ============================ 00 汇总判定 ============================ */
const s00 = {
  name: "00_汇总判定",
  styles: baseStyles,
  columns: { A: 6, B: 20, C: 44, D: 10, E: 8, F: 20 },
  rowHeights: { "1": 26, "2": 44, "4": 26, "11": 24, "15": 34, "16": 34, "17": 34 },
  merges: ["A1:F1", "A2:F2", "A3:F3", "A11:C11", "A13:F13", "A14:F14", "A15:F15", "A16:F16"],
  rows: [
    [{ v: "热泵集成模块设计计算校核表 · 使用说明与判定汇总", style: "title" }, null, null, null, null, null],
    [{ v: "使用方法：只修改各表中的浅黄色输入格（示例值可直接覆盖），灰色格为公式请勿填写；「判定」列自动给出 OK / FAIL / 待定。表中示例数值仅用于演示，实际项目须按企业规范、供应商 TDS 与实测标定替换。", style: "note" }, null, null, null, null, null],
    [{ v: "图例：浅黄=输入　灰=自动计算　绿=OK　红=FAIL　黄=待定　｜　公式与取值依据：10_热泵集成模块设计/08_尺寸设计逻辑与关键计算.md（材料取值见 10/07）", style: "legend" }, null, null, null, null, null],
    [{ v: "序号", style: "th" }, { v: "校核表", style: "th" }, { v: "用途", style: "th" }, { v: "通过项", style: "th" }, { v: "总项", style: "th" }, { v: "结论", style: "th" }],
    [{ v: 1, style: "cnt" }, { v: "01_流道口径", style: "tdb" }, { v: "按 ṁ、密度、设计流速反算内径；选标准内径后回算实际流速并判定", style: "td" }, { f: "=COUNTIF('01_流道口径'!L4:L9,\"OK\")", style: "cnt" }, { f: "=COUNTA('01_流道口径'!A4:A9)", style: "cnt" }, { f: "=IF(E5=0,\"\",IF(D5=E5,\"全部通过\",\"有 \"&(E5-D5)&\" 项需复核\"))", style: "jud" }],
    [{ v: 2, style: "cnt" }, { v: "02_管流压降", style: "tdb" }, { v: "Darcy-Weisbach + 局部阻力，判定总压降是否超许用值", style: "td" }, { f: "=COUNTIF('02_管流压降'!P4:P8,\"OK\")", style: "cnt" }, { f: "=COUNTA('02_管流压降'!A4:A8)", style: "cnt" }, { f: "=IF(E6=0,\"\",IF(D6=E6,\"全部通过\",\"有 \"&(E6-D6)&\" 项需复核\"))", style: "jud" }],
    [{ v: 3, style: "cnt" }, { v: "03_壁厚与耐压", style: "tdb" }, { v: "内压圆筒最小壁厚、许用压力、爆破比（壁厚 + 爆破双判定）", style: "td" }, { f: "=COUNTIFS('03_壁厚与耐压'!M4:M7,\"OK\",'03_壁厚与耐压'!R4:R7,\"OK\")", style: "cnt" }, { f: "=COUNTA('03_壁厚与耐压'!A4:A7)", style: "cnt" }, { f: "=IF(E7=0,\"\",IF(D7=E7,\"全部通过\",\"有 \"&(E7-D7)&\" 项需复核\"))", style: "jud" }],
    [{ v: 4, style: "cnt" }, { v: "04_O圈密封槽", style: "tdb" }, { v: "压缩率、填充率、挤出间隙三重判定", style: "td" }, { f: "=COUNTIF('04_O圈密封槽'!Q4:Q7,\"OK\")", style: "cnt" }, { f: "=COUNTA('04_O圈密封槽'!A4:A7)", style: "cnt" }, { f: "=IF(E8=0,\"\",IF(D8=E8,\"全部通过\",\"有 \"&(E8-D8)&\" 项需复核\"))", style: "jud" }],
    [{ v: 5, style: "cnt" }, { v: "05_螺栓预紧", style: "tdb" }, { v: "扭矩→预紧力→压溃与螺纹剪切校核，给出需求啮合长度", style: "td" }, { f: "=COUNTIFS('05_螺栓预紧'!I4:I6,\"OK\",'05_螺栓预紧'!N4:N6,\"OK\")", style: "cnt" }, { f: "=COUNTA('05_螺栓预紧'!A4:A6)", style: "cnt" }, { f: "=IF(E9=0,\"\",IF(D9=E9,\"全部通过\",\"有 \"&(E9-D9)&\" 项需复核\"))", style: "jud" }],
    [{ v: 6, style: "cnt" }, { v: "06_公差链与热膨胀", style: "tdb" }, { v: "WC/RSS 公差链、异种材料相对位移判定", style: "td" }, { f: "=IF('06_公差链与热膨胀'!B14=\"OK\",1,0)+IF('06_公差链与热膨胀'!B26=\"OK\",1,0)", style: "cnt" }, { v: 2, style: "cnt" }, { f: "=IF(E10=0,\"\",IF(D10=E10,\"全部通过\",\"有 \"&(E10-D10)&\" 项需复核\"))", style: "jud" }],
    [{ v: "综合结论", style: "sumlbl" }, null, null, { f: "=SUM(D5:D10)", style: "summ2" }, { f: "=SUM(E5:E10)", style: "summ2" }, { f: "=IF(D11=E11,\"全部通过\",\"有 \"&(E11-D11)&\" 项需复核\")", style: "res" }],
    [null, null, null, null, null, null],
    [{ v: "建议使用顺序", style: "sec" }, null, null, null, null, null],
    [{ v: "① 01 流道口径 → ② 02 管流压降 → ③ 03 壁厚与耐压 → ④ 04 O 圈密封槽 → ⑤ 05 螺栓预紧 → ⑥ 06 公差链与热膨胀 → 回本页看综合结论", style: "td" }, null, null, null, null, null],
    [{ v: "对应知识库：10/08《尺寸设计逻辑与关键计算》（五组算例的出处）；10/07《材料选型逻辑与介质相容性》（σb、α、密封材质等取值口径）；30_失效案例库/10_分析方法/02《部件失效模式库》（反查失效模式）。注：示例数据各表各保留 1 行 FAIL 作演示（含 06 的铝-钢相对位移 0.33 mm 超 0.20 mm 允许值），替换为真实输入后判定与综合结论自动更新。", style: "td" }, null, null, null, null, null],
    [{ v: "免责声明：本表为 B 级工程估算/校核辅助工具，不替代压力容器规范计算、FEA、供应商 TDS 与法规试验；判定结果须由设计、工艺、质量三方复核后方可用于冻结。", style: "td" }, null, null, null, null, null]
  ],
  conditionalFormats: judgeCF("F5:F10")
};

/* ============================ 01 流道口径 ============================ */
const h01 = ["位置", "质量流量 ṁ (kg/s)", "密度 ρ (kg/m³)", "并联通道数 n", "设计流速 w (m/s)", "流速下限 (m/s)", "流速上限 (m/s)", "计算面积 (mm²)", "计算内径 (mm)", "选定内径 (mm)", "实际流速 (m/s)", "判定", "备注"];
const d01 = [
  ["吸气主管", 0.03, 15, 1, 8, 5, 12, 18, "示例：约 5~6 kW 制热量级"],
  ["排气主管", 0.03, 90, 1, 15, 10, 20, 6, "示例：注意脉动与 NVH"],
  ["液管", 0.03, 1100, 1, 1.0, 0.5, 1.5, 6, "示例：防闪发"],
  ["补气支路", 0.005, 40, 1, 10, 5, 20, 3, "示例：补气量级 1/6~1/5 主流量"],
  ["水侧主管（10 L/min）", 0.1667, 1050, 1, 1.2, 0.5, 1.5, 14, "示例：50% 乙二醇"],
  ["水侧支路（示例·超速）", 0.083, 1050, 1, 1.2, 0.5, 1.5, 8, "演示 FAIL：φ8 走 5 L/min 超 1.5 m/s"]
];
const s01 = {
  name: "01_流道口径",
  styles: baseStyles,
  columns: { A: 24, B: 12, C: 11, D: 11, E: 12, F: 10, G: 10, H: 12, I: 12, J: 11, K: 12, L: 9, M: 34 },
  rowHeights: { "1": 26, "2": 34, "3": 46, "11": 30, "12": 30 },
  merges: ["A1:M1", "A2:M2", "A11:M11", "A12:M12"],
  rows: [
    [{ v: "01 流道口径计算（质量流量 → 设计流速 → 内径 → 实际流速校核）", style: "title" }, null, null, null, null, null, null, null, null, null, null, null, null],
    [{ v: "填写浅黄色格：质量流量、密度、并联通道数、设计流速与流速上下限；在「选定内径」填圆整后的标准内径。示例数据可直接覆盖。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null],
    h01.map((h) => ({ v: h, style: "th" }))
  ],
  conditionalFormats: judgeCF("L4:L9")
};
d01.forEach((d, i) => {
  const r = 4 + i;
  s01.rows.push([
    { v: d[0], style: "txt" }, { v: d[1], style: "inp" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" },
    { v: d[4], style: "inp" }, { v: d[5], style: "inp" }, { v: d[6], style: "inp" },
    { f: `=IF(OR($B${r}="",$C${r}="",$D${r}="",$E${r}="",$C${r}=0,$D${r}=0,$E${r}=0),"",$B${r}/$C${r}/$D${r}/$E${r}*1000000)`, style: "c1" },
    { f: `=IF(OR(H${r}="",H${r}<=0),"",SQRT(4*H${r}/PI()))`, style: "c2" },
    { v: d[7], style: "inp" },
    { f: `=IF(OR($J${r}="",$J${r}<=0,$B${r}="",$C${r}="",$D${r}=0,$C${r}=0),"",$B${r}/($C${r}*$D${r})/(PI()*$J${r}^2/4/1000000))`, style: "c2" },
    { f: `=IF(OR($J${r}="",$J${r}<=0,K${r}=""),"待定",IF(AND(K${r}>=$F${r},K${r}<=$G${r}),"OK","FAIL"))`, style: "jud" },
    { v: d[8], style: "td" }
  ]);
});
s01.rows.push(
  [{ v: "公式：H = ṁ/(ρ·n·w_design)×10⁶；I = √(4H/π)；K = ṁ/(ρ·n·A_选定)；判定：下限 ≤ K ≤ 上限 为 OK（灰格自动算，勿改）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "提示：① 吸气口径须再按额定流量的 20% 复算回油流速（低压低流时易低于 3 m/s）；② 水侧 >1.5 m/s 冲刷腐蚀风险上升；③ 铸造流道最小尺寸按供应商工艺能力（通常 4~6 mm 量级）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null]
);

/* ============================ 02 管流压降 ============================ */
const h02 = ["段名称", "质量流量 ṁ (kg/s)", "密度 ρ (kg/m³)", "动力粘度 μ (mPa·s)", "内径 d (mm)", "并联数 n", "流速 v (m/s)", "雷诺数 Re", "摩阻系数 f", "直管长度 L (mm)", "局部阻力系数 Σζ", "直管压降 (kPa)", "局部压降 (kPa)", "总压降 (kPa)", "许用压降 (kPa)", "判定", "备注"];
const d02 = [
  ["吸气主管", 0.03, 15, 0.011, 18, 1, 1500, 2.5, 3.0, "R134a 蒸气 μ 量级"],
  ["排气主管", 0.03, 90, 0.014, 6, 1, 800, 3.0, 30.0, "高压气 μ 量级；局部阻力占主导"],
  ["液管", 0.03, 1100, 0.27, 6, 1, 1200, 4.0, 8.0, "液 R134a 0℃ 量级"],
  ["水侧主管", 0.1667, 1050, 2.5, 14, 1, 2000, 6.0, 10.0, "50% 乙二醇 40℃ 量级"],
  ["水侧支路（示例·超压）", 0.083, 1050, 2.5, 8, 1, 1000, 3.0, 2.0, "演示 FAIL：φ8 支路压降超许用"]
];
const s02 = {
  name: "02_管流压降",
  styles: baseStyles,
  columns: { A: 24, B: 11, C: 10, D: 12, E: 9, F: 8, G: 9, H: 10, I: 9, J: 11, K: 12, L: 11, M: 10, N: 10, O: 11, P: 9, Q: 30 },
  rowHeights: { "1": 26, "2": 44, "3": 46, "10": 44, "11": 30 },
  merges: ["A1:Q1", "A2:Q2", "A10:Q10", "A11:Q11"],
  rows: [
    [{ v: "02 管流压降估算（Darcy-Weisbach + 局部阻力）", style: "title" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    [{ v: "填浅黄色格：ṁ、ρ、μ、内径、并联数、直管长、Σζ、许用压降。μ 单位 mPa·s（水 20℃≈1.0；50% 乙二醇 40℃≈2.0~3.5；R134a 蒸气≈0.011）。f：Re<2300 取 64/Re，否则按光滑管 Blasius 0.3164/Re^0.25。示例值可直接覆盖。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    h02.map((h) => ({ v: h, style: "th" }))
  ],
  conditionalFormats: judgeCF("P4:P8")
};
d02.forEach((d, i) => {
  const r = 4 + i;
  s02.rows.push([
    { v: d[0], style: "txt" }, { v: d[1], style: "inp" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" },
    { v: d[4], style: "inp" }, { v: d[5], style: "inp" },
    { f: `=IF(OR($B${r}="",$C${r}="",$E${r}="",$F${r}="",$C${r}=0,$E${r}=0,$F${r}=0),"",$B${r}/($C${r}*$F${r})/(PI()*$E${r}^2/4/1000000))`, style: "c2" },
    { f: `=IF(OR(G${r}="",$C${r}="",$E${r}="",$D${r}="",$D${r}=0),"",$C${r}*G${r}*($E${r}/1000)/($D${r}/1000))`, style: "c0" },
    { f: `=IF(OR(H${r}="",H${r}<=0),"",IF(H${r}<2300,64/H${r},0.3164/H${r}^0.25))`, style: "c4" },
    { v: d[6], style: "inp" }, { v: d[7], style: "inp" },
    { f: `=IF(OR(G${r}="",I${r}="",$J${r}="",$C${r}="",$E${r}=0),"",I${r}*($J${r}/1000)/($E${r}/1000)*($C${r}*G${r}^2/2)/1000)`, style: "c2" },
    { f: `=IF(OR(G${r}="",$K${r}="",$C${r}=""),"",$K${r}*($C${r}*G${r}^2/2)/1000)`, style: "c2" },
    { f: `=IF(OR(L${r}="",M${r}=""),"",L${r}+M${r})`, style: "c2" },
    { v: d[8], style: "inp" },
    { f: `=IF(OR(N${r}="",$O${r}=""),"待定",IF(N${r}<=$O${r},"OK","FAIL"))`, style: "jud" },
    { v: d[9], style: "td" }
  ]);
});
s02.rows.push(
  [{ v: "公式：v = ṁ/(ρ·n·A)；Re = ρ·v·d/μ；f = 64/Re（层流）或 0.3164/Re^0.25（光滑湍流）；Δp直 = f·(L/d)·(ρv²/2)；Δp局 = Σζ·(ρv²/2)；总压降 = 两者之和。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "适用与提醒：Blasius 适用 Re≈4×10³~10⁵ 的光滑管，粗糙管与接管/阀件须用厂家 ζ 或台架标定；压降换算成「饱和温度当量」后判断对 COP 的影响（经验上吸气侧 1 K 过热损耗约 2%~3% 制冷量，需实测）；本表为 B 级估算，须与 CFX/台架数据对照。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
);

/* ============================ 03 壁厚与耐压 ============================ */
const h03 = ["构件", "材料", "抗拉强度 σb (MPa)", "安全系数 n", "致密/焊接系数 φ", "设计压力 p (MPa)", "内径 D (mm)", "余量 c (mm)", "工艺最小壁厚 (mm)", "计算壁厚 t_min (mm)", "要求壁厚 t_req (mm)", "现有壁厚 t_act (mm)", "判定·壁厚", "许用压力 p_allow (MPa)", "爆破压力 p_burst (MPa)", "爆破比", "目标爆破比", "判定·爆破", "备注"];
const d03 = [
  ["R134a 高压侧阀块", "ADC12", 300, 2.5, 1.0, 4.5, 20, 0.5, 4, 4, 4, "示例：由工艺壁厚控制"],
  ["R744 高压侧腔体", "6082-T6", 290, 2.5, 1.0, 16, 20, 0.5, 4, 4, 4, "示例：须另核压力循环疲劳"],
  ["水路腔体端盖", "ADC12", 300, 2.5, 1.0, 0.3, 30, 0.5, 3.5, 3.5, 4, "示例：水路压力低、工艺控制"],
  ["示例·R744 薄壁管（FAIL）", "6061-T6", 310, 2.5, 1.0, 16, 20, 0.5, 4, 2, 4, "演示 FAIL：t_act 2 mm 不满足"]
];
const s03 = {
  name: "03_壁厚与耐压",
  styles: baseStyles,
  columns: { A: 24, B: 11, C: 11, D: 8, E: 11, F: 11, G: 9, H: 8, I: 11, J: 11, K: 11, L: 11, M: 10, N: 13, O: 13, P: 8, Q: 10, R: 10, S: 30 },
  rowHeights: { "1": 26, "2": 34, "3": 60, "9": 44, "10": 44, "11": 44 },
  merges: ["A1:S1", "A2:S2", "A9:S9", "A10:S10", "A11:S11"],
  rows: [
    [{ v: "03 压力边界壁厚与耐压校核（内压圆筒）", style: "title" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    [{ v: "填浅黄色格：σb、n、φ、p、D（内径）、c、工艺最小壁厚、现有壁厚、目标爆破比。灰色格自动算 t_min、t_req、p_allow、p_burst、爆破比。示例值可直接覆盖。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    h03.map((h) => ({ v: h, style: "th" }))
  ],
  conditionalFormats: [...judgeCF("M4:M7"), ...judgeCF("R4:R7")]
};
d03.forEach((d, i) => {
  const r = 4 + i;
  s03.rows.push([
    { v: d[0], style: "txt" }, { v: d[1], style: "txt" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" }, { v: d[4], style: "inp" },
    { v: d[5], style: "inp" }, { v: d[6], style: "inp" }, { v: d[7], style: "inp" }, { v: d[8], style: "inp" },
    { f: `=IF(OR($C${r}="",$D${r}="",$E${r}="",$F${r}="",$G${r}="",$D${r}=0,$C${r}=0),"",$F${r}*$G${r}/(2*($C${r}/$D${r})*$E${r}-$F${r}))`, style: "c2" },
    { f: `=IF(OR(J${r}="",$I${r}="",$H${r}=""),"",MAX(J${r}+$H${r},$I${r}))`, style: "c2" },
    { v: d[9], style: "inp" },
    { f: `=IF(OR($L${r}="",K${r}=""),"待定",IF($L${r}>=K${r},"OK","FAIL"))`, style: "jud" },
    { f: `=IF(OR($L${r}="",$C${r}="",$D${r}="",$E${r}="",$G${r}="",$D${r}=0),"",2*($C${r}/$D${r})*$E${r}*$L${r}/($G${r}+$L${r}))`, style: "c1" },
    { f: `=IF(OR($L${r}="",$C${r}="",$E${r}="",$G${r}=""),"",2*$C${r}*$E${r}*$L${r}/($G${r}+$L${r}))`, style: "c1" },
    { f: `=IF(OR(O${r}="",$F${r}="",$F${r}=0),"",O${r}/$F${r})`, style: "c1" },
    { v: d[10], style: "inp" },
    { f: `=IF(OR(P${r}="",$Q${r}=""),"待定",IF(P${r}>=$Q${r},"OK","FAIL"))`, style: "jud" },
    { v: d[11], style: "td" }
  ]);
});
s03.rows.push(
  [{ v: "公式：t_min = p·D/(2[σ]φ − p)，其中 [σ] = σb/n；t_req = MAX(t_min + c, 工艺最小壁厚)；p_allow = 2[σ]φ·t_act/(D + t_act)；p_burst = 2σbφ·t_act/(D + t_act)；爆破比 = p_burst/p。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "适用性：公式为薄壁（D/t > 20）解；当 t/D > 0.1 时本表结果偏保守（偏安全），精确值用 Lamé 公式或 FEA 复核。D 取内径，σb 取材料下限（不要用典型值上限）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "提醒：压铸件的致密性系数 φ 须由真空压铸/局部挤压/浸渗过程能力保证；R744 与交变工况须另做压力循环疲劳评估（10/08 §3）；爆破试验按项目/产品标准要求抽样执行。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
);

/* ============================ 04 O圈密封槽 ============================ */
const h04 = ["位置", "O圈线径 d2 (mm)", "目标压缩率 ε", "槽深 h (mm)", "槽宽 b (mm)", "工作压力 p (MPa)", "实际挤出间隙 (mm)", "理论槽深 (mm)", "实际压缩率", "判定·压缩", "O圈截面积 (mm²)", "槽截面积 (mm²)", "填充率", "判定·填充", "许用间隙 (mm)", "判定·间隙", "综合判定", "备注"];
const d04 = [
  ["水路端盖", 2.62, 0.20, 2.10, 3.4, 0.3, 0.15, "示例：b 取 3.4 使填充率≈75%"],
  ["冷媒低压接口", 1.78, 0.20, 1.42, 2.3, 4.5, 0.12, "示例：EXV/低压侧"],
  ["R744 高压接口", 1.78, 0.18, 1.46, 2.4, 16, 0.08, "示例：≥10 MPa 须加挡圈"],
  ["示例·填充超限（FAIL）", 3.53, 0.20, 2.82, 3.8, 0.3, 0.20, "演示 FAIL：填充率 91%"]
];
const s04 = {
  name: "04_O圈密封槽",
  styles: baseStyles,
  columns: { A: 22, B: 12, C: 11, D: 9, E: 9, F: 11, G: 12, H: 10, I: 10, J: 10, K: 11, L: 11, M: 9, N: 10, O: 11, P: 10, Q: 10, R: 30 },
  rowHeights: { "1": 26, "2": 34, "3": 60, "9": 44, "10": 44 },
  merges: ["A1:R1", "A2:R2", "A9:R9", "A10:R10"],
  rows: [
    [{ v: "04 O 圈密封槽校核（压缩率 · 填充率 · 挤出间隙）", style: "title" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    [{ v: "填浅黄色格：线径 d2、目标压缩率、槽深 h、槽宽 b、工作压力 p、实际挤出间隙。判定口径：压缩率 15%~25%、填充率 ≤85%、许用间隙（p<2 MPa→0.20；2~10→0.15；≥10→0.10 mm，按项目规范调整）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    h04.map((h) => ({ v: h, style: "th" }))
  ],
  conditionalFormats: [...judgeCF("J4:J7"), ...judgeCF("N4:N7"), ...judgeCF("P4:P7"), ...judgeCF("Q4:Q7")]
};
d04.forEach((d, i) => {
  const r = 4 + i;
  s04.rows.push([
    { v: d[0], style: "txt" }, { v: d[1], style: "inp" }, { v: d[2], style: "pctin" }, { v: d[3], style: "inp" }, { v: d[4], style: "inp" },
    { v: d[5], style: "inp" }, { v: d[6], style: "inp" },
    { f: `=IF(OR($B${r}="",$C${r}=""),"",$B${r}*(1-$C${r}))`, style: "c2" },
    { f: `=IF(OR($B${r}="",$D${r}="",$B${r}=0),"",($B${r}-$D${r})/$B${r})`, style: "pct" },
    { f: `=IF(I${r}="","待定",IF(AND(I${r}>=0.15,I${r}<=0.25),"OK","FAIL"))`, style: "jud" },
    { f: `=IF($B${r}="","",PI()*$B${r}^2/4)`, style: "c2" },
    { f: `=IF(OR($D${r}="",$E${r}=""),"",$D${r}*$E${r})`, style: "c2" },
    { f: `=IF(OR(K${r}="",L${r}="",L${r}=0),"",K${r}/L${r})`, style: "pct" },
    { f: `=IF(M${r}="","待定",IF(M${r}<=0.85,"OK","FAIL"))`, style: "jud" },
    { f: `=IF($F${r}="","",IF($F${r}<2,0.2,IF($F${r}<10,0.15,0.1)))`, style: "c2" },
    { f: `=IF(OR($G${r}="",O${r}=""),"待定",IF($G${r}<=O${r},"OK","FAIL"))`, style: "jud" },
    { f: `=IF(OR(J${r}="FAIL",N${r}="FAIL",P${r}="FAIL"),"FAIL",IF(OR(J${r}="待定",N${r}="待定",P${r}="待定"),"待定","OK"))`, style: "jud" },
    { v: d[7], style: "td" }
  ]);
});
s04.rows.push(
  [{ v: "公式：理论槽深 = d2·(1−ε)；实际压缩率 = (d2−h)/d2；O 圈面积 = π·d2²/4；槽面积 = h·b；填充率 = O 圈面积/槽面积；许用间隙按压力分档自动取值。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "提醒：① 槽深公差 0.05 mm ≈ 压缩率 2 个百分点，图上必须给公差；② 溶胀率高的介质（R1234yf/PAG）要把填充率控制在 ≤75%~80%；③ 高压侧（R744）须配挡圈/金属对金属密封，本表不能替代供应商密封设计手册（如 Parker/ISO 3601 体系）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
);

/* ============================ 05 螺栓预紧 ============================ */
const h05 = ["位置", "公称直径 d (mm)", "拧紧扭矩 T (N·m)", "扭矩系数 K", "预紧力 F (kN)", "压紧接触面积 (mm²)", "许用压应力 (MPa)", "压应力 (MPa)", "判定·压溃", "螺纹许用剪应力 τ (MPa)", "现有啮合长度 L (mm)", "螺纹剪切面积 (mm²)", "剪切应力 (MPa)", "判定·剪切", "需求啮合长度 L_req (mm)", "备注"];
const d05 = [
  ["M6 8.8 阀块端盖（直接攻丝）", 6, 10, 0.2, 150, 150, 75, 12, "示例：L_req≈2d"],
  ["M8 8.8 阀块端盖", 8, 22, 0.2, 260, 150, 75, 16, "示例：扭矩与啮合需同时满足"],
  ["示例·扭矩过大（FAIL）", 6, 14, 0.2, 120, 150, 75, 9, "演示 FAIL：剪切应力超许用"]
];
const s05 = {
  name: "05_螺栓预紧",
  styles: baseStyles,
  columns: { A: 26, B: 11, C: 11, D: 9, E: 11, F: 12, G: 11, H: 10, I: 10, J: 13, K: 12, L: 12, M: 11, N: 10, O: 13, P: 30 },
  rowHeights: { "1": 26, "2": 44, "3": 60, "8": 44, "9": 44 },
  merges: ["A1:P1", "A2:P2", "A8:P8", "A9:P9"],
  rows: [
    [{ v: "05 螺栓预紧与螺纹校核（扭矩 → 预紧力 → 压溃 / 剪切 / 啮合长度）", style: "title" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    [{ v: "填浅黄色格：螺栓直径、扭矩、扭矩系数 K（干态钢-铝≈0.20，镀层/润滑后须修正）、压紧面积、许用压应力、螺纹许用剪应力、现有啮合长度。灰色格自动算预紧力、应力、需求啮合长度。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    h05.map((h) => ({ v: h, style: "th" }))
  ],
  conditionalFormats: [...judgeCF("I4:I6"), ...judgeCF("N4:N6")]
};
d05.forEach((d, i) => {
  const r = 4 + i;
  s05.rows.push([
    { v: d[0], style: "txt" }, { v: d[1], style: "inp" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" },
    { f: `=IF(OR($B${r}="",$C${r}="",$D${r}="",$B${r}=0,$D${r}=0),"",$C${r}/($D${r}*$B${r}))`, style: "c2" },
    { v: d[4], style: "inp" }, { v: d[5], style: "inp" },
    { f: `=IF(OR(E${r}="",$F${r}="",$F${r}=0),"",E${r}*1000/$F${r})`, style: "c1" },
    { f: `=IF(OR(H${r}="",$G${r}=""),"待定",IF(H${r}<=$G${r},"OK","FAIL"))`, style: "jud" },
    { v: d[6], style: "inp" }, { v: d[7], style: "inp" },
    { f: `=IF(OR($B${r}="",$K${r}=""),"",PI()*$B${r}*$K${r}*0.5)`, style: "c1" },
    { f: `=IF(OR(E${r}="",L${r}="",L${r}=0),"",E${r}*1000/L${r})`, style: "c1" },
    { f: `=IF(OR(M${r}="",$J${r}=""),"待定",IF(M${r}<=$J${r},"OK","FAIL"))`, style: "jud" },
    { f: `=IF(OR(E${r}="",$B${r}="",$J${r}="",$J${r}=0,$B${r}=0),"",2*E${r}*1000/(PI()*$B${r}*$J${r}))`, style: "c2" },
    { v: d[8], style: "td" }
  ]);
});
s05.rows.push(
  [{ v: "公式：F = T/(K·d)（d 用 m 时得 N，本表按 d 用 mm 已折算，结果 kN）；压应力 = F/A接触；剪切面积 ≈ π·d·L/2；τ = F/A剪切；L_req = 2F/(π·d·[τ])，已含 2 倍安全裕度（与许用剪应力口径配合）。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
  [{ v: "提醒：① 许用值按项目/材料手册取（压铸铝挤压许用远低于钢，务必用大垫圈或加厚凸台）；② 铝件频繁拆装改用钢丝螺套/镶套并重新核算 L；③ 温度循环会改变预紧力，关键密封连接须按 ±40~120℃ 复核并规定复紧；④ 拧紧顺序与扭矩记录见 50/03 装配篇。", style: "note" }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
);

/* ============================ 06 公差链与热膨胀 ============================ */
const d06a = [
  ["密封槽深 h", 2.10, 0.03, -0.03, "10/08 算例 C：h = 2.10"],
  ["配合凸台高度", 3.00, 0.05, -0.05, "机加面高度"],
  ["O 圈线径 d2", 2.62, 0.08, -0.08, "按 ISO 3601 类公差量级，待核实"],
  ["壳体平面度", 0.00, 0.05, 0.00, "单向公差，取半宽"],
  ["装配垫片厚", 0.50, 0.02, -0.02, "如适用"],
  ["焊接/钎焊变形", 0.00, 0.04, -0.04, "焊后加工可减小"]
];
const d06b = [
  ["铝壳（6061 类）", "铝合金", 23.6, 200, 140, "示例：-40↔+120℃ 量级"],
  ["钢螺栓（8.8 级）", "钢", 11.7, 200, 140, "示例：与铝件同温差"],
  ["注塑件（流动方向）", "PA66-GF30", 30, 100, 100, "玻纤取向，待核实"],
  ["注塑件（垂直方向）", "PA66-GF30", 80, 100, 100, "约为流动方向 2~3 倍，待核实"],
  ["不锈钢管（304 类）", "不锈钢", 17.3, 500, 140, "示例"]
];

const r06 = [];
r06[0] = [{ v: "06 公差链与热膨胀校核", style: "title" }, null, null, null, null, null, null];
r06[1] = [{ v: "A 区填各组成环的名义尺寸与上下偏差（例：+0.03/−0.03），半公差自动算；B 区填材料线膨胀系数 α、长度 L、温差 ΔT。示例值可直接覆盖。", style: "note" }, null, null, null, null, null, null];
r06[2] = [{ v: "A. 尺寸链校核（功能尺寸 = 各组成环累加）", style: "sec" }, null, null, null, null, null, null];
r06[3] = ["组成环", "名义尺寸 (mm)", "上偏差 (mm)", "下偏差 (mm)", "半公差 ± (mm)", "说明"].map((h) => ({ v: h, style: "th" })).concat([null]);
d06a.forEach((d, i) => {
  const r = 5 + i;
  r06[r - 1] = [
    { v: d[0], style: "txt" }, { v: d[1], style: "inp" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" },
    { f: `=IF(OR(C${r}="",D${r}=""),"",(C${r}-D${r})/2)`, style: "c3" },
    { v: d[4], style: "td" }, null
  ];
});
r06[10] = [{ v: "WC 最坏情况总公差 ± (mm)", style: "sumlbl" }, { f: "=SUM(E5:E10)", style: "summ" }, null, null, null, null, null];
r06[11] = [{ v: "RSS 统计法总公差 ± (mm)", style: "sumlbl" }, { f: "=SQRT(SUMSQ(E5:E10))", style: "summ" }, null, null, null, null, null];
r06[12] = [{ v: "功能允许总公差 ± (mm)（输入）", style: "sumlbl" }, { v: 0.25, style: "inp" }, null, null, null, null, null];
r06[13] = [{ v: "判定 · WC（放行口径）", style: "sumlbl" }, { f: `=IF(OR(B11="",B13=""),"待定",IF(B11<=B13,"OK","FAIL"))`, style: "jud" }, null, null, null, null, null];
r06[14] = [{ v: "判定 · RSS（仅参考，不作放行）", style: "sumlbl" }, { f: `=IF(OR(B12="",B13=""),"待定",IF(B12<=B13,"OK","FAIL"))`, style: "jud" }, null, null, null, null, null];
r06[15] = [null, null, null, null, null, null, null];
r06[16] = [{ v: "B. 热膨胀与异种材料相对位移（ΔL = α·L·ΔT）", style: "sec" }, null, null, null, null, null, null];
r06[17] = ["构件", "材料", "α (10⁻⁶/K)", "L (mm)", "ΔT (K)", "自由膨胀 ΔL (mm)", "说明"].map((h, j) => ({ v: h, style: "th" }));
d06b.forEach((d, i) => {
  const r = 19 + i;
  r06[r - 1] = [
    { v: d[0], style: "txt" }, { v: d[1], style: "txt" }, { v: d[2], style: "inp" }, { v: d[3], style: "inp" }, { v: d[4], style: "inp" },
    { f: `=IF(OR(C${r}="",D${r}="",E${r}=""),"",C${r}*D${r}*E${r}/1000000)`, style: "c3" },
    { v: d[5], style: "td" }
  ];
});
r06[23] = [{ v: "铝件 − 钢件 相对位移 (mm)", style: "sumlbl" }, { f: `=IF(OR(F19="",F20=""),"",F19-F20)`, style: "summ" }, null, null, null, null, null];
r06[24] = [{ v: "允许相对滑移 / 补偿量 (mm)（输入）", style: "sumlbl" }, { v: 0.2, style: "inp" }, null, null, null, null, null];
r06[25] = [{ v: "判定 · 相对位移", style: "sumlbl" }, { f: `=IF(OR(B24="",B25=""),"待定",IF(ABS(B24)<=B25,"OK","FAIL"))`, style: "jud" }, null, null, null, null, null];
r06[26] = [null, null, null, null, null, null, null];
r06[27] = [{ v: "公式：半公差 = (上偏差 − 下偏差)/2；WC = Σ半公差；RSS = √Σ(半公差²)；ΔL = α·L·ΔT。放行看 WC（功能尺寸必须按最坏情况判定），RSS 只用于评估装配率与成本。", style: "note" }, null, null, null, null, null, null];
r06[28] = [{ v: "提醒：① 异种材料（铝 23.6 对钢 11.7）在 ΔT=140 K、200 mm 上相对位移约 0.33 mm，已相当于一个 O 圈的压缩量级 → 需浮动孔/长圆孔或同材料配对；② 玻纤增强塑料 CTE 方向性（3×10⁻⁵ 对 8×10⁻⁵）决定注塑密封槽的真实变形；③ 本表为线弹性估算，蠕变/松弛需另按材料长期数据评估。", style: "note" }, null, null, null, null, null, null];

const s06 = {
  name: "06_公差链与热膨胀",
  styles: baseStyles,
  columns: { A: 32, B: 16, C: 13, D: 12, E: 12, F: 16, G: 32 },
  rowHeights: { "1": 26, "2": 34, "3": 22, "4": 30, "17": 22, "18": 30, "28": 44, "29": 44 },
  merges: ["A1:G1", "A2:G2", "A3:G3", "A17:G17", "A28:G28", "A29:G29"],
  rows: r06,
  conditionalFormats: [...judgeCF("B14:B15"), ...judgeCF("B26")]
};

/* ============================ 输出 ============================ */
export default { sheets: [s00, s01, s02, s03, s04, s05, s06] };
