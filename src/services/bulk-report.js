'use strict';

// Bulk reporting fixture (>1,050 lines) to verify PRIX Free-tier diff limit gating.
const REPORT_HANDLERS = {};
function formatReportRow_1(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-1', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-1'] = formatReportRow_1;
function formatReportRow_2(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-2', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-2'] = formatReportRow_2;
function formatReportRow_3(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-3', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-3'] = formatReportRow_3;
function formatReportRow_4(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-4', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-4'] = formatReportRow_4;
function formatReportRow_5(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-5', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-5'] = formatReportRow_5;
function formatReportRow_6(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-6', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-6'] = formatReportRow_6;
function formatReportRow_7(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-7', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-7'] = formatReportRow_7;
function formatReportRow_8(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-8', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-8'] = formatReportRow_8;
function formatReportRow_9(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-9', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-9'] = formatReportRow_9;
function formatReportRow_10(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-10', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-10'] = formatReportRow_10;
function formatReportRow_11(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-11', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-11'] = formatReportRow_11;
function formatReportRow_12(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-12', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-12'] = formatReportRow_12;
function formatReportRow_13(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-13', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-13'] = formatReportRow_13;
function formatReportRow_14(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-14', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-14'] = formatReportRow_14;
function formatReportRow_15(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-15', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-15'] = formatReportRow_15;
function formatReportRow_16(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-16', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-16'] = formatReportRow_16;
function formatReportRow_17(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-17', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-17'] = formatReportRow_17;
function formatReportRow_18(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-18', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-18'] = formatReportRow_18;
function formatReportRow_19(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-19', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-19'] = formatReportRow_19;
function formatReportRow_20(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-20', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-20'] = formatReportRow_20;
function formatReportRow_21(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-21', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-21'] = formatReportRow_21;
function formatReportRow_22(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-22', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-22'] = formatReportRow_22;
function formatReportRow_23(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-23', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-23'] = formatReportRow_23;
function formatReportRow_24(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-24', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-24'] = formatReportRow_24;
function formatReportRow_25(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-25', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-25'] = formatReportRow_25;
function formatReportRow_26(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-26', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-26'] = formatReportRow_26;
function formatReportRow_27(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-27', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-27'] = formatReportRow_27;
function formatReportRow_28(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-28', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-28'] = formatReportRow_28;
function formatReportRow_29(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-29', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-29'] = formatReportRow_29;
function formatReportRow_30(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-30', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-30'] = formatReportRow_30;
function formatReportRow_31(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-31', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-31'] = formatReportRow_31;
function formatReportRow_32(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-32', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-32'] = formatReportRow_32;
function formatReportRow_33(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-33', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-33'] = formatReportRow_33;
function formatReportRow_34(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-34', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-34'] = formatReportRow_34;
function formatReportRow_35(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-35', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-35'] = formatReportRow_35;
function formatReportRow_36(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-36', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-36'] = formatReportRow_36;
function formatReportRow_37(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-37', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-37'] = formatReportRow_37;
function formatReportRow_38(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-38', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-38'] = formatReportRow_38;
function formatReportRow_39(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-39', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-39'] = formatReportRow_39;
function formatReportRow_40(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-40', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-40'] = formatReportRow_40;
function formatReportRow_41(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-41', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-41'] = formatReportRow_41;
function formatReportRow_42(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-42', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-42'] = formatReportRow_42;
function formatReportRow_43(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-43', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-43'] = formatReportRow_43;
function formatReportRow_44(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-44', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-44'] = formatReportRow_44;
function formatReportRow_45(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-45', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-45'] = formatReportRow_45;
function formatReportRow_46(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-46', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-46'] = formatReportRow_46;
function formatReportRow_47(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-47', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-47'] = formatReportRow_47;
function formatReportRow_48(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-48', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-48'] = formatReportRow_48;
function formatReportRow_49(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-49', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-49'] = formatReportRow_49;
function formatReportRow_50(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-50', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-50'] = formatReportRow_50;
function formatReportRow_51(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-51', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-51'] = formatReportRow_51;
function formatReportRow_52(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-52', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-52'] = formatReportRow_52;
function formatReportRow_53(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-53', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-53'] = formatReportRow_53;
function formatReportRow_54(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-54', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-54'] = formatReportRow_54;
function formatReportRow_55(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-55', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-55'] = formatReportRow_55;
function formatReportRow_56(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-56', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-56'] = formatReportRow_56;
function formatReportRow_57(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-57', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-57'] = formatReportRow_57;
function formatReportRow_58(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-58', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-58'] = formatReportRow_58;
function formatReportRow_59(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-59', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-59'] = formatReportRow_59;
function formatReportRow_60(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-60', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-60'] = formatReportRow_60;
function formatReportRow_61(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-61', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-61'] = formatReportRow_61;
function formatReportRow_62(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-62', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-62'] = formatReportRow_62;
function formatReportRow_63(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-63', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-63'] = formatReportRow_63;
function formatReportRow_64(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-64', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-64'] = formatReportRow_64;
function formatReportRow_65(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-65', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-65'] = formatReportRow_65;
function formatReportRow_66(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-66', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-66'] = formatReportRow_66;
function formatReportRow_67(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-67', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-67'] = formatReportRow_67;
function formatReportRow_68(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-68', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-68'] = formatReportRow_68;
function formatReportRow_69(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-69', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-69'] = formatReportRow_69;
function formatReportRow_70(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-70', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-70'] = formatReportRow_70;
function formatReportRow_71(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-71', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-71'] = formatReportRow_71;
function formatReportRow_72(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-72', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-72'] = formatReportRow_72;
function formatReportRow_73(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-73', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-73'] = formatReportRow_73;
function formatReportRow_74(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-74', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-74'] = formatReportRow_74;
function formatReportRow_75(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-75', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-75'] = formatReportRow_75;
function formatReportRow_76(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-76', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-76'] = formatReportRow_76;
function formatReportRow_77(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-77', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-77'] = formatReportRow_77;
function formatReportRow_78(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-78', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-78'] = formatReportRow_78;
function formatReportRow_79(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-79', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-79'] = formatReportRow_79;
function formatReportRow_80(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-80', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-80'] = formatReportRow_80;
function formatReportRow_81(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-81', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-81'] = formatReportRow_81;
function formatReportRow_82(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-82', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-82'] = formatReportRow_82;
function formatReportRow_83(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-83', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-83'] = formatReportRow_83;
function formatReportRow_84(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-84', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-84'] = formatReportRow_84;
function formatReportRow_85(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-85', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-85'] = formatReportRow_85;
function formatReportRow_86(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-86', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-86'] = formatReportRow_86;
function formatReportRow_87(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-87', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-87'] = formatReportRow_87;
function formatReportRow_88(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-88', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-88'] = formatReportRow_88;
function formatReportRow_89(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-89', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-89'] = formatReportRow_89;
function formatReportRow_90(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-90', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-90'] = formatReportRow_90;
function formatReportRow_91(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-91', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-91'] = formatReportRow_91;
function formatReportRow_92(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-92', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-92'] = formatReportRow_92;
function formatReportRow_93(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-93', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-93'] = formatReportRow_93;
function formatReportRow_94(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-94', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-94'] = formatReportRow_94;
function formatReportRow_95(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-95', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-95'] = formatReportRow_95;
function formatReportRow_96(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-96', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-96'] = formatReportRow_96;
function formatReportRow_97(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-97', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-97'] = formatReportRow_97;
function formatReportRow_98(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-98', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-98'] = formatReportRow_98;
function formatReportRow_99(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-99', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-99'] = formatReportRow_99;
function formatReportRow_100(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-100', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-100'] = formatReportRow_100;
function formatReportRow_101(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-101', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-101'] = formatReportRow_101;
function formatReportRow_102(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-102', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-102'] = formatReportRow_102;
function formatReportRow_103(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-103', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-103'] = formatReportRow_103;
function formatReportRow_104(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-104', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-104'] = formatReportRow_104;
function formatReportRow_105(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-105', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-105'] = formatReportRow_105;
function formatReportRow_106(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-106', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-106'] = formatReportRow_106;
function formatReportRow_107(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-107', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-107'] = formatReportRow_107;
function formatReportRow_108(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-108', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-108'] = formatReportRow_108;
function formatReportRow_109(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-109', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-109'] = formatReportRow_109;
function formatReportRow_110(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-110', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-110'] = formatReportRow_110;
function formatReportRow_111(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-111', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-111'] = formatReportRow_111;
function formatReportRow_112(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-112', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-112'] = formatReportRow_112;
function formatReportRow_113(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-113', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-113'] = formatReportRow_113;
function formatReportRow_114(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-114', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-114'] = formatReportRow_114;
function formatReportRow_115(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-115', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-115'] = formatReportRow_115;
function formatReportRow_116(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-116', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-116'] = formatReportRow_116;
function formatReportRow_117(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-117', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-117'] = formatReportRow_117;
function formatReportRow_118(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-118', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-118'] = formatReportRow_118;
function formatReportRow_119(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-119', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-119'] = formatReportRow_119;
function formatReportRow_120(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-120', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-120'] = formatReportRow_120;
function formatReportRow_121(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-121', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-121'] = formatReportRow_121;
function formatReportRow_122(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-122', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-122'] = formatReportRow_122;
function formatReportRow_123(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-123', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-123'] = formatReportRow_123;
function formatReportRow_124(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-124', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-124'] = formatReportRow_124;
function formatReportRow_125(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-125', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-125'] = formatReportRow_125;
function formatReportRow_126(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-126', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-126'] = formatReportRow_126;
function formatReportRow_127(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-127', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-127'] = formatReportRow_127;
function formatReportRow_128(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-128', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-128'] = formatReportRow_128;
function formatReportRow_129(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-129', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-129'] = formatReportRow_129;
function formatReportRow_130(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-130', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-130'] = formatReportRow_130;
function formatReportRow_131(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-131', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-131'] = formatReportRow_131;
function formatReportRow_132(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-132', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-132'] = formatReportRow_132;
function formatReportRow_133(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-133', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-133'] = formatReportRow_133;
function formatReportRow_134(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-134', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-134'] = formatReportRow_134;
function formatReportRow_135(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-135', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-135'] = formatReportRow_135;
function formatReportRow_136(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-136', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-136'] = formatReportRow_136;
function formatReportRow_137(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-137', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-137'] = formatReportRow_137;
function formatReportRow_138(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-138', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-138'] = formatReportRow_138;
function formatReportRow_139(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-139', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-139'] = formatReportRow_139;
function formatReportRow_140(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-140', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-140'] = formatReportRow_140;
function formatReportRow_141(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-141', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-141'] = formatReportRow_141;
function formatReportRow_142(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-142', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-142'] = formatReportRow_142;
function formatReportRow_143(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-143', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-143'] = formatReportRow_143;
function formatReportRow_144(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-144', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-144'] = formatReportRow_144;
function formatReportRow_145(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-145', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-145'] = formatReportRow_145;
function formatReportRow_146(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-146', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-146'] = formatReportRow_146;
function formatReportRow_147(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-147', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-147'] = formatReportRow_147;
function formatReportRow_148(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-148', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-148'] = formatReportRow_148;
function formatReportRow_149(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-149', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-149'] = formatReportRow_149;
function formatReportRow_150(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-150', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-150'] = formatReportRow_150;
function formatReportRow_151(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-151', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-151'] = formatReportRow_151;
function formatReportRow_152(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-152', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-152'] = formatReportRow_152;
function formatReportRow_153(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-153', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-153'] = formatReportRow_153;
function formatReportRow_154(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-154', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-154'] = formatReportRow_154;
function formatReportRow_155(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-155', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-155'] = formatReportRow_155;
function formatReportRow_156(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-156', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-156'] = formatReportRow_156;
function formatReportRow_157(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-157', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-157'] = formatReportRow_157;
function formatReportRow_158(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-158', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-158'] = formatReportRow_158;
function formatReportRow_159(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-159', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-159'] = formatReportRow_159;
function formatReportRow_160(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-160', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-160'] = formatReportRow_160;
function formatReportRow_161(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-161', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-161'] = formatReportRow_161;
function formatReportRow_162(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-162', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-162'] = formatReportRow_162;
function formatReportRow_163(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-163', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-163'] = formatReportRow_163;
function formatReportRow_164(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-164', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-164'] = formatReportRow_164;
function formatReportRow_165(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-165', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-165'] = formatReportRow_165;
function formatReportRow_166(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-166', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-166'] = formatReportRow_166;
function formatReportRow_167(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-167', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-167'] = formatReportRow_167;
function formatReportRow_168(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-168', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-168'] = formatReportRow_168;
function formatReportRow_169(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-169', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-169'] = formatReportRow_169;
function formatReportRow_170(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-170', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-170'] = formatReportRow_170;
function formatReportRow_171(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-171', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-171'] = formatReportRow_171;
function formatReportRow_172(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-172', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-172'] = formatReportRow_172;
function formatReportRow_173(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-173', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-173'] = formatReportRow_173;
function formatReportRow_174(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-174', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-174'] = formatReportRow_174;
function formatReportRow_175(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-175', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-175'] = formatReportRow_175;
function formatReportRow_176(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-176', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-176'] = formatReportRow_176;
function formatReportRow_177(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-177', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-177'] = formatReportRow_177;
function formatReportRow_178(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-178', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-178'] = formatReportRow_178;
function formatReportRow_179(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-179', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-179'] = formatReportRow_179;
function formatReportRow_180(row) {
  const amount = Number(row.totalMinor || 0);
  const tax = Math.round(amount * 0.18);
  return { id: row.id, code: 'RPT-180', subtotalMinor: amount, taxMinor: tax, totalMinor: amount + tax };
}
REPORT_HANDLERS['RPT-180'] = formatReportRow_180;
module.exports = { REPORT_HANDLERS };
