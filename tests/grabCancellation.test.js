import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {getGrabPayoutBreakdown} from '../src/utils/grabPayout.js';
import {countIncidentOrders} from '../src/utils/kpiMetrics.js';
const source=fs.readFileSync(new URL('../src/pages/ChannelPage.js',import.meta.url),'utf8').replace(/^import .*;\r?\n/gm,'').replace('Chart.register(...registerables);','').replace(/export /g,'');
const context=vm.createContext({window:{},console,countIncidentOrders});
vm.runInContext(source,context);
const row=(category,payout,gross=0)=>{const r=[];r[4]='2026-12-01 12:00';r[7]=category;r[15]='GF-307';r[29]=gross;r[52]=payout;return r;};
test('mixed cancellation credit and chargebacks are counted once in import and saved waterfall',()=>{
 const result=context.calculateGrab([row('Payment',45158.27,45158.27),row('Adjustment',-185),row('Adjustment',147.75),row('Adjustment',-48.5),row('Adjustment',-99)],{});
 assert.equal(result.breakdown.incomes.adjustmentCredits,147.75);
 assert.equal(result.breakdown.deductions.adjustmentFee,332.5);
 assert.equal(result.adjustments,-184.75);
 assert.equal(result.reconciliation.difference,0);
 assert.equal(result.reconciliation.calculatedOrderPayout,45158.27);
 const stored={financials:{gross:result.gross,net:result.net},breakdown:result.breakdown,adjustments:result.adjustments};
 assert.ok(Math.abs(getGrabPayoutBreakdown(stored).calculatedNetPayout-result.net)<0.001);
});
test('mixed other payouts preserve gross credits and debits separately',()=>{
 const result=context.calculateGrab([row('Payment',1000,1000),row('Other',50),row('Other',-100)],{});
 assert.equal(result.breakdown.incomes.otherIncomes,50);
 assert.equal(result.breakdown.deductions.otherBaFees,100);
 assert.equal(result.reconciliation.difference,0);
 assert.equal(result.reconciliation.calculatedOrderPayout,1000);
});
